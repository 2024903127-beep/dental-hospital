'use client'

interface DoctorCardProps {
  name: string
  specialization: string
  experience: string
  bio: string
  image: string
}

export function DoctorCard({ name, specialization, experience, bio, image }: DoctorCardProps) {
  return (
    <div className="group text-center">
      {/* Avatar */}
      <div className="mb-4 sm:mb-6 relative inline-block">
        <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center border-2 border-primary-200 group-hover:border-primary-400 transition-all duration-300 group-hover:shadow-lg">
          <span className="text-6xl sm:text-7xl">{image}</span>
        </div>
        <div className="absolute -bottom-2 -right-2 w-8 h-8 sm:w-10 sm:h-10 bg-primary-500 rounded-full flex items-center justify-center text-white text-sm font-bold border-2 border-white shadow-lg">
          ✓
        </div>
      </div>

      {/* Info */}
      <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1">{name}</h3>
      <p className="text-primary-600 font-semibold text-sm mb-2">{specialization}</p>
      <p className="text-xs sm:text-sm text-slate-500 mb-3">📍 {experience}</p>

      {/* Bio */}
      <p className="text-sm text-slate-600 leading-relaxed mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {bio}
      </p>

      {/* CTA */}
      <a
        href="#appointment"
        className="inline-block text-sm font-semibold text-primary-600 hover:text-primary-700 opacity-0 group-hover:opacity-100 transition-all duration-300"
      >
        Book with {name.split(' ')[1]} →
      </a>
    </div>
  )
}
