import React from 'react';
import { TamaguiProvider } from 'tamagui';

import { tamaguiConfig } from '@/tamagui.config';

type Props = {
  children: React.ReactNode;
  mode?: 'light' | 'dark';
};

export function UIProvider({ children, mode = 'light' }: Props) {
  return (
    <TamaguiProvider config={tamaguiConfig} defaultTheme={mode}>
      {children}
    </TamaguiProvider>
  );
}
