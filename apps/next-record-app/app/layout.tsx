import { I18nProvider } from '@/src/components/common/I18nProvider';
import '@services/daisy-ui-storybook/global.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { PropsWithChildren } from 'react';

import './theme.css';

const inter = Inter({ weight: ['500'] });

export const metadata: Metadata = {};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="pt">
      <body className={`${inter.className} antialiased`}>
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
