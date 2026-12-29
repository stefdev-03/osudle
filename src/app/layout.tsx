import type { Metadata } from 'next';
import { Montserrat, Nunito } from 'next/font/google';
import { BackgroundMotion } from '@/components/BackgroundMotion';
import './globals.css';

const torusFallback = Nunito({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-torus-fallback',
  display: 'swap',
});

const proximaFallback = Montserrat({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  variable: '--font-proxima-fallback',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'osu!dle | Daily osu! Player Guessing Game',
  description:
    'Guess today\u2019s featured osu! player using country, input devices, top play pp, peak rank, and account registration year.',
};

const PREFS_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('osudle-theme');var d=s==='dark'||(s!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);var m=localStorage.getItem('osudle-reduced-motion');var r=m==='true'||(m!=='false'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);document.documentElement.classList.toggle('reduced-motion',r);document.documentElement.dataset.motion=r?'reduced':'full';}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${torusFallback.variable} ${proximaFallback.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFS_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen font-sans antialiased transition-colors duration-150">
        <BackgroundMotion />
        {children}
      </body>
    </html>
  );
}
