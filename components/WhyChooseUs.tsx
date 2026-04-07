'use client'

import { WHY_CHOOSE_US } from '@/lib/data'

export function WhyChooseUs() {
  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16 space-y-4">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-wide">Why SmileCare</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
            Why Choose Us
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            We combine modern technology with compassionate care to deliver the best dental experiences.
          </p>
        </div>

        {/* Grid of reasons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {WHY_CHOOSE_US.map((reason, index) => (
            <div
              key={index}
              className="group p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300 hover:from-primary-50 hover:to-accent-50"
            >
              {/* Icon */}
              <div className="text-5xl sm:text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {reason.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3 group-hover:text-primary-600 transition-colors">
                {reason.title}
              </h3>

              {/* Description */}
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 sm:mt-16 bg-gradient-to-r from-primary-500 via-primary-500 to-accent-500 rounded-2xl p-8 sm:p-12 text-center text-white space-y-4">
          <h3 className="text-2xl sm:text-3xl font-bold">Ready to Transform Your Smile?</h3>
          <p className="text-base sm:text-lg opacity-90 max-w-2xl mx-auto">
            Schedule your consultation with our expert dentists today and discover the SmileCare difference.
          </p>
          <a
            href="#appointment"
            className="inline-block px-8 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-slate-50 transition-colors mt-4"
          >
            Book Free Consultation
          </a>
        </div>
      </div>
    </section>
  )
}
