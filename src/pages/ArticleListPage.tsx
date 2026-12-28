import { Link } from 'react-router'
import type { KbArticle } from '../types'
import { ticketCategoryLabels } from '../utils/ticketCategoryLabels'

interface ArticleListPageProps {
  articles: KbArticle[]
}

function ArticleListPage({ articles }: ArticleListPageProps) {
  return (
    <div className="space-y-4 text-lg">
      <h1 className="text-2xl font-bold">Bài viết</h1>
      <ul className="space-y-3">
        {articles.map((article) => (
          <li key={article.id}>
            <Link
              to={`/articles/${article.id}`}
              className="block rounded border border-gray-200 p-4 hover:bg-gray-50"
            >
              <h2 className="font-semibold">{article.title}</h2>
              <p className="mt-1 text-base text-gray-600">
                {ticketCategoryLabels[article.category]}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ArticleListPage
