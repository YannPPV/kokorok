import type { Metadata } from 'next'
import { Suspense } from 'react'
import { NavBar } from '../components/navbar'
import Footer from '../components/Footer'
import '../styles/global.css'
import '../styles/shared.css'

export const metadata: Metadata = { title: 'kokorok' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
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
