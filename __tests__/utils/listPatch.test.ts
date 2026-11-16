// ===========================
// TESTES: listPatch — edição por patch + formato V2 do doc compartilhado
// ===========================

import {
  applyPatch, diffList, isEmptyPatch, itemsFromSharedDoc, listFromSharedDoc,
  patchToUpdate, toSharedDocV2,
} from '../../src/utils/listPatch';
import { ListItem, ShoppingList } from '../../src/types';

const arroz: ListItem = { id: 10, name: 'Arroz', quantity: 2, unit: 'kg', isChecked: false, price: 12.9, priceType: 'unit' };
const feijao: ListItem = { id: 11, name: 'Feijão', quantity: 1, unit: null, isChecked: false, price: null };

const base: ShoppingList = {
  id: 1,
  name: 'Feira',
  suppliers: [],
  items: [feijao, arroz],
  createdAt: '2026-06-17T08:00:00.000Z',
  isCompleted: false,
  isArchived: false,
  totalSpent: 0,
  sharedWithUid: 'partner',
  ownerUid: 'owner',
  isSharedWithMe: true,
  tag_name: 'Feira',
};

const DEL = '__delete__';

describe('diffList', () => {
  it('lista igual → patch vazio', () => {
    expect(isEmptyPatch(diffList(base, { ...base }))).toBe(true);
  });

  it('marcar item → só o campo isChecked daquele item', () => {
    const next = { ...base, items: base.items.map(i => (i.id === 10 ? { ...i, isChecked: true } : i)) };
    const p = diffList(base, next);
    expect(p.changed).toEqual({ 10: { isChecked: true } });
    expect(p.added).toEqual([]);
    expect(p.removed).toEqual([]);
    expect(p.meta).toEqual({});
  });

  it('detecta item novo, item removido e campo da lista', () => {
    const leite: ListItem = { id: 12, name: 'Leite', quantity: 1, unit: null, isChecked: false, price: null };
    const next = { ...base, name: 'Feira grande', items: [leite, arroz] };
    const p = diffList(base, next);
    expect(p.added).toEqual([leite]);
    expect(p.removed).toEqual([11]);
    expect(p.meta).toEqual({ name: 'Feira grande' });
  });
});

describe('applyPatch — não desfaz o que o parceiro fez', () => {
  it('a edição local é aplicada sobre o estado atual, preservando a do parceiro', () => {
    // Tela renderizou `base`; antes do toque, chegou do parceiro: Feijão marcado.
    const current = { ...base, items: base.items.map(i => (i.id === 11 ? { ...i, isChecked: true } : i)) };
    // Usuário marca o Arroz a partir da versão velha (base).
    const next = { ...base, items: base.items.map(i => (i.id === 10 ? { ...i, isChecked: true } : i)) };
    const result = applyPatch(current, diffList(base, next));
    expect(result.items.find(i => i.id === 10)!.isChecked).toBe(true);
    expect(result.items.find(i => i.id === 11)!.isChecked).toBe(true); // não foi revertido
  });

  it('item novo entra no topo; alteração em item já excluído não o ressuscita', () => {
    const leite: ListItem = { id: 12, name: 'Leite', quantity: 1, unit: null, isChecked: false, price: null };
    const current = { ...base, items: [arroz] }; // parceiro excluiu o Feijão
    const p = { meta: {}, added: [leite], changed: { 11: { isChecked: true } }, removed: [] };
    const result = applyPatch(current, p);
    expect(result.items.map(i => i.id)).toEqual([12, 10]);
  });

  it('campos só locais (sharedWithUid) entram no estado mas não no servidor', () => {
    const p = diffList(base, { ...base, sharedWithUid: null });
    expect(applyPatch(base, p).sharedWithUid).toBeNull();
    expect(patchToUpdate(p, DEL)).toEqual({});
  });
});

describe('patchToUpdate', () => {
  it('gera field paths por item com prefixo "i" e delete para removidos', () => {
    const leite: ListItem = { id: 12, name: 'Leite', quantity: 1, unit: null, isChecked: false, price: null };
    const u = patchToUpdate(
      { meta: { notes: undefined }, added: [leite], changed: { 10: { isChecked: true } }, removed: [11] },
      DEL,
    );
    expect(u['items.i10.isChecked']).toBe(true);
    expect(u['items.i11']).toBe(DEL);
    expect(u['items.i12']).toMatchObject({ id: 12, name: 'Leite', priceType: 'unit' });
    expect(u.notes).toBeNull(); // Firestore rejeita undefined
  });
});

describe('toSharedDocV2', () => {
  it('não inclui campos locais e grava itens como mapa', () => {
    const d = toSharedDocV2(base) as Record<string, any>;
    expect('isSharedWithMe' in d).toBe(false);
    expect('ownerUid' in d).toBe(false);
    expect('sharedWithUid' in d).toBe(false);
    expect(d.schema).toBe(2);
    expect(Object.keys(d.items).sort()).toEqual(['i10', 'i11']);
    expect(d.items.i11.priceType).toBe('unit'); // default aplicado
  });

  it('nunca deixa um campo undefined', () => {
    const d = toSharedDocV2({ ...base, notes: undefined, completedAt: undefined, tag_name: undefined } as any);
    Object.values(d).forEach(v => expect(v).not.toBeUndefined());
    Object.values(d.items).forEach(i => Object.values(i).forEach(v => expect(v).not.toBeUndefined()));
    expect(d.notes).toBeNull();
    expect(d.completedAt).toBeNull();
  });
});

describe('itemsFromSharedDoc / listFromSharedDoc', () => {
  const doc = toSharedDocV2(base);

  it('ida e volta preserva a lista', () => {
    const back = listFromSharedDoc(doc, base.items);
    expect(back.items).toEqual([{ ...feijao, priceType: 'unit' }, arroz]);
    expect(back.name).toBe('Feira');
  });

  it('segue a ordem local; itens desconhecidos entram no topo, mais novos primeiro', () => {
    const raw = { ...doc.items, i13: { ...arroz, id: 13, name: 'Café' }, i12: { ...arroz, id: 12, name: 'Leite' } };
    expect(itemsFromSharedDoc(raw, base.items).map(i => i.id)).toEqual([13, 12, 11, 10]);
  });

  it('descarta entrada incompleta (escrita por campo em item excluído ao mesmo tempo)', () => {
    const raw = { ...doc.items, i99: { isChecked: true } };
    expect(itemsFromSharedDoc(raw).map(i => i.id)).toEqual([11, 10]);
  });
});
