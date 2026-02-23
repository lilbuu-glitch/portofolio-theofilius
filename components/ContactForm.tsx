'use client'

import { useState, useEffect } from 'react'
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter } from 'lucide-react'

export default function ContactForm() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('contact')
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // UI only - no actual submission
    console.log('Form submitted:', formData)
    alert('Thank you for your message! This is a UI demo only.')
  }

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Get In Touch</span>
          </h2>
          <p className="text-textSecondary text-lg max-w-2xl mx-auto">
            Let's discuss how I can help transform your data into actionable insights
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="bg-surface rounded-2xl p-8 border border-border h-full">
              <h3 className="text-2xl font-bold text-text mb-6">Let's Connect</h3>
              <p className="text-textSecondary mb-8 leading-relaxed">
                I'm always interested in discussing new opportunities, challenging projects, 
                or how data analytics can transform your business. Feel free to reach out!
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-text font-medium">Email</div>
                    <div className="text-textSecondary text-sm">theofilius@example.com</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-text font-medium">Phone</div>
                    <div className="text-textSecondary text-sm">+1 (555) 123-4567</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-text font-medium">Location</div>
                    <div className="text-textSecondary text-sm">San Francisco, CA</div>
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-8">
                <h4 className="text-text font-medium mb-4">Follow Me</h4>
                <div className="flex gap-4">
                  <a 
                    href="https://github.com/lilbuu-glitch" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 bg-surfaceLight rounded-lg hover:bg-primary/10 transition-colors group"
                  >
                    <Github className="w-5 h-5 text-textSecondary group-hover:text-primary" />
                  </a>
                  <a 
                    href="#" 
                    className="p-3 bg-surfaceLight rounded-lg hover:bg-primary/10 transition-colors group"
                  >
                    <Linkedin className="w-5 h-5 text-textSecondary group-hover:text-primary" />
                  </a>
                  <a 
                    href="#" 
                    className="p-3 bg-surfaceLight rounded-lg hover:bg-primary/10 transition-colors group"
                  >
                    <Twitter className="w-5 h-5 text-textSecondary group-hover:text-primary" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="bg-surface rounded-2xl p-8 border border-border">
              <h3 className="text-2xl font-bold text-text mb-6">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-text mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-surfaceLight border border-border rounded-lg text-text placeholder-textMuted focus:outline-none focus:border-primary transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-text mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-surfaceLight border border-border rounded-lg text-text placeholder-textMuted focus:outline-none focus:border-primary transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-text mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-surfaceLight border border-border rounded-lg text-text focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="">Select a subject</option>
                    <option value="project">Project Discussion</option>
                    <option value="consultation">Consultation</option>
                    <option value="collaboration">Collaboration</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-surfaceLight border border-border rounded-lg text-text placeholder-textMuted focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Tell me about your project or inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-primary hover:bg-primaryLight text-white font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  Send Message
                </button>
              </form>

              <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
                <p className="text-textSecondary text-sm text-center">
                  <strong>Note:</strong> This is a UI demo only. No actual message will be sent.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className={`mt-16 text-center transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gradient-to-r from-primary/10 to-primaryLight/10 rounded-2xl p-8 border border-primary/20">
            <h3 className="text-2xl font-bold text-text mb-4">Ready to Get Started?</h3>
            <p className="text-textSecondary mb-6 max-w-2xl mx-auto">
              Whether you need help with data analysis, automation, or API integration, 
              I'm here to help you achieve your business goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:theofilius@example.com" 
                className="px-8 py-3 bg-primary hover:bg-primaryLight text-white font-semibold rounded-lg transition-all duration-300"
              >
                Email Me Directly
              </a>
              <a 
                href="https://github.com/lilbuu-glitch" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-3 border border-primary text-primary hover:bg-primary hover:text-white font-semibold rounded-lg transition-all duration-300"
              >
                View GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
