// app/layout.tsx
import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import './globals.css';

import SmoothScroll from '@/components/providers/SmoothScroll';
import { OrderProvider } from '@/components/providers/OrderProvider';
import VideoBackground from '@/components/layout/VideoBackground';
import Navbar from '@/components/layout/Navbar';
import OrderDock from '@/components/order/OrderDock';
import OrderModal from '@/components/order/OrderModal';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const display = Sora({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-display', display: 'swap' });

export const metadata: Metadata = {
  title: 'BESSOU Supply — Fournisseur Chicha & HORECA Tunisie',
  description:
    'Catalogue B2B avec stock en temps réel : chicha, consommables, verrerie, sirops et garnitures. Commande directe via WhatsApp.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${sans.variable} ${display.variable} dark`} suppressHydrationWarning>
      <body className="text-white/85 font-sans antialiased">
        <VideoBackground />
        <OrderProvider>
          <SmoothScroll />
          <Navbar />
          <main>{children}</main>
          <OrderDock />
          <OrderModal />
        </OrderProvider>
      </body>
    </html>
  );
}