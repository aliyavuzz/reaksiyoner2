import Link from 'next/link'
import { format } from 'date-fns'
import { tr } from 'date-fns/locale'
import { ArticleMeta, CATEGORIES } from '@/lib/articles'

interface Props {
  article: ArticleMeta
  variant: 'primary' | 'secondary'
}

export default function ArticleCard({ article, variant }: Props) {
  const dateStr = format(new Date(article.date), 'd MMMM yyyy', { locale: tr })
  const categoryLabel = CATEGORIES[article.category] ?? article.category

  if (variant === 'primary') {
    return (
      <article className="card-primary">
        <img
          src={article.coverImage}
          alt={article.title}
          className="card-primary-image"
        />
        <div className="card-primary-category">{categoryLabel}</div>
        <h2 className="card-primary-title">
          <Link href={`/${article.slug}`}>{article.title}</Link>
        </h2>
        <p className="card-primary-excerpt">{article.excerpt}</p>
        <div className="card-primary-meta">
          <span>{article.author}</span>
          <span>{dateStr}</span>
        </div>
      </article>
    )
  }

  return (
    <article className="card-secondary">
      <img
        src={article.coverImage}
        alt={article.title}
        className="card-secondary-image"
      />
      <div className="card-secondary-category">{categoryLabel}</div>
      <h3 className="card-secondary-title">
        <Link href={`/${article.slug}`}>{article.title}</Link>
      </h3>
      <div className="card-secondary-meta">{article.author} — {dateStr}</div>
    </article>
  )
}
