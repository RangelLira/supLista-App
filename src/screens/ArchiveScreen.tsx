// ===========================
// TELA: ARQUIVO DE LISTAS  (Configurações › Arquivo de Listas)
// ===========================
// Histórico de consulta (D-024). Os cards NÃO abrem:
//   swipe →  recupera (volta à tela principal como concluída)
//   swipe ←  exclui definitivo
// Busca no topo (só pelo nome): resultado em duas seções separadas —
//   Listas: as de nome parecido, com os mesmos gestos;
//   Itens:  agrupados pelo nome, cada linha = lista · data · quantidade · valor
//           pago. Só informação: sem toque, sem gesto.
// Só o dono arquiva; então aqui nunca aparece lista compartilhada comigo.

import React, { useMemo, useState } from 'react';
import { Alert, FlatList, StyleSheet, View } from 'react-native';
import { Text, TextInput } from '../components/AppText';
import HeaderRow from '../components/HeaderRow';
import SwipeRow from '../components/SwipeRow';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { darkColors } from '../styles/theme';
import { ShoppingList, TASK_UNIT } from '../types';
import { formatShortDate } from '../utils/dateUtils';
import { ItemHistoryGroup, searchArchive } from '../utils/itemHistory';
import { formatMoney } from '../utils/priceUtils';

interface Props {
  lists: ShoppingList[];
  onUnarchive: (id: number) => void;
  onDelete: (id: number) => void;
  onBack: () => void;
  onGoHome: () => void;
}

// Linhas da FlatList: o arquivo inteiro ou o resultado da busca.
type Row =
  | { kind: 'section'; key: string; title: string }
  | { kind: 'list'; key: string; list: ShoppingList }
  | { kind: 'item'; key: string; group: ItemHistoryGroup };

