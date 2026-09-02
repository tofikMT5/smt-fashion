import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SMT FASHION — Premium Menswear Co-ord Sets, Uppers & Lowers",
  description:
    "SMT FASHION crafts premium co-ord sets, shirts and lowers for the modern Indian wardrobe. Free shipping across India. Order directly on WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable}`}>
      <body className="grain">{children}</body>
    </html>
  );
}
