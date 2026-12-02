# DataModel — supLista

## Tipos (`src/types/index.ts`)

- **`ShoppingList`** — a única entidade de conteúdo. **Sem campo `type`**
  (D-005). Campos principais: `id`, `name`, `items`, `tag`, `notes?`,
  `isCompleted`/`completedAt`, `isArchived`/`archivedAt`, `createdAt` e, se
  compartilhada, `sharedWithUid` (local) / `isSharedWithMe`.
- **`ListItem`** — nome, quantidade, unidade, `isChecked`, preço opcional
  (`priceType: 'unit' | 'total'`). `unit: 'tarefa'` (`TASK_UNIT`) marca o
  item como tarefa: só nome.
- **IDs:** `nextId()` (`src/utils/id.ts`): timestamp em ms forçado a ser
  estritamente crescente. Não são únicos entre usuários.
- **Dados antigos:** campos podem vir `undefined`; `migrateListSchema`
  (`src/utils/schemaUtils.ts`) roda no `loadLists()` e repara id ausente.

## AsyncStorage (local)

| Chave | Conteúdo |
|---|---|
| `@suplista_lists` | todas as listas (ativas e arquivadas) |
| `@suplista_settings` | `AppSettings` (tema, cor de destaque, idioma, onboarding…) |
| `@suplista_devlog` | log de dev (só `__DEV__`) |
| ~~`@suplista_item_catalog`~~ | catálogo removido (D-009); apagado no início por `purgeLegacyCatalog()` |

Leitura e escrita passam por `src/utils/storage.ts` (exceto o log de dev).
Sem backup: desinstalar ou perder o aparelho perde as listas (aviso nos Termos).

## Firestore (projeto `supApps`, região `southamerica-east1`)

Só existe quando o usuário liga o compartilhamento (conta Google).

| Coleção | Uso |
|---|---|
| `users/{uid}` | perfil (`displayName`) |
| `shares/{id}` | conexão entre dois usuários (bidirecional) |
| `shareRequests/{id}` | pedidos de conexão pendentes |
| `invites/{code}` | códigos de convite (8 caracteres, uso único) |
| `sharedListsV2/{ownerUid}_{listId}` | lista compartilhada (desde a Fase B). `items` é um **mapa** `"i<id>" → item`; participantes em `memberUids: string[]` (máx. 1 por enquanto, garantido no app e nas regras). Conversão: `toSharedDocV2` / `listFromSharedDoc` (`src/utils/listPatch.ts`); a ordem dos itens segue a cópia local, itens desconhecidos vão para o topo |
| `sharedLists/{ownerUid}_{listId}` | **formato antigo** (até vc18: array de itens, último a gravar vence). Versões antigas e novas não se enxergam de propósito. O app novo do dono migra as próprias listas no primeiro snapshot (`migrateLegacySharedList`: grava V2, apaga V1). Só é tocado nessa migração |
| `config/app` | `{ minVersionCode }`: leitura pública, escrita só pelo Console |

- `memberUids` vazio = lista que deixou de ser compartilhada: o listener do
  dono só limpa `sharedWithUid` e nunca aplica o conteúdo (velho) desse doc.
- **Regras** (`firestore.rules`): cada usuário lê/escreve só os próprios
  dados e as listas em que é dono ou membro; campos travados contra abuso do
  parceiro; `get` separado de `list` em `invites` e `users`.
- Ao mudar o que vai para a nuvem, atualizar `docs/privacy.html`.
