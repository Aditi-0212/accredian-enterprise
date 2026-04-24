'use client'
import { useState } from 'react'
import { Clock, Users, Award, ArrowRight } from 'lucide-react'

const categories = ['All', 'Data & AI', 'Management', 'Technology', 'Product', 'Finance']

const programs = [
  {
    category: 'Data & AI',
    title: 'Executive Program in Data Science & AI',
    university: 'IIT Mandi',
    duration: '6 Months',
    participants: '30 Seats',
    level: 'Advanced',
    badge: 'Bestseller',
    badgeColor: 'bg-orange-100 text-orange-700',
    img: '📊',
    color: 'from-blue-600 to-brand-700',
  },
  {
    category: 'Management',


    title: 'Senior Leadership Program',
    university: 'IIM Kozhikode',
    duration: '12 Months',
    participants: '25 Seats',
    level: 'Executive',
    badge: 'New',
    badgeColor: 'bg-green-100 text-green-700',
    img: '👔',
    color: 'from-purple-600 to-indigo-700',
  },
  {
    category: 'Technology',
    title: 'Full Stack & Cloud Engineering',
    university: 'IIT Roorkee',
    duration: '9 Months',
    participants: '40 Seats',
    level: 'Intermediate',
    badge: 'Popular',
    badgeColor: 'bg-blue-100 text-blue-700',
    img: '💻',
    color: 'from-emerald-600 to-teal-700',
  },
  {
    category: 'Product',
    title: 'Product Management Excellence',
    university: 'IIM Lucknow',
    duration: '5 Months',
    participants: '35 Seats',
    level: 'Intermediate',
    badge: 'Trending',
    badgeColor: 'bg-pink-100 text-pink-700',
    img: '🚀',
    color: 'from-rose-600 to-pink-700',
  },
  {
    category: 'Data & AI',
    title: 'Machine Learning for Business',
    university: 'IIT Bombay',
    duration: '4 Months',
    participants: '50 Seats',
    level: 'Beginner',
    badge: 'Bestseller',
    badgeColor: 'bg-orange-100 text-orange-700',
    img: '🤖',
    color: 'from-cyan-600 to-blue-700',
  },
  {
    category: 'Finance',
    title: 'Financial Strategy & Value Creation',
    university: 'IIM Bangalore',
    duration: '8 Months',
    participants: '20 Seats',
    level: 'Advanced',
    badge: 'Premium',
    badgeColor: 'bg-yellow-100 text-yellow-700',
    img: '💰',
    color: 'from-amber-600 to-yellow-700',
  },
]

export default function Programs() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProgram, setSelectedProgram] = useState(null)

  const filtered = activeCategory === 'All'
    ? programs
    : programs.filter((p) => p.category === activeCategory)

  return (
    <section id="programs" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="section-label">Programs</span>
          <h2 className="section-title mb-4">
            200+ Programs Across{' '}
            <span className="gradient-text">Every Domain</span>
          </h2>
          <p className="section-subtitle mx-auto">
            From data science to leadership — find accredited programs from India's top institutions, tailored for enterprise cohorts.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-200'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-brand-300 hover:text-brand-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((prog, i) => (
            <div key={prog.title} className="bg-white rounded-2xl overflow-hidden border border-gray-100 card-hover group">
              {/* Card Header */}
              <div className={`h-36 bg-gradient-to-br ${prog.color} relative flex items-center justify-center`}>
                <span className="text-6xl">{prog.img}</span>
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${prog.badgeColor}`}>
                  {prog.badge}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-semibold text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full">
                    {prog.category}
                  </span>
                  <span className="text-xs text-gray-400">{prog.level}</span>
                </div>

                <h3 className="font-bold text-gray-900 mb-1 leading-snug group-hover:text-brand-600 transition-colors">
                  {prog.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4">by {prog.university}</p>

                <div className="flex items-center gap-4 text-xs text-gray-500 border-t border-gray-100 pt-4">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    {prog.duration}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-gray-400" />
                    {prog.participants}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-gray-400" />
                    Certified
                  </div>
                </div>

                <button
                  onClick={() => setSelectedProgram(prog)}
                  className="mt-4 w-full py-2.5 border border-brand-200 text-brand-600 text-sm font-semibold rounded-xl hover:bg-brand-600 hover:text-white transition-all duration-200 group-hover:bg-brand-600 group-hover:text-white"
                >
                  View Program
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#contact"
            className="btn-primary inline-flex"
          >
            Explore All Programs <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
      {selectedProgram && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white rounded-2xl p-6 w-[90%] max-w-md relative">

      {/* Close */}
      <button
        onClick={() => setSelectedProgram(null)}
        className="absolute top-3 right-3 text-gray-500 hover:text-black"
      >
        ✕
      </button>

      <h3 className="text-xl font-bold mb-2">
        {selectedProgram.title}
      </h3>

      <p className="text-gray-500 mb-4">
        by {selectedProgram.university}
      </p>

      <div className="text-sm text-gray-600 space-y-2">
        <p>📅 Duration: {selectedProgram.duration}</p>
        <p>👥 Seats: {selectedProgram.participants}</p>
        <p>🎯 Level: {selectedProgram.level}</p>
      </div>

      <a
  href="#contact"
  onClick={() => {
    localStorage.setItem("selectedProgram", selectedProgram.title)
    setSelectedProgram(null)
  }}
  className="mt-6 w-full block text-center bg-brand-600 text-white py-2 rounded-lg"
>
  Enroll Now
</a>
    </div>
  </div>
)}
    </section>
  )
}
