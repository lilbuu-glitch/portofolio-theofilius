'use client'

import { useState, useEffect } from 'react'
import { User, Target, Zap } from 'lucide-react'

export default function About() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('about')
      if (element) {
        const rect = element.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.8) {
          setIsVisible(true)
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">About Me</span>
          </h2>
          <p className="text-textSecondary text-lg max-w-2xl mx-auto">
            Bridging the gap between data and business decisions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-text mb-2">Professional Background</h3>
                  <p className="text-textSecondary leading-relaxed">
                    Data & Business Analyst with 5+ years of experience transforming complex datasets 
                    into strategic business insights. Specialized in building automated data pipelines 
                    and integrating third-party APIs to streamline business operations.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-text mb-2">Core Focus</h3>
                  <p className="text-textSecondary leading-relaxed">
                    Expert in SQL & BigQuery for large-scale data analysis, Python automation for 
                    workflow optimization, and API integration (Gmail, WhatsApp Cloud) for 
                    seamless business communication systems.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-text mb-2">Impact Driven</h3>
                  <p className="text-textSecondary leading-relaxed">
                    Passionate about creating PRDs and system documentation that enable teams to 
                    build scalable solutions. Consistently delivered projects that reduce manual 
                    effort by 80% and improve data accuracy by 95%.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="bg-surface rounded-2xl p-8 border border-border">
              <h3 className="text-2xl font-bold text-text mb-6">Key Achievements</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="text-textSecondary">Data Processing Speed</span>
                  <span className="text-primary font-semibold">10M+ rows/hour</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="text-textSecondary">Automation Success Rate</span>
                  <span className="text-primary font-semibold">99.8%</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="text-textSecondary">API Integrations</span>
                  <span className="text-primary font-semibold">25+ systems</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="text-textSecondary">Documentation Quality</span>
                  <span className="text-primary font-semibold">5-star rated</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-textSecondary">Client Satisfaction</span>
                  <span className="text-primary font-semibold">100%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
