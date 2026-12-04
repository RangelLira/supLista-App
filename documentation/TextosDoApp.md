# Textos do app — supLista 1.2.1 (para revisão)

Levantado do dicionário (`src/contexts/LanguageContext.tsx`) em 2026-12-04.
Cada linha mostra a chave e o texto em português, inglês e espanhol.
Entre chaves `{ }` = parte que muda conforme a tela (nome, número…).

As chaves **sem uso no código** (sobra do app de origem: eventos, agenda,
rotinas…) estão no fim, separadas: o usuário não vê. Dá para apagar depois.
Marque o que quiser mudar; aplicamos tudo de uma vez nas 3 línguas.
Para regerar: o script está descrito no `CLAUDE.md` (TextosDoApp.md).

## common

| Chave | Português | English | Español |
|---|---|---|---|
| `save` | Salvar | Save | Guardar |
| `cancel` | Cancelar | Cancel | Cancelar |
| `delete` | Excluir | Delete | Eliminar |
| `back` | Voltar | Back | Volver |
| `share` | Compartilhar | Share | Compartir |
| `complete` | Concluir | Complete | Completar |
| `reopen` | Reabrir | Reopen | Reabrir |
| `notes` | Anotações | Notes | Anotaciones |
| `notesPlaceholder` | Escreva uma anotação... | Write a note... | Escribe una anotación... |
| `exit` | Sair | Leave | Salir |
| `unshare` | Descompartilhar | Unshare | Dejar de compartir |
| `error` | Erro | Error | Error |

## home

| Chave | Português | English | Español |
|---|---|---|---|
| `greetingHello` | Olá {name}, | Hello {name}, | ¡Hola {name}, |

## lists

| Chave | Português | English | Español |
|---|---|---|---|
| `title` | supLista | supLista | supLista |
| `createBtn` | Criar nova lista | Create new list | Crear nueva lista |
| `sectionOpen` | MEU PROGRESSO: | MY PROGRESS: | MI PROGRESO: |
| `createTitle` | Criar Lista | Create List | Crear Lista |
| `createSubtitle` | Preencha os detalhes da lista | Fill in the list details | Completa los detalles de la lista |
| `fieldTitle` | Título | Title | Título |
| `tagLabel` | Tag | Tag | Etiqueta |
| `itemsSection` | ITENS | ITEMS | ARTÍCULOS |
| `nameLabel` | Nome da Lista * | List Name * | Nombre de la Lista * |
| `placeholderShopping` | Ex: Mercado, Padaria... | e.g.: Supermarket, Bakery... | Ej: Supermercado, Panadería... |
| `addItem` | Adicionar item | Add item | Agregar artículo |
| `archiveBtn` | Arquivar Lista | Archive List | Archivar Lista |
| `headerCount` | {a} / {b} {b === 1 ? 'item' : 'itens'} | {a} / {b} {b === 1 ? 'item' : 'items'} | {a} / {b} {b === 1 ? 'artículo' : 'artículos'} |
| `noItems` | Nenhum item ainda. ↵ Toque em "Adicionar item" abaixo. | No items yet. ↵ Tap "Add item" below. | Sin artículos aún. ↵ Toca "Agregar artículo" abajo. |
| `greetingSubtitle` | Estas são suas listas: | Here are your lists: | Estas son tus listas: |
| `emptySubtitle` | Nenhuma lista ainda. | No lists yet. | Sin listas aún. |
| `allDoneTitle` | Tudo certo! | All clear! | ¡Todo en orden! |
| `allDoneSubtitle` | Nenhuma lista em aberto | No open lists | Sin listas abiertas |

## shoppingItem

| Chave | Português | English | Español |
|---|---|---|---|
| `placeholderShopping` | Ex: Arroz, Feijão... | e.g.: Rice, Beans... | Ej: Arroz, Frijoles... |
| `qtyLabel` | Qtd: | Qty: | Cant: |
| `unitLabel` | Unidade: | Unit: | Unidad: |
| `unitPickerTitle` | Selecionar Unidade | Select Unit | Seleccionar Unidad |
| `errorRequired` | Nome do item é obrigatório | Item name is required | El nombre del artículo es obligatorio |
| `priceErrorRequired` | Digite um preço válido | Enter a valid price | Ingresa un precio válido |
| `priceLabel` | Preço (R$): | Price: | Precio: |
| `addToList` | Adicionar item na lista: | Add item to the list: | Agregar artículo a la lista: |
| `pricePerUnit` | Por unidade | Per unit | Por unidad |
| `priceTotal` | Preço total | Total price | Precio total |

## calc

| Chave | Português | English | Español |
|---|---|---|---|
| `total` | Total | Total | Total |
| `missingPrice` | * Existem itens com preço não informado. | * Some items have no price entered. | * Hay artículos sin precio ingresado. |

## inheritItems

| Chave | Português | English | Español |
|---|---|---|---|
| `button` | Herdar itens de outras listas | Inherit items from other lists | Heredar artículos de otras listas |
| `title` | Herdar itens | Inherit items | Heredar artículos |
| `searchPlaceholder` | Buscar item em todas as listas... | Search item in all lists... | Buscar artículo en todas las listas... |
| `browseTitle` | Ou escolha uma lista | Or pick a list | O elige una lista |
| `selectAll` | Selecionar todos | Select all | Seleccionar todos |
| `add` | Adicionar {n} {n === 1 ? 'item' : 'itens'} | Add {n} {n === 1 ? 'item' : 'items'} | Agregar {n} {n === 1 ? 'artículo' : 'artículos'} |
| `empty` | Nenhuma outra lista sua com itens. | No other list of yours has items. | Ninguna otra lista tuya tiene artículos. |
| `noResults` | Nenhum item encontrado. | No items found. | No se encontraron artículos. |
| `alreadyInList` | já na lista | in list | en la lista |
| `archivedTag` | arquivada | archived | archivada |
| `lastIn` | {list} · {date} | {list} · {date} | {list} · {date} |
| `itemCount` | {n} {n === 1 ? 'item' : 'itens'} | {n} {n === 1 ? 'item' : 'items'} | {n} {n === 1 ? 'artículo' : 'artículos'} |

## archive

