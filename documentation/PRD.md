# PRD — supLista

<!--
PRD: O QUE o app faz e POR QUÊ. Stack e implementação em TechSpec.md.
Migrado em 2026-12-02 do CLAUDE.md antigo e do PROJECT.md (documentation/archive/).
-->

## Resumo

Lista de mercado digital com recursos extras. Uma lista mistura compras
(quantidade, unidade, preço) e tarefas (só o nome). Mostra o total do que
já foi pego, guarda listas concluídas no arquivo para reaproveitar e permite
compartilhar uma lista em tempo real com outra pessoa (ex.: o casal fazendo
a mesma compra). O ponto forte do app é a **lista de mercado**.

## Princípios inegociáveis

- Gratuito, sem anúncios, sem compras no app, código aberto (MIT).
- Sem telemetria, sem identificadores de publicidade, sem venda ou repasse de dados.
- **Usar o app não exige conta.** Dá para abrir, criar e usar listas sem
  nenhum login (no onboarding, quem pula o Google só informa um nome). A
  conta Google serve **apenas** para compartilhar listas.
- As listas ficam **no aparelho**, 100% locais, sem backup (D-020). Só vai
  para a nuvem a lista que o usuário escolhe compartilhar.
- O usuário tem controle real de "esquecer": excluir é definitivo, sem
  retenção em lugar nenhum (D-006).

## Público-alvo

- **Principal:** quem faz compras de mercado e quer uma lista simples no celular.
- **Contexto de uso:** no mercado, com uma mão, muitas vezes junto com outra
  pessoa que edita a mesma lista.

## Funcionalidades

### F1 — Listas
- **O que faz:** criar, renomear (tocando no título), concluir/reabrir e
  excluir listas. Etiqueta por lista (7 prontas ou personalizada). Anotações
  em texto livre.
- **Regras de negócio:**
  - Não pode haver duas listas com o **mesmo nome criadas no mesmo dia** (D-001).
  - Lista nova nasce vazia; após salvar, o usuário continua na tela Listas.
  - Concluir com itens abertos pede confirmação ("Concluir mesmo assim?"),
    no botão e no gesto.
  - Excluir lista é **definitivo** e só pelo gesto ← no card (sem botão
    Excluir no detalhe, D-013).
  - A ordem dos cards é estável: concluir não muda a lista de lugar.
- **Critério de aceite:** criar, renomear com nome repetido no mesmo dia
  (bloqueado), concluir com item aberto (pede confirmação), excluir (some de vez).

### F2 — Itens
- **O que faz:** adicionar item com nome, quantidade, unidade e preço
  opcional (unitário ou total). A unidade **Tarefa** transforma o item em
  tarefa: só nome, sem quantidade nem preço (D-005).
- **Regras de negócio:**
  - Item novo entra no topo da lista.
  - **Herdar itens de outras listas** (uma tela só, D-025) copia itens das
    listas do próprio usuário (ativas e arquivadas), com busca e seleção
    múltipla: nome, quantidade e unidade, desmarcado e sem preço. Nunca de
    lista compartilhada **com** o usuário (D-004).
  - Excluir item só pelo gesto ←, com confirmação.
- **Critério de aceite:** item com unidade Tarefa não mostra quantidade nem
  preço; Herdar não lista as listas recebidas de outra pessoa.

### F3 — Total da compra
- **O que faz:** barra fixa acima dos itens com `Total: R$ x,xx`, somando
  só os itens **marcados** com preço. Se algum marcado não tem preço, avisa
  "Existem itens com preço não informado". Preço `0,00` conta.
- **Critério de aceite:** marcar/desmarcar atualiza o total na hora; preço
  faltando nunca impede concluir.

### F4 — Arquivo de listas
- **O que faz:** só lista **concluída** e **própria** pode ser arquivada
  (botão no rodapé do detalhe). Arquivar encerra o compartilhamento (D-003).
  Em Configurações › Arquivo de Listas: gesto → recupera (volta concluída),
  gesto ← exclui definitivamente. O arquivo é **histórico de consulta**
  (D-024): busca pelo nome no topo, com resultado separado em Listas e Itens;
  cada item mostra em quais listas apareceu, quando e quanto custou.

### F5 — Compartilhamento em tempo real
- **O que faz:** conectar com outra pessoa por código de convite (8
  caracteres, uso único) e compartilhar uma lista. Os dois editam ao mesmo
  tempo; a edição de um aparece no outro em tempo real e funciona offline
  (sincroniza quando volta a rede).
- **Regras de negócio:**
  - Compartilhar exige **conta Google** (D-008). O resto do app funciona sem conta.
  - Um usuário pode ter vários parceiros; cada lista tem **um** participante
    por vez (vários participantes = Fase D do Roadmap).
  - Quem recebe é **colaborador**: edita tudo, mas não exclui a lista.
    Pode **Sair** (com confirmação).
  - Só o **dono** exclui a lista ou encerra o compartilhamento. Excluir
    apaga também o documento na nuvem.
  - Desconectar o Google revoga todo compartilhamento e desliga o recurso.
  - Edições simultâneas são mescladas por campo de cada item; só conflita
    quando os dois mudam o mesmo campo do mesmo item (D-015).
- **Critério de aceite:** dois aparelhos editando itens diferentes ao mesmo
  tempo não perdem nenhuma edição.

### F6 — Personalização e idiomas
- Tema claro / escuro / automático e 5 cores de destaque (4 coloridas + grafite, neutra).
- Português, inglês e espanhol.

### F7 — Aviso de versão mínima
- Se a versão instalada for menor que `config/app.minVersionCode`
  (Firestore), o app avisa "Atualize o supLista" com link para a Play Store.

## Fora do Escopo

| Não terá | Até quando | Motivo |
|---|---|---|
| Anúncios, compras no app, telemetria | nunca | Princípio do produto |
| Conta anônima do Firebase para compartilhar | nunca | D-008: compartilhar exige identificar a pessoa pela conta Google (usar o app sem conta continua possível) |
| Catálogo de itens que sobrevive à exclusão das listas | nunca | D-009: o usuário precisa conseguir "esquecer" um item de verdade |
| Tipo de lista (compras × tarefas) | nunca | D-005: Tarefa é uma unidade de item |
| Versão iOS (App Store) | nunca | D-019: Android exclusivo — sem investimento para abrir e manter iOS |
| Notificações, eventos, rotinas | nunca | Removidos na criação do app; não reintroduzir pela metade |
| Backup / exportação / sincronização das próprias listas | nunca (decisão para o lançamento) | D-020: listas 100% locais; reduz trabalho e facilita a entrega. Perder o aparelho perde as listas (aviso nos Termos) |
| Vários participantes por lista | nesta versão | Fase D do Roadmap |

## Monetização e publicação

- **Modelo:** gratuito, sem anúncios nem compras no app.
- **Lojas:** só Google Play. Está no **teste fechado** (versão 1.1.0), que
  não reuniu testadores nem feedback suficientes. Nunca foi para produção.
- **Privacidade:** listas locais; vão para o Firestore só as listas
  compartilhadas, o perfil (nome) e as conexões. Política em
  `docs/privacy.html`, publicada em
  https://rangellira.github.io/supLista-App/privacy.html. Termos de Uso em
  `src/content/termsOfService.ts`.
