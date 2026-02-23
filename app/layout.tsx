import localFont from "next/font/local";
import type { Metadata } from "next";

import "./globals.css";
import Header from "@/components/common/Header";
import ViewCanvas from "@/components/common/ViewCanvas";
import Footer from "@/components/common/Footer";

const alpino = localFont({
  src: "../public/fonts/Alpino-Variable.woff2",
  display: "swap",
  weight: "100 900",
  variable: "--font-alpino",
});

export const metadata: Metadata = {
  title: "Fizzy — Soda That Makes You Smile",
  description:
    "3–5g sugar. 9g fiber. 5 bold flavors. Fizzy is the gut-friendly soda made with real fruit juice and zero artificial sweeteners.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={alpino.variable}>
      <body className="overflow-x-hidden bg-yellow-300">
        <Header />
        <main>
          {children}
          <ViewCanvas />
        </main>
        <Footer />
      </body>
    </html>
  );
}