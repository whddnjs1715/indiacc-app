'use client'

import { FooterTop } from '@/components/sections/footer/FooterTop'
import { FooterBottom } from '@/components/sections/footer/FooterBottom'
import { FooterAux } from '@/components/sections/footer/FooterAux'

export function Footer() {
  return (
    <footer className="bg-azul-marino">
      {/* <FooterTop /> */}
      <FooterBottom />
      {/* <FooterAux /> */}
    </footer>
  )
}