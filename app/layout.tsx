import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  title: 'Indrayoga Retreat | Traditional Healing in the Tabanan Jungle, Bali',
  description:
    'A jungle retreat in Megati, Tabanan, Bali. Yoga and meditation, Balinese healing, waterfall treks and private rooms above the rice paddies.',
  icons: { icon: '/logo.webp' },
};

export const viewport: Viewport = { themeColor: '#1b4332', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
