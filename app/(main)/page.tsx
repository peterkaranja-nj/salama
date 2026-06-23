import type { Metadata } from 'next'
import { HeroMap } from '@/components/sections/HeroMap'

export const metadata: Metadata = { title: 'Salama | A Safer Nairobi, Driven by Community' }
import { CategorySection } from '@/components/sections/CategorySection'
import { IncidentsSection } from '@/components/sections/IncidentsSection'
import { HowItWorksSection } from '@/components/sections/HowItWorksSection'
import { ReportCTASection } from '@/components/sections/ReportCTASection'

export default function HomePage() {
  return (
    <>
      <HeroMap />
      <CategorySection />
      <IncidentsSection />
      <HowItWorksSection />
      <ReportCTASection />
    </>
  )
}
