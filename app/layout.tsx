'use client'

import { Montserrat, Open_Sans } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { Header } from "@/components/sections/Header";
import { TopBar } from "@/components/sections/TopBar";
import { Footer } from "@/components/sections/Footer";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
      <html lang="en" className={`${montserrat.variable} ${openSans.variable}`}>
        <body className="font-open-sans bg-gray-50 text-gray-900 overflow-x-hidden">
          <LanguageProvider>
            <div className="sticky top-0 z-50">
              <TopBar />
              <Header />
            </div>
            {children}
            <Footer/>
          </LanguageProvider>
        </body>
      </html>
  );
}