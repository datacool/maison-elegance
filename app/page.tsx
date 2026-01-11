import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import CollectionSection from "@/components/collection-section"
import ValuesSection from "@/components/values-section"
import TestimonialSection from "@/components/testimonial-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <AboutSection />
      <CollectionSection />
      <ValuesSection />
      <TestimonialSection />
      <Footer />
    </main>
  )
}
