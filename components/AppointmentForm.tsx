'use client'

import { useState } from 'react'
import { validateForm } from '@/lib/utils'
import { SERVICES } from '@/lib/data'

interface FormData {
  name: string
  phone: string
  email: string
  date: string
  time: string
  service: string
  message: string
}

interface FormErrors {
  [key: string]: string
}

export function AppointmentForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    service: '',
    message: '',
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Validate
    const { isValid, errors: validationErrors } = validateForm({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      date: formData.date,
      time: formData.time,
      service: formData.service,
    })

    if (!isValid) {
      setErrors(validationErrors)
      setIsLoading(false)
      return
    }

    // Here you would normally send data to a backend
    // For now, we'll just show success
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Success - show message and reset form
      setSubmitted(true)
      setFormData({
        name: '',
        phone: '',
        email: '',
        date: '',
        time: '',
        service: '',
        message: '',
      })
      setErrors({})

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitted(false)
      }, 5000)
    } catch (error) {
      console.error('Error submitting form:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="appointment" className="py-16 sm:py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16 space-y-4">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-wide">Easy & Quick</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
            Book Your Appointment
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Schedule your visit in just a few minutes. We look forward to seeing you!
          </p>
        </div>

        {/* Form */}
        <div className="bg-slate-50 rounded-2xl p-6 sm:p-10 border border-slate-200">
          {submitted ? (
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 sm:p-8 text-center animate-slideUp">
              <div className="text-4xl sm:text-5xl mb-4">✅</div>
              <h3 className="text-xl sm:text-2xl font-bold text-green-900 mb-2">Appointment Booked!</h3>
              <p className="text-green-700 mb-4">
                Thank you for scheduling an appointment with SmileCare. We'll confirm your appointment shortly via email and SMS.
              </p>
              <p className="text-sm text-green-600">
                📞 If you have any questions, call us at <strong>+91 (11) 4567-8900</strong>
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: Name and Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-900 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.name ? 'border-red-500 bg-red-50' : 'border-slate-300 bg-white'
                    } focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all`}
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-slate-900 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.phone ? 'border-red-500 bg-red-50' : 'border-slate-300 bg-white'
                    } focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all`}
                  />
                  {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                </div>
              </div>

              {/* Row 2: Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.email ? 'border-red-500 bg-red-50' : 'border-slate-300 bg-white'
                  } focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all`}
                />
                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
              </div>

              {/* Row 3: Date and Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="date" className="block text-sm font-semibold text-slate-900 mb-2">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.date ? 'border-red-500 bg-red-50' : 'border-slate-300 bg-white'
                    } focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all`}
                  />
                  {errors.date && <p className="mt-1 text-sm text-red-600">{errors.date}</p>}
                </div>

                <div>
                  <label htmlFor="time" className="block text-sm font-semibold text-slate-900 mb-2">
                    Preferred Time *
                  </label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.time ? 'border-red-500 bg-red-50' : 'border-slate-300 bg-white'
                    } focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all`}
                  >
                    <option value="">Select a time</option>
                    <option value="09:00">9:00 AM</option>
                    <option value="09:30">9:30 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="10:30">10:30 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="11:30">11:30 AM</option>
                    <option value="14:00">2:00 PM</option>
                    <option value="14:30">2:30 PM</option>
                    <option value="15:00">3:00 PM</option>
                    <option value="15:30">3:30 PM</option>
                    <option value="16:00">4:00 PM</option>
                    <option value="16:30">4:30 PM</option>
                    <option value="17:00">5:00 PM</option>
                  </select>
                  {errors.time && <p className="mt-1 text-sm text-red-600">{errors.time}</p>}
                </div>
              </div>

              {/* Row 4: Service Type */}
              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-slate-900 mb-2">
                  Service Type *
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.service ? 'border-red-500 bg-red-50' : 'border-slate-300 bg-white'
                  } focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all`}
                >
                  <option value="">Select a service</option>
                  {SERVICES.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name}
                    </option>
                  ))}
                </select>
                {errors.service && <p className="mt-1 text-sm text-red-600">{errors.service}</p>}
              </div>

              {/* Row 5: Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-900 mb-2">
                  Additional Notes (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about any specific concerns or preferences..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-3 sm:py-4 rounded-lg font-semibold text-white transition-all ${
                    isLoading
                      ? 'bg-slate-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 shadow-sm hover:shadow-md'
                  }`}
                >
                  {isLoading ? 'Booking...' : 'Confirm Appointment'}
                </button>
              </div>

              {/* Note */}
              <p className="text-xs sm:text-sm text-slate-500 text-center">
                By submitting this form, you agree to our privacy policy and terms of service.
              </p>
            </form>
          )}
        </div>

        {/* Info cards */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="text-center p-6 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-3xl block mb-2">📞</span>
            <p className="font-semibold text-slate-900 mb-1">Call Us</p>
            <p className="text-sm text-slate-600">+91 (11) 4567-8900</p>
          </div>
          <div className="text-center p-6 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-3xl block mb-2">⏰</span>
            <p className="font-semibold text-slate-900 mb-1">Working Hours</p>
            <p className="text-sm text-slate-600">Mon-Sat: 9AM-7PM</p>
          </div>
          <div className="text-center p-6 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-3xl block mb-2">📍</span>
            <p className="font-semibold text-slate-900 mb-1">Location</p>
            <p className="text-sm text-slate-600">Sector 14, Gurugram</p>
          </div>
        </div>
      </div>
    </section>
  )
}
