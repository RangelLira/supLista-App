// ===========================
// ÍCONE DE PESSOA (substitui os emojis 👤 / 👥)
// ===========================
// Emoji não aceita cor (o 👤 do Android é azul fixo e brigava com o tema).
// Desenho vetorial: cabeça + ombros, na cor que vier (normalmente colors.primary).

import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

type Props = { color: string; size?: number; pair?: boolean };

// Uma pessoa num quadro 24×24.
const HEAD = { cx: 12, cy: 8, r: 4 };
const BODY = 'M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7v1H4z';

export default function PersonIcon({ color, size = 16, pair = false }: Props) {
  if (!pair) {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Circle {...HEAD} fill={color} />
        <Path d={BODY} fill={color} />
      </Svg>
    );
  }
  // Duas pessoas (lista compartilhada): a de trás mais clara.
  return (
    <Svg width={size * 1.3} height={size} viewBox="0 0 31 24">
      <Circle cx={20} cy={7.5} r={3.6} fill={color} opacity={0.55} />
      <Path d="M13 19c0-3.8 3-6.2 7-6.2s7 2.4 7 6.2v1H13z" fill={color} opacity={0.55} />
      <Circle {...HEAD} fill={color} />
      <Path d={BODY} fill={color} />
    </Svg>
  );
}
