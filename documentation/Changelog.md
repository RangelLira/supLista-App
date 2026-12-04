# Changelog — supLista

<!--
O que mudou em cada versão, da mais nova para a mais antiga. Etapas
concluídas do Roadmap vêm para cá. Nenhuma versão chegou à produção até
02/12/2026: todas foram só para o teste fechado da Play Store.
Categorias: Adicionado · Alterado · Corrigido · Removido
-->

## 1.2.1 (versionCode 20) — 2026-12-04

Enviada ao teste fechado.

### Alterado
- Cabeçalho: seta ‹, título e menu hambúrguer na mesma linha, com o mesmo
  tamanho (componente `HeaderRow`). A seta aparece em todas as telas de
  Configurações e no detalhe da lista, e volta uma tela, como o voltar do
  Android. O hambúrguer abre Configurações e, dentro delas, volta para Listas.
- "Habilitar compartilhamento" passa a "Ativar compartilhamento" (pt/es).
- Botão **Arquivar** (rodapé da lista concluída) na cor do tema; antes era
  cinza claro e parecia desativado.
- **Herdar itens** e **Buscar itens** viraram um botão só, "Herdar itens de
  outras listas" (D-025): busca no topo + navegação por lista; copia sem preço.
- Anotações ancoradas no topo (o teclado cobria) e com rolagem quando o texto
  não cabe.
- Compartilhar: botão Fechar na cor do tema; ícones de pessoa vetoriais e
  menores, na cor do tema (antes emoji azul), também no card da lista.
- Sobre: sem a frase "Faça suas próprias escolhas", conteúdo mais acima e
  mesmo espaço entre rótulo e conteúdo em "Desenvolvido por" e "Contato".
- Arquivo: subtítulo "Histórico das suas listas".
- Botão "Voltar" sem a seta "←".

### Adicionado
- **Busca no Arquivo de Listas** (D-024): pelo nome da lista ou do item; itens
  mostram em quais listas apareceram, quando e quanto custaram.

## 1.2.0 (versionCode 19) — 2026-12-04

Enviada ao teste fechado. Junta as Fases A e B, que estavam na `main` sem
versão, com o ícone novo e os ajustes abaixo.

### Alterado — Identidade
- **Ícone novo** (D-021): pena que escreve o "S", agora adaptativo (não é
  mais cortado em launchers redondos) e com versão monocromática para o
  Android 13+. Novo `logo/icone-512.png` e novo feature graphic, gerados por
  `scripts/icon/build.py`. O ícone antigo foi para `documentation/archive/logo-antigo/`.

### Adicionado
- **Cor de destaque Grafite**, neutra, para quem não quer o app colorido
  (pedido de testador). Agora são 5 cores.

### Corrigido
- Tela girada deixava o layout um caos: o app agora fica sempre em retrato (D-023).
- Fonte grande do sistema quebrava botões e cabeçalho: o texto do app agora
  cresce até 1,3× e para (`src/components/AppText.tsx`).
- Preço do item aparecia com ponto (`R$ 3.99`) e o total com vírgula: agora
  os dois com vírgula (`R$ 3,99`).
- Build de debug quebrava depois de renomear a pasta (cache do autolinking
  com o caminho antigo).

### Removido
- **iOS**: o app é Android exclusivo (D-019). Saíram a pasta `ios/`, o
  `Gemfile`/CocoaPods, o script `npm run ios`, a dependência
  `@react-native-community/cli-platform-ios` e o código só de iOS.

### Alterado
- Backup fica fora de vez: listas 100% locais (D-020).
- Documentação migrada para o padrão `documentation/` (o `CLAUDE.md`
  antigo está em `documentation/archive/`).
- Pasta local renomeada de `supList/` para `supLista-App/` (o repositório
  no GitHub já se chamava `supLista-App`).

### Adicionado — Fase B (sincronização segura)
- Listas compartilhadas no formato V2 (`sharedListsV2`): itens em mapa,
  edição por patch gravada por campo, sem perda de edição simultânea (D-015).
- Migração automática das listas compartilhadas do formato antigo pelo dono.
- Aviso "Atualize o supLista" quando a versão é menor que a mínima.

### Corrigido / Alterado — Fase A
- O formulário de item não zera mais quando o parceiro edita a lista.
- Total da compra numa barra fixa acima dos itens (D-014).
- Sem botão Excluir no detalhe da lista; 3 botões na cor do tema (D-013).

### Alterado — estrutura
- Ícones em `logo/`, material da loja em `store/` (antes `store-assets/`),
  prints da loja em `store/screenshots/`.
- `.gitignore` com o bloco de segurança da Contest Software.

## 1.1.0 (versionCode 16–18) — 2026-09-10 / 11

- **vc18:** símbolos de depuração nativos (NDK) no AAB.
- **vc17:** target/compile SDK 36.
- **vc16 (lote B):** fim do tipo de lista — "Tarefa" vira unidade (D-005);
  catálogo de itens removido (D-009); arquivamento funcional com a tela
  Arquivo de Listas; concluir com itens abertos pede confirmação.
- Revisão pré-loja: Termos de Uso e site atualizados; versão da tela Sobre
  lida em tempo de execução; regras do Firestore separam `get` de `list` em
  `invites`/`users`; `FlatList` em Listas, itens e Herdar itens (2 níveis).
- Ficha da loja: ícone 512, feature graphic e descrições pt/en/es.

## 1.0.1 (versionCode 15) — 2026-09-10

- Modal "Adicionar item" ancorado no topo (ficava atrás do teclado).
- Teclado recolhe ao abrir o seletor de unidade.
- Renomear pelo título passa a checar nome duplicado.
- Herdar/Buscar itens não lê mais lista compartilhada comigo (D-004).
- 7 toasts de confirmação removidos (só erro/aviso).

## 1.0.0 (versionCode 14) — 2026-09-09

- Primeira versão enviada à Play Store (teste fechado): nome supLista,
  pacote `com.contestsoftware.suplista`, Firebase `supApps`, chave de release própria.
- Compartilhamento só com conta Google (D-008).
- Política de Privacidade trilíngue e site em `docs/` (GitHub Pages).
- Correções da varredura: onboarding travando nos Termos, preço 0,00
  sumindo, ids colidindo, regras do Firestore contra abuso do parceiro,
  strings fora do i18n.
- Painel de dev (Log + Fake user), só em `__DEV__`.
- "Reportar problema" abre as Issues do GitHub.