| Chave | Português | English | Español |
|---|---|---|---|
| `title` | Arquivo de Listas | List Archive | Archivo de Listas |
| `subtitle` | Histórico das suas listas | History of your lists | Historial de tus listas |
| `empty` | Nenhuma lista arquivada | No archived lists | Ninguna lista archivada |
| `emptyHint` | Conclua uma lista e toque em Arquivar para guardá-la aqui. | Complete a list and tap Archive to keep it here. | Completa una lista y toca Archivar para guardarla aquí. |
| `swipeHint` | Deslize → para recuperar · deslize ← para excluir de vez | Swipe → to recover · swipe ← to delete for good | Desliza → para recuperar · desliza ← para eliminar definitivamente |
| `searchPlaceholder` | Buscar lista ou item... | Search list or item... | Buscar lista o artículo... |
| `sectionLists` | Listas ({n}) | Lists ({n}) | Listas ({n}) |
| `sectionItems` | Itens ({n}) | Items ({n}) | Artículos ({n}) |
| `noResults` | Nada encontrado no arquivo. | Nothing found in the archive. | No se encontró nada en el archivo. |
| `noPrice` | sem preço | no price | sin precio |
| `itemCount` | {n} {n === 1 ? 'item' : 'itens'} | {n} {n === 1 ? 'item' : 'items'} | {n} {n === 1 ? 'artículo' : 'artículos'} |
| `archivedOn` | arquivada em {d} | archived on {d} | archivada el {d} |
| `deleteTitle` | Excluir definitivamente? | Delete permanently? | ¿Eliminar definitivamente? |
| `deleteMsg` | "{name}" e todos os seus itens serão apagados para sempre. | "{name}" and all its items will be erased forever. | "{name}" y todos sus artículos se borrarán para siempre. |

## units

| Chave | Português | English | Español |
|---|---|---|---|
| `tarefa` | Tarefa | Task | Tarea |
| `unidade` | Unidade | Unit | Unidad |
| `kg` | Kg | Kg | Kg |
| `g` | g | g | g |
| `litros` | Litros | Liters | Litros |
| `ml` | ml | ml | ml |
| `mt` | mt | mt | mt |
| `cm` | cm | cm | cm |
| `porção` | Porção | Portion | Porción |
| `pedaço` | Pedaço | Piece | Pieza |

## tags

| Chave | Português | English | Español |
|---|---|---|---|
| `Trabalho` | Trabalho | Work | Trabajo |
| `Pessoal` | Pessoal | Personal | Personal |
| `Saúde` | Saúde | Health | Salud |
| `Família` | Família | Family | Familia |
| `Financeiro` | Financeiro | Financial | Financiero |
| `Estudos` | Estudos | Studies | Estudios |
| `Lazer` | Lazer | Leisure | Ocio |
| `Geral` | Geral | General | General |
| `Personalizar` | Personalizar | Customize | Personalizar |
| `customTagPlaceholder` | Digite sua tag... | Type your tag... | Escribe tu etiqueta... |

## settings

| Chave | Português | English | Español |
|---|---|---|---|
| `title` | Configurações | Settings | Configuración |
| `subtitle` | Seus ajustes e preferências | Your settings and preferences | Tus ajustes y preferencias |
| `menuProfile` | Meu Perfil | My Profile | Mi Perfil |
| `menuProfileSubtitle` | Nome e conta | Name and account | Nombre y cuenta |
| `menuOptions` | Preferências | Preferences | Preferencias |
| `menuOptionsSubtitle` | Tema e idioma | Theme and language | Tema e idioma |
| `menuArchive` | Arquivo de Listas | List Archive | Archivo de Listas |
| `menuArchiveSubtitle` | Histórico das suas listas | History of your lists | Historial de tus listas |
| `menuShare` | Compartilhamento | Sharing | Compartir |
| `menuShareSubtitle` | Ativar, gerar e administrar compartilhamentos | Enable, generate and manage sharing | Activar, generar y administrar compartidos |
| `menuAbout` | Sobre | About | Acerca de |
| `menuAboutSubtitle` | Informações do app e desenvolvimento | App info and development | Información del app y desarrollo |
| `aboutContactTitle` | Contato | Contact | Contacto |
| `aboutSiteLabel` | Site oficial | Official website | Sitio oficial |
| `aboutReportIssue` | Reportar problema (GitHub) | Report an issue (GitHub) | Reportar un problema (GitHub) |
| `aboutVersion` | Versão {v} | Version {v} | Versión {v} |
| `aboutDevelopedBy` | Desenvolvido por | Developed by | Desarrollado por |
| `aboutViewTerms` | Ver termos de uso | View terms of use | Ver términos de uso |
| `aboutRights` | © 2026 supLista. Todos os direitos reservados. | © 2026 supLista. All rights reserved. | © 2026 supLista. Todos los derechos reservados. |
| `termsCloseBtn` | Fechar | Close | Cerrar |
| `profileNameLabel` | Seu nome | Your name | Tu nombre |
| `profileNamePlaceholder` | Como gostaria de ser chamado? | What would you like to be called? | ¿Cómo te gustaría que te llamaran? |
| `profileNameSave` | Salvar | Save | Guardar |
| `profileNameSaved` | Nome atualizado | Name updated | Nombre actualizado |
| `profileNamePropagateError` | Nome salvo neste aparelho, mas não foi possível atualizar nas suas conexões. Verifique a internet e tente de novo. | Name saved on this device, but it could not be updated in your connections. Check your internet and try again. | Nombre guardado en este dispositivo, pero no se pudo actualizar en tus conexiones. Revisa tu internet e inténtalo de nuevo. |
| `profileAccountLabel` | Conta Google | Google Account | Cuenta Google |
| `profileGoogleConnect` | Conectar com Google | Connect with Google | Conectar con Google |
| `profileGoogleConnected` | Conta Google conectada | Google account connected | Cuenta Google conectada |
| `profileGoogleConnectedDesc` | Conectado como {email} | Signed in as {email} | Sesión iniciada como {email} |
| `profileGoogleDisconnect` | Desconectar conta Google | Disconnect Google account | Desconectar cuenta Google |
| `profileGoogleDisconnectConfirm` | Desconectar do Google? ↵  ↵ O compartilhamento será desativado e todas as suas conexões e listas compartilhadas serão removidas. | Disconnect from Google? ↵  ↵ Sharing will be turned off and all your connections and shared lists will be removed. | ¿Desconectar de Google? ↵  ↵ El compartido se desactivará y se eliminarán todas tus conexiones y listas compartidas. |
| `profileGoogleDisconnectError` | Não foi possível desconectar sua conta Google agora. Tente novamente. | Could not disconnect your Google account right now. Please try again. | No se pudo desconectar tu cuenta de Google ahora. Intenta de nuevo. |
| `themeTitle` | Tema | Theme | Tema |
| `themeAuto` | Automático | Automatic | Automático |
| `themeLight` | Claro | Light | Claro |
| `themeDark` | Escuro | Dark | Oscuro |
| `accentColorTitle` | Cor de destaque | Accent color | Color de acento |
| `accentRoxo` | Roxo | Purple | Morado |
| `accentVermelho` | Terracota | Terracotta | Terracota |
| `accentAzul` | Azul | Blue | Azul |
| `accentVerde` | Verde-água | Aqua green | Verde agua |
| `accentGrafite` | Grafite | Graphite | Grafito |
| `languageTitle` | Idioma | Language | Idioma |
| `langPt` | Português | Português | Português |
| `langEn` | English | English | English |
| `langEs` | Español | Español | Español |

