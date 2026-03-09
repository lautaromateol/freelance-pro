import { HeroSection } from "@/components/landing/hero"
import { StatsBar } from "@/components/landing/stats-bar"
import { FeaturesSection } from "@/components/landing/features"
import { TestimonialsSection } from "@/components/landing/testimonials"
import { CtaSection } from "@/components/landing/cta"
import { LandingFooter } from "@/components/landing/footer"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex-1">
        <HeroSection />
        <StatsBar />
        <FeaturesSection />
        <TestimonialsSection />
        <CtaSection />
      </main>
      <LandingFooter />
    </div>
  )
}
