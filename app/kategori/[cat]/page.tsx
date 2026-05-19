import { getArticlesByCategory, CATEGORIES } from '@/lib/articles'
import { format } from 'date-fns'
import { tr } from 'date-fns/locale'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'

export function generateStaticParams() {
  return Object.keys(CATEGORIES).map(cat => ({ cat }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ cat: string }> }
): Promise<Metadata> {
  const { cat } = await params
  const label = CATEGORIES[cat]
  if (!label) return { title: 'Reaksiyoner' }
  return { title: label, description: `${label} kategorisindeki tüm yazılar` }
}

export default async function CategoryPage(
  { params }: { params: Promise<{ cat: string }> }
) {
  const { cat } = await params
  const label = CATEGORIES[cat]
  if (!label) notFound()

  const articles = getArticlesByCategory(cat)

  return (
    <div className="page-container">
      <div className="category-page">
        <div className="category-header">
          <h1 className="category-title">{label}</h1>
          <span className="category-count">{articles.length} yazı</span>
        </div>

        <div className="category-grid">
          {articles.map(article => {
            const dateStr = format(new Date(article.date), 'd MMMM yyyy', { locale: tr })
            const catLabel = CATEGORIES[article.category] ?? article.category
            return (
              <article key={article.slug} className="cat-card">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="cat-card-image"
                />
                <div className="cat-card-category">{catLabel}</div>
                <h2 className="cat-card-title">
                  <Link href={`/${article.slug}`}>{article.title}</Link>
                </h2>
                <p className="cat-card-excerpt">{article.excerpt}</p>
                <div className="cat-card-meta">{article.author} — {dateStr}</div>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}
