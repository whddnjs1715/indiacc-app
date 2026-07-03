'use client'

import { LanguageProvider } from "@/context/LanguageContext";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
        <Header />
        {children}
        <Footer/>
    </LanguageProvider>
  )
}