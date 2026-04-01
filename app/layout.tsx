import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pensiunea Victoria — Hotel in Transilvania | Sâmbăta de Sus",
    template: "%s | Pensiunea Victoria",
  },
  description:
    "Pensiunea Victoria: pensione immersa nella natura a Sâmbăta de Sus, ai piedi dei Monti Făgăraș. Camere confortevoli, relax e avventura in Transilvania, Romania. A partire da 49€ a notte.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${playfair.variable} ${dmSans.variable} antialiased scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F5F0EA] text-[#1A1A18] font-sans">
        {children}
      </body>
    </html>
  );
}