## sharing

| Chave | Português | English | Español |
|---|---|---|---|
| `enableBtn` | Ativar compartilhamento | Enable sharing | Activar compartición |
| `requiresGoogleTitle` | Conecte sua conta Google | Connect your Google account | Conecta tu cuenta de Google |
| `requiresGoogleMsg` | O compartilhamento de listas exige uma conta Google. Conecte a sua em Configurações → Perfil. | List sharing requires a Google account. Connect yours in Settings → Profile. | Compartir listas requiere una cuenta de Google. Conéctala en Configuración → Perfil. |
| `pendingRequests` | 🔔 Solicitações pendentes ({n}) | 🔔 Pending requests ({n}) | 🔔 Solicitudes pendientes ({n}) |
| `pendingRequestsDesc` | Alguém quer se conectar com você. Aceite ou recuse: | Someone wants to connect with you. Accept or decline: | Alguien quiere conectarse contigo. Acepta o rechaza: |
| `accept` | Aceitar | Accept | Aceptar |
| `reject` | Recusar | Decline | Rechazar |
| `generateCodeTitle` | Gerar código de convite | Generate invite code | Generar código de invitación |
| `generateCodeDesc` | Cada código é de uso único e válido por 24 horas. | Each code is single-use and valid for 24 hours. | Cada código es de un solo uso y válido por 24 horas. |
| `copyCode` | Copiar código | Copy code | Copiar código |
| `generateBtn` | Gerar código de convite | Generate invite code | Generar código de invitación |
| `useCodeTitle` | Usar código de convite | Use invite code | Usar código de invitación |
| `useCodeDesc` | Cole o código que a outra pessoa gerou para você. | Paste the code the other person generated for you. | Pega el código que la otra persona generó para ti. |
| `codePlaceholder` | Cole o código aqui... | Paste the code here... | Pega el código aquí... |
| `requestSent` | ✓ Solicitação enviada! Aguarde o aceite. | ✓ Request sent! Waiting for acceptance. | ✓ ¡Solicitud enviada! Esperando aceptación. |
| `sendRequest` | Enviar solicitação | Send request | Enviar solicitud |
| `activeConnections` | Conexões ativas | Active connections | Conexiones activas |
| `youInitiated` | Você iniciou | You initiated | Tú iniciaste |
| `addedYou` | Te adicionou | Added you | Te agregó |
| `removeConnection` | Remover | Remove | Eliminar |
| `noConnections` | Nenhuma conexão ativa ainda. ↵ Gere um código para começar. | No active connections yet. ↵ Generate a code to get started. | Sin conexiones activas aún. ↵ Genera un código para comenzar. |
| `disableBtn` | Desativar compartilhamento | Disable sharing | Desactivar compartición |
| `qrTitle` | QR Code de Convite | Invite QR Code | Código QR de Invitación |
| `qrSubtitle` | Mostre este QR ou compartilhe o código abaixo | Show this QR or share the code below | Muestra este QR o comparte el código de abajo |
| `qrHint` | A outra pessoa digita o código no campo "Usar código" no app dela. Válido por 24h, uso único. | The other person types the code in the "Use code" field in their app. Valid for 24h, single use. | La otra persona escribe el código en el campo "Usar código" en su app. Válido por 24h, uso único. |
| `qrClose` | Fechar | Close | Cerrar |
| `disableAlertTitle` | Desativar compartilhamento | Disable sharing | Desactivar compartición |
| `disableAlertMsg` | Isso encerra o compartilhamento de TODAS as listas: ↵  ↵ • As suas deixam de aparecer para quem você compartilhou. ↵ • As compartilhadas com você somem daqui. ↵  ↵ Suas conexões são mantidas. Ao reativar, você precisa compartilhar cada lista de novo. | This ends sharing for ALL lists: ↵  ↵ • Yours stop appearing for the people you shared with. ↵ • Lists shared with you disappear from here. ↵  ↵ Your connections are kept. When you turn it back on, you must share each list again. | Esto termina la compartición de TODAS las listas: ↵  ↵ • Las tuyas dejan de aparecer para quienes compartiste. ↵ • Las compartidas contigo desaparecen de aquí. ↵  ↵ Tus conexiones se mantienen. Al reactivar, debes compartir cada lista de nuevo. |
| `disableAlertBtn` | Desativar | Disable | Desactivar |
| `disableErrorMsg` | Não foi possível desativar agora. É preciso conexão com a internet para revogar o compartilhamento com segurança. | Couldn't disable right now. An internet connection is required to revoke sharing safely. | No se pudo desactivar ahora. Se necesita conexión a internet para revocar la compartición de forma segura. |
| `copiedTitle` | Copiado! | Copied! | ¡Copiado! |
| `codeInvalidTitle` | Código inválido | Invalid code | Código inválido |
| `codeInvalidMsg` | Código não encontrado ou expirado. Peça um novo código. | Code not found or expired. Ask for a new code. | Código no encontrado o expirado. Pide un nuevo código. |
| `codeUsedTitle` | Código já usado | Code already used | Código ya usado |
| `codeUsedMsg` | Este código já foi utilizado. Peça um novo código. | This code has already been used. Ask for a new code. | Este código ya fue utilizado. Pide un nuevo código. |
| `ownCodeTitle` | Erro | Error | Error |
| `ownCodeMsg` | Você não pode usar seu próprio código de convite. | You cannot use your own invite code. | No puedes usar tu propio código de invitación. |
| `alreadyConnectedTitle` | Já conectados | Already connected | Ya conectados |
| `alreadyConnectedMsg` | Você já tem uma conexão com {name}. | You already have a connection with {name}. | Ya tienes una conexión con {name}. |
| `rejectTitle` | Recusar solicitação | Decline request | Rechazar solicitud |
| `rejectMsg` | Recusar conexão de {name}? | Decline connection from {name}? | ¿Rechazar conexión de {name}? |
| `rejectBtn` | Recusar | Decline | Rechazar |
| `disconnectTitle` | Desconectar | Disconnect | Desconectar |
| `disconnectMsg` | Encerrar a conexão com {name}?\n\nTodas as listas compartilhadas entre vocês (nos dois sentidos) deixam de aparecer para os dois. Cada um mantém as listas que criou. | End the connection with {name}?\n\nEvery list shared between you (both directions) will stop appearing for both of you. Each keeps the lists they created. | ¿Terminar la conexión con {name}?\n\nTodas las listas compartidas entre ustedes (en ambos sentidos) dejarán de aparecer para los dos. Cada uno conserva las listas que creó. |
| `disconnectBtn` | Desconectar | Disconnect | Desconectar |
| `disconnectCleanupError` | Não foi possível revogar o acesso às listas agora. Verifique sua conexão e tente de novo — a conexão foi mantida. | Couldn't revoke access to the lists right now. Check your connection and try again — the connection was kept. | No se pudo revocar el acceso a las listas ahora. Revisa tu conexión e intenta de nuevo — la conexión se mantuvo. |
| `errorGenerate` | Não foi possível gerar o código. Tente novamente. | Could not generate the code. Please try again. | No se pudo generar el código. Intenta de nuevo. |
| `errorConnect` | Não foi possível enviar a solicitação. Tente novamente. | Could not send the request. Please try again. | No se pudo enviar la solicitud. Intenta de nuevo. |
| `errorAccept` | Não foi possível aceitar. Tente novamente. | Could not accept. Please try again. | No se pudo aceptar. Intenta de nuevo. |
| `authErrorMsg` | Erro de autenticação. Reinicie o app. | Authentication error. Restart the app. | Error de autenticación. Reinicia la app. |
| `noDisplayNameMsg` | Você precisa definir um nome antes de gerar um código. Acesse Configurações → Compartilhamento. | You need to set a display name before generating a code. Go to Settings → Sharing. | Necesitas definir un nombre antes de generar un código. Ve a Configuración → Compartir. |
| `modalTitle` | Compartilhar com | Share with | Compartir con |
| `modalDisabled` | O compartilhamento está desativado. ↵ Ative em Configurações → Compartilhamento. | Sharing is disabled. ↵ Enable it in Settings → Sharing. | El compartido está desactivado. ↵ Actívalo en Configuración → Compartir. |
| `modalNoConnection` | Nenhuma conexão ativa. ↵ Adicione um contato em Configurações → Compartilhamento. | No active connection. ↵ Add a contact in Settings → Sharing. | Sin conexión activa. ↵ Agrega un contacto en Configuración → Compartir. |
| `modalShared` | Compartilhado | Shared | Compartido |
| `modalClose` | Fechar | Close | Cerrar |
| `confirmShareTitle` | Compartilhar lista | Share list | Compartir lista |
| `confirmShareMsg` | Compartilhar "{list}" com {name}?\n\n{name} vai poder ver e editar todos os itens (mas não excluir a lista). | Share "{list}" with {name}?\n\n{name} will be able to view and edit every item (but not delete the list). | ¿Compartir "{list}" con {name}?\n\n{name} podrá ver y editar todos los artículos (pero no eliminar la lista). |
| `confirmUnshareTitle` | Parar de compartilhar | Stop sharing | Dejar de compartir |
| `confirmUnshareMsg` | Parar de compartilhar esta lista com {name}?\n\nA lista vai sumir do aparelho de {name} imediatamente. | Stop sharing this list with {name}?\n\nThe list will disappear from {name}'s device right away. | ¿Dejar de compartir esta lista con {name}?\n\nLa lista desaparecerá del dispositivo de {name} de inmediato. |
| `partnerUnavailableTitle` | Indisponível | Unavailable | No disponible |
| `partnerUnavailableMsg` | {name} desativou o compartilhamento e não pode receber listas agora. Peça para reativar em Configurações → Compartilhamento. | {name} turned sharing off and can't receive lists right now. Ask them to turn it back on in Settings → Sharing. | {name} desactivó la compartición y no puede recibir listas ahora. Pídele que la reactive en Configuración → Compartir. |
| `codeEmptyMsg` | Digite o código de convite primeiro. | Enter the invite code first. | Escribe primero el código de invitación. |
| `connectedOn` | conectado em {date} | connected on {date} | conectado el {date} |

