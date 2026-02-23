'use client'

import { useState, useEffect } from 'react'
import { ArrowRight, Github, Mail, Download } from 'lucide-react'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-6xl mx-auto text-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-gradient">Data & Business</span>
            <br />
            <span className="text-text">Analyst</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-textSecondary mb-8 max-w-3xl mx-auto leading-relaxed">
            Transforming complex data into actionable business insights through 
            <span className="text-primary font-semibold"> SQL & BigQuery</span>, 
            <span className="text-primary font-semibold"> Python Automation</span>, and 
            <span className="text-primary font-semibold"> API Integration</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a 
              href="#contact" 
              className="group px-8 py-4 bg-primary hover:bg-primaryLight text-white font-semibold rounded-lg transition-all duration-300 flex items-center gap-2"
            >
              Get In Touch
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a 
              href="#projects" 
              className="px-8 py-4 border border-primary text-primary hover:bg-primary hover:text-white font-semibold rounded-lg transition-all duration-300"
            >
              View Projects
            </a>
          </div>

          <div className="flex flex-wrap gap-6 justify-center items-center text-textSecondary">
            <a 
              href="https://github.com/lilbuu-glitch" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Github className="w-5 h-5" />
              <span>GitHub</span>
            </a>
            
            <a 
              href="mailto:theofilius@example.com" 
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Mail className="w-5 h-5" />
              <span>Email</span>
            </a>
            
            <button className="flex items-center gap-2 hover:text-primary transition-colors">
              <Download className="w-5 h-5" />
              <span>Resume</span>
            </button>
          </div>
        </div>

        <div className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">50+</div>
            <div className="text-textSecondary text-sm">Projects Delivered</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">10M+</div>
            <div className="text-textSecondary text-sm">Rows Processed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">100+</div>
            <div className="text-textSecondary text-sm">Automations Built</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">5+</div>
            <div className="text-textSecondary text-sm">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  )
}
