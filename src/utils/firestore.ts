// ===========================
// UTILITÁRIOS: FIRESTORE SYNC
// ===========================

import firestore from '@react-native-firebase/firestore';
import { ShoppingList } from '../types';
import { ListPatch, isEmptyPatch, patchToUpdate, toSharedDocV2 } from './listPatch';

// ===========================
// COLEÇÕES
// ===========================
// users/{userId}
// shares/{shareId} → { fromUid, toUid, displayName, createdAt }
// sharedListsV2/{ownerUid}_{listId}  (sharedLists = formato antigo, só p/ migração)

// ===========================
// USUÁRIOS
// ===========================

export interface UserProfile {
  uid: string;
  displayName: string;
  createdAt: number;
  // false = o usuário desativou o compartilhamento e não pode receber listas agora.
  // undefined (perfis antigos) = disponível, por retrocompatibilidade.
  acceptsSharing?: boolean;
}

export const saveUserProfile = async (uid: string, displayName: string): Promise<void> => {
  await firestore().collection('users').doc(uid).set({
    uid,
    displayName,
    createdAt: Date.now(),
  }, { merge: true });
};

/** Atualiza só o nome de exibição no perfil (sem mexer em createdAt). */
export const setUserDisplayName = async (uid: string, displayName: string): Promise<void> => {
  await firestore().collection('users').doc(uid).set({ displayName }, { merge: true });
};

/**
 * Propaga um novo nome de exibição para todas as conexões (`shares`) das quais
 * o usuário participa, para que o parceiro veja o nome atualizado em tempo real.
 * O `fromDisplayName` / `toDisplayName` é um snapshot no doc — sem isto, o nome
 * antigo fica congelado no aparelho do parceiro.
 */
export const propagateDisplayName = async (uid: string, displayName: string): Promise<void> => {
  const db = firestore();
  const [asSender, asReceiver] = await Promise.all([
    db.collection('shares').where('fromUid', '==', uid).get(),
    db.collection('shares').where('toUid', '==', uid).get(),
  ]);
  const batch = db.batch();
  let n = 0;
  asSender.docs.forEach(d => {
    if ((d.data() as any).fromDisplayName !== displayName) { batch.update(d.ref, { fromDisplayName: displayName }); n++; }
  });
  asReceiver.docs.forEach(d => {
    if ((d.data() as any).toDisplayName !== displayName) { batch.update(d.ref, { toDisplayName: displayName }); n++; }
  });
  if (n > 0) await batch.commit();
};

/**
 * Publica no perfil se este usuário aceita receber compartilhamentos.
 * Espelha o toggle local `sharingEnabled` para que o parceiro consiga checar
 * antes de tentar compartilhar uma lista.
 */
export const setAcceptsSharing = async (uid: string, accepts: boolean): Promise<void> => {
  await firestore().collection('users').doc(uid).set({ acceptsSharing: accepts }, { merge: true });
};

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  const doc = await firestore().collection('users').doc(uid).get();
  const data = doc.data();
  return data ? (data as UserProfile) : null;
};

// ===========================
// COMPARTILHAMENTOS
// ===========================

export interface ShareConnection {
  id: string;
  fromUid: string;
  fromDisplayName: string;
  toUid: string;
  toDisplayName: string;
  createdAt: number;
}

/** Conecta dois usuários. Retorna o ID da conexão. */
export const createShareConnection = async (
  fromUid: string,
  fromDisplayName: string,
  toUid: string,
  toDisplayName: string,
): Promise<string> => {
  const ref = await firestore().collection('shares').add({
    fromUid,
    fromDisplayName,
    toUid,
    toDisplayName,
    createdAt: Date.now(),
  });
  return ref.id;
};

/**
 * Escuta conexões onde o usuário aparece (sender ou receiver).
 * Corrigido: processa os snapshots diretamente, sem queries adicionais.
 */
