// ===========================
// PATCH DE LISTA — edição como "o que mudou", não "a lista inteira"
// ===========================
// Toda edição de uma lista vira um patch: diff entre a versão que a tela
// enxergava (base) e a versão editada (next). O mesmo patch é:
//   1) aplicado sobre o estado ATUAL (que pode já ter mudanças do parceiro
//      chegadas depois do render) — sem reverter o que o parceiro fez;
//   2) traduzido em escrita por campo no Firestore (items.i<id>.<campo>) — o
//      servidor mescla edições simultâneas; só há conflito se as duas pessoas
//      mexerem no MESMO campo do MESMO item.
// Antes a lista inteira era regravada (last-write-wins) e uma edição feita
// por um anulava a do outro em silêncio.
//
// Módulo puro (sem Firebase) — testado em __tests__/utils/listPatch.test.ts.

import { ListItem, ShoppingList } from '../types';

/** Campos da lista (fora itens) que sincronizam no doc compartilhado. */
export const SHARED_META_FIELDS = [
  'name', 'suppliers', 'createdAt', 'isCompleted', 'isArchived',
  'totalSpent', 'tag_name', 'notes', 'completedAt',
] as const;
/** Campos só do aparelho: entram no patch (estado local) mas nunca no servidor. */
export const LOCAL_META_FIELDS = ['sharedWithUid', 'archivedAt'] as const;
type MetaField = typeof SHARED_META_FIELDS[number] | typeof LOCAL_META_FIELDS[number];

/** Campos de item que sincronizam. */
export const SHARED_ITEM_FIELDS = [
  'name', 'quantity', 'unit', 'isChecked', 'price', 'priceType',
] as const;
type ItemField = typeof SHARED_ITEM_FIELDS[number];

export interface ListPatch {
  meta: Partial<Pick<ShoppingList, MetaField>>;
  /** Itens novos (inteiros), na ordem em que aparecem em `next`. */
  added: ListItem[];
  /** Itens alterados: só os campos que mudaram. */
  changed: Record<number, Partial<Pick<ListItem, ItemField>>>;
  removed: number[];
}

const same = (a: unknown, b: unknown) =>
  a === b || JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

export const isEmptyPatch = (p: ListPatch) =>
  Object.keys(p.meta).length === 0 && p.added.length === 0
  && Object.keys(p.changed).length === 0 && p.removed.length === 0;

export const diffList = (base: ShoppingList, next: ShoppingList): ListPatch => {
  const meta: ListPatch['meta'] = {};
  for (const f of [...SHARED_META_FIELDS, ...LOCAL_META_FIELDS]) {
    if (!same(base[f], next[f])) (meta as any)[f] = next[f];
  }
  const baseItems = new Map(base.items.map(i => [i.id, i]));
  const nextIds = new Set(next.items.map(i => i.id));
  const added: ListItem[] = [];
  const changed: ListPatch['changed'] = {};
  for (const it of next.items) {
    const old = baseItems.get(it.id);
    if (!old) { added.push(it); continue; }
    const diff: Partial<Pick<ListItem, ItemField>> = {};
    for (const f of SHARED_ITEM_FIELDS) {
      if (!same(old[f], it[f])) (diff as any)[f] = it[f] ?? null;
    }
    if (Object.keys(diff).length) changed[it.id] = diff;
  }
  const removed = base.items.filter(i => !nextIds.has(i.id)).map(i => i.id);
  return { meta, added, changed, removed };
};

/**
 * Aplica o patch sobre a versão atual da lista. Itens novos entram no topo
 * (mesma regra do "Adicionar item"); alteração de item que já não existe
 * (o parceiro excluiu) é ignorada — não ressuscita item.
 */
export const applyPatch = (list: ShoppingList, p: ListPatch): ShoppingList => {
  const removed = new Set(p.removed);
  const existing = new Set(list.items.map(i => i.id));
  const items = list.items
    .filter(i => !removed.has(i.id))
    .map(i => (p.changed[i.id] ? { ...i, ...p.changed[i.id] } : i));
  const fresh = p.added.filter(i => !existing.has(i.id));
  return { ...list, ...p.meta, items: [...fresh, ...items] };
};

// ===========================
// FORMATO DO DOC COMPARTILHADO (sharedListsV2)
// ===========================
// items é um MAPA "i<id>" → item (não array), para permitir escrita por campo.
// O prefixo "i" evita segmento de field path começando com dígito.

