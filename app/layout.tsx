import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import { CookieBanner } from '@/components/site/cookie-banner'
import { ShortlistProvider } from '@/components/site/shortlist-provider'
import { WhatsAppFloat } from '@/components/site/whatsapp-float'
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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://urbanclassfrontend.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: './',
  },
  title: {
    default: 'Urban Class Properties | A Class Above the Ordinary',
    template: '%s | Urban Class Properties',
  },
  description:
    'An exclusive Dubai property advisory and luxury real estate destination. Discover curated villas, penthouses, and off-plan residences across Dubai’s most distinguished addresses.',
  openGraph: {
    title: 'Urban Class Properties | Dubai Luxury Real Estate',
    description:
      'A Class Above the Ordinary. Curated residences, off-plan developments, and private property advisory in Dubai, UAE.',
    type: 'website',
    locale: 'en_AE',
    siteName: 'Urban Class Properties',
  },
}

export const viewport: Viewport = {
  themeColor: '#111111',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased bg-[#F4F0E8] text-[#111111]">
        <ShortlistProvider>
          {children}
          <WhatsAppFloat />
          <CookieBanner />
        </ShortlistProvider>
      </body>
    </html>
  )
}
