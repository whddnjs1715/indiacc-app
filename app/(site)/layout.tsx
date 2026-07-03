'use client'

import { LanguageProvider } from "@/context/LanguageContext";
import { Header } from "@/components/sections/Header";
import { TopBar } from "@/components/sections/TopBar";
import { Footer } from "@/components/sections/Footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
        <div className="sticky top-0 z-50">
            <TopBar />
            <Header />
        </div>
        {children}
        <Footer/>
    </LanguageProvider>
  )
}