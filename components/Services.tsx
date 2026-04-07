'use client'

import { SERVICES } from '@/lib/data'
import { ServiceCard } from './ServiceCard'

export function Services() {
  return (
    <section id="services" className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16 space-y-4">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-wide">Our Services</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
            Comprehensive Dental Care
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            From preventive care to advanced treatments, we offer a complete range of dental services to meet all your oral health needs.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              name={service.name}
              description={service.description}
              icon={service.icon}
              details={service.details}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 sm:mt-16 text-center">
          <p className="text-slate-600 text-base sm:text-lg mb-6">
            Not sure which service you need?
          </p>
          <a
            href="tel:+911145678900"
            className="inline-block px-8 py-3 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors"
          >
            Call us for consultation
          </a>
        </div>
      </div>
    </section>
  )
}
