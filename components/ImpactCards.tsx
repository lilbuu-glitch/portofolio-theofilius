'use client'

import { useState, useEffect } from 'react'
import { Bot, Database, FileText, Zap } from 'lucide-react'

const impactCards = [
  {
    icon: Bot,
    title: 'Python Automation',
    description: 'Building intelligent automation workflows that eliminate repetitive tasks and boost productivity by 80%',
    stats: ['100+ Scripts', '80% Time Saved', '99.8% Accuracy'],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Database,
    title: 'SQL & BigQuery',
    description: 'Analyzing millions of data points to uncover actionable business insights and drive strategic decisions',
    stats: ['10M+ Rows', '50+ Queries', 'Real-time Analytics'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Zap,
    title: 'API Integration',
    description: 'Seamlessly connecting Gmail API and WhatsApp Cloud API to create unified communication ecosystems',
    stats: ['25+ Integrations', '99.9% Uptime', 'Zero Latency'],
    color: 'from-orange-500 to-red-500'
  },
  {
    icon: FileText,
    title: 'PRD & Documentation',
    description: 'Creating comprehensive system documentation and PRDs that enable teams to build scalable solutions',
    stats: ['50+ Documents', '5-star Rated', 'Team Approved'],
    color: 'from-green-500 to-teal-500'
  }
]

export default function ImpactCards() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('impact-cards')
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
    <section id="impact-cards" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Core Competencies</span>
          </h2>
          <p className="text-textSecondary text-lg max-w-2xl mx-auto">
            Specialized skills that drive business transformation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {impactCards.map((card, index) => (
            <div
              key={card.title}
              className={`group relative bg-surface rounded-2xl p-6 border border-border card-hover transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
              
              <div className="relative z-10">
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${card.color} mb-4`}>
                  <card.icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-text mb-3 group-hover:text-primary transition-colors">
                  {card.title}
                </h3>
                
                <p className="text-textSecondary text-sm leading-relaxed mb-6">
                  {card.description}
                </p>
                
                <div className="space-y-2">
                  {card.stats.map((stat, statIndex) => (
                    <div key={statIndex} className="flex items-center justify-between text-sm">
                      <span className="text-textMuted">{stat.split(' ')[0]}</span>
                      <span className="text-primary font-semibold">{stat.split(' ')[1]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`mt-16 text-center transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-surface rounded-2xl p-8 border border-border max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-text mb-4">Business Impact</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">80%</div>
                <div className="text-textSecondary">Reduction in Manual Work</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">95%</div>
                <div className="text-textSecondary">Improvement in Data Accuracy</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">3x</div>
                <div className="text-textSecondary">Faster Decision Making</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
