// ===========================
// TESTES: itemHistory (busca do Arquivo e de Herdar itens)
// ===========================

import { linePaid, normalizeName, searchArchive, searchItemPool } from '../../src/utils/itemHistory';
import { ListItem, ShoppingList } from '../../src/types';

let nid = 1;
const item = (name: string, extra: Partial<ListItem> = {}): ListItem => ({
  id: nid++, name, quantity: 1, unit: 'unidade', isChecked: true, price: null, priceType: 'unit', ...extra,
});
const list = (id: number, name: string, items: ListItem[], extra: Partial<ShoppingList> = {}): ShoppingList => ({
  id, name, suppliers: [], items, createdAt: '2026-10-01T10:00:00Z',
  isCompleted: true, isArchived: true, totalSpent: 0, ...extra,
});

describe('normalizeName', () => {
  it('ignora acento, maiúscula e espaços', () => {
    expect(normalizeName('  Café Pilão ')).toBe('cafe pilao');
  });
});

describe('linePaid', () => {
  it('unitário multiplica pela quantidade; total não', () => {
    expect(linePaid(item('a', { price: 2.5, quantity: 4 }))).toBe(10);
    expect(linePaid(item('a', { price: 9, quantity: 4, priceType: 'total' }))).toBe(9);
    expect(linePaid(item('a'))).toBeNull();
  });
});

describe('searchArchive', () => {
  const lists = [
    list(1, 'Mercado mensal', [item('Café', { price: 18.9, quantity: 1 }), item('Arroz')],
      { completedAt: '2026-11-12T10:00:00Z' }),
    list(2, 'Compra rápida', [item('cafe')], { completedAt: '2026-10-28T10:00:00Z' }),
    list(3, 'Café da manhã', [item('Pão')], { completedAt: '2026-09-01T10:00:00Z' }),
    list(4, 'Ativa', [item('Café')], { isArchived: false }),
  ];

  it('vazio não retorna nada', () => {
    expect(searchArchive(lists, '  ')).toEqual({ lists: [], items: [] });
  });

  it('separa listas (pelo nome) de itens (agrupados, mais recente primeiro)', () => {
    const r = searchArchive(lists, 'CAFE');
    expect(r.lists.map(l => l.id)).toEqual([3]);
    expect(r.items).toHaveLength(1);
    expect(r.items[0].name).toBe('Café');
    expect(r.items[0].occurrences.map(o => [o.listName, o.paid])).toEqual([
      ['Mercado mensal', 18.9],
      ['Compra rápida', null],
    ]);
  });

  it('não olha listas ativas', () => {
    const r = searchArchive(lists, 'café');
    expect(r.items[0].occurrences.some(o => o.listId === 4)).toBe(false);
  });
});

describe('searchItemPool', () => {
  const lists = [
    list(1, 'Antiga', [item('Leite', { quantity: 2 })], { completedAt: '2026-10-01T10:00:00Z' }),
    list(2, 'Nova', [item('leite', { quantity: 6 })], { completedAt: '2026-11-20T10:00:00Z', isArchived: false }),
    list(3, 'Do parceiro', [item('Leite condensado')], { isSharedWithMe: true }),
    list(9, 'Atual', [item('Leite em pó')], { isArchived: false }),
  ];

  it('ativas + arquivadas, sem a atual e sem as recebidas; repetido vira 1 (o mais recente)', () => {
    const r = searchItemPool(lists, 9, 'leite');
    expect(r).toHaveLength(1);
    expect(r[0]).toMatchObject({ name: 'leite', quantity: 6, lastListName: 'Nova', lastArchived: false });
  });

  it('unidade diferente é outro item', () => {
    const r = searchItemPool([...lists, list(5, 'Kg', [item('Leite', { unit: 'litros' })])], 9, 'leite');
    expect(r).toHaveLength(2);
  });
});
