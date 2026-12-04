# CLAUDE.md — supLista

Lista de mercado digital com recursos extras: compras e tarefas na mesma
lista, preço e total da compra, arquivo de listas e compartilhamento em
tempo real com outra pessoa. Gratuito, sem anúncios, código aberto. O ponto
forte é a **lista de mercado**.

- **Plataforma:** **Android exclusivamente** (D-019). Não há código iOS e não haverá versão iOS
- **Pacote/ID:** `com.contestsoftware.suplista` · versão **1.2.0 (versionCode 19)** · Firebase: projeto `supApps`
- **Repositório:** `github.com/RangelLira/supLista-App` (público; `docs/` = site e política de privacidade no GitHub Pages)
- **Idioma do produto:** pt, en, es (dicionário próprio)
- **Projeto independente:** nasceu de um fork de outro app, mas **não citar esse app** no código nem nos docs

## Comandos

```bash
npm start              # Metro
npm run android        # roda no device/emulador (no Windows pode falhar — ver abaixo)
npm test               # Jest
npm run lint           # ESLint
npx tsc --noEmit       # tipos
node scripts/gen-textos.js        # regera documentation/TextosDoApp.md
python scripts/icon/build.py      # regera o ícone (requer Pillow)
```

**Windows:** se `npm run android` falhar com `'gradlew.bat' não é
reconhecido`, com o Metro rodando, em `android/`:
`.\gradlew.bat app:installDebug -PreactNativeDevServerPort=8081`, depois
`adb shell am start -n com.contestsoftware.suplista/com.contestsoftware.suplista.MainActivity`
(e `adb reverse tcp:8081 tcp:8081` se não conectar ao Metro).

## Regras duras

- **`App.tsx` é a fonte única da verdade** (`lists` em `useState`). Persistência
  só num único `useEffect(() => saveLists(lists), [lists])`. **Nunca** efeito
  colateral dentro do updater de `setState`.
- **Edição é por patch** (`diffList`/`applyPatch`, `src/utils/listPatch.ts`):
  nunca sobrescrever a lista inteira com uma versão de um render antigo.
- **IDs só via `nextId()`** (`src/utils/id.ts`), nunca `Date.now()` puro.
- **Todo texto visível via i18n** (`useLanguage()`), nas 3 línguas ao mesmo tempo.
- **Cores só via `useTheme()`** (`colors.*`, `globalStyles.*`), nunca literal.
- **`Text`/`TextInput` só de `src/components/AppText`** (limita a fonte grande
  do sistema a 1,3×); o ESLint bloqueia o import direto de `react-native`.
- **Nunca `ScrollView` dentro de `<Modal>`** (não rola no Android): conteúdo
  longo é tela cheia por render condicional. Nada de `<Modal>` aninhado; montar
  cada `<Modal>` só quando visível; todo `<Modal>` com `onRequestClose`.
- **Lista grande é `FlatList`**, nunca `ScrollView` + `.map()` sem limite.
- **Firestore:** processar o snapshot direto, sem consulta extra dentro do
  callback. Regras separam `get` de `list`.
- **Dados antigos podem vir com campo `undefined`**: sempre `??`;
  `migrateListSchema` roda no `loadLists()`.
- **Ícone:** nunca editar à mão os `mipmap-*/ic_launcher*`, o
  `ic_launcher_background.xml`, o `logo/icone-512.png` nem o
  `store/feature-graphic.png`. Trocar `logo/icone-fonte.jpeg` ou os
  parâmetros de `scripts/icon/build.py` e rodar `python scripts/icon/build.py`.
- **Keystore, `keystore.properties`, `google-services.json` e `*.local.md`:**
  não ler, não mover, não commitar.

## Fora do Escopo

Este app **não** terá: anúncios, telemetria, login anônimo, catálogo de itens
que sobreviva à exclusão das listas, tipo de lista (compras × tarefas),
versão iOS.
Não implementar, nem parcialmente, sem decisão registrada em `Decisions.md`.
Lista completa e motivos: `documentation/PRD.md` › Fora do Escopo.

## Documentação — leia quando precisar

Toda a documentação está em `documentation/`.

| Arquivo | Leia quando… |
|---|---|
| `PRD.md` | for decidir **o que** fazer, ou avaliar se algo está no escopo |
| `UserFlow.md` | mexer em navegação (manual, menu hambúrguer), telas, gestos ou onboarding |
| `StyleGuide.md` | mexer em qualquer coisa visual (tema, cor de destaque, cards, botões) |
| `TechSpec.md` | mexer em arquitetura, sincronização, auth, testes, build/release, **armadilhas**, ou antes de adicionar dependência |
| `DataModel.md` | mexer em tipos, chaves do AsyncStorage, coleções ou regras do Firestore |
| `Roadmap.md` | começar uma tarefa nova (ver o que vem a seguir) |
| `Decisions.md` | antes de propor mudança de rumo (a decisão pode já existir) |
| `Changelog.md` | precisar saber o que mudou e quando |
| `TextosDoApp.md` | revisar ou mudar textos da interface (todas as chaves do i18n em pt/en/es, por seção — regerar ao mudar textos) |
| `archive/` | só histórico (`CLAUDE-antigo.md`, prints de depuração, `logo-antigo/` e `logo-estudos/`; `PROJECT.md` é local, fora do git) |

## Arquivos fora do código

| Pasta | Conteúdo |
|---|---|
| `logo/` | `icone-fonte.jpeg` (arte do ícone) e `icone-512.png` (ícone da loja, gerado) |
| `scripts/icon/` | `build.py`: gera ícone adaptativo, mipmaps, `icone-512.png` e feature graphic a partir da arte |
| `store/` | Play Store: `feature-graphic.png`, `descricoes-playstore.md` (pt/en/es) e `screenshots/NN-tela.jpeg` |
| `docs/` | site e política de privacidade (GitHub Pages) — **não é documentação** |
| `firestore.rules` | regras de segurança, comentadas (deploy pede confirmação) |

## Manutenção da documentação

Atualize na mesma tarefa que causou a mudança:

| Se mudar… | Atualize |
|---|---|
| funcionalidade, escopo, regra de negócio | `PRD.md` (e o Fora do Escopo acima, se mudar um item "nunca") + Termos de Uso / site, se afetar o usuário |
| tela, navegação, gesto, jornada | `UserFlow.md` |
| cor, componente, layout | `StyleGuide.md` |
| dependência, arquitetura, build, armadilha resolvida | `TechSpec.md` |
| tipo, chave de storage, coleção, regra de segurança | `DataModel.md` (+ `docs/privacy.html` se mudar o que vai para a nuvem) |
| decisão de rumo (inclusive reverter uma antiga) | `Decisions.md` |
| etapa concluída | `Roadmap.md` → mover para `Changelog.md` |
| `versionCode` / `versionName` | `Changelog.md` + linha de versão acima |
