// ===========================
// LINHA DO TÍTULO DO CABEÇALHO
// ===========================
// Seta (‹) à esquerda, título no meio, hambúrguer à direita — os três na
// mesma linha e centralizados na altura do título. As duas laterais têm a
// mesma largura (mesmo sem botão) para o título ficar sempre no centro.
// Seta e hambúrguer são desenhados com o mesmo traço (2,5) e o mesmo tamanho.
// Fica dentro de `globalStyles.header`; o subtítulo vem logo abaixo.

import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

type Props = {
  onBack?: () => void;
  onMenu?: () => void;
  children: React.ReactNode;
};

const SLOT = 34;
const STROKE = 2.5;
const HIT = { top: 12, bottom: 12, left: 12, right: 12 };

export default function HeaderRow({ onBack, onMenu, children }: Props) {
  return (
    <View style={styles.row}>
      <View style={[styles.slot, styles.slotLeft]}>
        {onBack && (
          <TouchableOpacity onPress={onBack} hitSlop={HIT} style={styles.btn} accessibilityRole="button">
            <View style={styles.chevron} />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.center}>{children}</View>
      <View style={[styles.slot, styles.slotRight]}>
        {onMenu && (
          <TouchableOpacity onPress={onMenu} hitSlop={HIT} style={[styles.btn, styles.menu]} accessibilityRole="button">
            <View style={styles.bar} />
            <View style={styles.bar} />
            <View style={styles.bar} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { alignSelf: 'stretch', flexDirection: 'row', alignItems: 'center' },
  slot: { width: SLOT, justifyContent: 'center' },
  slotLeft: { alignItems: 'flex-start' },
  slotRight: { alignItems: 'flex-end' },
  center: { flex: 1, alignItems: 'center' },
  btn: { width: 22, height: 22, alignItems: 'center', justifyContent: 'center' },
  menu: { gap: 4 },
  bar: { width: 22, height: STROKE, borderRadius: 1.5, backgroundColor: 'white' },
  // Quadrado com duas bordas, girado 45° = "‹" com o mesmo traço das barras.
  chevron: {
    width: 13,
    height: 13,
    marginLeft: 5,
    borderLeftWidth: STROKE,
    borderBottomWidth: STROKE,
    borderColor: 'white',
    borderBottomLeftRadius: 1.5,
    transform: [{ rotate: '45deg' }],
  },
});
