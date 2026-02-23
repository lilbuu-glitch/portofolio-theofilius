'use client'

import { useState, useEffect } from 'react'
import { Briefcase, Calendar, MapPin, Building, TrendingUp } from 'lucide-react'

const experiences = [
  {
    title: 'Senior Data Analyst',
    company: 'TechCorp Solutions',
    location: 'San Francisco, CA',
    period: '2022 - Present',
    type: 'Full-time',
    description: 'Leading data analysis initiatives for enterprise clients, developing automated reporting systems, and implementing BigQuery solutions for real-time analytics.',
    achievements: [
      'Reduced data processing time by 75% through automation',
      'Implemented real-time dashboard for 500K+ daily users',
      'Led cross-functional team of 5 analysts',
      'Achieved 99.9% data accuracy in critical reports'
    ],
    technologies: ['BigQuery', 'Python', 'SQL', 'Looker Studio', 'Gmail API'],
    gradient: 'from-blue-500 to-purple-500'
  },
  {
    title: 'Business Intelligence Analyst',
    company: 'DataDriven Inc.',
    location: 'New York, NY',
    period: '2020 - 2022',
    type: 'Full-time',
    description: 'Developed BI solutions and automated workflows for financial services clients, focusing on regulatory compliance and risk analysis.',
    achievements: [
      'Built automated compliance reporting system',
      'Reduced manual data entry by 80%',
      'Implemented WhatsApp Cloud API for client communications',
      'Created PRDs for 3 major product launches'
    ],
    technologies: ['SQL', 'Python', 'Tableau', 'WhatsApp API', 'Apache Airflow'],
    gradient: 'from-green-500 to-teal-500'
  },
  {
    title: 'Data Analyst Consultant',
    company: 'Analytics Pro Consulting',
    location: 'Remote',
    period: '2019 - 2020',
    type: 'Contract',
    description: 'Provided data analysis consulting for startups and SMBs, specializing in e-commerce analytics and customer behavior analysis.',
    achievements: [
      'Helped 15+ clients optimize their data strategies',
      'Increased average client revenue by 35%',
      'Developed custom automation scripts for each client',
      'Maintained 100% client satisfaction rate'
    ],
    technologies: ['Python', 'SQL', 'Google Analytics', 'Mixpanel', 'Zapier'],
    gradient: 'from-orange-500 to-red-500'
  },
  {
    title: 'Junior Data Analyst',
    company: 'StartUpHub',
    location: 'Austin, TX',
    period: '2018 - 2019',
    type: 'Full-time',
    description: 'Started career analyzing user behavior and product metrics for a fast-growing SaaS startup, learning data analysis best practices.',
    achievements: [
      'Analyzed user behavior for 100K+ monthly active users',
      'Built first automated reporting system',
      'Contributed to 3 major product improvements',
      'Promoted after 12 months based on performance'
    ],
    technologies: ['SQL', 'Excel', 'Google Analytics', 'Basic Python', 'Tableau'],
    gradient: 'from-purple-500 to-pink-500'
  }
]

const education = [
  {
    degree: 'Bachelor of Science in Data Science',
    school: 'University of Technology',
    location: 'Boston, MA',
    period: '2014 - 2018',
    description: 'Graduated Magna Cum Laude with specialization in Machine Learning and Statistical Analysis.',
    achievements: ['Dean\'s List all semesters', 'Data Science Club President', 'Published 2 research papers']
  }
]

export default function ExperienceTimeline() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience')

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('experience')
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
    <section id="experience" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Professional Journey</span>
          </h2>
          <p className="text-textSecondary text-lg max-w-2xl mx-auto">
            5+ years of experience transforming data into business value
          </p>
        </div>

        <div className={`flex justify-center mb-12 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-surface rounded-lg p-1 border border-border">
            <button
              onClick={() => setActiveTab('experience')}
              className={`px-6 py-2 rounded-md transition-all duration-300 ${
                activeTab === 'experience'
                  ? 'bg-primary text-white'
                  : 'text-textSecondary hover:text-text'
              }`}
            >
              Experience
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`px-6 py-2 rounded-md transition-all duration-300 ${
                activeTab === 'education'
                  ? 'bg-primary text-white'
                  : 'text-textSecondary hover:text-text'
              }`}
            >
              Education
            </button>
          </div>
        </div>

        {activeTab === 'experience' && (
          <div className="relative">
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-px h-full w-0.5 bg-border" />
            
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={exp.title}
                  className={`relative flex items-center transition-all duration-1000 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                  }`}
                  style={{ 
                    transitionDelay: `${300 + index * 200}ms`,
                    flexDirection: index % 2 === 0 ? 'row' : 'row-reverse'
                  }}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className="bg-surface rounded-2xl p-6 border border-border card-hover inline-block text-left max-w-md">
                      <div className={`h-1 bg-gradient-to-r ${exp.gradient} rounded-t-2xl -m-6 mb-6`} />
                      
                      <div className="flex items-center gap-2 mb-3">
                        <Building className="w-4 h-4 text-primary" />
                        <span className="text-primary font-semibold">{exp.company}</span>
                        <span className="text-textMuted text-sm">• {exp.type}</span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-text mb-2">{exp.title}</h3>
                      
                      <div className="flex items-center gap-4 text-textSecondary text-sm mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                      
                      <p className="text-textSecondary text-sm leading-relaxed mb-4">
                        {exp.description}
                      </p>
                      
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-text mb-2">Key Achievements</h4>
                        <ul className="space-y-1">
                          {exp.achievements.map((achievement) => (
                            <li key={achievement} className="flex items-start gap-2 text-xs text-textSecondary">
                              <TrendingUp className="w-3 h-3 text-primary mt-0.5 flex-shrink-0" />
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-surfaceLight rounded text-xs text-textSecondary border border-border"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background" />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'education' && (
          <div className="max-w-4xl mx-auto">
            {education.map((edu, index) => (
              <div
                key={edu.degree}
                className={`bg-surface rounded-2xl p-8 border border-border transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${300 + index * 200}ms` }}
              >
                <div className={`h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-t-2xl -m-8 mb-8`} />
                
                <h3 className="text-2xl font-bold text-text mb-3">{edu.degree}</h3>
                
                <div className="flex items-center gap-2 mb-4">
                  <Building className="w-5 h-5 text-primary" />
                  <span className="text-primary font-semibold">{edu.school}</span>
                </div>
                
                <div className="flex items-center gap-4 text-textSecondary text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{edu.period}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{edu.location}</span>
                  </div>
                </div>
                
                <p className="text-textSecondary leading-relaxed mb-6">
                  {edu.description}
                </p>
                
                <div>
                  <h4 className="text-sm font-semibold text-text mb-3">Achievements</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {edu.achievements.map((achievement) => (
                      <div key={achievement} className="flex items-center gap-2 text-sm text-textSecondary">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        {achievement}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
