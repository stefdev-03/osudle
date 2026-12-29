import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "osu!dle",
  description: "Daily Wordle-style guessing game for osu! players.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
