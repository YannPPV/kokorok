import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Marcellus, Nunito_Sans } from 'next/font/google'
import { NavBar } from '../components/navbar'
import Footer from '../components/Footer'
import '../styles/global.css'
import '../styles/shared.css'

export const metadata: Metadata = { title: 'kokorok' }

// Polices hébergées avec le site. Les variables CSS sont lues dans styles/global.css.
const marcellus = Marcellus({ subsets: ['latin'], weight: '400', variable: '--font-marcellus' })
const nunitoSans = Nunito_Sans({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-nunito',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${marcellus.variable} ${nunitoSans.variable}`}>
      <body>
        <div className="site-layout">
          <header>
            <Suspense fallback={null}>
              <NavBar />
            </Suspense>
          </header>
          <div className="site-layout__content">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  )
}
