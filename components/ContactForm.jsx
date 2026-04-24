'use client'

import { Send, CheckCircle2, Loader2, Building2, Users, Mail, Phone, User } from 'lucide-react'
import { useEffect, useState } from 'react'

const companySize = ['1-50', '51-200', '201-500', '501-1000', '1000+']
const programInterests = ['Data & AI', 'Management', 'Technology', 'Product', 'Finance', 'Other']

export default function ContactForm() {
  const [form, setForm] = useState({
  name: '',
  email: '',
  phone: '',
  company: '',
  size: '',
  interest: '',
  program: '',   // ✅ ADD THIS
  message: '',
})
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
  const saved = localStorage.getItem("selectedProgram")
  if (saved) {
    setForm((f) => ({ ...f, program: saved }))
  }
}, [])

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, submittedAt: new Date().toISOString() }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Something went wrong')
      setSubmitted(true)
    } catch (err) {
      setError(err.message || 'Failed to submit. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">You're All Set!</h2>
          <p className="text-lg text-gray-500 mb-6">
            Thanks, <strong>{form.name.split(' ')[0]}</strong>! Our enterprise team will reach out within 24 hours to schedule your personalized demo.
          </p>
          <div className="bg-brand-50 rounded-2xl p-6 text-left space-y-3">
            <p className="text-sm font-semibold text-brand-800 mb-4">What happens next:</p>
            {['Our team reviews your inquiry', 'We match you with the right programs', 'Schedule a 30-min discovery call', 'Get a custom proposal'].map((s, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-brand-700">
                <span className="w-6 h-6 bg-brand-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</span>
                {s}
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <span className="section-label">Get In Touch</span>
            <h2 className="section-title mb-4">
              Let's Build Your
              <br />
              <span className="gradient-text">Learning Strategy</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Talk to our enterprise learning experts. We'll understand your goals and build a custom program that delivers real results.
            </p>

            <div className="space-y-5">
              {[
                { icon: Users, title: 'Dedicated Account Manager', desc: 'A single point of contact for all your needs' },
                { icon: Building2, title: 'Custom Program Curation', desc: 'Programs aligned to your exact business goals' },
                { icon: Mail, title: '24-Hour Response', desc: 'Our team responds within one business day' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{title}</div>
                    <div className="text-gray-500 text-sm">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div className="bg-white border border-gray-100 rounded-3xl shadow-xl p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Request a Demo</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-brand-400 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Work Email *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-brand-400 transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 9XXXXXXXXX"
                      className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-brand-400 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Company Name *</label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      name="company"
                      required
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Your company"
                      className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-brand-400 transition-all"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Company Size</label>
                <select
                  name="size"
                  value={form.size}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-brand-400 bg-white transition-all text-gray-700"
                >
                  <option value="">Select size</option>
                  {companySize.map((s) => <option key={s} value={s}>{s} employees</option>)}
                </select>
              </div>
              <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Selected Program
              </label>
              <input
                    type="text"
                    value={form.program}
                    readOnly
                    placeholder="No program selected"
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-100"
              />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Program Interest</label>
                <div className="flex flex-wrap gap-2">
                  {programInterests.map((prog) => (
                    <button
                      key={prog}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, interest: prog }))}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                        form.interest === prog
                          ? 'bg-brand-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-brand-50 hover:text-brand-600'
                      }`}
                    >
                      {prog}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Message (Optional)</label>
                <textarea
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your learning goals..."
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-brand-400 transition-all resize-none"
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-brand-600 hover:bg-brand-700 disabled:opacity-70 text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-brand-200"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Request a Demo
                  </>
                )}
              </button>

              <p className="text-center text-xs text-gray-400">
                By submitting, you agree to our <span className="underline cursor-pointer">Privacy Policy</span>. No spam, ever.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
