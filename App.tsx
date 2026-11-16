// ===========================
// APP.TSX — SUPLISTA
// Navegação principal + gerenciamento de estado global
// ===========================

import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  BackHandler,
  Linking,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';

import { ToastProvider } from './src/components/Toast';
import { useToast } from './src/hooks/useToast';
import { FirebaseProvider, useFirebase } from './src/contexts/FirebaseContext';
import { LanguageProvider, useLanguage } from './src/contexts/LanguageContext';
import { ThemeProvider, useTheme } from './src/contexts/ThemeContext';
import OnboardingScreen from './src/screens/OnboardingScreen';
import ListsScreen from './src/screens/ListsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import ArchiveScreen from './src/screens/ArchiveScreen';
import { ScreenName, ShoppingList } from './src/types';
import { loadLists, loadSettings, purgeLegacyCatalog, saveLists } from './src/utils/storage';
import DeviceInfo from 'react-native-device-info';
import {
  listenToSharedListsWithMe, listenToMySharedLists,
  pushListPatch, deleteSharedListDoc, migrateLegacySharedList, getMinVersionCode,
} from './src/utils/firestore';
import { ListPatch, applyPatch, diffList, isEmptyPatch, listFromSharedDoc } from './src/utils/listPatch';
import { initDevLog, logEvent } from './src/dev/devLog';

