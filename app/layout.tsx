import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-editorial',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Urban Class Properties | Beyond Property. A Class Above.',
    template: '%s | Urban Class Properties',
  },
  description:
    'An exclusive Dubai property advisory and luxury real estate destination. Discover curated villas, penthouses, and off-plan residences across Dubai’s most distinguished addresses.',
  openGraph: {
    title: 'Urban Class Properties | Dubai Luxury Real Estate',
    description:
      'Beyond Property. A Class Above. Curated residences, off-plan developments, and private property advisory in Dubai, UAE.',
    type: 'website',
    locale: 'en_AE',
    siteName: 'Urban Class Properties',
  },
}

export const viewport: Viewport = {
  themeColor: '#090A0B',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased bg-[#F4F0E8] text-[#090A0B]">
        {children}
      </body>
    </html>
  )
}
