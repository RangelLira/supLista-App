# Decisions — supLista

<!--
Registro de decisões (ADR leve). Nunca apague uma decisão: se mudar, marque
como Revertida/Substituída e crie uma nova apontando para ela.
Status: ✅ Vigente · ↩️ Revertida · 🔁 Substituída por D-xxx
D-001 a D-018 migradas em 2026-12-02 do PROJECT.md e do CLAUDE.md antigo
(documentation/archive/); as datas são as da decisão original.
-->

## D-001 — Nome repetido: bloqueia mesmo nome no mesmo dia

- **Data:** 2026-09
- **Status:** ✅ Vigente
- **Decisão:** a regra anti-duplicata é **nome + dia de criação**, não só o nome.
- **Motivo:** Rangel: força o usuário a ser específico e evita compartilhar
  a lista errada quando há nomes genéricos repetidos ("Mercado").

## D-002 — Arquivar só lista concluída e própria

- **Data:** 2026-09-10
- **Status:** ✅ Vigente
- **Decisão:** só lista **concluída** e do **próprio** usuário pode ser
  arquivada; o botão ocupa o lugar de "Adicionar item" no rodapé.
- **Motivo:** simplicidade da regra; espaço já existente no rodapé.

## D-003 — Arquivar encerra o compartilhamento

- **Data:** 2026-09-10
- **Status:** ✅ Vigente
- **Decisão:** arquivar uma lista compartilhada encerra o compartilhamento.
- **Motivo:** não faz sentido o convidado ver ativa uma lista que o dono guardou.

## D-004 — Herdar/Buscar itens nunca leem lista compartilhada comigo

- **Data:** 2026-09-10
- **Status:** ✅ Vigente
- **Decisão:** Herdar itens e Buscar itens só leem as listas do próprio usuário.
- **Motivo:** segurança: evita clonar a lista do parceiro num toque.

## D-005 — "Tarefa" é uma unidade, não um tipo de lista

- **Data:** 2026-09-10
- **Status:** ✅ Vigente
- **Decisão:** fim dos tipos `compras` × `tarefas`. Uma lista mistura os
  dois; item com unidade Tarefa mostra só o nome.
- **Alternativas consideradas:** dois modelos de lista (descartado).
- **Motivo:** Rangel: mais simples.

## D-006 — Excluir é permanente e sem retenção

- **Data:** 2026-09-10
- **Status:** ✅ Vigente
- **Decisão:** excluir lista ou item apaga de vez, sem guardar em lugar nenhum.
- **Motivo:** Rangel: o usuário precisa de controle real sobre "esquecer"
  um dado. O arquivamento existe como alternativa para guardar.

## D-007 — IDs só por `nextId()`

- **Data:** 2026-09-10
- **Status:** ✅ Vigente
- **Decisão:** ids de lista e item vêm de `nextId()` (timestamp estritamente crescente).
- **Motivo:** colisão real observada com `Date.now()` em testes de carga.

## D-008 — Compartilhar exige conta Google (sem login anônimo)

- **Data:** 2026-09-06
- **Status:** ✅ Vigente
- **Decisão:** removido o login anônimo. Ligar o compartilhamento exige
  Google; desconectar revoga tudo.
- **Motivo:** o onboarding prometia "compartilhamento requer conta Google",
  mas o código deixava compartilhar anonimamente. O Rangel escolheu alinhar
  o código à promessa.
- **Esclarecimento (2026-12-02):** "login anônimo" era a conta anônima
  invisível que o Firebase criava para compartilhar. **Usar o app sem conta
  nunca deixou de funcionar:** listas locais não exigem login; quem pula o
  Google no onboarding informa só um nome.

## D-009 — Catálogo de itens removido

- **Data:** 2026-09-11
- **Status:** ↩️ Revertida (o catálogo durou um dia)
- **Decisão:** o catálogo universal de itens (`CatalogItem`,
  `@suplista_item_catalog`) foi removido. Herdar/Buscar leem direto das listas.
- **Motivo:** o catálogo sobrevivia à exclusão das listas; o usuário não
  conseguia "esquecer" um item. **Não reintroduzir.** Sugestão de
  preço/unidade, se pedida, é funcionalidade nova.

## D-010 — "Herdar lista anterior" sai de Criar Lista

- **Data:** 2026-09-10
- **Status:** ✅ Vigente
- **Decisão:** lista nova nasce vazia; herdar passou para dentro de
  Adicionar item (Herdar itens / Buscar itens).
- **Motivo:** mais granular: não precisa herdar a lista toda.

## D-011 — Preço dentro do Adicionar item

