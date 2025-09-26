import './globals.css';
import type { Metadata } from 'next';
import { Roboto, Manrope } from 'next/font/google';

const roboto = Roboto({ subsets: ['latin'], weight: ['300','400','500'], variable: '--font-roboto' });
const manrope = Manrope({ subsets: ['latin'], weight: ['400','600','700'], variable: '--font-display' });

export const metadata: Metadata = {
  title: 'CultureAmp — Measure what matters',
  description: 'Behaviour, mindset and culture assessments',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${roboto.variable} ${manrope.variable}`}>{children}</body>
    </html>
  );
}
