# StyleGuide — supLista

## Tema

- Tudo em `src/styles/theme.ts` (`colors` + `globalStyles`), servido pelo
  `ThemeContext`. Componentes usam `useTheme()`; **nunca cor literal**.
- **Claro / escuro / automático** (automático segue o sistema).
- **Cor de destaque**, independente do claro/escuro. Cada uma tem variante
  para fundo escuro e claro (`applyAccent`). Guardada em `AppSettings.accentColor`.

| Destaque | Escuro (`primary` / `primaryLight`) | Claro |
|---|---|---|
| `roxo` (padrão) | `#6c7ce7` / `#8b9cf7` | `#5a6fd6` / `#7b8ef5` |
| `vermelho` (terracota) | `#d97757` / `#e59980` | `#c2603f` / `#d97757` |
| `azul` (ardósia) | `#3d6690` / `#5c85ad` | `#2f5273` / `#3d6690` |
| `verde` (água) | `#3aa8a0` / `#5fc4bc` | `#2b8078` / `#3aa8a0` |

- Seletor: dentro do card "Tema" em Configurações › Preferências, 4 círculos
  com ✓ no escolhido.

## Componentes e padrões

- **Cabeçalho:** só título e subtítulo centralizados. Exceções permitidas,
  ambas em posição absoluta: o menu hambúrguer (direita, alinhado a
  `HEADER_TOP_PADDING`) e o `RESET` de `__DEV__` (esquerda).
- **Card de lista:** uma linha, sem expandir. Concluída = opacidade menor e
  texto riscado (sem mudar de lugar).
- **Botões do detalhe:** `actionBarRow`/`actionBarBtn`, todos na cor do tema
  (`gridBtnPrimary`), porque as 3 ações são reversíveis.
- **Preço do item:** `R$ x,xx` em verde (`priceText`). Sem preço, não mostra nada.
- **Etiquetas (`TagPicker`):** 7 prontas (Trabalho, Pessoal, Saúde, Família,
  Financeiro, Estudos, Lazer) + "Personalizar", em grade 4×2, com campo de texto.
- **Modal pequeno** (`modalOverlay`/`modalContent`): só para formulários
  curtos (criar lista, adicionar item, anotações). Conteúdo longo = tela cheia.
- **Toast:** só para erro/aviso (os de confirmação foram removidos por ruído).
- **Gesto de card:** depois que o card sai (|dx| > 80), voltar `translateX`
  com `Animated.timing(..., {toValue: 0, duration: 100})`, nunca `setValue(0)`.

## Identidade

- **Ícone:** `logo/icone-fonte.png` (original) e `logo/icone-512.png` (loja).
  O ícone atual é quadrado e **não é adaptativo** (não existe
  `res/mipmap-anydpi-v26/`): em launchers redondos as pontas são cortadas.
  Ícone novo está no Roadmap (ideia #18); a arte é decisão do Rangel.
- **Loja:** `store/feature-graphic.png` (1024×500, gradiente no roxo
  `#6c7ce7`), descrições em `store/descricoes-playstore.md`, prints em
  `store/screenshots/` (um por cor de destaque).
- **Tipografia:** fonte do sistema. Escala tipográfica formal: **A DEFINIR**.