export const itemKey = (id: number) => `i${id}`;

const sharedItem = (i: ListItem) => ({
  id: i.id,
  name: i.name ?? '',
  quantity: i.quantity ?? 1,
  unit: i.unit ?? null,
  isChecked: i.isChecked ?? false,
  price: i.price ?? null,
  priceType: i.priceType ?? 'unit',
});

/**
 * Doc completo (sem ownerUid/memberUids — vêm de quem chama). Whitelist
 * explícita: campos locais (isSharedWithMe, sharedWithUid) ficam fora e nada
 * fica undefined (o Firestore rejeita undefined).
 */
export const toSharedDocV2 = (list: ShoppingList) => ({
  schema: 2,
  id: list.id,
  name: list.name ?? '',
  suppliers: list.suppliers ?? [],
  items: Object.fromEntries((list.items ?? []).map(i => [itemKey(i.id), sharedItem(i)])),
  createdAt: list.createdAt ?? new Date().toISOString(),
  isCompleted: list.isCompleted ?? false,
  isArchived: list.isArchived ?? false,
  totalSpent: list.totalSpent ?? 0,
  tag_name: list.tag_name ?? 'Geral',
  notes: list.notes ?? null,
  completedAt: list.completedAt ?? null,
});

/**
 * Converte o patch num objeto de `update()` com field paths. `deleteSentinel`
 * é o FieldValue.delete() do Firestore (injetado para manter o módulo puro).
 */
export const patchToUpdate = (p: ListPatch, deleteSentinel: unknown): Record<string, unknown> => {
  const u: Record<string, unknown> = {};
  for (const f of SHARED_META_FIELDS) {
    if (f in p.meta) u[f] = (p.meta as any)[f] ?? null;
  }
  for (const it of p.added) u[`items.${itemKey(it.id)}`] = sharedItem(it);
  for (const [id, diff] of Object.entries(p.changed)) {
    for (const [f, v] of Object.entries(diff)) u[`items.${itemKey(Number(id))}.${f}`] = v ?? null;
  }
  for (const id of p.removed) u[`items.${itemKey(id)}`] = deleteSentinel;
  return u;
};

/**
 * Doc do Firestore → itens em array. A ordem segue a lista local quando ela
 * existe (ninguém vê a lista "pular"); itens que o aparelho ainda não conhece
 * entram no topo, mais novos primeiro. Entradas incompletas (escrita por campo
 * num item que o outro excluiu ao mesmo tempo) são descartadas.
 */
export const itemsFromSharedDoc = (rawItems: unknown, localOrder: ListItem[] = []): ListItem[] => {
  const map = (rawItems && typeof rawItems === 'object' && !Array.isArray(rawItems))
    ? rawItems as Record<string, any> : {};
  const valid = new Map<number, ListItem>();
  for (const raw of Object.values(map)) {
    if (!raw || typeof raw.id !== 'number' || typeof raw.name !== 'string') continue;
    valid.set(raw.id, {
      id: raw.id,
      name: raw.name,
      quantity: raw.quantity ?? 1,
      unit: raw.unit ?? null,
      isChecked: !!raw.isChecked,
      price: raw.price ?? null,
      priceType: raw.priceType ?? 'unit',
    });
  }
  const known = localOrder.filter(i => valid.has(i.id)).map(i => valid.get(i.id)!);
  const knownIds = new Set(known.map(i => i.id));
  const fresh = [...valid.values()].filter(i => !knownIds.has(i.id)).sort((a, b) => b.id - a.id);
  return [...fresh, ...known];
};

/** Doc V2 → ShoppingList (sem os campos locais de compartilhamento). */
export const listFromSharedDoc = (d: any, localOrder: ListItem[] = []): ShoppingList => ({
  id: d.id,
  name: d.name ?? '',
  suppliers: d.suppliers ?? [],
  items: itemsFromSharedDoc(d.items, localOrder),
  createdAt: d.createdAt ?? new Date().toISOString(),
  isCompleted: !!d.isCompleted,
  isArchived: !!d.isArchived,
  totalSpent: d.totalSpent ?? 0,
  tag_name: d.tag_name ?? 'Geral',
  notes: d.notes ?? undefined,
  completedAt: d.completedAt ?? null,
});
