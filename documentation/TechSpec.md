# TechSpec — supLista

## Stack

| Camada | Escolha | Observação |
|---|---|---|
| Framework | React Native CLI 0.80 (nova arquitetura, não Expo) | Android exclusivo (D-019) |
| Linguagem | TypeScript | |
| Estado | `useState` no `App.tsx` (fonte única) | sem Redux/Zustand |
| Navegação | manual por estado | ver `UserFlow.md` |
| Persistência | AsyncStorage (local) + Cloud Firestore (só compartilhamento) | detalhe em `DataModel.md` |
| Auth | Firebase Auth com Google (`@react-native-google-signin/google-signin` v13) | sem anônimo (D-008) |
| i18n | dicionário próprio pt/en/es (`src/contexts/LanguageContext.tsx`) | |
| Outros | `react-native-device-info` (versão na tela Sobre), `react-native-qrcode-svg` + `react-native-svg`, Clipboard | |
| Testes | Jest (`preset: react-native`) | |

**Não usar:** biblioteca de navegação, lib de estado global, `react-native-fs`
e `@notifee/react-native` (backup e notificações foram removidos).

## Arquitetura

```
App.tsx              estado (lists, settings), handlers de mutação, listeners do Firestore
src/
  screens/           Listas, Configurações (+ sub-telas), Arquivo, Onboarding
  components/        ShoppingList.tsx (detalhe, CreateListForm, AddItemModal,
                     InheritItemsView, SearchItemsView), TagPicker, Toast,
                     AppText (Text/TextInput com limite de escala de fonte)
  contexts/          ThemeContext, LanguageContext, FirebaseContext
  utils/             storage, firestore (sync), listPatch, schemaUtils, id,
                     priceUtils, dateUtils
  content/           Termos de Uso
  dev/               DevPanel, devLog, fakeData (só __DEV__)
  styles/theme.ts    cores e estilos
firestore.rules      regras de segurança
docs/                site + política de privacidade (GitHub Pages)
```

### Estado e persistência
- `App.tsx` guarda o array `lists`. Os handlers (`handleSaveList`,
  `handleUpdateList`, `handleDeleteList`, `handleArchiveList`,
  `handleUnarchiveList`) só chamam `setLists`; **um único**
  `useEffect(() => saveLists(lists), [lists])` grava no AsyncStorage.
- **`handleUpdateList` é por patch:** a tela entrega a lista editada, que é
  comparada (`diffList`) com a versão daquele render; o patch é aplicado no
  estado **atual** (`applyPatch`, updater funcional). Assim, uma edição feita
  a partir de um render antigo não desfaz a mudança do parceiro que chegou no
  meio. Campos só locais (`sharedWithUid`, `archivedAt`) viajam no patch mas
  nunca vão para a nuvem.
- `handleUpdateList` é o único lugar que carimba/limpa `completedAt`.
- Início (`init()`): carrega settings e listas, roda `migrateListSchema` e
  `purgeLegacyCatalog()` (apaga a chave do catálogo removido).

### Sincronização (compartilhamento)
- Toda edição vira um `ListPatch`, enviado **na hora** por `pushPatch` →
  `pushListPatch` como `update()` por caminho de campo
  (`items.i<id>.isChecked`; `FieldValue.delete()` para item removido). Sem
  debounce e sem gravar o documento inteiro: o Firestore aplica a escrita
  local no cache na hora (inclusive offline) e o servidor mescla edições
  concorrentes (D-015).
- Editar item no `AddItemModal` envia só os campos alterados (`updateItem`).
  Entradas incompletas no mapa (escrita de campo correndo com exclusão) são
  descartadas na leitura.
- Formato V2 (`sharedListsV2`) e migração do V1: ver `DataModel.md`.
- **Regra:** processar o snapshot direto; nunca consultar o Firestore dentro
  do callback do snapshot.

### Auth
- `FirebaseContext.tsx`: só Google. `isGoogleConnected = user !== null && !user.isAnonymous`.
  `setSharingEnabled(true)` recusa sem Google; desconectar revoga todo compartilhamento.
- `webClientId` é o cliente OAuth web do projeto `supApps`. O SHA-1 de cada
  chave (debug, release, Play App Signing) precisa estar cadastrado no
  Firebase para o login funcionar (`cd android && ./gradlew signingReport`).

### Ferramentas de dev (`src/dev/`, só `__DEV__`)
- Em Configurações › Sobre: botões "🐞 Log" e "👥 Fake user" abrem o
  `DevPanel` (tela cheia condicional), carregado por `require` condicional
  para o Metro tirar do bundle de release.
