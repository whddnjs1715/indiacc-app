'use client'

import { HeroSection } from '@/components/sections/mainSections/HeroSection'
import { AboutSection } from '@/components/sections/mainSections/AboutSection'
import { MembersSection } from '@/components/sections/mainSections/MembersSection'
import { EventSection } from '@/components/sections/mainSections/EventSection'

interface EventItem {
  _id: string
  date: string
  type?: string
  typeEs?: string
  title: string
  titleEs?: string
  location?: string
  slug: string
}

interface MemberLogo {
  _id: string
  name: string
  url?: string
  logoUrl?: string
}

export function MainPage({ events, memberLogos }: { events: EventItem[], memberLogos: MemberLogo[] }) {
    // Hero Section, Three Pillars, About, Stats, Events, Committees, Members, Newsletter 등
  return (
    <div>
      {/* Hero Section */}
      <HeroSection/>
      {/* About Section */}
      <AboutSection/>
      {/* Events Section */}
      <EventSection events={events}/>
      {/* Members Section */}
      <MembersSection memberLogos={memberLogos}/>
    </div>
  )
}