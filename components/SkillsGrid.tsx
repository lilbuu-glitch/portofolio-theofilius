'use client'

import { useState, useEffect } from 'react'
import { Database, Code, FileText, BarChart3, Cloud, Cpu, GitBranch, Shield, Brain, Globe, MessageSquare, Layers } from 'lucide-react'

const skills = [
  {
    category: 'Data & Analytics',
    icon: Database,
    items: [
      { name: 'SQL', level: 95, color: 'from-blue-500 to-cyan-500' },
      { name: 'BigQuery', level: 90, color: 'from-purple-500 to-pink-500' },
      { name: 'Python', level: 88, color: 'from-green-500 to-teal-500' },
      { name: 'Pandas', level: 85, color: 'from-orange-500 to-red-500' },
    ]
  },
  {
    category: 'Automation & APIs',
    icon: Code,
    items: [
      { name: 'Python Automation', level: 92, color: 'from-blue-500 to-purple-500' },
      { name: 'Gmail API', level: 88, color: 'from-green-500 to-cyan-500' },
      { name: 'WhatsApp Cloud API', level: 85, color: 'from-orange-500 to-pink-500' },
      { name: 'REST APIs', level: 90, color: 'from-purple-500 to-blue-500' },
    ]
  },
  {
    category: 'Documentation',
    icon: FileText,
    items: [
      { name: 'PRD Writing', level: 93, color: 'from-blue-500 to-green-500' },
      { name: 'System Documentation', level: 90, color: 'from-purple-500 to-orange-500' },
      { name: 'Technical Writing', level: 88, color: 'from-cyan-500 to-pink-500' },
      { name: 'User Guides', level: 85, color: 'from-red-500 to-blue-500' },
    ]
  },
  {
    category: 'Business Intelligence',
    icon: BarChart3,
    items: [
      { name: 'Data Analysis', level: 94, color: 'from-blue-500 to-purple-500' },
      { name: 'Looker Studio', level: 87, color: 'from-green-500 to-cyan-500' },
      { name: 'Tableau', level: 82, color: 'from-orange-500 to-red-500' },
      { name: 'Power BI', level: 80, color: 'from-purple-500 to-pink-500' },
    ]
  },
  {
    category: 'Cloud & Infrastructure',
    icon: Cloud,
    items: [
      { name: 'Google Cloud', level: 85, color: 'from-blue-500 to-green-500' },
      { name: 'AWS', level: 78, color: 'from-purple-500 to-orange-500' },
      { name: 'Docker', level: 75, color: 'from-cyan-500 to-pink-500' },
      { name: 'CI/CD', level: 80, color: 'from-red-500 to-blue-500' },
    ]
  },
  {
    category: 'Process Optimization',
    icon: Cpu,
    items: [
      { name: 'Workflow Automation', level: 91, color: 'from-blue-500 to-purple-500' },
      { name: 'Process Mapping', level: 88, color: 'from-green-500 to-cyan-500' },
      { name: 'Lean Principles', level: 85, color: 'from-orange-500 to-red-500' },
      { name: 'Six Sigma', level: 78, color: 'from-purple-500 to-pink-500' },
    ]
  }
]

const additionalSkills = [
  { icon: GitBranch, name: 'Version Control', level: 90 },
  { icon: Shield, name: 'Data Security', level: 85 },
  { icon: Brain, name: 'Machine Learning', level: 75 },
  { icon: Globe, name: 'Web Development', level: 70 },
  { icon: MessageSquare, name: 'Communication', level: 95 },
  { icon: Layers, name: 'System Architecture', level: 82 },
]

export default function SkillsGrid() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('skills')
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
    <section id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Technical Skills</span>
          </h2>
          <p className="text-textSecondary text-lg max-w-2xl mx-auto">
            Comprehensive expertise across data, automation, and business analysis
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skills.map((category, categoryIndex) => (
            <div
              key={category.category}
              className={`bg-surface rounded-2xl p-6 border border-border transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${categoryIndex * 150}ms` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <category.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-text">{category.category}</h3>
              </div>
              
              <div className="space-y-4">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="group"
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-textSecondary group-hover:text-text transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-xs text-primary font-semibold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-surfaceLight rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out rounded-full`}
                        style={{
                          width: isVisible ? `${skill.level}%` : '0%',
                          transitionDelay: `${categoryIndex * 150 + 200}ms`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={`bg-surface rounded-2xl p-8 border border-border transition-all duration-1000 delay-900 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-2xl font-bold text-text mb-8 text-center">Additional Competencies</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {additionalSkills.map((skill, index) => (
              <div
                key={skill.name}
                className="text-center group"
                style={{ transitionDelay: `${1000 + index * 100}ms` }}
              >
                <div className={`inline-flex p-4 bg-surfaceLight rounded-lg mb-3 group-hover:bg-primary/10 transition-all duration-300 ${
                  isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                }`}>
                  <skill.icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                </div>
                <div className="text-sm font-medium text-text mb-1">{skill.name}</div>
                <div className="text-xs text-primary">{skill.level}%</div>
              </div>
            ))}
          </div>
        </div>

        <div className={`mt-16 text-center transition-all duration-1000 delay-1200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gradient-to-r from-primary/10 to-primaryLight/10 rounded-2xl p-8 border border-primary/20">
            <h3 className="text-2xl font-bold text-text mb-4">Certifications & Training</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {['Google Data Analytics', 'AWS Certified Cloud Practitioner', 'Python for Data Science', 'SQL Advanced Certification', 'Agile Project Management'].map((cert) => (
                <span
                  key={cert}
                  className="px-4 py-2 bg-surface rounded-full text-sm text-textSecondary border border-border"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
