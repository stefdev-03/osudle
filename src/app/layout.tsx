import type { Metadata } from 'next';
import { Literata } from 'next/font/google';
import './globals.css';

const literata = Literata({
  subsets: ['latin'],
  variable: '--font-literata',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'osu!dle | Daily osu! Player Guessing Game',
  description:
    'Guess today\u2019s featured osu! player using country, input devices, age, peak rank, and years active.',
};

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('osudle-theme');var d=s==='dark'||(s!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={literata.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen font-sans antialiased transition-colors duration-150">
        {children}
      </body>
    </html>
  );
}
