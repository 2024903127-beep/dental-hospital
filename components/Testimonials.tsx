'use client'

import { TESTIMONIALS } from '@/lib/data'
import { TestimonialCard } from './TestimonialCard'

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16 space-y-4">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-wide">Patient Stories</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
            What Our Patients Say
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Real experiences from patients who trust us with their smile transformation.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              role={testimonial.role}
              text={testimonial.text}
              rating={testimonial.rating}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 sm:mt-16 text-center space-y-4">
          <p className="text-slate-600 text-base sm:text-lg">
            Join thousands of satisfied patients
          </p>
          <a
            href="#appointment"
            className="inline-block px-8 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all shadow-sm hover:shadow-md"
          >
            Start Your Smile Journey
          </a>
        </div>
      </div>
    </section>
  )
}