## alerts

| Chave | Português | English | Español |
|---|---|---|---|
| `concludeOpenTitle` | Ainda há itens não marcados | Some items are still unchecked | Aún hay artículos sin marcar |
| `concludeOpenMsg` | Você pode concluir a lista mesmo assim. | You can complete the list anyway. | Puedes completar la lista de todos modos. |
| `concludeAnyway` | Concluir mesmo assim | Complete anyway | Completar de todos modos |
| `exitShareBtn` | Sair | Leave | Salir |
| `exitShareList` | Sair do compartilhamento | Leave sharing | Salir del compartido |
| `exitShareListMsg` | Remover esta lista da sua visão? O dono continua com o item. | Remove this list from your view? The owner keeps the item. | ¿Eliminar esta lista de tu vista? El dueño conserva el elemento. |
| `removeItem` | Remover item | Remove item | Eliminar artículo |
| `removeItemMsg` | Deseja remover este item? | Remove this item? | ¿Eliminar este artículo? |
| `removeItemBtn` | Remover | Remove | Eliminar |
| `deleteList` | Excluir lista | Delete list | Eliminar lista |
| `deleteListMsg` | Excluir "{name}"? Esta ação não pode ser desfeita. | Delete "{name}"? This action cannot be undone. | ¿Eliminar "{name}"? Esta acción no se puede deshacer. |
| `cantDeleteSharedList` | Sem permissão | Not allowed | Sin permiso |
| `cantDeleteSharedListMsg` | Você não pode excluir uma lista que foi compartilhada com você. Você pode excluir itens, mas para remover a lista inteira use o botão Sair. | You cannot delete a list that was shared with you. You can delete items, but to remove the whole list use the Leave button. | No puedes eliminar una lista que se compartió contigo. Puedes eliminar artículos, pero para quitar la lista completa usa el botón Salir. |
| `listNameTaken` | Nome já usado | Name already used | Nombre ya usado |
| `listNameTakenMsg` | Não é possível criar a mesma lista no mesmo dia. Escolha um nome diferente ou edite a lista já existente. | You can't create the same list on the same day. Choose a different name or edit the existing list. | No puedes crear la misma lista el mismo día. Elige un nombre diferente o edita la lista existente. |
| `itemExists` | Item já na lista | Item already in list | Artículo ya en la lista |
| `itemExistsMsg` | "{name}" já está na lista. Adicionar mesmo assim? | "{name}" is already in the list. Add it anyway? | "{name}" ya está en la lista. ¿Agregarlo de todos modos? |
| `itemExistsAdd` | Adicionar | Add | Agregar |

