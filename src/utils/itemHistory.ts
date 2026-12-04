// ===========================
// HISTÓRICO DE ITENS — busca no Arquivo e em "Herdar itens"
// ===========================
// Funções puras (sem React) usadas por duas telas:
// - Arquivo de Listas: busca por nome de lista e por nome de item, mostrando
//   em quais listas o item aparece, quando e quanto custou (D-024).
// - Herdar itens de outras listas: busca de itens para copiar (D-025).
// A busca olha só o NOME: ignora maiúsculas, acentos e espaços nas pontas.

import { ListItem, ShoppingList } from '../types';

export const normalizeName = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toLowerCase();

// Data da compra: a conclusão da lista; sem ela, o arquivamento; por fim a criação.
export const listDate = (l: ShoppingList): string =>
  l.completedAt ?? l.archivedAt ?? l.createdAt;

const time = (iso: string) => Date.parse(iso) || 0;

// Valor pago pela linha do item (null = sem preço informado).
export const linePaid = (it: ListItem): number | null => {
  if (it.price === null || it.price === undefined) return null;
  return it.priceType === 'total' ? it.price : it.price * it.quantity;
};

export interface ItemOccurrence {
  listId: number;
  listName: string;
  date: string;       // ISO
  quantity: number;
  unit: string | null;
  paid: number | null;
}

export interface ItemHistoryGroup {
  key: string;        // nome normalizado
  name: string;       // nome como aparece na ocorrência mais recente
  occurrences: ItemOccurrence[]; // da mais recente para a mais antiga
}

export interface ArchiveSearchResult {
  lists: ShoppingList[];
  items: ItemHistoryGroup[];
}

const MAX_ITEM_GROUPS = 50;

/** Busca no Arquivo: só listas arquivadas. Query vazia = nada (a tela mostra o arquivo inteiro). */
export function searchArchive(lists: ShoppingList[], query: string): ArchiveSearchResult {
  const q = normalizeName(query);
  if (!q) return { lists: [], items: [] };
  const archived = lists
    .filter(l => l.isArchived)
    .sort((a, b) => time(listDate(b)) - time(listDate(a)));

  const matchedLists = archived.filter(l => normalizeName(l.name).includes(q));

  const groups = new Map<string, ItemHistoryGroup>();
  for (const l of archived) {
    for (const it of l.items) {
      const key = normalizeName(it.name);
      if (!key || !key.includes(q)) continue;
      let g = groups.get(key);
      if (!g) { g = { key, name: it.name.trim(), occurrences: [] }; groups.set(key, g); }
      g.occurrences.push({
        listId: l.id,
        listName: l.name,
        date: listDate(l),
        quantity: it.quantity,
        unit: it.unit,
        paid: linePaid(it),
      });
    }
  }
  // Primeiro os que começam com o termo, depois ordem alfabética.
  const items = [...groups.values()]
    .sort((a, b) =>
      Number(b.key.startsWith(q)) - Number(a.key.startsWith(q)) || a.key.localeCompare(b.key))
    .slice(0, MAX_ITEM_GROUPS);
  return { lists: matchedLists, items };
}

export interface PoolEntry {
  key: string;            // nome normalizado + unidade
  name: string;
  quantity: number;       // da ocorrência mais recente
  unit: string | null;
  lastListName: string;
  lastDate: string;       // ISO
  lastArchived: boolean;
}

const MAX_POOL_RESULTS = 80;

/**
 * Itens que podem ser herdados: das listas do próprio usuário (ativas e
 * arquivadas), exceto a lista atual e as recebidas de outra pessoa (D-004).
 * Um item repetido aparece uma vez, com a ocorrência mais recente.
 */
export function searchItemPool(lists: ShoppingList[], currentListId: number, query: string): PoolEntry[] {
  const q = normalizeName(query);
  if (!q) return [];
  const pool = new Map<string, PoolEntry>();
  for (const l of lists) {
    if (l.id === currentListId || l.isSharedWithMe) continue;
    const date = listDate(l);
    for (const it of l.items) {
      const n = normalizeName(it.name);
      if (!n || !n.includes(q)) continue;
      const key = `${n}::${it.unit ?? 'unidade'}`;
      const prev = pool.get(key);
      if (prev && time(prev.lastDate) >= time(date)) continue;
      pool.set(key, {
        key,
        name: it.name.trim(),
        quantity: it.quantity,
        unit: it.unit,
        lastListName: l.name,
        lastDate: date,
        lastArchived: l.isArchived,
      });
    }
  }
  return [...pool.values()]
    .sort((a, b) =>
      Number(normalizeName(b.name).startsWith(q)) - Number(normalizeName(a.name).startsWith(q))
      || a.name.localeCompare(b.name))
    .slice(0, MAX_POOL_RESULTS);
}
