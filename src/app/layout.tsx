import type { Metadata } from "next";
import { Manrope, Fraunces } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ 
  subsets: ["latin"],
  variable: '--font-manrope',
  weight: ['400', '500', '600'],
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: '--font-fraunces',
  weight: ['700'],
});

export const metadata: Metadata = {
  title: "Stayscape - Find Your Perfect Stay",
  description: "Discover unique vacation rentals, cabins, and villas around the world",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${fraunces.variable}`}>
        {children}
      </body>
    </html>
  );
}
