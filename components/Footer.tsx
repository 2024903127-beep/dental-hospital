'use client'

import Link from 'next/link'
import { HOSPITAL_INFO } from '@/lib/data'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-accent-400 rounded-lg flex items-center justify-center text-white font-bold">
                🦷
              </div>
              <div>
                <div className="font-bold text-white text-sm">SmileCare</div>
                <div className="text-xs text-primary-400">Dental Hospital</div>
              </div>
            </Link>
            <p className="text-sm text-slate-400">
              Providing world-class dental care with modern technology and compassionate treatment.
            </p>
            <div className="flex gap-3 pt-2">
              <a href="#" className="w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-primary-500 transition-colors text-xs">
                f
              </a>
              <a href="#" className="w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-primary-500 transition-colors text-xs">
                in
              </a>
              <a href="#" className="w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-primary-500 transition-colors text-xs">
                ig
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#home" className="hover:text-primary-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#doctors" className="hover:text-primary-400 transition-colors">
                  Our Doctors
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-primary-400 transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#appointment" className="hover:text-primary-400 transition-colors">
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Services</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#services" className="hover:text-primary-400 transition-colors">
                  General Dentistry
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary-400 transition-colors">
                  Dental Implants
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary-400 transition-colors">
                  Root Canal Treatment
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary-400 transition-colors">
                  Orthodontics
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary-400 transition-colors">
                  Emergency Care
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Contact</h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-slate-400 mb-1">Phone</p>
                <a href={`tel:${HOSPITAL_INFO.phone}`} className="hover:text-primary-400 transition-colors font-medium">
                  {HOSPITAL_INFO.phone}
                </a>
              </div>
              <div>
                <p className="text-slate-400 mb-1">Email</p>
                <a href={`mailto:${HOSPITAL_INFO.email}`} className="hover:text-primary-400 transition-colors font-medium">
                  {HOSPITAL_INFO.email}
                </a>
              </div>
              <div>
                <p className="text-slate-400 mb-1">Hours</p>
                <p className="font-medium">Mon-Sat: 9AM-7PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-8 sm:my-12"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-slate-400">
          <p>© {currentYear} SmileCare Dental Hospital. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-primary-400 transition-colors">
              Disclaimer
            </a>
          </div>
        </div>

        {/* Accessibility Notice */}
        <p className="mt-6 text-xs text-slate-500 border-t border-slate-800 pt-6">
          SmileCare Dental Hospital is committed to providing accessible content. If you have any accessibility issues, please contact us at {HOSPITAL_INFO.phone}.
        </p>
      </div>
    </footer>
  )
}