export const listenToShareConnections = (
  uid: string,
  onUpdate: (connections: ShareConnection[]) => void,
): (() => void) => {
  // Cache local dos dois lados, atualizado independentemente
  let sentConnections: ShareConnection[] = [];
  let receivedConnections: ShareConnection[] = [];

  const merge = () => {
    // Deduplica por ID antes de emitir
    const map = new Map<string, ShareConnection>();
    for (const c of [...sentConnections, ...receivedConnections]) map.set(c.id, c);
    onUpdate(Array.from(map.values()));
  };

  const unsubSent = firestore()
    .collection('shares')
    .where('fromUid', '==', uid)
    .onSnapshot(
      snap => {
        sentConnections = snap.docs.map(d => ({ id: d.id, ...d.data() } as ShareConnection));
        merge();
      },
      error => console.warn('[listenToShareConnections:sent] falha na escuta:', error),
    );

  const unsubReceived = firestore()
    .collection('shares')
    .where('toUid', '==', uid)
    .onSnapshot(
      snap => {
        receivedConnections = snap.docs.map(d => ({ id: d.id, ...d.data() } as ShareConnection));
        merge();
      },
      error => console.warn('[listenToShareConnections:received] falha na escuta:', error),
    );

  return () => { unsubSent(); unsubReceived(); };
};

export const deleteShareConnection = async (shareId: string): Promise<void> => {
  await firestore().collection('shares').doc(shareId).delete();
};

// ===========================
// LISTAS COMPARTILHADAS — formato V2 (coleção sharedListsV2)
// ===========================
// Doc: { schema:2, id, name, ..., items: { "i<id>": item }, ownerUid, memberUids[] }
// - items é MAPA (não array) → cada edição grava só os campos que mudaram
//   (ver src/utils/listPatch.ts); o servidor mescla edições simultâneas.
// - memberUids (array) em vez de sharedWithUid: hoje no máximo 1 pessoa
//   (trava no cliente e nas rules), pronto para vários participantes sem
//   outra quebra de formato. No app, `sharedWithUid` local = memberUids[0].
// A coleção antiga `sharedLists` (array de itens, last-write-wins) é da versão
// da Play Store até o vc18: as duas versões NÃO se enxergam de propósito —
// escrever os dois formatos no mesmo doc corromperia a lista. O dono migra as
// próprias listas ao abrir a versão nova (migrateLegacySharedList).

const SHARED_V2 = 'sharedListsV2';
const SHARED_V1 = 'sharedLists';
const docIdFor = (ownerUid: string, listId: number) => `${ownerUid}_${listId}`;

export const shareList = async (list: ShoppingList, ownerUid: string, partnerUid: string): Promise<void> => {
  // set SEM merge: o doc passa a ser exatamente a lista local (recompartilhar
  // não pode herdar itens velhos de um doc anterior).
  await firestore().collection(SHARED_V2).doc(docIdFor(ownerUid, list.id)).set({
    ...toSharedDocV2(list),
    ownerUid,
    memberUids: [partnerUid],
    updatedAt: Date.now(),
  });
};

export const unshareList = async (list: ShoppingList, ownerUid: string): Promise<void> => {
  await firestore().collection(SHARED_V2).doc(docIdFor(ownerUid, list.id)).update({
    memberUids: [],
    updatedAt: Date.now(),
  });
};

/** Grava só o que mudou (dono ou participante). */
export const pushListPatch = async (ownerUid: string, listId: number, patch: ListPatch): Promise<void> => {
  if (isEmptyPatch(patch)) return;
  const fields = patchToUpdate(patch, firestore.FieldValue.delete());
  if (Object.keys(fields).length === 0) return; // só mudou campo local
  await firestore().collection(SHARED_V2).doc(docIdFor(ownerUid, listId)).update({
    ...fields,
    updatedAt: Date.now(),
  });
};

export type SharedDocsCallback = (docs: any[], fromCache: boolean) => void;

const listenSharedQuery = (
  query: any,
  tag: string,
  onUpdate: SharedDocsCallback,
  onError?: (error: unknown) => void,
): (() => void) => query.onSnapshot(
  (snap: any) => {
    if (!snap) return;
    onUpdate(snap.docs.map((d: any) => d.data()), !!snap.metadata?.fromCache);
  },
  (error: unknown) => {
    console.warn(`[${tag}] falha na escuta (rede/permissão):`, error);
    onError?.(error);
  },
);

/** Listas que outros compartilharam comigo (docs crus — o App converte). */
export const listenToSharedListsWithMe = (
  myUid: string,
  onUpdate: SharedDocsCallback,
  onError?: (error: unknown) => void,
): (() => void) => listenSharedQuery(
  firestore().collection(SHARED_V2).where('memberUids', 'array-contains', myUid),
  'listenToSharedListsWithMe', onUpdate, onError,
);

