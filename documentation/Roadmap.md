# Roadmap — supLista

<!--
Só PRESENTE e FUTURO. Etapa concluída sai daqui e vai para Changelog.md.
Legenda: ⬜ a fazer · 🔧 em andamento · ⏸ bloqueado
Numeração (#) herdada do PROJECT.md (documentation/archive/), para rastrear.
-->

## Estado atual

02/12/2026 — versão **1.1.0 (versionCode 18)** no **teste fechado** da
Play Store, que não reuniu testadores nem feedback (só ~4 pessoas). Nunca
foi para produção. Na `main`, ainda sem versão nova: Fase A (formulário não
zera no sync, total fixo no topo, sem botão Excluir) e Fase B
(sincronização por patch, `sharedListsV2`, aviso de versão mínima).

O Google exige, para cada app de conta pessoal nova, **12 testadores por 14
dias seguidos** no teste fechado antes de liberar a produção. O plano é
testar primeiro um serviço de testadores pago com o PureTuner e, se
funcionar, repetir aqui.

## Próximas etapas

1. ⏸ **Fechar a Fase B (#13)** — **deploy das regras** do Firestore (pede
   confirmação) + teste em 2 aparelhos + subir o `versionCode` (19) e o
   `config/app.minVersionCode`. Estratégia de compatibilidade com versões
   antigas: **A DEFINIR** com o Rangel.
2. ⬜ **Fase C (#14) — Ordenação + modo "Personalizado" (arrastar)**: A→Z,
   Z→A, preço ↑/↓, mais recentes, personalizado. Proposta: o modo é
   preferência do aparelho; a ordem personalizada é dado da lista
   (sincroniza). Gesto longo entra em "reorganizar". (O relato de "item
   novo cai lá embaixo" foi encerrado em 2026-12-02: o item novo já entra
   no topo e a rolagem está ok.) Decisões pendentes:
   preço unitário ou total da linha? itens sem preço/tarefas no fim?
   marcados descem? modo por pessoa ou por lista? Arrastar exige libs novas
   (`react-native-gesture-handler`, `reanimated`, `draggable-flatlist`) —
   pedir antes.
3. ⬜ **Fase D (#15) — Vários participantes por lista**: `memberUids` com
   mais de um, regras, tela de compartilhar com seleção múltipla, mostrar
   participantes. Limite de pessoas: **A DEFINIR** (sugestão: 5). Depende da Fase B.
4. ⬜ **Rotação de tela e acessibilidade (fonte grande)** (branch própria)
   — relatos de 2026-12-02: com a fonte grande do sistema, partes da
   interface quebram; com a tela girada, o layout fica um caos (o app
   aceita paisagem sem layout para ela). Hoje nada limita a escala da
   fonte. A decidir com o Rangel: limite de escala por componente,
   rolagem onde faltar, layout em paisagem ou travar em retrato.
5. ⬜ **Ícone novo (#18)** — adaptativo + monocromático (Android 13+);
   atualizar `logo/icone-512.png` e o feature graphic. Arte = decisão do Rangel.
6. ⬜ **Publicação** — teste fechado com 12+ testadores por 14 dias, ficha
   (categoria, classificação, Data safety), Play App Signing: cadastrar o
   SHA-1/256 da Play no Firebase.

## Pendências fora do código

- Backup da `suplista-release.keystore` e da senha fora do computador
  (ver `seguranca.md` na raiz de Meus Projetos).
- Apagar o projeto Firebase antigo, depois de confirmar que o `supApps`
  está estável em produção.

## Ideias (não priorizadas)

- **Acesso pelo navegador (estilo WhatsApp Web)** — expansão futura citada
  pelo Rangel (2026-12-02); exigiria versão web e, provavelmente, backend/API. **A DEFINIR.**
- **Repensar o arquivamento (#17)** — hoje "mal aproveitado, pouco
  intuitivo". Partir do ponto forte (mercado): histórico de compras, lista
  recorrente, comparar gastos/preços.
- **QR Code da NFC-e (#16)** — ler o cupom para conferir a compra ou
  adicionar itens. O QR aponta para a página da SEFAZ (varia por estado,
  alguns com captcha); nomes abreviados exigem heurística; câmera e lib novas.
- **Unificar Herdar itens e Buscar itens (#8)** numa tela só.
- Total "previsto" (soma de todos os itens com preço) ao lado do total pego.
