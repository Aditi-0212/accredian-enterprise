'use client'
import { useEffect, useState } from 'react'
import { BookOpen, Users, Award, BarChart3, Zap, Shield } from 'lucide-react'

const solutions = [
  {
    icon: BookOpen,
    title: 'Executive Education',
    description: 'World-class programs from IITs, IIMs, and global universities.',
    details:
      'Designed for senior leaders with IIT/IIM certifications, focusing on strategic decision-making and leadership growth.',
    color: 'from-blue-500 to-brand-600',
    bg: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: Users,
    title: 'Team Upskilling',
    description: 'Scale learning across departments with cohort-based programs.',
    details:
      'Enable entire teams to learn together with customized cohort-based training aligned to business goals.',
    color: 'from-purple-500 to-purple-600',
    bg: 'bg-purple-50',
    iconColor: 'text-purple-600',
  },
  {
    icon: Award,
    title: 'Accredited Certifications',
    description: 'Industry-recognized credentials from top institutions.',
    details:
      'Employees earn globally recognized certifications that boost credibility and career progression.',
    color: 'from-emerald-500 to-emerald-600',
    bg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  {
    icon: BarChart3,
    title: 'Learning Analytics',
    description: 'Real-time dashboards tracking engagement and performance.',
    details:
      'Track performance metrics, engagement levels, and ROI with detailed analytics dashboards.',
    color: 'from-orange-500 to-accent',
    bg: 'bg-orange-50',
    iconColor: 'text-orange-600',
  },
  {
    icon: Zap,
    title: 'AI-Powered Paths',
    description: 'Personalized learning journeys powered by AI.',
    details:
      'AI adapts content based on learner behavior, ensuring efficient and personalized learning journeys.',
    color: 'from-yellow-500 to-yellow-600',
    bg: 'bg-yellow-50',
    iconColor: 'text-yellow-600',
  },
  {
    icon: Shield,
    title: 'White-Label Platform',
    description: 'Deploy under your brand with full customization.',
    details:
      'Fully customizable platform with your branding, enabling seamless integration into your ecosystem.',
    color: 'from-pink-500 to-rose-600',
    bg: 'bg-pink-50',
    iconColor: 'text-pink-600',
  },
]

export default function Solutions() {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="solutions" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <span className="section-label">Our Solutions</span>
          <h2 className="section-title mb-4">
            Everything Your Enterprise
            <br />
            <span className="gradient-text">Needs to Learn & Grow</span>
          </h2>
          <p className="section-subtitle mx-auto">
            End-to-end learning infrastructure that scales from 10 to 10,000 employees — with measurable impact at every step.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((sol, i) => {
            const Icon = sol.icon
            return (
              <div
                key={sol.title}
                onClick={() => setActive(active === i ? null : i)}
                className="animate-on-scroll group relative bg-white border border-gray-100 rounded-2xl p-7 card-hover cursor-pointer overflow-hidden"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {/* Hover gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${sol.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`} />

                <div className={`w-12 h-12 ${sol.bg} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className={`w-6 h-6 ${sol.iconColor}`} />
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-brand-600 transition-colors">
                  {sol.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  {sol.description}
                </p>
                {active === i && (
                <div className="mt-3 text-sm text-gray-600 animate-fade-up">
                  {sol.details}
                </div>
                )}

                 {/* Learn more */}
                <div className="mt-5 flex items-center gap-1 text-brand-600 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  {active === i ? 'Show less' : 'Learn more'}
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
