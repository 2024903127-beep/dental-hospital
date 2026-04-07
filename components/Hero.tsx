'use client'

import Link from 'next/link'

export function Hero() {
  return (
    <section id="home" className="relative bg-gradient-to-br from-slate-50 via-white to-primary-50 overflow-hidden min-h-[calc(100vh-80px)] flex items-center">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100/30 rounded-full blur-3xl -z-10 opacity-60"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-100/30 rounded-full blur-3xl -z-10 opacity-60"></div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-12 sm:py-20 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Content */}
          <div className="space-y-6 sm:space-y-8 animate-slideUp">
            <div className="space-y-2">
              <p className="text-primary-600 font-semibold text-sm sm:text-base uppercase tracking-wide">
                Welcome to SmileCare
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                Your Smile,<br className="hidden sm:block" /> Our Priority
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-600 max-w-lg leading-relaxed">
              Experience world-class dental care with state-of-the-art technology and a team of expert dentists dedicated to your oral health and beautiful smile.
            </p>

            {/* Trust indicators */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-bold text-primary-600">18+</span>
                <span className="text-xs sm:text-sm text-slate-600">Years Experience</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-bold text-primary-600">5000+</span>
                <span className="text-xs sm:text-sm text-slate-600">Happy Patients</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-bold text-primary-600">95%+</span>
                <span className="text-xs sm:text-sm text-slate-600">Success Rate</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
              <Link
                href="#appointment"
                className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-lg hover:from-primary-600 hover:to-primary-700 shadow-md hover:shadow-lg transition-all duration-200 text-center text-sm sm:text-base"
              >
                Book Appointment
              </Link>
              <a
                href="tel:+911145678900"
                className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-primary-500 text-primary-600 font-semibold rounded-lg hover:bg-primary-50 transition-all duration-200 text-center text-sm sm:text-base"
              >
                📞 Call Now
              </a>
            </div>
          </div>

          {/* Visual - Image Placeholder */}
          <div className="relative hidden md:block">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Gradient background shape */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-accent-400 rounded-3xl opacity-10 blur-2xl"></div>

              {/* Card with illustration placeholder */}
              <div className="relative h-full bg-gradient-to-br from-primary-50 to-accent-50 rounded-3xl border border-primary-200 overflow-hidden flex items-center justify-center shadow-lg">
                <div className="text-center space-y-4">
                  <div className="text-7xl animate-pulse">😁</div>
                  <p className="text-slate-600 font-medium">Modern Dental Care</p>
                  <p className="text-sm text-slate-500">Advanced technology & expert care</p>
                </div>

                {/* Floating elements */}
                <div className="absolute top-6 right-6 w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg opacity-80 animate-[float_3s_ease-in-out_infinite]">
                  <span className="text-3xl">✨</span>
                </div>
                <div className="absolute bottom-6 left-6 w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md opacity-80 animate-[float_3s_ease-in-out_infinite_1s]">
                  <span className="text-2xl">🛡️</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile CTA - Sticky bottom button */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-slate-100 p-3 z-30 safe-area-inset-bottom">
        <Link
          href="#appointment"
          className="block w-full py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-lg text-center text-sm hover:from-primary-600 hover:to-primary-700 transition-all"
        >
          Book Your Appointment Now
        </Link>
      </div>
    </section>
  )
}
