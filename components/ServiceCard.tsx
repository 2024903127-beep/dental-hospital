'use client'

interface ServiceCardProps {
  name: string
  description: string
  icon: string
  details: string
}

export function ServiceCard({ name, description, icon, details }: ServiceCardProps) {
  return (
    <div className="group h-full bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 hover:shadow-lg hover:border-primary-200 transition-all duration-300 hover:-translate-y-1">
      {/* Icon */}
      <div className="text-4xl sm:text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">{name}</h3>

      {/* Description */}
      <p className="text-sm sm:text-base text-slate-600 mb-4">{description}</p>

      {/* Details */}
      <div className="text-xs sm:text-sm text-slate-500 border-t border-slate-100 pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {details}
      </div>

      {/* Learn More Link */}
      <div className="mt-4 inline-block">
        <span className="text-primary-600 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Learn more →
        </span>
      </div>
    </div>
  )
}
