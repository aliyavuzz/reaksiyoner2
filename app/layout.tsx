import type { Metadata } from 'next'
import Header from '@/components/Header'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Reaksiyoner',
    template: '%s — Reaksiyoner',
  },
  description: 'Düşüncenin süratle geçtiği, kelimelerin ağırlığını koruduğu bir alan.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <Header />
        <main>{children}</main>
        <footer className="site-footer">
          <div className="site-footer-inner">
            <span>© 2026 Reaksiyoner</span>
            <span>Hakikat acelesi olmaz.</span>
          </div>
        </footer>
      </body>
    </html>
  )
}
