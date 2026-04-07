'use client'

import { DOCTORS } from '@/lib/data'
import { DoctorCard } from './DoctorCard'

export function Doctors() {
  return (
    <section id="doctors" className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16 space-y-4">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-wide">Our Team</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
            Expert Dentists
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Our team of highly qualified and experienced dental professionals is committed to providing exceptional care.
          </p>
        </div>

        {/* Doctors grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {DOCTORS.map((doctor) => (
            <DoctorCard
              key={doctor.id}
              name={doctor.name}
              specialization={doctor.specialization}
              experience={doctor.experience}
              bio={doctor.bio}
              image={doctor.image}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
