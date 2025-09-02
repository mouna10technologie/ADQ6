import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import ProgrammingCarousel from "@/components/programming-carousel"
import AIFeatures from "@/components/ai-features"
import Footer from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ProgrammingCarousel />
      <AIFeatures />
      <Footer />
    </main>
  )
}
