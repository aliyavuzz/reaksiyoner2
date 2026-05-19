import { getAllArticles, getArticle, CATEGORIES } from '@/lib/articles'
import { format } from 'date-fns'
import { tr } from 'date-fns/locale'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  return getAllArticles().map(a => ({ slug: a.slug }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params
  try {
    const article = await getArticle(slug)
    return { title: article.title, description: article.excerpt }
  } catch {
    return { title: 'Reaksiyoner' }
  }
}

export default async function ArticlePage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const article = await getArticle(slug).catch(() => notFound())

  const dateStr = format(new Date(article.date), 'd MMMM yyyy', { locale: tr })
  const categoryLabel = CATEGORIES[article.category] ?? article.category

  return (
    <>
      <img
        src={article.coverImage}
        alt={article.title}
        className="article-cover"
      />
      <div className="page-container">
        <div className="article-page">
          <header className="article-header">
            <div className="article-category">
              <Link href={`/kategori/${article.category}`}>{categoryLabel}</Link>
            </div>
            <h1 className="article-title">{article.title}</h1>
            <p className="article-excerpt">{article.excerpt}</p>
            <div className="article-meta">
              <span>{article.author}</span>
              <span>{dateStr}</span>
            </div>
          </header>

          <div
            className="article-body"
            dangerouslySetInnerHTML={{ __html: article.contentHtml }}
          />

          <div className="article-back">
            <Link href="/">← Tüm yazılar</Link>
          </div>
        </div>
      </div>
    </>
  )
}
