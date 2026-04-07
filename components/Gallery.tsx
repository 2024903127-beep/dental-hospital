'use client'

import { GALLERY_IMAGES } from '@/lib/data'

export function Gallery() {
  return (
    <section id="gallery" className="py-16 sm:py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16 space-y-4">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-wide">Clinic Photos</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
            Our Facility
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            State-of-the-art facilities and modern treatment rooms designed for patient comfort.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {GALLERY_IMAGES.map((image) => (
            <div
              key={image.id}
              className="group relative bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl overflow-hidden h-48 sm:h-64 cursor-pointer hover:shadow-lg transition-all duration-300"
            >
              {/* Image placeholder with icon */}
              <div className="w-full h-full flex items-center justify-center text-5xl sm:text-6xl bg-gradient-to-br from-primary-50 to-accent-50 group-hover:from-primary-100 group-hover:to-accent-100 transition-colors">
                📸
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-4 sm:p-6 w-full">
                  <h3 className="text-white font-semibold text-sm sm:text-base">{image.title}</h3>
                  <p className="text-slate-200 text-xs uppercase tracking-wide">{image.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note for visitor */}
        <div className="mt-12 sm:mt-16 bg-primary-50 border border-primary-200 rounded-2xl p-6 sm:p-8 text-center">
          <p className="text-slate-700 text-sm sm:text-base">
            🔐 <strong>Privacy First:</strong> We respect patient privacy. All photos are taken with permissions and follow medical ethics guidelines.
          </p>
        </div>
      </div>
    </section>
  )
}
