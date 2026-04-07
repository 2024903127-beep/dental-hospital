'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { HOSPITAL_INFO } from '@/lib/data'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSticky, setIsSticky] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const closeMenu = () => {
    setIsOpen(false)
  }

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#doctors', label: 'Doctors' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <header
      className={`${
        isSticky ? 'fixed top-0 left-0 right-0 shadow-md bg-white/95 backdrop-blur-sm z-40' : 'sticky top-0 bg-white z-40'
      } transition-all duration-200`}
    >
      {/* Top info bar - hidden on mobile */}
      {!isSticky && (
        <div className="hidden sm:block bg-primary-50 border-b border-primary-100 py-2 px-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center text-xs sm:text-sm text-slate-600">
            <div className="flex gap-4 sm:gap-6">
              <a href={`tel:${HOSPITAL_INFO.phone}`} className="hover:text-primary-600 flex items-center gap-1">
                📞 {HOSPITAL_INFO.phone}
              </a>
              <a href={`mailto:${HOSPITAL_INFO.email}`} className="hover:text-primary-600 flex items-center gap-1">
                ✉️ {HOSPITAL_INFO.email}
              </a>
            </div>
            <span className="text-slate-500">{HOSPITAL_INFO.hours.weekdays}</span>
          </div>
        </div>
      )}

      {/* Main header */}
      <nav className="border-b border-slate-100 py-3 sm:py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center text-white font-bold text-lg group-hover:shadow-lg transition-shadow">
              🦷
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-slate-900 text-sm sm:text-base leading-tight">SmileCare</div>
              <div className="text-xs text-primary-600 font-medium leading-tight">Dental Hospital</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 flex-1 justify-center">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-700 hover:text-primary-600 transition-colors border-b-2 border-transparent hover:border-primary-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Buttons - Desktop */}
          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            <a
              href="tel:+911145678900"
              className="px-4 py-2 text-sm font-medium text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-colors"
            >
              Call Now
            </a>
            <Link
              href="#appointment"
              className="px-4 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-medium rounded-lg hover:from-primary-600 hover:to-primary-700 shadow-sm hover:shadow-md transition-all"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-slate-100 animate-slideDown">
            <div className="flex flex-col gap-2 mb-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
              <a
                href="tel:+911145678900"
                onClick={closeMenu}
                className="w-full px-3 py-2.5 text-center text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
              >
                📞 Call Now
              </a>
              <Link
                href="#appointment"
                onClick={closeMenu}
                className="w-full px-3 py-2.5 text-center bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-medium rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