## toast

| Chave | Português | English | Español |
|---|---|---|---|
| `undo` | Desfazer | Undo | Deshacer |
| `syncError` | Falha ao sincronizar — verifique sua conexão | Sync failed — check your connection | Error al sincronizar — revisa tu conexión |
| `updateTitle` | Atualize o supLista | Update supLista | Actualiza supLista |
| `updateMsg` | Esta versão ficou desatualizada e o compartilhamento de listas pode não funcionar. Atualize pela Play Store. | This version is out of date and list sharing may not work. Please update from the Play Store. | Esta versión está desactualizada y compartir listas puede no funcionar. Actualiza desde Play Store. |
| `updateBtn` | Atualizar | Update | Actualizar |
| `updateLater` | Depois | Later | Después |
| `listNoLongerShared` | Esta lista deixou de ser compartilhada com você | This list is no longer shared with you | Esta lista ya no está compartida contigo |
| `reshareHint` | Você tinha {n} lista{n !== 1 ? 's' : ''} compartilhada{n !== 1 ? 's' : ''}. Compartilhe de novo pelo botão Compartilhar. | You had {n} shared list{n !== 1 ? 's' : ''}. Share them again with the Share button. | Tenías {n} lista{n !== 1 ? 's' : ''} compartida{n !== 1 ? 's' : ''}. Compártelas de nuevo con el botón Compartir. |

## onboarding

| Chave | Português | English | Español |
|---|---|---|---|
| `welcomeSub` | Bem-vindo! / Welcome! / ¡Bienvenido! | Welcome! / Bem-vindo! / ¡Bienvenido! | ¡Bienvenido! / Welcome! / Bem-vindo! |
| `languageLabel` | Escolha seu idioma: | Choose your language: | Elige tu idioma: |
| `themeLabel` | Escolha seu tema: | Choose your theme: | Elige tu tema: |
| `themeDark` | Escuro | Dark | Oscuro |
| `themeLight` | Claro | Light | Claro |
| `themeAuto` | Automático | Auto | Automático |
| `themeAutoHint` | Segue as configurações do sistema | Follows your system settings | Sigue la configuración del sistema |
| `continueBtn` | Continuar | Continue | Continuar |
| `googleTitle` | Conecte sua conta | Connect your account | Conecta tu cuenta |
| `googleDesc` | Entre com sua conta Google para ativar o compartilhamento de listas em tempo real. ↵  ↵ Seu nome será preenchido automaticamente. | Sign in with your Google account to enable real-time list sharing. ↵  ↵ Your name will be filled in automatically. | Inicia sesión con tu cuenta de Google para activar el compartido de listas en tiempo real. ↵  ↵ Tu nombre se completará automáticamente. |
| `googleSignInBtn` | Entrar com Google | Sign in with Google | Iniciar sesión con Google |
| `googleSkipBtn` | Pular por enquanto | Skip for now | Omitir por ahora |
| `googleSkipWarning` | Sem conta Google, o compartilhamento de listas fica desativado. | Without a Google account, list sharing will be disabled. | Sin cuenta de Google, el compartido de listas quedará desactivado. |
| `googleErrorMsg` | Não conseguimos conectar com sua conta Google agora. Verifique sua internet e tente novamente. | We couldn't connect to your Google account right now. Check your internet connection and try again. | No pudimos conectar con tu cuenta de Google ahora. Verifica tu conexión a internet e intenta de nuevo. |
| `manualTitle` | Sobre você | About you | Sobre ti |
| `manualDesc` | Preencha suas informações para personalizar o app. | Fill in your information to personalize the app. | Completa tu información para personalizar la app. |
| `manualNameLabel` | Seu nome ou apelido | Your name or nickname | Tu nombre o apodo |
| `manualNamePlaceholder` | Ex: João, Ju... | e.g.: John, Jo... | Ej: Juan, Ju... |
| `manualLimitationNote` | O compartilhamento de listas requer conta Google. | List sharing requires a Google account. | El compartido de listas requiere cuenta de Google. |
| `sharingTitle` | Compartilhamento | Sharing | Compartición |
| `sharingDesc` | Compartilhe listas em tempo real com outras pessoas. ↵ As atualizações aparecem instantaneamente para todos os envolvidos. | Share lists in real time with other people. ↵ Updates appear instantly for everyone involved. | Comparte listas en tiempo real con otras personas. ↵ Las actualizaciones aparecen instantáneamente para todos los involucrados. |
| `sharingEnableBtn` | Ativar compartilhamento | Enable sharing | Activar compartición |
| `sharingSkipBtn` | Agora não | Not now | Ahora no |
| `sharingHint` | Você pode ativar depois em Configurações. | You can enable it later in Settings. | Puedes activarlo después en Configuración. |
| `termsTitle` | Termos de Uso | Terms of Use | Términos de Uso |
| `termsSubtitle` | Leia com atenção antes de começar a usar o supLista. | Read carefully before using supLista. | Lee con atención antes de usar supLista. |
| `termsScrollHint` | Role até o final para habilitar o botão de aceite. | Scroll to the bottom to enable the accept button. | Desplázate hasta el final para habilitar el botón de aceptación. |
| `termsAcceptBtn` | Li e aceito os Termos de Uso | I have read and accept the Terms of Use | He leído y acepto los Términos de Uso |

## Sem uso no código (o usuário não vê)