export default function ArchiveScreen({ lists, onUnarchive, onDelete, onBack, onGoHome }: Props) {
  const { colors, globalStyles } = useTheme();
  const { t } = useLanguage();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [query, setQuery] = useState('');

  const archived = useMemo(
    () => lists
      .filter(l => l.isArchived)
      .sort((a, b) => Date.parse(b.archivedAt ?? '') - Date.parse(a.archivedAt ?? '')),
    [lists],
  );

  const searching = query.trim().length > 0;
  const rows = useMemo<Row[]>(() => {
    if (!searching) return archived.map(l => ({ kind: 'list', key: `l${l.id}`, list: l }));
    const r = searchArchive(lists, query);
    const out: Row[] = [];
    if (r.lists.length) {
      out.push({ kind: 'section', key: 'sl', title: t.archive.sectionLists(r.lists.length) });
      r.lists.forEach(l => out.push({ kind: 'list', key: `l${l.id}`, list: l }));
    }
    if (r.items.length) {
      out.push({ kind: 'section', key: 'si', title: t.archive.sectionItems(r.items.length) });
      r.items.forEach(g => out.push({ kind: 'item', key: `i${g.key}`, group: g }));
    }
    return out;
  }, [searching, archived, lists, query, t]);

  const confirmDelete = (list: ShoppingList) => {
    Alert.alert(
      t.archive.deleteTitle,
      t.archive.deleteMsg(list.name),
      [
        { text: t.common.cancel, style: 'cancel' },
        { text: t.common.delete, style: 'destructive', onPress: () => onDelete(list.id) },
      ],
    );
  };

  const qty = (quantity: number, unit: string | null) =>
    unit === TASK_UNIT
      ? t.units.tarefa
      : `${quantity}${unit && unit !== 'unidade' ? ' ' + (t.units[unit as keyof typeof t.units] ?? unit) : ''}`;

  const renderRow = ({ item: row }: { item: Row }) => {
    if (row.kind === 'section') {
      return <Text style={styles.section}>{row.title}</Text>;
    }
    if (row.kind === 'list') {
      const list = row.list;
      return (
        <SwipeRow
          style={{ marginBottom: 10 }}
          rightIcon="↩"
          rightColor={colors.primary}
          leftIcon="🗑️"
          leftColor={colors.danger}
          onSwipeRight={() => onUnarchive(list.id)}
          onSwipeLeft={() => confirmDelete(list)}>
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardName} numberOfLines={1}>{list.name}</Text>
              <Text style={styles.cardMeta}>
                {t.archive.itemCount(list.items.length)}
                {list.archivedAt ? ` · ${t.archive.archivedOn(formatShortDate(list.archivedAt))}` : ''}
              </Text>
            </View>
          </View>
        </SwipeRow>
      );
    }
    const g = row.group;
    return (
      <View style={styles.itemCard}>
        <Text style={styles.itemName} numberOfLines={1}>{g.name}</Text>
        {g.occurrences.map((o, i) => (
          <View key={`${o.listId}-${i}`} style={styles.occRow}>
            <Text style={styles.occList} numberOfLines={1}>
              {o.listName} · {formatShortDate(o.date)}
            </Text>
            <Text style={styles.occQty}>{qty(o.quantity, o.unit)}</Text>
            <Text style={[styles.occPaid, o.paid === null && styles.occNoPrice]}>
              {o.paid === null ? t.archive.noPrice : formatMoney(o.paid)}
            </Text>
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={globalStyles.screen}>
      <View style={globalStyles.header}>
        <HeaderRow onBack={onBack} onMenu={onGoHome}>
          <Text style={globalStyles.headerTitle}>{t.archive.title}</Text>
        </HeaderRow>
        <Text style={globalStyles.headerSubtitle}>{t.archive.subtitle}</Text>
      </View>

      {archived.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🗄️</Text>
          <Text style={styles.emptyTitle}>{t.archive.empty}</Text>
          <Text style={styles.emptyHint}>{t.archive.emptyHint}</Text>
        </View>
      ) : (
        <>
          <TextInput
            style={styles.search}
            value={query}
            onChangeText={setQuery}
            placeholder={t.archive.searchPlaceholder}
            placeholderTextColor={colors.textSecondary}
            returnKeyType="search"
          />
          <FlatList
            data={rows}
            keyExtractor={r => r.key}
            renderItem={renderRow}
            contentContainerStyle={styles.listContent}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={<Text style={styles.noResults}>{t.archive.noResults}</Text>}
            ListFooterComponent={!searching || rows.some(r => r.kind === 'list')
              ? <Text style={styles.hint}>{t.archive.swipeHint}</Text>
              : null}
          />
        </>
      )}
    </View>
  );
}

function createStyles(c: typeof darkColors) {
  return StyleSheet.create({
    search: {
      backgroundColor: c.bgCard,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 8,
      padding: 12,
      color: c.textPrimary,
      fontSize: 16,
      margin: 16,
      marginBottom: 4,
    },
    listContent: { padding: 16, paddingTop: 12, paddingBottom: 100 },
    section: {
      color: c.textSecondary,
      fontSize: 12,
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: 0.5,
      marginTop: 4,
      marginBottom: 8,
    },

    card: {
      backgroundColor: c.bgCard,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: c.border,
      padding: 14,
      flexDirection: 'row',
      alignItems: 'center',
      opacity: 0.9,
    },
    cardName: { color: c.textPrimary, fontSize: 15, fontWeight: '600' },
    cardMeta: { color: c.textSecondary, fontSize: 12, marginTop: 3 },

    // Item do histórico: só leitura (sem borda de card "tocável").
    itemCard: {
      backgroundColor: c.bgSecondary,
      borderRadius: 10,
      paddingVertical: 10,
      paddingHorizontal: 14,
      marginBottom: 8,
    },
    itemName: { color: c.textPrimary, fontSize: 15, fontWeight: '600', marginBottom: 4 },
    occRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 3 },
    occList: { flex: 1, color: c.textSecondary, fontSize: 13 },
    occQty: { color: c.textSecondary, fontSize: 13 },
    occPaid: { color: c.success, fontSize: 13, fontWeight: '600', minWidth: 72, textAlign: 'right' },
    occNoPrice: { color: c.textMuted, fontWeight: '400' },

    hint: { color: c.textMuted, fontSize: 12, textAlign: 'center', marginTop: 12 },
    noResults: { color: c.textSecondary, fontSize: 14, textAlign: 'center', marginTop: 40 },

    empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
    emptyIcon: { fontSize: 56, marginBottom: 16 },
    emptyTitle: { color: c.textPrimary, fontSize: 18, fontWeight: '700', marginBottom: 8 },
    emptyHint: { color: c.textSecondary, fontSize: 14, textAlign: 'center', lineHeight: 20 },
  });
}
