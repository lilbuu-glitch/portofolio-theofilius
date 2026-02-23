import Hero from '@/components/Hero'
import About from '@/components/About'
import ImpactCards from '@/components/ImpactCards'
import Projects from '@/components/Projects'
import SkillsGrid from '@/components/SkillsGrid'
import ExperienceTimeline from '@/components/ExperienceTimeline'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <div className="fixed inset-0 gradient-bg pointer-events-none" />
      <div className="relative z-10">
        <Hero />
        <About />
        <ImpactCards />
        <Projects />
        <SkillsGrid />
        <ExperienceTimeline />
        <ContactForm />
        <Footer />
      </div>
    </main>
  )
}
