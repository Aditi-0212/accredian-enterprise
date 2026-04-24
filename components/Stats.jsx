'use client'
import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 200, suffix: '+', label: 'Enterprise Clients', desc: 'Across 15+ industries' },
  { value: 50, suffix: '+', label: 'University Partners', desc: 'IITs, IIMs & Global' },
  { value: 100000, suffix: '+', label: 'Employees Trained', desc: 'And counting' },
  { value: 95, suffix: '%', label: 'Completion Rate', desc: 'Industry-leading' },
]

function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const animate = (ts) => {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(ease * target))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [target, duration, start])
  return count
}

function StatItem({ stat, started }) {
  const count = useCountUp(stat.value, 2000, started)
  return (
    <div className="text-center p-8 relative group">
      <div className="stat-value text-white mb-2">
        {count.toLocaleString()}{stat.suffix}
      </div>
      <div className="text-lg font-semibold text-white/90 mb-1">{stat.label}</div>
      <div className="text-sm text-white/60">{stat.desc}</div>
    </div>
  )
}

export default function Stats() {
  const sectionRef = useRef(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.3 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Dark gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-700 via-brand-800 to-slate-900" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-brand-500/20 rounded-full filter blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full filter blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Transforming Enterprises at Scale
          </h2>
          <p className="text-white/60 text-lg">Numbers that tell our story</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} started={started} />
          ))}
        </div>
      </div>
    </section>
  )
}
