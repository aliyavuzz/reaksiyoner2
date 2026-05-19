import Link from 'next/link'
import { CATEGORIES } from '@/lib/articles'

export default function Header() {
  return (
    <>
      <div className="accent-bar" />
      <header className="site-header">
        <div className="site-header-inner">
          <Link href="/" className="site-logo">
            <span className="site-logo-name">Reaksiyoner</span>
          </Link>
          <nav className="site-nav">
            {Object.entries(CATEGORIES).map(([slug, label]) => (
              <Link key={slug} href={`/kategori/${slug}`}>{label}</Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  )
}
