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

## D-021 — Ícone novo: pena que escreve o "S"

- **Data:** 2026-12-04
- **Status:** ✅ Vigente
- **Decisão:** o ícone passa a ser uma pena laranja, com contorno branco,
  cuja ponta desenha um "S" (de supLista), sobre o roxo do app. Arte
  escolhida pelo Rangel entre três versões geradas por IA (as outras estão
  em `documentation/archive/logo-estudos/`). O ícone vira adaptativo e
  ganha versão monocromática.
- **Alternativas consideradas:** manter a folha com checks (não era
  adaptativo e tinha cara de ícone genérico de tarefas); a mesma pena sobre
  fundo branco.
- **Motivo:** identidade própria e ícone que não é cortado nos launchers
  redondos.
- **Consequências:** a arte é raster (JPEG); se um dia precisar de vetor,
  redesenhar a pena em SVG e trocar a fonte do script.

## D-022 — Versões antigas: todos atualizam, sem convivência

- **Data:** 2026-12-04
- **Status:** ✅ Vigente
- **Decisão:** a 1.2.0 (vc19) vai para todos os testadores e, logo depois,
  `config/app.minVersionCode` sobe para 19: quem ficar na 1.1.0 vê o aviso
  "Atualize o supLista". Não há período de convivência entre o formato
  antigo (`sharedLists`) e o novo (`sharedListsV2`). O teste da Fase B é
  feito com os testadores que já compartilham listas.
- **Alternativas consideradas:** manter as duas versões funcionando juntas
  por um tempo (exigiria gravar nos dois formatos).
- **Motivo:** o app nunca foi para produção e o teste fechado tem poucas
  pessoas; o Rangel avisa os testadores. Perder listas compartilhadas
  antigas é aceitável.
- **Consequências:** o dono que atualizar tem as próprias listas
  compartilhadas migradas para o V2 automaticamente
  (`migrateLegacySharedList`); o parceiro só volta a vê-las depois de
  atualizar também. Listas locais não são afetadas.

## D-023 — App travado em retrato

- **Data:** 2026-12-04
- **Status:** ✅ Vigente
- **Decisão:** `android:screenOrientation="portrait"` na `MainActivity`.
- **Alternativas consideradas:** layout próprio para paisagem.
- **Motivo:** com a tela girada o layout virava um caos (relato de
  2026-12-02); lista de mercado se usa em pé. Mesma solução do PureTuner.
- **Consequências:** layout em paisagem só se um dia valer a pena.

## D-024 — Arquivo de Listas é histórico de consulta

- **Data:** 2026-12-04
- **Status:** ✅ Vigente
- **Decisão:** o Arquivo é um histórico. Os cards não abrem; os únicos gestos
  continuam sendo recuperar a lista inteira (→) e excluir (←). No topo há uma
  busca **só pelo nome** (sem acento/maiúscula), com resultado em duas
  seções separadas: **Listas** (nome da lista) e **Itens** (agrupados pelo
  nome; cada linha = lista · data da compra · quantidade · valor pago). As
  linhas de item são só informação, sem toque nem gesto. Busca só nas listas
  arquivadas. Data da compra = `completedAt` (senão `archivedAt`).
- **Alternativas consideradas:** abrir a lista arquivada em modo leitura com
  "Usar de novo"; buscar também por unidade ou preço.
- **Motivo:** o Rangel quer o arquivo "como um arquivo mesmo": consultar
  quando e quanto pagou, sem interação que confunda. Unidade e preço não têm
  utilidade como termo de busca.
- **Consequências:** fecha a ideia #17 na parte de histórico; comparar
  gastos/preços continua como ideia futura. Lógica em `src/utils/itemHistory.ts`.

## D-025 — Herdar itens e Buscar itens viram uma tela só

- **Data:** 2026-12-04
- **Status:** ✅ Vigente
- **Decisão:** no Adicionar item há um único botão, **"Herdar itens de outras
  listas"**. A tela tem busca no topo: vazia = escolher uma lista e marcar
  itens; com texto = itens de todas as listas, um por nome+unidade (o mais
  recente, com "lista · data" e a marca "arquivada"). Fonte: listas **ativas
  e arquivadas** do próprio usuário, exceto a atual e as recebidas (D-004).
  Copia nome, quantidade e unidade, desmarcado e **sem preço**.
- **Alternativas consideradas:** manter os dois botões; herdar só do
  arquivo; copiar o preço como referência.
- **Motivo:** as duas telas faziam a mesma coisa (copiar itens) e dividiam o
  espaço do modal. Só arquivo obrigaria a arquivar para reaproveitar. Preço
  velho distorceria o total da compra; o preço antigo fica consultável no
  Arquivo (D-024).
- **Consequências:** fecha a ideia #8. Marcar o mesmo item pela busca e pela
  lista conta uma vez só.
