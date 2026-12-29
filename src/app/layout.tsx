import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'osu!dle | Daily osu! Player Guessing Game',
  description:
    'Guess today\u2019s featured osu! player using country, input devices, age, peak rank, and years active.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
