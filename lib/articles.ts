import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'

const articlesDir = path.join(process.cwd(), 'content/articles')

export const CATEGORIES: Record<string, string> = {
  dunya:    'Dünya',
  siyaset:  'Siyaset',
  tarih:    'Tarih',
  analiz:   'Analiz',
  kose:     'Köşe',
}

export interface ArticleMeta {
  slug: string
  title: string
  date: string
  author: string
  excerpt: string
  category: string        // CATEGORIES key: "dunya" | "siyaset" | "tarih" | "analiz" | "kose"
  coverImage: string      // zorunlu: "/covers/..." veya "https://..."
  homepage: boolean       // varsayılan true
}

export interface Article extends ArticleMeta {
  contentHtml: string
}

export function getAllArticles(): ArticleMeta[] {
  const files = fs.readdirSync(articlesDir)
  return files
    .filter(f => f.endsWith('.md'))
    .map(filename => {
      const slug = filename.replace(/\.md$/, '')
      const raw = fs.readFileSync(path.join(articlesDir, filename), 'utf8')
      const { data } = matter(raw)
      return {
        slug,
        title:       data.title      ?? '',
        date:        data.date        ?? '',
        author:      data.author      ?? '',
        excerpt:     data.excerpt     ?? '',
        category:    data.category    ?? '',
        coverImage:  data.coverImage  ?? '',
        homepage:    data.homepage !== false,
      } as ArticleMeta
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getHomepageArticles(): ArticleMeta[] {
  return getAllArticles().filter(a => a.homepage)
}

export function getArticlesByCategory(cat: string): ArticleMeta[] {
  return getAllArticles().filter(a => a.category === cat)
}

export async function getArticle(slug: string): Promise<Article> {
  const fullPath = path.join(articlesDir, `${slug}.md`)
  const raw = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(raw)
  const processed = await remark().use(html).process(content)
  return {
    slug,
    title:       data.title      ?? '',
    date:        data.date        ?? '',
    author:      data.author      ?? '',
    excerpt:     data.excerpt     ?? '',
    category:    data.category    ?? '',
    coverImage:  data.coverImage  ?? '',
    homepage:    data.homepage !== false,
    contentHtml: processed.toString(),
  }
}
