import Link from 'next/link'
import { format } from 'date-fns'
import { tr } from 'date-fns/locale'
import { ArticleMeta, CATEGORIES } from '@/lib/articles'

interface Props {
  article: ArticleMeta
}

export default function ArticleRiver({ article }: Props) {
  const dateStr = format(new Date(article.date), 'd MMMM', { locale: tr })
  const categoryLabel = CATEGORIES[article.category] ?? article.category

  return (
    <div className="river-item">
      <div className="river-item-category">{categoryLabel}</div>
      <div className="river-item-title">
        <Link href={`/${article.slug}`}>{article.title}</Link>
      </div>
      <div className="river-item-date">{dateStr}</div>
    </div>
  )
}
