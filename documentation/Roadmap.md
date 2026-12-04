# Roadmap — supLista

<!--
Só PRESENTE e FUTURO. Etapa concluída sai daqui e vai para Changelog.md.
Legenda: ⬜ a fazer · 🔧 em andamento · ⏸ bloqueado
Numeração (#) herdada do PROJECT.md (documentation/archive/), para rastrear.
-->

## Estado atual

04/12/2026 — versão **1.2.0 (versionCode 19)** gerada para o **teste
fechado** (a 1.1.0 / vc18 é a que está lá; o teste anterior não reuniu
testadores nem feedback). Nunca foi para produção. A 1.2.0 junta Fases A e
B, ícone novo, tema grafite, trava em retrato e limite da fonte grande (ver
`Changelog.md`).

O Google exige, para cada app de conta pessoal nova, **12 testadores por 14
dias seguidos** no teste fechado antes de liberar a produção. O plano é
testar primeiro um serviço de testadores pago com o PureTuner e, se
funcionar, repetir aqui.

## Próximas etapas

1. 🔧 **Versão 1.2.0 (vc19) no teste fechado** — AAB gerado em 2026-12-04.
   **Falta:** Rangel subir no Console; testar o compartilhamento com os
   testadores (donos abrem primeiro, para migrar); revisar os textos
   (`documentation/TextosDoApp.md`, pt/en/es, e apagar as 293 chaves sem uso
   que sobraram do app de origem). Histórico do plano aprovado em 2026-12-04:
   revisão no aparelho → fonte grande → fechar a Fase B (deploy das regras
   do Firestore + teste com os testadores que compartilham listas, D-022)
   → documento de textos (pt/en/es) → versão, docs, commit e AAB. Feito:
   ícone novo (D-021), trava em retrato (D-023), limite da fonte grande e
   tema grafite.
   **Regras do Firestore publicadas em 2026-12-04** (projeto `supapps-bff09`).
   Efeito visto no aparelho do Rangel: as listas que **outros** compartilharam
   com ele (formato V1) sumiram da versão nova; voltam quando o dono abrir a
   1.2.0, que migra para o V2. SHA da chave em uso na Play (SHA-1
   `29:FA:6E…:CF:E0`, SHA-256 `9C:AA:F2…:06:5A`) **não estava** no Firebase:
   cadastrado em 2026-12-04 (agora são 4 SHA-1 e 4 SHA-256). Falta:
   depois que todos atualizarem, criar/editar `config/app.minVersionCode = 19`
   no Console. Atenção: a 1.1.0 **não tem** o aviso de versão mínima (veio na
   Fase B); quem está nela precisa ser avisado pelo Rangel para atualizar. O
   `minVersionCode` só vale daqui para a frente.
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
4. ⬜ **Publicação** — teste fechado com 12+ testadores por 14 dias, ficha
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
