import './globals.css';
import type { Metadata } from 'next';
import { Inter, Cormorant_Garamond } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://dreamlane.ae'),
  title: 'Dream Lane Properties LLC — Live the Dream. Own Dubai.',
  description:
    'Luxury homes, smart investments, and lifestyle living in Dubai. Explore flagship developments from Danube, DAMAC, Binghatti, and Emaar with flexible payment plans.',
  keywords: [
    'Dubai real estate',
    'luxury properties Dubai',
    'Dream Lane Properties',
    'Danube properties',
    'DAMAC properties',
    'Binghatti',
    'Emaar',
    'Dubai investment',
    'payment plans Dubai',
  ],
  openGraph: {
    title: 'Dream Lane Properties LLC — Live the Dream. Own Dubai.',
    description:
      'Luxury homes, smart investments, and lifestyle living in Dubai. Flagship developments with flexible payment plans.',
    type: 'website',
    locale: 'en_AE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dream Lane Properties LLC — Live the Dream. Own Dubai.',
    description:
      'Luxury homes, smart investments, and lifestyle living in Dubai.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="font-sans-body bg-charcoal text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
