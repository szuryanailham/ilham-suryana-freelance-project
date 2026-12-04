import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { ThemeProvider } from 'next-themes'
import Header from '@/components/Layout/Header'
import Footer from '@/components/Layout/Footer'
import { homeDescription, name, portrait, siteUrl, specialty } from '@/components/portfolio/content'
import './globals.css'

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '100 900',
  display: 'swap',
})
const title = `${name} | ${specialty}`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: homeDescription,
  alternates: { canonical: siteUrl },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title,
    description: homeDescription,
    images: [{ url: new URL(portrait, siteUrl), width: 880, height: 880, alt: name }],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
