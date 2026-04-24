'use client'
import { useState } from 'react'

const faqs = [
  {
    question: "How long does the onboarding process take?",
    answer: "Typically 2-3 weeks from the discovery call to cohort launch. We handle all the setup so your team can focus on learning."
  },
  {
    question: "Can we customize the curriculum for our company?",
    answer: "Absolutely. We work with your L&D team to tailor the program content, case studies, and projects to your industry and business context."
  },
  {
    question: "Which universities do you partner with?",
    answer: "We partner with 50+ institutions including IIT Mandi, IIT Roorkee, IIM Kozhikode, IIM Lucknow, and several global universities."
  },
  {
    question: "What is the minimum batch size?",
    answer: "We recommend a minimum of 15 participants per cohort for the best learning experience, but we can discuss smaller batches too."
  },
  {
    question: "Do employees get a certificate?",
    answer: "Yes! Every participant receives an accredited certificate from the partnering university upon successful completion."
  },
  {
    question: "How do you measure learning outcomes?",
    answer: "Through our analytics dashboard — you can track attendance, assignment scores, completion rates, and skill progression in real time."
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="section-label">FAQ</span>
          <h2 className="section-title mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Everything you need to know before getting started.
          </p>
        </div>

        {/* Questions */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-2xl overflow-hidden"
            >
              {/* Question */}
              <button
                onClick={() => toggle(index)}
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900">
                  {faq.question}
                </span>
                <span className="text-2xl text-brand-600 flex-shrink-0">
                  {openIndex === index ? '−' : '+'}
                </span>
              </button>

              {/* Answer */}
              {openIndex === index && (
                <div className="px-6 pb-5 text-gray-500 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}