import type { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Services } from '@/components/Services'
import { WhyChooseUs } from '@/components/WhyChooseUs'
import { Doctors } from '@/components/Doctors'
import { Gallery } from '@/components/Gallery'
import { Testimonials } from '@/components/Testimonials'
import { AppointmentForm } from '@/components/AppointmentForm'
import { FAQ } from '@/components/FAQ'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import './globals.css'

export const metadata: Metadata = {
  title: 'SmileCare Dental Hospital | Premium Dental Care & Implants',
  description:
    'Experience world-class dental care at SmileCare Dental Hospital. Expert dentists, advanced technology, and patient-centric care. Book your appointment today.',
  keywords:
    'dental hospital, dentist, dental implants, root canal, teeth whitening, braces, cosmetic dentistry, emergency dental care, Gurugram',
  authors: [{ name: 'SmileCare Dental Hospital' }],
  openGraph: {
    title: 'SmileCare Dental Hospital',
    description: 'Premium dental care with expert dentists and modern technology',
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.smiledental.com',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1606811841689-23f3acbb143d?w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
        alt: 'SmileCare Dental Hospital',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0ea5e9" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="bg-white">
        <Header />
        <main className="overflow-hidden">
          <Hero />
          <Services />
          <WhyChooseUs />
          <Doctors />
          <Gallery />
          <Testimonials />
          <AppointmentForm />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </body>
    </html>
  )
}
