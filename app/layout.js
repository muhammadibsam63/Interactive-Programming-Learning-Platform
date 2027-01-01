import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Nav, Footer, Toasts, Preloader, ErrorBoundary, MotionFX } from '@/components/Chrome';

const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-grotesk', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://codeverse-x.vercel.app';
export const metadata = {
  metadataBase: new URL(base),
  title: { default: 'CODEVERSE X — Enter the Universe', template: '%s · CODEVERSE X' },
  description: 'A new dimension of programming education. Explore immersive 3D learning worlds, learn with an intelligent AI mentor, practice in a professional Code Lab and build real software.',
  keywords: ['learn programming', 'coding courses', 'JavaScript', 'React', 'Python', 'AI mentor', 'code lab', 'programming games'],
  openGraph: {
    title: 'CODEVERSE X — Enter the Universe',
    description: 'Explore. Learn. Code. Build. Conquer. Interactive worlds, AI mentor, Code Lab, missions and arena.',
    type: 'website', siteName: 'CODEVERSE X', url: base,
  },
  twitter: { card: 'summary_large_image', title: 'CODEVERSE X — Enter the Universe', description: 'The future of interactive programming education.' },
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="notranslate" translate="no">
      <body className={`${grotesk.variable} ${inter.variable} ${mono.variable}`}>
        <Preloader /><MotionFX />
        <Nav />
        <main><ErrorBoundary>{children}</ErrorBoundary></main>
        <Footer />
        <Toasts />
      </body>
    </html>
  );
}
