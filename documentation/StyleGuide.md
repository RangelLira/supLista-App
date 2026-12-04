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
| `grafite` (neutro) | `#6b7280` / `#9ca3af` | `#4b5563` / `#6b7280` |

- Seletor: dentro do card "Tema" em Configurações › Preferências (e no
  onboarding), 5 círculos com ✓ no escolhido.
- **Grafite** existe para quem não quer o app colorido (pedido de testador,
  2026-12-04). Branco sobre os dois tons passa de 4,5:1.

## Tamanho do texto

- O texto acompanha a fonte do sistema até **1,3×** (`MAX_FONT_SCALE` em
  `src/components/AppText.tsx`) e para aí: acima disso botões e cabeçalho
  quebravam. Testado no aparelho com a fonte do sistema no máximo (2,0×).

## Componentes e padrões

- **Cabeçalho:** título e subtítulo centralizados. A linha do título é o
  `HeaderRow` (`src/components/HeaderRow.tsx`): seta ‹ à esquerda, título no
  meio, hambúrguer à direita, os três centrados na altura do título. Seta e
  hambúrguer têm o mesmo tamanho (22) e o mesmo traço (2,5), e as laterais têm
  largura fixa para o título não sair do centro. Nunca posicionar esses botões
  com `position: 'absolute'`. Única exceção: o `RESET` de `__DEV__`.
- **Pessoa / compartilhamento:** `PersonIcon` (vetor, na cor do tema), nunca os
  emojis 👤/👥 (cor fixa azul). Uma pessoa nas conexões; `pair` no card da lista.
- **Modal com texto longo** (Adicionar item, Anotações): ancorado no topo
  (`paddingTop: HEADER_TOP_PADDING + 8`), senão o teclado cobre; campo com
  altura máxima e rolagem própria.
- **Botões de fechar/confirmar de modal:** `buttonPrimary` (cor do tema).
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

- **Ícone (D-021):** pena laranja com contorno branco cuja ponta desenha um
  "S", sobre fundo roxo liso `#687AE2`. Arte em `logo/icone-fonte.jpeg`
  (1024², gerada por IA). Tudo é gerado por `python scripts/icon/build.py`
  (requer Pillow): ícone **adaptativo** (`mipmap-anydpi-v26`, camadas
  `ic_launcher_foreground`/`_monochrome` em PNG por densidade, fundo em
  `values/ic_launcher_background.xml`), ícone antigo quadrado e redondo,
  `logo/icone-512.png` e `store/feature-graphic.png`. **Nunca editar esses
  arquivos à mão**: trocar a arte ou os parâmetros do script e regenerar.
  - Desenho dentro de um círculo de raio 30dp (zona segura: 33dp de 108dp).
  - Monocromático (Android 13+): só o traço laranja da pena e do "S"; a
    silhueta inteira virava mancha.
  - Cores da arte: roxo `#687AE2`, laranja `#FE5D03`→`#D54D03`, branco.
  - Ícone antigo (folha com checks) e estudos da arte em `documentation/archive/`.
- **Loja:** `store/feature-graphic.png` (1024×500, fundo roxo liso, ícone à
  esquerda, "supLista" + "Listas de compras e tarefas sem anúncios" em Segoe
  UI), descrições em `store/descricoes-playstore.md`, prints em
  `store/screenshots/` (um por cor de destaque).
- **Tipografia:** fonte do sistema. Escala tipográfica formal: **A DEFINIR**.
