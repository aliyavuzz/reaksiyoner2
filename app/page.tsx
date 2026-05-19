import { getHomepageArticles } from '@/lib/articles'
import ArticleCard from '@/components/ArticleCard'
import ArticleRiver from '@/components/ArticleRiver'

export default function HomePage() {
  const articles = getHomepageArticles()
  const [primary, secondary1, secondary2, ...river] = articles
  const riverItems = river.slice(0, 8)

  return (
    <div className="page-container">
      <div className="home-grid">
        <div className="home-grid-left">
          {primary && <ArticleCard article={primary} variant="primary" />}
          <div className="cards-secondary">
            {secondary1 && <ArticleCard article={secondary1} variant="secondary" />}
            {secondary2 && <ArticleCard article={secondary2} variant="secondary" />}
          </div>
        </div>
        <div className="home-grid-right">
          <div className="river-header">Son Yazılar</div>
          {riverItems.map(a => (
            <ArticleRiver key={a.slug} article={a} />
          ))}
        </div>
      </div>
    </div>
  )
}
