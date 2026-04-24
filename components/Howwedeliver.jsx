'use client'
import { Phone, FileText, Users, BarChart3 } from 'lucide-react'

const steps = [
  {
    step: '01',
    icon: Phone,
    title: 'Discovery Call',
    description: 'We understand your workforce challenges, goals, skill gaps, and organizational structure through a detailed consultation.',
    color: 'from-blue-500 to-brand-600',
    accent: 'bg-blue-50 text-blue-600',
  },
  {
    step: '02',
    icon: FileText,
    title: 'Custom Program Design',
    description: 'Our team curates the perfect program mix from 200+ offerings, aligned to your business outcomes and employee levels.',
    color: 'from-purple-500 to-purple-700',
    accent: 'bg-purple-50 text-purple-600',
  },
  {
    step: '03',
    icon: Users,
    title: 'Cohort Launch',
    description: 'We handle everything — enrollments, LMS setup, faculty coordination, and live support for your cohort.',
    color: 'from-emerald-500 to-teal-600',
    accent: 'bg-emerald-50 text-emerald-600',
  },
  {
    step: '04',
    icon: BarChart3,
    title: 'Measure ROI',
    description: 'Track learning outcomes, completion rates, skill improvements, and business impact through our analytics dashboard.',
    color: 'from-orange-500 to-accent',
    accent: 'bg-orange-50 text-orange-600',
  },
]

export default function HowItWorks() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="section-label">How It Works</span>
          <h2 className="section-title mb-4">
            From Discovery to{' '}
            <span className="gradient-text">Measurable Impact</span>
          </h2>
          <p className="section-subtitle mx-auto">
            A proven 4-step process that takes your workforce transformation from idea to execution in weeks.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-16 left-1/2 -translate-x-1/2 w-3/4 h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-orange-200 z-0" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <div key={step.step} className="flex flex-col items-center text-center group">
                  {/* Icon with step number */}
                  <div className="relative mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center text-xs font-bold text-gray-600">
                      {i + 1}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* CTA row */}
        <div className="mt-16 bg-gradient-to-r from-brand-600 to-brand-800 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Ready to Transform Your Workforce?
            </h3>
            <p className="text-white/70">Get started in as little as 2 weeks. Our team is ready.</p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <a href="#contact" className="btn-outline-white px-6 py-3.5">
              Talk to Sales
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-brand-700 font-semibold rounded-xl hover:bg-brand-50 transition-all shadow-lg">
              Schedule Demo
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
