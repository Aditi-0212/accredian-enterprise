'use client'
import { CheckCircle2, ArrowRight, Star } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-white overflow-hidden flex items-center pt-20">

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-blue-50 to-transparent rounded-full -translate-y-1/4 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-blue-50 to-transparent rounded-full translate-y-1/4 -translate-x-1/4" />

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, #3370ff20 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT — Text */}
          <div>

            {/* Top badge */}
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-2 mb-6">
              <Star className="w-4 h-4 text-brand-600 fill-brand-600" />
              <span className="text-brand-600 text-sm font-semibold">Trusted by 200+ Enterprises</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Next-Gen{' '}
              <span className="text-brand-600">Expertise</span>{' '}
              For Your{' '}
              <span className="relative inline-block">
                <span className="text-brand-600">Enterprise</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                  <path d="M0 6 Q100 0 200 6" stroke="#3370ff" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-lg">
              Cultivate high-performance teams through expert learning. Partner with India's top universities and deliver accredited programs at scale.
            </p>

            {/* Checklist */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              {[
                'Tailored Solutions',
                'Industry Insights',
                'Accredited Certifications',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-gray-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-brand-600 flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-2xl transition-all duration-200 shadow-lg shadow-blue-200 hover:-translate-y-0.5 group"
              >
                Inquire Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#programs"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-gray-200 hover:border-brand-300 text-gray-700 hover:text-brand-600 font-semibold rounded-2xl transition-all duration-200 hover:-translate-y-0.5"
              >
                Explore Programs
              </a>
            </div>
          </div>

          {/* RIGHT — Image + floating cards */}
          <div className="relative hidden lg:block">

            {/* Main image box */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100 h-[520px] flex items-end justify-center shadow-2xl">

              <img
                src="/hero.png"
                alt="Enterprise professionals"
                className="h-full w-full object-cover object-top animate-float scale-105 hover:scale-110 transition-transform duration-700"
              /> 

              {/* Gradient overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-blue-50 to-transparent" />
            </div>

            {/* Floating card — top left */}
            <div className="absolute -left-8 top-12 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-gray-100">
              <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white font-bold text-sm">
                50+
              </div>
              <div>
                <div className="text-xs text-gray-400">University</div>
                <div className="text-sm font-bold text-gray-900">Partners</div>
              </div>
            </div>

            {/* Floating card — bottom right */}
            <div className="absolute -right-6 bottom-16 bg-white rounded-2xl shadow-xl p-4 border border-gray-100">
              <div className="text-xs text-gray-400 mb-1">Completion Rate</div>
              <div className="text-2xl font-bold text-brand-600">95%</div>
              <div className="w-full bg-blue-100 rounded-full h-1.5 mt-2">
                <div className="bg-brand-600 h-1.5 rounded-full" style={{ width: '95%' }} />
              </div>
            </div>

            {/* Floating card — top right */}
            <div className="absolute -right-4 top-8 bg-white rounded-2xl shadow-xl px-4 py-3 border border-gray-100">
              <div className="flex items-center gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <div className="text-xs font-semibold text-gray-700 mt-1">1L+ Employees Trained</div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60H1440V30C1200 0 960 50 720 30C480 10 240 50 0 30V60Z" fill="#f8fafc" />
        </svg>
      </div>

    </section>
  )
}