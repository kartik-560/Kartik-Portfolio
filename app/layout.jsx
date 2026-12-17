import './globals.css';
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StructuredData from '@/components/StructuredData';
import { SITE_URL } from '@/lib/portfolioData';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Kartik Kanzode — Full-Stack Web Developer | Next.js, React & 3D Web',
    template: '%s | Kartik Kanzode',
  },
  description:
    'Portfolio of Kartik Kanzode, an engineering student and freelance full-stack web developer building Next.js, React, Node.js, and Three.js web applications.',
  keywords: [
    'Kartik Kanzode',
    'Full-Stack Web Developer',
    'Freelance Web Developer',
    'Next.js Developer',
    'React Developer',
    'Three.js',
    'WebGL',
    'Portfolio',
  ],
  authors: [{ name: 'Kartik Kanzode', url: SITE_URL }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Kartik Kanzode',
    title: 'Kartik Kanzode — Full-Stack Web Developer | Next.js, React & 3D Web',
    description:
      'Engineering student and freelance full-stack web developer specializing in Next.js, React, Node.js, and interactive Three.js / WebGL web applications.',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'Kartik Kanzode — Full-Stack Web Developer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kartik Kanzode — Full-Stack Web Developer',
    description:
      'Engineering student and freelance full-stack web developer specializing in Next.js, React, and interactive Three.js / WebGL web applications.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/logo.png',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-[#FAF6F0] text-[#1C1917] antialiased overflow-x-hidden selection:bg-[#FF8A00]/20 selection:text-[#1C1917]">
        <StructuredData />
        <Navbar />
        <main className="min-h-screen overflow-x-hidden">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
