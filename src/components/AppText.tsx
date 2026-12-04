// ===========================
// TEXTO COM LIMITE DE ESCALA DE FONTE
// ===========================
// Todo Text/TextInput do app vem daqui, não de 'react-native' (o ESLint
// bloqueia o import direto). Com a fonte grande do sistema, o texto cresce
// até MAX_FONT_SCALE e para: acima disso botões e cabeçalhos quebravam.
// No React 19 o ref chega como prop comum, então ele passa pelo {...props}.

import React from 'react';
import {
  // eslint-disable-next-line no-restricted-imports
  Text as RNText,
  // eslint-disable-next-line no-restricted-imports
  TextInput as RNTextInput,
} from 'react-native';

export const MAX_FONT_SCALE = 1.3;

export function Text(props: React.ComponentPropsWithRef<typeof RNText>) {
  return <RNText maxFontSizeMultiplier={MAX_FONT_SCALE} {...props} />;
}

export function TextInput(props: React.ComponentPropsWithRef<typeof RNTextInput>) {
  return <RNTextInput maxFontSizeMultiplier={MAX_FONT_SCALE} {...props} />;
}

// Tipo da instância, para `useRef<TextInput>(null)` continuar funcionando.
export type TextInput = RNTextInput;
