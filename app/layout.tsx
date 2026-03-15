// app/layout.tsx
import type { Metadata } from 'next';
import { playfairDisplay, inter } from '@/lib/fonts';
import './globals.css';
import { Nav } from '@/components/ui/nav';
import { Footer } from '@/components/ui/footer';
import { Analytics } from '@vercel/analytics/react';

export const metadata: Metadata = {
  title: 'Aziz Yuwono - Full-Stack Developer & Creative Technologist',
  description: 'Premium portfolio featuring full-stack development, creative technology, and bespoke digital solutions.',
  keywords: ['Full-Stack Developer', 'React', 'TypeScript', 'Next.js', 'Web Design'],
  authors: [{ name: 'Aziz Yuwono' }],
  creator: 'Aziz Yuwono',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://azizyuwono.dev',
    title: 'Aziz Yuwono - Full-Stack Developer & Creative Technologist',
    description: 'Premium portfolio featuring full-stack development, creative technology, and bespoke digital solutions.',
    siteName: 'Aziz Yuwono',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aziz Yuwono - Full-Stack Developer',
    description: 'Premium portfolio featuring full-stack development, creative technology, and bespoke digital solutions.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${inter.variable}`}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://azizyuwono.dev" />
      </head>
      <body className="bg-white text-text-primary">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Nav />
        <main id="main-content" className="pt-16 md:pt-20">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
