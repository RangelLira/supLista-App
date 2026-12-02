# UserFlow — supLista

## Mapa de telas

```
Onboarding (1ª abertura)
  idioma/tema → Google → (perfil manual | compartilhamento) → Termos
        │
        ▼
Listas (tela principal) ──☰──► Configurações
  │                              ├─ Perfil
  └─ toque no card               ├─ Preferências (tema, cor de destaque, idioma)
     ▼                           ├─ Compartilhamento (Google, parceiros, convites)
  Detalhe da lista               ├─ Arquivo de Listas
     ├─ Adicionar item           └─ Sobre (versão, Termos de Uso)
     │    ├─ Herdar itens
     │    └─ Buscar itens
     ├─ Anotações
     └─ Compartilhar / Sair
```

## Navegação

- **Manual**, sem biblioteca: `App.tsx` guarda `activeScreen`
  (`'listas' | 'config' | 'arquivo'`) e uma pilha `screenHistory`.
- **Sem barra de abas.** O app tem uma tela principal (Listas); o acesso a
  Configurações é o **menu hambúrguer** (3 barras, canto superior direito)
  presente em **todas** as telas. Do lado Listas ele abre Configurações
  (`openSettings`); do lado Configurações ele volta (`closeSettings`). Tela
  nova deve ligar o cabeçalho do mesmo jeito.
- **Configurações** tem uma pilha interna (`subScreen`: `perfil`,
  `preferencias`, `compartilhamento`, `sobre`), cada uma com seu
  `BackHandler`.
- **Botão voltar do Android** fecha modais (`onRequestClose`) e desempilha telas.

## Jornadas

### Listas
- Card de uma linha, sem expandir. **Toque** abre o detalhe. **Gesto →**
  conclui/reabre. **Gesto ←** exclui (definitivo).
- Primeira abertura da sessão: cabeçalho cai do topo, barra de progresso
  anima e a saudação entra pela direita. Nas próximas montagens da mesma
  sessão, aparece direto. (`RESET` no cabeçalho, só em `__DEV__`, repete a animação.)

### Detalhe da lista
- Cabeçalho: nome (toque para renomear) e subtítulo `Compras • 3/10`.
- Logo abaixo da barra de progresso, **3 botões** na cor do tema:
  **Anotações | Compartilhar** (ou **Sair**, se a lista é de outra pessoa)
  **| Concluir/Reabrir**. Não há botão Excluir (D-013) nem Editar.
- Barra fixa com o **Total** (lado direito reservado para o futuro botão de ordenação).
- Itens: toque no preço abre a edição; **gesto ←** exclui o item (com confirmação).
- Rodapé: **Adicionar item**; em lista concluída e própria, **Arquivar** no lugar.

### Adicionar item
- Modal **ancorado no topo** (não centralizado, senão fica atrás do teclado):
  nome, quantidade, unidade, preço. Com unidade Tarefa, somem quantidade e preço.
- **Herdar itens**: tela cheia em 2 níveis (listas → itens de uma lista),
  seleção múltipla entre listas. **Buscar itens**: busca livre, até 80 resultados.

### Compartilhar
- Requer Google conectado; sem ele, Compartilhamento mostra o aviso
  "conecte sua conta Google" no lugar do botão.
- Conexão por código de convite → pedido → parceiro aceito. Depois, no
  detalhe da lista, Compartilhar escolhe o parceiro.

### Arquivo de Listas
- Cards que não abrem. **Gesto →** recupera (volta para Listas como
  concluída). **Gesto ←** exclui definitivamente.

### Termos de Uso
- Tela cheia condicional dentro de Sobre (não `<Modal>`), com rolagem e
  botão fixo embaixo.
