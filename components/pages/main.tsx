'use client'

import { HeroSection } from '@/components/sections/mainSections/HeroSection'
import { AboutSection } from '@/components/sections/mainSections/AboutSection'
import { MembersSection } from '@/components/sections/mainSections/MembersSection'
import { EventSection } from '@/components/sections/mainSections/EventSection'

export function MainPage() {
    // Hero Section, Three Pillars, About, Stats, Events, Committees, Members, Newsletter 등
  return (
    <div>
      {/* Hero Section */}
      <HeroSection/>
      {/* About Section */}
      <AboutSection/>
      {/* Members Section */}
      <MembersSection/>
      {/* Events Section */}
      <EventSection/>
    </div>
  )
}