- **devLog:** buffer de 5000 linhas em `@suplista_devlog` + captura de
  `console.warn/error`; `logEvent(tag, msg, data?)` não faz nada fora de `__DEV__`.
- **fakeData:** `generateFakeData({seed})` gera ~280 listas / ~4300 itens,
  determinístico por seed. "Limpar tudo" apaga `@suplista_lists`.

## Testes

- `npm test`. `jest.setup.js` simula os módulos nativos carregados no boot
  (AsyncStorage, Firebase auth/firestore, Google Sign-In, Clipboard, SVG);
  sem isso, importar `App.tsx` quebra com `NativeModule … is null`.
- Lógica pura em utils testáveis; `__tests__/App.test.tsx` é smoke test da
  árvore inteira. `testTimeout` de 30 s (a 1ª transformação do App passa de 5 s).
- O dicionário de i18n ainda tem chaves mortas herdadas: antes de confiar
  numa chave, procurar o uso `t.<namespace>.<key>`.

## Build e release

- **Assinatura:** `android/keystore.properties` + `suplista-release.keystore`
  (fora do git). Sem o arquivo, a release cai para a chave de debug.
- **Versão:** `versionCode`/`versionName` em `android/app/build.gradle`
  (hoje 18 / 1.1.0). A tela Sobre lê a versão em tempo de execução.
- **SDK:** target/compile 36; símbolos de depuração nativos (NDK) no AAB.
- **AAB para a loja:** `cd android && ./gradlew bundleRelease`.
- **Regras do Firestore:** `firebase deploy --only firestore:rules`
  (`.firebaserc` fixa o projeto). Deploy pede confirmação.
- **Windows:** ver contorno do `gradlew.bat` no `CLAUDE.md`.

## Armadilhas (já resolvidas — não repetir)

| Sintoma | Causa | Solução |
|---|---|---|
| Escrita dupla / estado incoerente | `saveLists()` dentro do updater do `setState` (o React pode reexecutar) | Persistência num único `useEffect` |
| Duas entidades com o mesmo id | `Date.now()` no mesmo milissegundo | `nextId()` estritamente crescente |
| Modal "Adicionar item" atrás do teclado | `<Modal>` centralizado + `autoFocus` | Ancorar no topo (`justifyContent: 'flex-start'`) |
| Backdrop cobrindo só metade da tela | `<Modal>` dentro de `<Modal>` / vários montados com `visible={false}` | Overlay condicional; montar só quando visível |
| Conteúdo longo não rola | `ScrollView` dentro de `<Modal>` (bug do Android, confirmado em aparelho) | Tela cheia condicional |
| Card some depois do gesto | `translateX.setValue(0)` perdido com `useNativeDriver` | `Animated.timing` de 100 ms |
| App trava com muitas listas | `ScrollView` + `.map()` sem limite | `FlatList` (Herdar itens em 2 níveis) |
| Formulário zera quando o parceiro edita | efeito do `AddItemModal` dependia de `onClose` recriado a cada render | Efeito só ao abrir |
| Edição perdida em silêncio no compartilhamento | documento inteiro + debounce de 700 ms (último a gravar vence) | Patch por campo (D-015) |
| Qualquer usuário listava convites/usuários | regra `allow read` sem separar `get` de `list` | Separar `get` (doc conhecido) de `list` |
| Pontas do ícone cortadas no launcher | ícone sem versão adaptativa | Ícone adaptativo gerado por `scripts/icon/build.py` (D-021) |
| Build: `No variants exist` para todas as libs nativas | pasta renomeada (`supList/` → `supLista-App/`); `android/build/generated/autolinking` guardava o caminho antigo | Apagar `android/build/generated/autolinking`, `android/app/build` e `android/app/.cxx` (são recriados) |
| Botões e cabeçalho quebram com a fonte grande do sistema | nenhum limite de escala no texto | `Text`/`TextInput` sempre de `src/components/AppText` (limite 1,3×); o ESLint bloqueia o import direto de `react-native` |
| Fonte do sistema mudou e o app não acompanha (no dev) | o RN guarda as métricas de tela ao iniciar; a Activity é recriada mas o JS não | Para testar: mudar a fonte e fechar o app à força (`am force-stop`) |

## Dívidas conhecidas

- `SafeAreaView` / `StatusBar backgroundColor` estão obsoletos (edge-to-edge
  do RN 0.80). Não corrigido de propósito para não arriscar o layout antes
  da publicação. Quando encarar: **decisão do Rangel**.
- Seletor de unidade com o topo levemente sob a barra de status (cosmético).
