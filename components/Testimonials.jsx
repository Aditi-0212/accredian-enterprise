'use client'
import { useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Priya Menon',
    role: 'Head of Learning & Development',
    company: 'TCS',
    companyAbbr: 'TCS',
    rating: 5,
    text: 'Accredian completely transformed how we approach workforce learning. The IIT-certified programs gave our engineers the credibility they needed, and the cohort model created a phenomenal learning community internally.',
    gradient: 'from-blue-600 to-brand-700',
  },
  {
    name: 'Rahul Sharma',
    role: 'CHRO',
    company: 'Wipro',
    companyAbbr: 'WIP',
    rating: 5,
    text: 'The analytics dashboard alone was worth every rupee. We could see skill progression in real time, and the 94% completion rate blew our previous LMS out of the water. Accredian is in a league of its own.',
    gradient: 'from-purple-600 to-indigo-700',
  },
  {
    name: 'Ananya Krishnaswamy',
    role: 'VP Talent Development',
    company: 'Infosys',
    companyAbbr: 'INF',
    rating: 5,
    text: 'We rolled out the Data Science program to 500+ employees across 3 cities. Zero friction, world-class content, and our employees actually enjoyed the learning. That\'s rare with enterprise training.',
    gradient: 'from-emerald-600 to-teal-700',
  },
  {
    name: 'Aditya Gupta',
    role: 'Director of People Operations',
    company: 'HCL Tech',
    companyAbbr: 'HCL',
    rating: 5,
    text: 'What sets Accredian apart is the partnership model. They worked with us to design a curriculum specific to our technology stack. This wasn\'t off-the-shelf — it was built for us.',
    gradient: 'from-rose-600 to-pink-700',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length)
  const next = () => setActive((a) => (a + 1) % testimonials.length)

  const t = testimonials[active]

  return (
    <section id="testimonials" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label">Success Stories</span>
          <h2 className="section-title mb-4">
            What Our Enterprise{' '}
            <span className="gradient-text">Partners Say</span>
          </h2>
        </div>

        {/* Featured Testimonial */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className={`h-2 bg-gradient-to-r ${t.gradient}`} />
            <div className="p-8 md:p-12">
              <Quote className="w-10 h-10 text-brand-200 mb-6" />

              <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8 italic">
                "{t.text}"
              </p>

              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                    {t.companyAbbr}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{t.name}</div>
                    <div className="text-sm text-gray-500">{t.role}, {t.company}</div>
                    <div className="flex gap-0.5 mt-1">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Nav */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={prev}
                    className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-brand-600 hover:border-brand-600 hover:text-white text-gray-600 transition-all"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="text-sm text-gray-400 font-medium">
                    {active + 1} / {testimonials.length}
                  </span>
                  <button
                    onClick={next}
                    className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-brand-600 hover:border-brand-600 hover:text-white text-gray-600 transition-all"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active ? 'bg-brand-600 w-6' : 'bg-gray-300 w-2'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Mini cards row */}
        <div className="grid md:grid-cols-4 gap-4 mt-12">
          {testimonials.map((t2, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`text-left p-4 rounded-2xl border-2 transition-all duration-200 ${
                i === active
                  ? 'border-brand-400 bg-brand-50 shadow-md'
                  : 'border-gray-100 bg-white hover:border-gray-200'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${t2.gradient} flex items-center justify-center text-white text-xs font-bold mb-2`}>
                {t2.companyAbbr}
              </div>
              <div className="text-sm font-semibold text-gray-900">{t2.name}</div>
              <div className="text-xs text-gray-400">{t2.company}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
