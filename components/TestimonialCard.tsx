'use client'

interface TestimonialCardProps {
  name: string
  role: string
  text: string
  rating: number
}

export function TestimonialCard({ name, role, text, rating }: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 hover:shadow-lg hover:border-primary-200 transition-all duration-300">
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <span key={i} className="text-lg sm:text-xl">
            ⭐
          </span>
        ))}
      </div>

      {/* Quote */}
      <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6 italic">
        &quot;{text}&quot;
      </p>

      {/* Author */}
      <div className="border-t border-slate-100 pt-4">
        <p className="font-semibold text-slate-900 text-sm sm:text-base">{name}</p>
        <p className="text-xs sm:text-sm text-slate-500">{role}</p>
      </div>
    </div>
  )
}