/** Minhas listas no servidor (dono) — inclui as já descompartilhadas (memberUids vazio). */
export const listenToMySharedLists = (
  ownerUid: string,
  onUpdate: SharedDocsCallback,
  onError?: (error: unknown) => void,
): (() => void) => listenSharedQuery(
  firestore().collection(SHARED_V2).where('ownerUid', '==', ownerUid),
  'listenToMySharedLists', onUpdate, onError,
);

/**
 * Sair de uma lista compartilhada comigo (participante): tira só o meu uid de
 * memberUids. O doc continua — o dono mantém a lista.
 */
export const exitSharedList = async (ownerUid: string, listId: number, myUid: string): Promise<void> => {
  await firestore().collection(SHARED_V2).doc(docIdFor(ownerUid, listId)).update({
    memberUids: firestore.FieldValue.arrayRemove(myUid),
    updatedAt: Date.now(),
  });
};

export const deleteSharedListDoc = async (ownerUid: string, listId: number): Promise<void> => {
  await firestore().collection(SHARED_V2).doc(docIdFor(ownerUid, listId)).delete();
};

/**
 * Migração V1 → V2 (dono): publica a lista local no formato novo e apaga o doc
 * antigo — quem ainda está na versão antiga deixa de ver a lista até atualizar
 * (decisão do Rangel, 2026-10-21). Apagar o V1 pode falhar se ele nem existir
 * (as rules negam delete de doc inexistente) — ignorado.
 */
export const migrateLegacySharedList = async (list: ShoppingList, ownerUid: string): Promise<void> => {
  if (!list.sharedWithUid) return;
  await shareList(list, ownerUid, list.sharedWithUid);
  await firestore().collection(SHARED_V1).doc(docIdFor(ownerUid, list.id)).delete().catch(() => {});
};

// ===========================
// VERSÃO MÍNIMA (aviso "atualize o app")
// ===========================
// config/app → { minVersionCode: number }. Editado à mão no Firebase Console
// quando uma mudança de formato exigir que todos atualizem. Leitura pública.
export const getMinVersionCode = async (): Promise<number | null> => {
  const doc = await firestore().collection('config').doc('app').get();
  const v = (doc.data() as any)?.minVersionCode;
  return typeof v === 'number' ? v : null;
};

// ===========================
// CÓDIGOS DE CONVITE (one-time, single-use)
// ===========================

const INVITE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const generateCode = () => {
  let code = '';
  for (let i = 0; i < 8; i++) code += INVITE_CHARS[Math.floor(Math.random() * INVITE_CHARS.length)];
  return code;
};

export interface InviteCodeData {
  ownerUid: string;
  ownerDisplayName: string;
  createdAt: number;
  expiresAt: number; // timestamp ms — 24h após criação
  used: boolean;
}

const INVITE_TTL_MS = 24 * 60 * 60 * 1000; // 24 horas

export const createInviteCode = async (ownerUid: string, ownerDisplayName: string): Promise<string> => {
  let code = generateCode();
  for (let attempt = 0; attempt < 5; attempt++) {
    const existing = await firestore().collection('invites').doc(code).get();
    if (!existing.data()) break;
    code = generateCode();
  }
  const now = Date.now();
  await firestore().collection('invites').doc(code).set({
    ownerUid,
    ownerDisplayName,
    createdAt: now,
    expiresAt: now + INVITE_TTL_MS,
    used: false,
  });
  return code;
};

export const lookupInviteCode = async (code: string): Promise<InviteCodeData | null> => {
  const ref = firestore().collection('invites').doc(code.toUpperCase());
  const doc = await ref.get();
  const data = doc.data() as InviteCodeData | undefined;
  if (!data) return null;
  // Expirou — deleta automaticamente e retorna null
  if (data.expiresAt && Date.now() > data.expiresAt) {
    await ref.delete().catch(() => {});
    return null;
  }
  return data;
};

// ===========================
// SOLICITAÇÕES DE CONEXÃO (aceite/recusa)
// ===========================

export interface ShareRequest {
  id: string;
  fromUid: string;
  fromDisplayName: string;
  toUid: string;
  createdAt: number;
}

export const createShareRequest = async (
  inviteCode: string,
  fromUid: string,
  fromDisplayName: string,
  toUid: string,
): Promise<void> => {
  const db = firestore();
  const inviteRef = db.collection('invites').doc(inviteCode.toUpperCase());

  await db.runTransaction(async tx => {
    const doc = await tx.get(inviteRef);
    const data = doc.data() as InviteCodeData | undefined;
    if (!data || (data.expiresAt && Date.now() > data.expiresAt)) {
      throw Object.assign(new Error('Código inválido ou expirado.'), { code: 'INVITE_NOT_FOUND' });
    }
    if (data.used) {
      throw Object.assign(new Error('Código já utilizado.'), { code: 'INVITE_ALREADY_USED' });
    }
    tx.update(inviteRef, { used: true });
    tx.set(db.collection('shareRequests').doc(), {
      fromUid,
      fromDisplayName,
      toUid,
      createdAt: Date.now(),
    });
  });
};

