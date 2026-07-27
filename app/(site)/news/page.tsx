import { NewsPage } from '@/components/pages/news/news'
import { getAllNews } from '@/lib/sanity'

export default async function News() {
  const articles = await getAllNews()
  return <NewsPage articles={articles} />
}