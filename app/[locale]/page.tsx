import Navbar from "@/components/navbar/Navbar"
import Hero from "@/components/hero/Hero"
import Awareness from "@/components/awareness/Awareness"
import Mission from "@/components/mission/Mission"
import Impact from "@/components/impact/Impact"
import Community from "@/components/community/Community"
import Future from "@/components/future/Future"
import Footer from "@/components/footer/Footer"
import WhyUs from "@/components/home/WhyUse"
import HowItWorks from "@/components/home/HowItWorks"
import BusinessSolutions from "@/components/home/BusinessSolutions"
import ParallaxBlock from "@/components/home/ImageReveal"
import RevealImageSection from "@/components/home/ImageReveal"
import ImageBanner from "@/components/home/ImageReveal"
import ImageReveal from "@/components/home/ImageReveal"

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <Hero />
      <Awareness />
      <Mission />
      <WhyUs />
      <HowItWorks />
      <BusinessSolutions />
      <Community />
      <Footer />
    </main>
  )
}