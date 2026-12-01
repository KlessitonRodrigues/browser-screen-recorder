import { I18nProvider } from '@/src/components/common/I18nProvider';
import { ServiceWorkerRegister } from '@/src/components/common/ServiceWorkerRegister';
import '@services/daisy-ui-storybook/global.css';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { PropsWithChildren } from 'react';

import './theme.css';

const inter = Inter({ weight: ['500'] });

export const metadata: Metadata = {
  applicationName: 'Screen Recorder',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Screen Recorder',
  },
};

export const viewport: Viewport = {
  themeColor: '#8e24aa',
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="pt">
      <body className={`${inter.className} antialiased`}>
        <I18nProvider>{children}</I18nProvider>
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