| Chave | Português |
|---|---|
| `nav.eventos` | Eventos |
| `nav.calendario` | Calendário |
| `nav.listas` | Listas |
| `nav.pendencias` | Pendências |
| `nav.config` | Config |
| `common.edit` | Editar |
| `common.confirm` | Confirmar |
| `common.allDay` | Dia Todo |
| `common.create` | Criar |
| `common.archive` | Arquivar |
| `common.link` | Vincular Lista |
| `common.linkShort` | Vincular |
| `common.unlink` | Desvincular |
| `common.suspend` | Suspender |
| `common.resume` | Retomar |
| `common.postpone` | Adiar |
| `common.schedule` | Agendar |
| `common.note` | Anotar |
| `common.viewList` | Ver lista |
| `common.done` | Concluído |
| `common.pending` | PENDENTE |
| `common.late` | ATRASADO |
| `common.suspended` | SUSPENSA |
| `common.suspendedBadge` | SUSPENSO |
| `common.completed` | Concluída |
| `common.open` | Em aberto |
| `common.today` | Hoje |
| `common.linkedList` | Lista vinculada |
| `common.finalize` | Finalizar |
| `common.pendingLabel` | Pendente |
| `common.detailPending` | Pendência |
| `common.detailEvent` | Compromisso |
| `common.detailRotina` | Rotina |
| `home.noEvents` | Nenhum compromisso hoje |
| `home.sectionEvents` | COMPROMISSOS DE HOJE |
| `home.sectionRoutines` | MINHAS ROTINAS DE HOJE |
| `home.sectionRoutinesOtherDay` | MINHAS ROTINAS NESTE DIA |
| `home.sectionToday` | MEUS EVENTOS DE HOJE |
| `home.sectionTodayOtherDay` | MEUS EVENTOS NESTE DIA |
| `home.sectionAppointments` | MEUS COMPROMISSOS DE HOJE |
| `home.sectionAppointmentsOtherDay` | MEUS COMPROMISSOS NESTE DIA |
| `home.createBtn` | Novo Evento |
| `home.emptyTitle` | Tudo em paz! |
| `home.emptySubtitle` | Nenhum evento hoje. |
| `home.subtitle` | {events} evento{events !== 1 ? 's' : ''} hoje . {completed} concluído{completed !== 1 ? 's' : ''} |
| `home.allDone` | Tudo concluído hoje |
| `home.altMyRoutines` | Rotinas |
| `home.altMyAppointments` | Compromissos |
| `home.altOf` | de |
| `home.altCompleted` | concluída |
| `home.altCompletedPlural` | concluídas |
| `home.altActive` | ativa |
| `home.altActivePlural` | ativas |
| `home.altActiveAppointment` | ativo |
| `home.altActiveAppointmentPlural` | ativos |
| `home.altCompletedAppointment` | concluído |
| `home.altCompletedAppointmentPlural` | concluídos |
| `home.altRoutinesSubtitle` | {active} ativa{active !== 1 ? 's' : ''} . {completed} concluída{completed !== 1 ? 's' : ''} |
| `home.altAppointmentsSubtitle` | {active} ativo{active !== 1 ? 's' : ''} . {completed} concluído{completed !== 1 ? 's' : ''} |
| `home.altBack` | Voltar |
| `home.mantra` | Tudo em paz! |
| `home.allDoneSubtitle` | Nenhum evento em aberto |
| `home.emptyDaySubtitle` | Nenhum compromisso agendado |
| `home.todayYouHave` | Hoje você tem: |
| `home.thisDayYouHave` | Neste dia você tem: |
| `home.bodyTitle` | Meus eventos: |
| `home.myRoutinesLabel` | Rotinas |
| `home.myAppointmentsLabel` | Compromissos |
| `home.viewBtn` | Ver |
| `lists.sectionDone` | CONCLUÍDAS / ARQUIVADAS |
| `lists.typeLabel` | Tipo de Lista |
| `lists.typeShopping` | 🛒 Compras |
| `lists.typeTasks` | 📋 Tarefas |
| `lists.shoppingLabel` | Compras |
| `lists.tasksLabel` | Tarefas |
| `lists.itemsBtn` | Itens |
| `lists.placeholderTasks` | Ex: Limpeza, Rotina... |
| `lists.addTask` | Adicionar Tarefa |
| `lists.finalize` | Finalizar |
| `lists.subtitle` | {total} lista{total !== 1 ? 's' : ''} . {closed} concluída{closed !== 1 ? 's' : ''} |
| `lists.linkedTo` | Vinculada: |
| `lists.linkModalTitle` | Vincular a Evento ou Pendência |
| `lists.linkModalEmpty` | Nenhum evento ou pendência disponível. |
| `lists.linkTypePending` | Pendência |
| `lists.linkTypeEvent` | Evento |
| `lists.noneYet` | Nenhum item ainda |
| `lists.bodyTitle` | Minhas listas: |
| `lists.mantra` | Tudo certo! |
| `lists.emptyTitle` | Tudo certo! |
| `shoppingItem.placeholderTask` | Ex: Lavar louça, Varrer... |
| `shoppingItem.addPrice` | Adicionar Preço |
| `shoppingItem.editItem` | Editar Item |
| `shoppingItem.editTask` | Editar Tarefa |
| `tags.Outro` | Outro |
| `settings.menuNotifications` | Notificações |
| `settings.menuNotificationsSubtitle` | Alertas de eventos, listas, pendências e hidratação |
| `settings.menuSpecialFeatures` | Recursos Especiais |
| `settings.menuSpecialFeaturesSubtitle` | Hidratação e outros recursos extras |
| `settings.menuWater` | Contador de Hidratação |
| `settings.menuWaterSubtitle` | Meta diária de água |
| `settings.menuDataManagement` | Gerenciamento de dados |
| `settings.menuDataManagementSubtitle` | Migração, exclusão automática e arquivo |
| `settings.backBtn` | ← Voltar |
| `settings.comingSoon` | Em desenvolvimento |
| `settings.notificationsTitle` | 🔔 Notificações |
| `settings.notificationsEventsLabel` | Eventos do dia |
| `settings.notificationsToggle` | Ativar notificações de eventos |
| `settings.notificationsMode` | Modo |
| `settings.notificationsModeDaily` | Matinal |
| `settings.notificationsModePerEvent` | Por evento |
| `settings.notificationsTime` | Horário |
| `settings.notificationsLead` | Antecedência |
| `settings.notificationsLeadOptions` | 15 min · 30 min · 1 hora |
| `settings.notificationsPermDenied` | Permissão negada. Ative as notificações nas configurações do Android. |
| `settings.notificationsListsToggle` | Listas |
| `settings.notificationsPendingsToggle` | Pendências |
| `settings.notificationsWaterSection` | Alerta do contador de hidratação |
| `settings.waterReminderToggle` | Ativar alertas de hidratação |
| `settings.waterTitle` | Contador de Hidratação |
| `settings.waterEnabledLabel` | Ativar Contador de Água |
| `settings.waterGoalLabel` | Meta diária |
| `settings.waterGoalUnit` | Litros |
| `settings.waterGoalPlaceholder` | ex: 2,0 |
| `settings.waterIntervalLabel` | Alerta a cada |
| `settings.waterIntervalUnit` | minutos |
| `settings.waterIntervalPlaceholder` | ex: 60 |
| `settings.waterStartTimeLabel` | Início dos alertas |
| `settings.waterEndTimeLabel` | Fim dos alertas |
| `settings.autoMigrateTitle` | Migração automática |
| `settings.autoMigrateDesc` | Compromissos passados vão para Pendências. Desativado, ficam como Atrasado. |
| `settings.autoMigrateOn` | ✅ Ativada (recomendado) |
| `settings.autoMigrateOff` | ⏸️ Desativada (exibe como Atrasado) |
| `settings.autoCleanupTitle` | Excluir automaticamente após concluir |
| `settings.autoDeleteDelayLabel` | Tempo de espera: |
| `settings.autoDeleteDelay1Day` | 1 dia |
| `settings.autoDeleteDelay1Week` | 1 semana |
| `settings.autoDeleteDelay1Month` | 1 mês |
| `settings.deleteEventsRotinasPolicy` | Compromissos e rotinas |
| `settings.deletePendingsPolicy` | Pendências |
| `settings.deletePolicyNever` | Nunca |
| `settings.deletePolicy1Day` | Após 1 dia |
| `settings.deletePolicy1Week` | Após 1 semana |
| `settings.deletePolicy1Month` | Após 1 mês |
| `settings.deleteListsPolicy` | Listas — após: |
| `settings.listsActionLabel` | Ação para listas concluídas: |
| `settings.listsActionDelete` | Excluir |
| `settings.listsActionArchive` | Arquivar |
| `settings.archivedListsTitle` | Arquivo de listas |
| `settings.archivedLists` | 📦 Listas Arquivadas ({n}) |
| `settings.archivedListsCount` | {n} lista{n !== 1 ? 's' : ''} arquivada{n !== 1 ? 's' : ''} |
| `settings.noArchivedLists` | Nenhuma lista arquivada |
| `settings.noArchivedListsDesc` | Nenhuma lista arquivada ainda. |
| `settings.viewArchivedLists` | Ver arquivo de listas |
| `settings.archivedListItemSingular` | item |
| `settings.archivedListItemPlural` | itens |
| `settings.deleteAllData` | Apagar dados |
| `settings.deletePanelLabel` | Apagar todos(as): |
| `settings.deletePanelLists` | Listas |
| `settings.deletePanelPendencias` | Pendências |
| `settings.deletePanelCompromissos` | Compromissos |
| `settings.deletePanelRotinas` | Rotinas |
| `settings.deletePanelArchivedLists` | Arquivo de listas |
| `settings.deletePanelAll` | Tudo |
| `settings.deletePanelBtn` | Apagar |
| `settings.menuBackup` | Backup |
| `settings.menuBackupSubtitle` | Frequência, destino e restauração de dados |
| `settings.backupDoBackupBtn` | Fazer Backup |
| `settings.backupRestoreBtn` | Recuperar Backup |
| `settings.backupLastBackupLabel` | Último backup: |
| `settings.backupLastBackupNever` | Nenhum backup realizado ainda |
| `settings.backupSuccessTitle` | Backup concluído |
| `settings.backupSuccessLocalMsg` | Backup salvo em Downloads. |
| `settings.backupSuccessCloudMsg` | Backup salvo na nuvem com sucesso. |
| `settings.backupErrorTitle` | Falha no Backup |
| `settings.backupErrorMsg` | Não foi possível realizar o backup. Tente novamente. |
| `settings.backupRestoreConfirmTitle` | Restaurar Backup |
| `settings.backupRestoreConfirmMsg` | Isso irá substituir todos os dados atuais. Esta ação não pode ser desfeita. |
| `settings.backupRestoreConfirmMsgCloud` | Backup de {date} encontrado na nuvem.\n\nIsso irá substituir todos os dados atuais. Continuar? |
| `settings.backupRestoreSuccess` | Dados restaurados com sucesso. |
| `settings.backupRestoreError` | Arquivo inválido ou corrompido. |
| `settings.backupRestoreNoCloud` | Nenhum backup encontrado na nuvem para esta conta. |
| `settings.backupRestoreNoLocal` | Nenhum arquivo de backup encontrado em Downloads. |
| `settings.backupRestoreSelectTitle` | Selecionar Backup |
| `settings.backupRestoreBtn2` | Restaurar |
| `settings.backupConnectGoogle` | Conectar Google |
| `sharing.disabled` | Compartilhamento desativado |
| `sharing.disabledDesc` | Ative para compartilhar listas em tempo real com outras pessoas. |
| `sharing.showQR` | Mostrar QR |
| `sharing.closeCode` | Fechar |
| `sharing.codeHint` | Código válido por 24 horas. Após usado ou expirado, gere um novo. |
| `sharing.limitTitle` | Limite atingido |
| `sharing.limitMsgGenerate` | Você já tem um parceiro conectado. Remova a conexão atual antes de convidar outra pessoa. |
| `sharing.limitMsgConnect` | Você já tem um parceiro conectado. Remova a conexão atual antes de aceitar um novo convite. |
| `sharing.copiedMsg` | Código copiado. Envie para a pessoa com quem quer se conectar. |
| `sharing.comingSoon` | Disponível em breve. |
| `search.title` | Busca |
| `search.searchBtn` | Buscar |
| `search.placeholder` | Buscar eventos, listas... |
| `search.dateDetected` | Data detectada: |
| `search.goToDate` | Ir para esta data |
| `search.events` | COMPROMISSOS |
| `search.lists` | LISTAS |
| `search.noResults` | Nenhum resultado para |
| `search.typeToSearch` | Digite pelo menos 2 caracteres para buscar. |
| `search.subtitle` | Digite o nome, tag ou data |
| `search.noResultsFound` | Nenhum resultado encontrado |
| `search.resultsCount` | {n} resultado{n !== 1 ? 's' : ''} encontrado{n !== 1 ? 's' : ''} |
| `search.sectionEvents` | 📅 Eventos e Pendências |
| `search.sectionLists` | 📝 Listas |
| `search.pendingLabel` | Pendente |
| `search.listCompleted` | Finalizada |
| `search.listOpen` | Em aberto |
| `search.tipHint` | 💡 Dica: Digite uma data (ex: 25/12/2025) para navegar direto para o dia! |
| `alerts.deleteEvent` | Excluir evento |
| `alerts.deleteEventMsg` | Excluir "{title}"? Esta ação não pode ser desfeita. |
| `alerts.unlinkList` | Desvincular lista |
| `alerts.unlinkListMsg` | Deseja remover o vínculo com esta lista? |
| `alerts.unlinkListBtn` | Desvincular |
| `alerts.reopenEvent` | Reabrir evento |
| `alerts.reopenEventMsg` | Este evento está no passado. O que deseja fazer? |
| `alerts.moveToPending` | Mover para Pendências |
| `alerts.reschedule` | Reagendar |
| `alerts.linkedListPending` | Lista pendente |
| `alerts.linkedListPendingMsg` | Conclua a lista vinculada antes de concluir este evento. |
| `alerts.exitShare` | Sair do compartilhamento |
| `alerts.exitShareMsg` | Remover este evento da sua visão? O dono continua com o item. |
| `alerts.reopenList` | Reabrir lista |
| `alerts.reopenListMsg` | Deseja reabrir esta lista? |
| `alerts.finalizeList` | Finalizar lista |
| `alerts.finalizeListMsg` | Deseja finalizar esta lista? |
| `alerts.archiveList` | Arquivar lista |
| `alerts.archiveListMsg` | Arquivar "{name}"? A lista será removida da tela principal e ficará disponível apenas em Configurações. |
| `alerts.archiveListBtn` | Arquivar |
| `alerts.archiveListSimpleMsg` | Arquivar "{name}"? |
| `alerts.unlinkSimple` | Desvincular |
| `alerts.unlinkSimpleMsg` | Deseja remover o vínculo? |
| `alerts.deleteWarning` | Atenção! |
| `alerts.deleteWarningMsg` | Os dados selecionados serão permanentemente excluídos. Esta ação não pode ser desfeita. |
| `alerts.deleteWarningBtn` | Continuar |
| `alerts.deleteSure` | Tem certeza? |
| `alerts.deleteSureBtn` | Apagar |
| `alerts.deleteArchivedList` | Excluir lista arquivada |
| `alerts.deleteArchivedListMsg` | Excluir "{name}" permanentemente? |
| `alerts.confirm` | Confirmar |
| `alerts.postponeEvent` | Adiar compromisso |
| `alerts.postponeEventMsg` | Deseja mover este compromisso para pendências? |
| `alerts.postponeEventBtn` | Adiar |
| `alerts.deleteRoutineTitle` | Excluir rotina |
| `alerts.deleteRoutineMsg` | Excluir a rotina "{title}" inteira?\n\nTodo o histórico de ocorrências será apagado. Esta ação não pode ser desfeita. |
| `alerts.deleteRoutineConfirmTitle` | Confirmar exclusão |
| `alerts.deleteRoutineConfirmBtn` | Excluir mesmo assim |
| `alerts.suspendRoutineTitle` | Suspender rotina |
| `alerts.suspendRoutineMsg` | A rotina será suspensa. Hoje será concluído automaticamente, e os dias futuros ficarão suspensos até você retomar. |
| `alerts.suspendRoutineBtn` | Suspender |
| `alerts.routineLinkedListTitle` | Lista pendente |
| `alerts.routineLinkedListMsg` | Conclua a lista vinculada antes de concluir esta rotina. |
| `alerts.unlinkRoutineList` | Desvincular lista |
| `alerts.unlinkRoutineListMsg` | Deseja remover o vínculo com esta lista? |
| `alerts.reopenRoutineTitle` | Reabrir ocorrência |
| `alerts.reopenRoutineMsg` | Deseja marcar esta ocorrência como não concluída? |
| `toast.eventCompleted` | Compromisso concluído! |
| `toast.pendingCompleted` | Pendência concluída! |
| `toast.listCompleted` | Lista finalizada! |
| `toast.listArchived` | Lista arquivada |
| `toast.linked` | Lista vinculada |
| `toast.unlinked` | Vínculo removido |
| `toast.shareEnabled` | Compartilhamento ativado |
| `toast.shareDisabled` | Compartilhamento desativado |
| `toast.allListItemsDone` | Todos os itens marcados! |
| `toast.listCreated` | Lista criada |
| `toast.itemAdded` | Item adicionado |
| `toast.itemsInherited` | {n} {n === 1 ? 'item herdado' : 'itens herdados'} |
| `onboarding.backupTitle` | Backup de dados |
| `onboarding.backupDesc` | Escolha como seus dados serão protegidos. |
| `onboarding.backupModeLabel` | Frequência: |
| `onboarding.backupModeAuto` | Automático |
| `onboarding.backupModeAutoDesc` | Salva automaticamente ao usar o app |
| `onboarding.backupModeManual` | Manual |
| `onboarding.backupModeManualDesc` | Você decide quando salvar |
| `onboarding.backupLocationLabel` | Destino: |
| `onboarding.backupLocationLocal` | Local |
| `onboarding.backupLocationLocalDesc` | Arquivo no dispositivo |
| `onboarding.backupLocationCloud` | Nuvem |
| `onboarding.backupLocationCloudDesc` | Salvo na sua conta Google |
| `onboarding.backupCloudDisabledHint` | Requer conta Google |
| `onboarding.backupContinueBtn` | Continuar |
| `onboarding.waterTitle` | Contador de Hidratação |
| `onboarding.waterDesc` | Acompanhe sua meta diária de água e receba lembretes ao longo do dia. ↵  ↵ Quando ativo, aparece na tela Hoje com uma garrafa animada. |
| `onboarding.waterEnableBtn` | Ativar Contador |
| `onboarding.waterSkipBtn` | Pular |
| `onboarding.waterHint` | Você pode ativar depois em Configurações. |
