import type { Metadata, Viewport } from 'next';
import './globals.css';
import WhatsAppLiveChat from '@/components/WhatsAppLiveChat';

export const viewport: Viewport = {
  themeColor: '#7A1F2B',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://pastureandtide.com.au'),
  title: 'Wagyu Beef Online Australia | Pasture & Tide Butcher',
  description: "Australia's farm-direct Wagyu beef & artisan butcher. Order MB7+ F1 Wagyu steaks, Black Angus, lamb & pork delivered cold-chain fresh. Shop online now.",
  keywords: [
    'wagyu beef',
    'buy wagyu beef online Australia',
    'Australian F1 wagyu beef',
    'wagyu beef delivery',
    'pastureandtide.com.au',
    'pasture and tide',
    'online butcher Australia',
    'black angus steak online',
    'wholesale meat supplier',
    'cold chain meat delivery NSW',
  ],
  authors: [{ name: 'Pasture & Tide Master Butcher' }],
  creator: 'Pasture & Tide',
  publisher: 'Pasture & Tide Australia',
  alternates: {
    canonical: 'https://pastureandtide.com.au',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
  },
  openGraph: {
    title: 'Wagyu Beef Online Australia | Pasture & Tide Butcher',
    description: "Australia's farm-direct Wagyu beef & artisan butcher. Order MB7+ F1 Wagyu steaks, Black Angus, lamb & pork delivered cold-chain fresh on pastureandtide.com.au.",
    url: 'https://pastureandtide.com.au',
    siteName: "Pasture & Tide — Australia's Farm-Direct Wagyu Beef & Artisan Butcher",
    locale: 'en_AU',
    type: 'website',
    images: [
      {
        url: 'https://pastureandtide.com.au/site-logo.svg',
        width: 1200,
        height: 630,
        alt: 'Pasture & Tide — Farm-Direct Wagyu Beef Delivery Australia',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wagyu Beef Online Australia | Pasture & Tide Butcher',
    description: "Australia's farm-direct Wagyu beef & artisan butcher. Order MB7+ F1 Wagyu steaks, Black Angus, lamb & pork delivered cold-chain fresh on pastureandtide.com.au.",
    images: ['https://pastureandtide.com.au/site-logo.svg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        {children}
        <WhatsAppLiveChat />
      </body>
    </html>
  );
}
