import Navbar from './components/Navbar'
import SiteAtmosphere from './components/SiteAtmosphere'
import CosmicFlowerBackground from './components/CosmicFlowerBackground'
import HeroFlowerPattern from './components/HeroFlowerPattern'
import IntroSection from './components/IntroSection'
import ServicesSection from './components/ServicesSection'
import SelectedWork from './components/SelectedWork'
import AboutSection from './components/AboutSection'
import ProcessSection from './components/ProcessSection'
import ContactCTA from './components/ContactCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-black text-text-primary">
      <SiteAtmosphere />
      <CosmicFlowerBackground />
      <Navbar />
      <div className="relative z-10">
        <main className="relative">
          <HeroFlowerPattern />
          <IntroSection />
          <ServicesSection />
          <SelectedWork />
          <AboutSection />
          <ProcessSection />
          <ContactCTA />
        </main>
        <Footer />
      </div>
    </div>
  )
}