export const listenToIncomingRequests = (
  uid: string,
  onUpdate: (requests: ShareRequest[]) => void,
): (() => void) => {
  return firestore()
    .collection('shareRequests')
    .where('toUid', '==', uid)
    .onSnapshot(
      snap => {
        if (!snap) return;
        const requests = snap.docs.map(d => ({ id: d.id, ...d.data() } as ShareRequest));
        onUpdate(requests);
      },
      error => console.warn('[listenToIncomingRequests] falha na escuta:', error),
    );
};

export const acceptShareRequest = async (
  request: ShareRequest,
  toDisplayName: string,
): Promise<void> => {
  const batch = firestore().batch();
  // Cria conexão bidirecional
  batch.set(firestore().collection('shares').doc(), {
    fromUid: request.fromUid,
    fromDisplayName: request.fromDisplayName,
    toUid: request.toUid,
    toDisplayName,
    createdAt: Date.now(),
  });
  // Remove solicitação
  batch.delete(firestore().collection('shareRequests').doc(request.id));
  await batch.commit();
};

export const rejectShareRequest = async (requestId: string): Promise<void> => {
  await firestore().collection('shareRequests').doc(requestId).delete();
};

// ===========================
// LIMPEZA AO DESCONECTAR
// ===========================

/**
 * Ao desconectar de um parceiro, desfaz todo compartilhamento entre os dois
 * (nos dois sentidos), sem apagar docs: nas minhas listas, tira o parceiro de
 * memberUids; nas listas dele, me tiro. Cada um mantém as listas que é dono.
 */
export const cleanupSharedDocsOnDisconnect = async (
  myUid: string,
  partnerUid: string,
): Promise<void> => {
  const db = firestore();
  const col = db.collection(SHARED_V2);
  // Consultas de campo único + filtro no cliente — evita índice composto e
  // respeita as regras (dono OU participante sempre lê).
  const [owned, sharedWithMe] = await Promise.all([
    col.where('ownerUid', '==', myUid).get(),
    col.where('memberUids', 'array-contains', myUid).get(),
  ]);

  const batch = db.batch();
  let n = 0;
  owned.docs
    .filter(d => ((d.data() as any).memberUids ?? []).includes(partnerUid))
    .forEach(d => { batch.update(d.ref, { memberUids: firestore.FieldValue.arrayRemove(partnerUid), updatedAt: Date.now() }); n++; });
  sharedWithMe.docs
    .filter(d => (d.data() as any).ownerUid === partnerUid)
    .forEach(d => { batch.update(d.ref, { memberUids: firestore.FieldValue.arrayRemove(myUid), updatedAt: Date.now() }); n++; });
  if (n > 0) await batch.commit();
};

/**
 * Desativar o compartilhamento por completo (regra de ouro).
 * - Todas as listas que EU sou dono: memberUids → [] (somem para os parceiros).
 * - Todas as listas compartilhadas COMIGO: me tiro de memberUids.
 * Nada é deletado; o dono mantém a própria lista. Ao reativar, os compartilhamentos
 * de lista NÃO voltam sozinhos — precisam ser refeitos um a um.
 * Lança em caso de falha (ex.: offline) para que a UI não desative sem revogar.
 */
export const disableAllSharing = async (myUid: string): Promise<void> => {
  const db = firestore();
  const col = db.collection(SHARED_V2);
  const [owned, sharedWithMe] = await Promise.all([
    col.where('ownerUid', '==', myUid).get(),
    col.where('memberUids', 'array-contains', myUid).get(),
  ]);

  const batch = db.batch();
  let n = 0;
  owned.docs
    .filter(d => ((d.data() as any).memberUids ?? []).length > 0)
    .forEach(d => { batch.update(d.ref, { memberUids: [], updatedAt: Date.now() }); n++; });
  sharedWithMe.docs
    .forEach(d => { batch.update(d.ref, { memberUids: firestore.FieldValue.arrayRemove(myUid), updatedAt: Date.now() }); n++; });
  if (n > 0) await batch.commit();
};
