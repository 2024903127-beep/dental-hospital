'use client'

import { HOSPITAL_INFO } from '@/lib/data'

export function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16 space-y-4">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-wide">Get In Touch</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
            Contact Us
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            We're here to answer your questions and schedule your appointment.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12 sm:mb-16">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Phone */}
            <div className="flex gap-4 sm:gap-6">
              <div className="text-4xl flex-shrink-0">📞</div>
              <div>
                <h3 className="font-semibold text-slate-900 text-lg mb-2">Phone</h3>
                <a
                  href={`tel:${HOSPITAL_INFO.phone}`}
                  className="text-primary-600 hover:text-primary-700 font-medium text-sm sm:text-base"
                >
                  {HOSPITAL_INFO.phone}
                </a>
                <p className="text-slate-600 text-sm mt-1">Available 24/7 for emergencies</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4 sm:gap-6">
              <div className="text-4xl flex-shrink-0">✉️</div>
              <div>
                <h3 className="font-semibold text-slate-900 text-lg mb-2">Email</h3>
                <a
                  href={`mailto:${HOSPITAL_INFO.email}`}
                  className="text-primary-600 hover:text-primary-700 font-medium text-sm sm:text-base"
                >
                  {HOSPITAL_INFO.email}
                </a>
                <p className="text-slate-600 text-sm mt-1">Response within 2 hours</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex gap-4 sm:gap-6">
              <div className="text-4xl flex-shrink-0">📍</div>
              <div>
                <h3 className="font-semibold text-slate-900 text-lg mb-2">Address</h3>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">{HOSPITAL_INFO.address}</p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4 sm:gap-6">
              <div className="text-4xl flex-shrink-0">⏰</div>
              <div>
                <h3 className="font-semibold text-slate-900 text-lg mb-2">Working Hours</h3>
                <div className="space-y-1 text-sm sm:text-base text-slate-600">
                  <p><strong>Monday - Friday:</strong> {HOSPITAL_INFO.hours.weekdays}</p>
                  <p><strong>Saturday:</strong> {HOSPITAL_INFO.hours.saturday}</p>
                  <p><strong>Sunday:</strong> {HOSPITAL_INFO.hours.sunday}</p>
                  <p className="text-primary-600 font-semibold mt-2">24/7 Emergency Services</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 sm:gap-6 pt-4 border-t border-slate-200">
              <a
                href="#"
                className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center hover:bg-primary-100 text-primary-600 transition-colors text-xl"
              >
                f
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center hover:bg-primary-100 text-primary-600 transition-colors text-xl"
              >
                in
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center hover:bg-primary-100 text-primary-600 transition-colors text-xl"
              >
                ig
              </a>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="rounded-2xl overflow-hidden border border-slate-200 h-96 sm:h-full min-h-96 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="text-6xl">🗺️</div>
              <h3 className="font-semibold text-slate-900 text-lg">Interactive Map</h3>
              <p className="text-slate-600 text-sm max-w-xs">
                Embed your Google Map here. Update the src in the contact section.
              </p>
              <p className="text-xs text-slate-500">
                Click <a href="https://maps.google.com" className="text-primary-600 hover:underline" target="_blank" rel="noopener noreferrer">here</a> to get embed code
              </p>
            </div>
          </div>
        </div>

        {/* Quick Contact Form CTA */}
        <div className="bg-gradient-to-r from-primary-50 to-accent-50 border border-primary-200 rounded-2xl p-8 sm:p-12 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">Have a Question?</h3>
          <p className="text-slate-600 text-base sm:text-lg mb-6 max-w-2xl mx-auto">
            Send us a message and we'll get back to you as soon as possible.
          </p>
          <a
            href="#appointment"
            className="inline-block px-8 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all"
          >
            Book Appointment
          </a>
        </div>
      </div>
    </section>
  )
}
