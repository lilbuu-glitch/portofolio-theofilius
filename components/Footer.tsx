'use client'

import { useState, useEffect } from 'react'
import { Github, Mail, ArrowUp } from 'lucide-react'

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('footer')
      if (element) {
        const rect = element.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.8) {
          setIsVisible(true)
        }
      }

      setShowScrollTop(window.pageYOffset > 300)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <footer id="footer" className="py-12 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-text mb-2">Theofilius</h3>
              <p className="text-textSecondary">Data & Business Analyst</p>
            </div>

            <div className="flex justify-center gap-6 mb-8">
              <a 
                href="https://github.com/lilbuu-glitch" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-surfaceLight rounded-lg hover:bg-primary/10 transition-all duration-300 group"
              >
                <Github className="w-5 h-5 text-textSecondary group-hover:text-primary" />
              </a>
              <a 
                href="mailto:theofilius@example.com" 
                className="p-3 bg-surfaceLight rounded-lg hover:bg-primary/10 transition-all duration-300 group"
              >
                <Mail className="w-5 h-5 text-textSecondary group-hover:text-primary" />
              </a>
            </div>

            <div className="space-y-4 text-textSecondary text-sm">
              <p>Transforming data into actionable business insights</p>
              <div className="flex flex-wrap justify-center gap-6 text-xs">
                <span>SQL & BigQuery</span>
                <span>•</span>
                <span>Python Automation</span>
                <span>•</span>
                <span>API Integration</span>
                <span>•</span>
                <span>PRD & Documentation</span>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-textMuted text-xs">
                © 2024 Theofilius. Built with Next.js, TypeScript & Tailwind CSS.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 bg-primary hover:bg-primaryLight text-white rounded-full shadow-lg transition-all duration-300 z-50 group"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
        </button>
      )}
    </>
  )
}