- **Data:** 2026-09-10
- **Status:** ✅ Vigente
- **Decisão:** fim do `AddPriceModal`; preço é campo do `AddItemModal`.

## D-012 — Persistência num único efeito

- **Data:** 2026-09-10
- **Status:** ✅ Vigente
- **Decisão:** `lists` é gravado só por `useEffect(() => saveLists(lists), [lists])`.
- **Motivo:** updater de `setState` precisa ser puro (o React pode reexecutá-lo).

## D-013 — Sem botão Excluir no detalhe da lista

- **Data:** 2026-10-20
- **Status:** ✅ Vigente
- **Decisão:** a tela de detalhe tem 3 botões na cor do tema: Anotações |
  Compartilhar (ou Sair) | Concluir/Reabrir. Excluir item = gesto ← (com
  confirmação). Excluir lista = gesto ← no card. "Sair" mantém confirmação.
- **Alternativas consideradas:** "Remover marcados" e toast "Desfazer"
  (descartados).
- **Motivo:** duas vezes um testador marcou itens e tocou Excluir achando
  que apagaria os marcados — apagou a lista inteira (ninguém lê o alerta).

## D-014 — Total fixo acima dos itens

- **Data:** 2026-10-21
- **Status:** ✅ Vigente
- **Decisão:** o total sai do rodapé da lista (rolava para fora) e vai para
  uma barra fixa entre os botões e os itens; lado direito reservado para a ordenação.

## D-015 — Sincronização por patch e por campo (`sharedListsV2`)

- **Data:** 2026-10-21 (commit em 2026-11-16)
- **Status:** ✅ Vigente
- **Decisão:** no documento compartilhado, `items` vira mapa por id e cada
  edição é gravada por campo, na hora, sem debounce. Coleção nova
  `sharedListsV2`; o dono migra as listas do formato antigo. Aviso de
  versão mínima por `config/app.minVersionCode`.
- **Alternativas consideradas:** manter o documento inteiro com debounce
  (perdia edições em silêncio).
- **Motivo:** com "último a gravar vence", um snapshot que chegava na janela
  do debounce apagava a edição local ainda não enviada.
- **Consequências:** versões antigas e novas não se enxergam; exige deploy
  das regras e coordenação de atualização com os testadores.

## D-016 — Navegação por menu hambúrguer, sem barra de abas

- **Data:** 2026-09
- **Status:** ✅ Vigente
- **Decisão:** uma tela principal (Listas); Configurações pelo hambúrguer,
  presente em todas as telas, ligado a um único toggle no `App.tsx`.

## D-017 — Sem backup, notificações, eventos e rotinas

- **Data:** 2026-09-04
- **Status:** ✅ Vigente (backup confirmado fora em D-020)
- **Decisão:** essas funções vieram do app de origem e foram removidas por
  inteiro, junto com `react-native-fs` e `@notifee/react-native`.
- **Consequências:** não reintroduzir pela metade sem decisão de produto.

## D-018 — Sem menção ao app de origem

- **Data:** 2026-11-16
- **Status:** ✅ Vigente
- **Decisão:** o supLista é um projeto independente. O app de onde ele saiu
  não é citado no código nem nos docs.

## D-019 — Android exclusivo, definitivo

- **Data:** 2026-12-02
- **Status:** ✅ Vigente
- **Decisão:** o supLista é **só Android** (Google Play). Não haverá versão
  iOS. Saíram do repositório a pasta `ios/`, `Gemfile`/`.bundle`
  (CocoaPods), o script `npm run ios`, a dependência
  `@react-native-community/cli-platform-ios` e o código só de iOS (sombra
  do Toast, altura da barra de status do iPhone).
- **Motivo:** decisão do Rangel para os 4 apps do portfólio: iOS é caro
  (Mac, conta da Apple, aparelhos) e não há investimento para abrir nem
  manter o desenvolvimento.

## D-020 — Listas 100% locais, sem backup

- **Data:** 2026-12-02
- **Status:** ✅ Vigente
- **Decisão:** o supLista é lançado com as listas **100% locais**. Não haverá
  backup, exportação nem sincronização das próprias listas entre aparelhos.
  A única coisa que vai para a nuvem é a lista compartilhada (D-015).
- **Alternativas consideradas:** backup na conta Google ou exportar arquivo
  (era ideia futura, #9 do PROJECT.md).
- **Motivo:** decisão do Rangel: reduz trabalho e facilita a entrega dos 4
  apps do portfólio, que não têm financiamento.
- **Consequências:** perder ou trocar de aparelho perde as listas (já
  avisado nos Termos de Uso).
