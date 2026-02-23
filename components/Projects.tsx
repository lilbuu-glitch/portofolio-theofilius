'use client'

import { useState, useEffect } from 'react'
import { ExternalLink, Github, Calendar, TrendingUp, Users, Zap } from 'lucide-react'

const projects = [
  {
    title: 'E-commerce Analytics Dashboard',
    description: 'Built a comprehensive analytics platform for a leading e-commerce company, processing 5M+ transactions daily to provide real-time business insights.',
    tools: ['BigQuery', 'Python', 'SQL', 'Looker Studio'],
    results: ['40% increase in conversion rate', '25% reduction in inventory costs', 'Real-time decision making'],
    metrics: { revenue: '$2.5M', time: '3 months', team: '4 people' },
    icon: TrendingUp,
    gradient: 'from-blue-500 to-purple-500'
  },
  {
    title: 'Automated Customer Support System',
    description: 'Developed an intelligent automation system integrating Gmail API and WhatsApp Cloud API to handle 10K+ customer inquiries monthly with 99% accuracy.',
    tools: ['Python', 'Gmail API', 'WhatsApp Cloud', 'NLP'],
    results: ['80% reduction in response time', '95% customer satisfaction', '$50K monthly savings'],
    metrics: { tickets: '10K+', accuracy: '99%', savings: '$50K/month' },
    icon: Users,
    gradient: 'from-green-500 to-teal-500'
  },
  {
    title: 'Financial Data Pipeline',
    description: 'Created a robust ETL pipeline processing financial data from multiple sources, ensuring compliance and enabling predictive analytics for investment decisions.',
    tools: ['SQL', 'Python', 'Apache Airflow', 'PostgreSQL'],
    results: ['100% data accuracy', '50% faster reporting', 'Automated compliance checks'],
    metrics: { data: '100M+ rows', speed: '50% faster', accuracy: '100%' },
    icon: Zap,
    gradient: 'from-orange-500 to-red-500'
  },
  {
    title: 'HR Analytics Platform',
    description: 'Designed and implemented an HR analytics solution that reduced employee turnover by 30% through predictive modeling and automated reporting.',
    tools: ['BigQuery', 'Python', 'Tableau', 'R'],
    results: ['30% reduction in turnover', '60% faster hiring process', 'Improved employee satisfaction'],
    metrics: { turnover: '-30%', hiring: '60% faster', satisfaction: '+45%' },
    icon: TrendingUp,
    gradient: 'from-purple-500 to-pink-500'
  }
]

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedProject, setSelectedProject] = useState<number | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('projects')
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
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Featured Projects</span>
          </h2>
          <p className="text-textSecondary text-lg max-w-2xl mx-auto">
            Real-world solutions delivering measurable business impact
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group bg-surface rounded-2xl border border-border overflow-hidden card-hover transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
              onMouseEnter={() => setSelectedProject(index)}
              onMouseLeave={() => setSelectedProject(null)}
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />
              
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${project.gradient}`}>
                    <project.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 text-textMuted hover:text-primary transition-colors">
                      <Github className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-textMuted hover:text-primary transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-text mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-textSecondary leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-text mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 bg-surfaceLight rounded-full text-xs text-textSecondary border border-border"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-text mb-3">Key Results</h4>
                  <ul className="space-y-2">
                    {project.results.map((result) => (
                      <li key={result} className="flex items-center gap-2 text-sm text-textSecondary">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                  {Object.entries(project.metrics).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-lg font-bold text-primary">{value}</div>
                      <div className="text-xs text-textMuted capitalize">{key}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`mt-16 text-center transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-surface rounded-2xl p-8 border border-border max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-text mb-4">Project Statistics</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <div className="text-textSecondary text-sm">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <div className="text-textSecondary text-sm">On-Time Delivery</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">25+</div>
                <div className="text-textSecondary text-sm">Happy Clients</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">4.9</div>
                <div className="text-textSecondary text-sm">Average Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
