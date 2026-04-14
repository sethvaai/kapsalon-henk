import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kapsalon Henk - De Beste Kapper van Amsterdam!!!",
  description: "Kapsalon Henk, al 30 jaar de beste kapper. Kom langs of bel ons!!",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Comic+Neue:wght@400;700&family=Lobster&display=swap" rel="stylesheet" />
        {/* Intentionally bad: no viewport meta, not mobile optimized */}
      </head>
      <body>{children}</body>
    </html>
  );
}
