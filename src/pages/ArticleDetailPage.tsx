import { useParams } from 'react-router'
import type { KbArticle } from '../types'
import { ticketCategoryLabels } from '../utils/ticketCategoryLabels'
import NotFoundPage from './NotFoundPage.tsx'

interface ArticleDetailPageProps {
  articles: KbArticle[]
}

function ArticleDetailPage({ articles }: ArticleDetailPageProps) {
  const { articleId } = useParams()
  const article = articles.find((item) => String(item.id) === articleId)

  if (!article) {
    return <NotFoundPage />
  }

  return (
    <article className="max-w-2xl space-y-4 text-lg">
      <h1 className="text-2xl font-bold">{article.title}</h1>
      <p className="text-base text-gray-600">{ticketCategoryLabels[article.category]}</p>
      <p className="leading-loose">{article.content}</p>
      <a href={article.sourceUrl} className="text-blue-700 underline">
        Xem bài gốc của CDC (tiếng Anh)
      </a>
    </article>
  )
}

export default ArticleDetailPage