function AppContent() {
  const { colors, theme } = useTheme();
  const { userId, sharingEnabled } = useFirebase();
  const { t } = useLanguage();
  const { showToast } = useToast();

  // ===========================
  // HELPERS DE SYNC — COMPARTILHAMENTO
  // ===========================
  // Cada edição vira um patch (só o que mudou — src/utils/listPatch.ts) gravado
  // NA HORA por campo no Firestore. Sem debounce: o SDK aplica a escrita no
  // cache local imediatamente (inclusive offline), então todo snapshot que
  // chega já contém as nossas edições pendentes — nada é sobrescrito. Antes, o
  // push da lista inteira com debounce de 700ms deixava um snapshot do
  // parceiro apagar a edição local ainda não enviada.
  const isSharedList = (l: ShoppingList) =>
    (l.isSharedWithMe && !!l.ownerUid) || (!l.isSharedWithMe && !!l.sharedWithUid);

  const pushPatch = (list: ShoppingList, patch: ListPatch) => {
    if (!userId || !isSharedList(list) || isEmptyPatch(patch)) return;
    const asReceiver = !!list.isSharedWithMe;
    pushListPatch(asReceiver ? list.ownerUid! : userId, list.id, patch)
      .then(() => logEvent('SYNC', 'push', { id: list.id, via: asReceiver ? 'receptor' : 'dono' }))
      .catch(err => {
        console.warn('[pushPatch] falha ao sincronizar lista compartilhada:', err);
        showToast(t.toast.syncError);
      });
  };

  const removeSharedList = async (list: ShoppingList) => {
    if (!userId || list.isSharedWithMe || !list.sharedWithUid) return;
    try { await deleteSharedListDoc(userId, list.id); } catch (err) {
      console.warn('[removeSharedList] falha ao remover documento compartilhado:', err);
    }
  };

  const [lists, setLists] = useState<ShoppingList[]>([]);
  const listsRef = useRef<ShoppingList[]>([]);
  listsRef.current = lists;
  // Controle do efeito de persistência: só grava depois que o boot carregou as
  // listas (senão o `[]` inicial sobrescreveria o storage antes do loadLists),
  // e nunca regrava exatamente o array que acabou de ser lido.
  const listsHydratedRef = useRef(false);
  const hydratedListsRef = useRef<ShoppingList[] | null>(null);
  const [activeScreen, setActiveScreen] = useState<ScreenName>('listas');
  const [screenHistory, setScreenHistory] = useState<ScreenName[]>([]);

  const [userName, setUserName] = useState('');
  const [onboardingDone, setOnboardingDone] = useState<boolean | null>(null); // null = ainda carregando

  // ===========================
  // INICIALIZAÇÃO
  // ===========================
  useEffect(() => {
    const init = async () => {
      initDevLog();
      const settings = await loadSettings();
      setUserName(settings.displayName ?? '');
      setOnboardingDone(settings.onboardingDone ?? false);
      const loadedLists = await loadLists();
      hydratedListsRef.current = loadedLists; // não regrava o que acabou de ser lido
      listsHydratedRef.current = true;
      setLists(loadedLists);
      purgeLegacyCatalog(); // limpa o storage do catálogo antigo (removido)
      logEvent('APP', 'init', {
        listas: loadedLists.length,
        itens: loadedLists.reduce((s, l) => s + l.items.length, 0),
        arquivadas: loadedLists.filter(l => l.isArchived).length,
        onboarding: settings.onboardingDone ?? false,
      });
    };
    init();
  }, []);

  // ===========================
  // PERSISTÊNCIA — fonte única de escrita das listas
  // ===========================
  // Todo mutador chama só setLists; este efeito grava. Antes o saveLists era
  // chamado de dentro do updater do setState (nos listeners e na faxina), o que
  // é efeito colateral numa função que o React pode reexecutar → escrita dupla.
  useEffect(() => {
    if (!listsHydratedRef.current) return;          // boot ainda não carregou
    if (lists === hydratedListsRef.current) return; // é o próprio valor lido
    saveLists(lists);
  }, [lists]);

  // ===========================
  // VERSÃO MÍNIMA — aviso "atualize o app" (config/app.minVersionCode no Firestore)
  // ===========================
  useEffect(() => {
    getMinVersionCode().then(min => {
      const current = Number(DeviceInfo.getBuildNumber());
      if (min == null || !(current < min)) return;
      logEvent('APP', 'versão abaixo da mínima', { current, min });
      Alert.alert(t.toast.updateTitle, t.toast.updateMsg, [
        { text: t.toast.updateLater, style: 'cancel' },
        { text: t.toast.updateBtn, onPress: () => {
          Linking.openURL('market://details?id=com.contestsoftware.suplista').catch(() =>
            Linking.openURL('https://play.google.com/store/apps/details?id=com.contestsoftware.suplista'));
        } },
      ]);
    }).catch(() => {}); // offline/sem rede: não incomoda
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ===========================
  // LISTENERS: ITENS COMPARTILHADOS COMIGO
  // ===========================
  const migratedRef = useRef(new Set<number>());
  useEffect(() => {
    if (!userId || !sharingEnabled) return;

    // Listas que outros compartilharam comigo (formato V2). A ordem dos itens
    // segue a cópia local — a lista não "pula" a cada snapshot.
    const unsubLists = listenToSharedListsWithMe(
      userId,
      (docs) => {
        logEvent('SYNC', 'snapshot: compartilhadas comigo', { docs: docs.length });
        setLists(current => {
          const mine = current.filter(l => !l.isSharedWithMe);
          const merged = docs.map(d => {
            const local = current.find(
              l => l.isSharedWithMe && l.id === d.id && l.ownerUid === d.ownerUid,
            );
            return {
              ...listFromSharedDoc(d, local?.items),
              ownerUid: d.ownerUid as string,
              sharedWithUid: userId,
              isSharedWithMe: true as const,
            };
          });
          return [...mine, ...merged];
        });
      },
      () => showToast(t.toast.syncError),
    );

    // Minhas listas no servidor (dono) — recebe em tempo real o que o parceiro
    // alterou. Doc com memberUids vazio = lista que deixou de ser compartilhada
    // (descompartilhei, ou o parceiro saiu): só zera o vínculo local, NUNCA
    // aplica o conteúdo — ele parou de ser atualizado e reverteria edições
    // feitas depois.
    const unsubMyLists = listenToMySharedLists(
      userId,
      (docs, fromCache) => {
        logEvent('SYNC', 'snapshot: minhas compartilhadas', { docs: docs.length, fromCache });
        setLists(current => current.map(l => {
          if (l.isSharedWithMe) return l; // essas vêm do outro listener
          const d = docs.find(x => x.id === l.id);
          if (!d) return l;
          const partner: string | null = d.memberUids?.[0] ?? null;
          if (!partner) return l.sharedWithUid ? { ...l, sharedWithUid: null } : l;
          return {
            ...l,
            ...listFromSharedDoc(d, l.items),
            sharedWithUid: partner,
            isSharedWithMe: false as const,
          };
        }));

        // Migração V1 → V2: lista minha compartilhada (no formato antigo) que
        // ainda não existe no V2. Só com dado confirmado pelo servidor — um
        // snapshot de cache vazio não prova que o doc não existe.
        if (fromCache) return;
        const known = new Set(docs.map(d => d.id));
        listsRef.current
          .filter(l => !l.isSharedWithMe && l.sharedWithUid && !l.isArchived
            && !known.has(l.id) && !migratedRef.current.has(l.id))
          .forEach(l => {
            migratedRef.current.add(l.id);
            migrateLegacySharedList(l, userId)
              .then(() => logEvent('SYNC', 'migrou V1→V2', { id: l.id }))
              .catch(err => console.warn('[migrateLegacySharedList] falha:', err));
          });
      },
      () => showToast(t.toast.syncError),
    );

    return () => { unsubLists(); unsubMyLists(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, sharingEnabled]);

  // ===========================
  // DESATIVAR COMPARTILHAMENTO — faxina local (regra de ouro)
  // A revogação no servidor acontece em FirebaseContext.setSharingEnabled(false).
  // Aqui: as listas compartilhadas COMIGO somem do estado local e as minhas
  // ficam sem sharedWithUid. Ao religar, nada volta sozinho — só avisamos
  // quantas precisam ser recompartilhadas uma a uma.
  // ===========================
  const prevSharingRef = useRef(sharingEnabled);
  const pendingReshareRef = useRef(0);
  useEffect(() => {
    const was = prevSharingRef.current;
    prevSharingRef.current = sharingEnabled;
    if (was && !sharingEnabled) {
      logEvent('SYNC', 'compartilhamento desativado — faxina local');
      pendingReshareRef.current = listsRef.current.filter(l => l.sharedWithUid || l.isSharedWithMe).length;
      setLists(current => current
        .filter(l => !l.isSharedWithMe)
        .map(l => (l.sharedWithUid ? { ...l, sharedWithUid: null } : l)));
    } else if (!was && sharingEnabled && pendingReshareRef.current > 0) {
      showToast(t.toast.reshareHint(pendingReshareRef.current));
      pendingReshareRef.current = 0;
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sharingEnabled]);

  // BackHandler global — pilha de navegação: sub-telas das screens → screens → sai só de 'listas'
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      // Desempilha a pilha de telas (sub-telas de ListsScreen registram seus
      // próprios handlers de maior prioridade via LIFO — chegam aqui apenas
      // quando não há mais sub-tela aberta)
      if (screenHistory.length > 0) {
        const prev = screenHistory[screenHistory.length - 1];
        setScreenHistory(h => h.slice(0, -1));
        setActiveScreen(prev);
        return true;
      }
      // Fallback: se por algum motivo não há histórico mas não estamos em 'listas'
      if (activeScreen !== 'listas') {
        setActiveScreen('listas');
        return true;
      }
      // Em 'listas' sem histórico → sai do app
      return false;
    });
    return () => backHandler.remove();
  }, [screenHistory, activeScreen]);

  // ===========================
  // NAVEGAÇÃO
  // ===========================
  const openSettings = () => {
    logEvent('NAV', 'abrir configurações', { de: activeScreen });
    setScreenHistory(prev => [...prev, activeScreen]);
    setActiveScreen('config');
  };

  const openArchive = () => {
    setScreenHistory(prev => [...prev, activeScreen]);
    setActiveScreen('arquivo');
  };

  // Volta uma tela (mesmo efeito do botão físico voltar): desempilha o histórico
  // ou cai em 'listas'. Usado pela hamburger de Configurações e pelo ‹ do Arquivo.
  const goBack = () => {
    if (screenHistory.length > 0) {
      const prev = screenHistory[screenHistory.length - 1];
      setScreenHistory(h => h.slice(0, -1));
      setActiveScreen(prev);
    } else {
      setActiveScreen('listas');
    }
  };

  const goHome = () => {
    setScreenHistory([]);
    setActiveScreen('listas');
  };

  // ===========================
  // LISTAS — CRUD
  // ===========================
  const handleSaveList = async (list: ShoppingList) => {
    setLists([list, ...lists]);
    logEvent('LIST', 'criar', { id: list.id, nome: list.name, tag: list.tag_name });
  };

  // A tela manda a lista inteira editada; aqui vira patch contra a versão que
  // ELA enxergava (`lists` deste render — o mesmo que gerou a prop da tela) e
  // o patch é aplicado sobre o estado ATUAL. Assim, se um snapshot do parceiro
  // chegou no meio, a edição local não desfaz o que ele fez.
  const handleUpdateList = async (list: ShoppingList) => {
    const base = lists.find(l => l.id === list.id);
    if (!base) return;
    const patch = diffList(base, list);
    // Único lugar que carimba/limpa completedAt (na virada de isCompleted).
    if (patch.meta.isCompleted !== undefined) {
      patch.meta.completedAt = patch.meta.isCompleted ? new Date().toISOString() : null;
    }
    if (isEmptyPatch(patch)) return;
    setLists(current => current.map(l => (l.id === list.id ? applyPatch(l, patch) : l)));
    logEvent('LIST', 'update', {
      id: list.id,
      ...(patch.added.length ? { novos: patch.added.length } : {}),
      ...(Object.keys(patch.changed).length ? { alterados: Object.keys(patch.changed).length } : {}),
      ...(patch.removed.length ? { removidos: patch.removed.length } : {}),
      ...(Object.keys(patch.meta).length ? { campos: Object.keys(patch.meta).join(',') } : {}),
    });
    pushPatch(base, patch);
  };

  const handleDeleteList = async (id: number) => {
    const list = lists.find(l => l.id === id);
    setLists(lists.filter(l => l.id !== id));
    logEvent('LIST', 'excluir', { id, nome: list?.name, itens: list?.items.length });
    if (list) await removeSharedList(list);
  };

  // Arquivar: só listas concluídas e que são MINHAS. Sai da tela principal.
  // Se estava compartilhada, o vínculo é encerrado (a cópia do parceiro some).
  const handleArchiveList = async (id: number) => {
    const list = lists.find(l => l.id === id);
    if (!list || !list.isCompleted || list.isSharedWithMe) return;
    setLists(lists.map(l => l.id === id
      ? { ...l, isArchived: true, archivedAt: new Date().toISOString(), sharedWithUid: null }
      : l));
    logEvent('LIST', 'arquivar', { id, nome: list.name });
    if (list.sharedWithUid) await removeSharedList(list); // encerra o compartilhamento
  };

  // Recuperar do arquivo: volta pra tela principal como CONCLUÍDA.
  const handleUnarchiveList = async (id: number) => {
    const list = lists.find(l => l.id === id);
    if (!list) return;
    setLists(lists.map(l => l.id === id
      ? { ...l, isArchived: false, archivedAt: null, isCompleted: true }
      : l));
    logEvent('LIST', 'recuperar', { id, nome: list.name });
  };

  // ===========================
  // RENDER TELA ATIVA
  // ===========================
  const renderScreen = () => {
    switch (activeScreen) {
      case 'listas':
        return (
          <ListsScreen
            userName={userName}
            lists={lists}
            onSaveList={handleSaveList}
            onUpdateList={handleUpdateList}
            onDeleteList={handleDeleteList}
            onArchiveList={handleArchiveList}
            onOpenSettings={openSettings}
          />
        );
      case 'config':
        return (
          <SettingsScreen
            onChangeUserName={(name) => setUserName(name)}
            onGoHome={goBack}
            onOpenArchive={openArchive}
          />
        );
      case 'arquivo':
        return (
          <ArchiveScreen
            lists={lists}
            onUnarchive={handleUnarchiveList}
            onDelete={handleDeleteList}
            onBack={goBack}
            onGoHome={goHome}
          />
        );
    }
  };

  const styles = React.useMemo(() => StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.bgMain },
    content: { flex: 1 },
  }), [colors]);

  // Aguarda verificação inicial — evita flash
  if (onboardingDone === null) return null;

  const statusBarStyle = theme === 'claro' ? 'dark-content' : 'light-content';

  // Onboarding na primeira abertura
  if (!onboardingDone) {
    const handleOnboardingDone = async () => {
      const settings = await loadSettings();
      setUserName(settings.displayName ?? '');
      setOnboardingDone(true);
    };
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle={statusBarStyle} backgroundColor={colors.bgMain} />
        <OnboardingScreen onDone={handleOnboardingDone} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle={statusBarStyle} backgroundColor={colors.bgMain} />
      <View style={styles.content}>{renderScreen()}</View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <FirebaseProvider>
          <ToastProvider>
            <AppContent />
          </ToastProvider>
        </FirebaseProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
