'use client'

import { useState } from 'react'
import { FAQ_ITEMS } from '@/lib/data'

interface FAQItemProps {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden hover:border-primary-300 transition-colors">
      <button
        onClick={onToggle}
        className="w-full p-6 sm:p-8 text-left flex items-start justify-between gap-4 hover:bg-slate-50 transition-colors"
      >
        <span className="font-semibold text-slate-900 text-sm sm:text-base">{question}</span>
        <span className={`text-2xl flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          ➕
        </span>
      </button>

      {isOpen && (
        <div className="bg-slate-50 border-t border-slate-200 px-6 sm:px-8 py-6 sm:py-8 animate-slideDown">
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  )
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16 space-y-4">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-wide">Got Questions?</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Find answers to common questions about our services and procedures.
          </p>
        </div>

        {/* FAQ items */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => (
            <FAQItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 sm:mt-16 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl p-8 sm:p-12 text-center text-white space-y-4">
          <h3 className="text-2xl sm:text-3xl font-bold">Didn't Find Your Answer?</h3>
          <p className="text-base sm:text-lg opacity-90">
            Our team is here to help. Contact us directly for any specific questions.
          </p>
          <a
            href="tel:+911145678900"
            className="inline-block px-8 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-slate-50 transition-colors"
          >
            Call Us Now
          </a>
        </div>
      </div>
    </section>
  )
}
