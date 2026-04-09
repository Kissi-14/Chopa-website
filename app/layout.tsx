import type { Metadata } from 'next';
import { DM_Sans, Fraunces } from 'next/font/google';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

/* Placeholder for custom Chopa serif — swap /public/fonts when ready */
const chopaSerif = Fraunces({
  subsets: ['latin'],
  variable: '--font-chopa-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Chopa — Text. Order. Eat. That’s it.',
  description:
    'More channels. More customers. One kitchen. Order by QR, SMS, or USSD — MoMo built in.',
  metadataBase: new URL('https://chopa.vercel.app'),
  openGraph: {
    title: 'Chopa',
    description: 'Text. Order. Eat. That’s it.',
    url: 'https://chopa.vercel.app',
    siteName: 'Chopa',
    locale: 'en_GH',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${chopaSerif.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
