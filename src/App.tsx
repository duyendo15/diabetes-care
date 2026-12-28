import { Navigate, Route, Routes } from 'react-router'
import MainMenu from './components/MainMenu.tsx'
import { messages } from './mocks/messages'
import { tickets } from './mocks/tickets'
import { currentUser, users } from './mocks/users'
import ArticleDetailPage from './pages/ArticleDetailPage.tsx'
import ArticleListPage from './pages/ArticleListPage.tsx'
import NewTicketPage from './pages/NewTicketPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import TicketDetailPage from './pages/TicketDetailPage.tsx'
import TicketListPage from './pages/TicketListPage.tsx'

const myTickets = tickets.filter((ticket) => ticket.customerId === currentUser.id)

function App() {
  return (
    <>
      <MainMenu />
      <main className="p-6">
        <Routes>
          <Route path="/" element={<Navigate to="/tickets" replace />} />
          <Route path="/tickets" element={<TicketListPage tickets={myTickets} />} />
          <Route path="/tickets/new" element={<NewTicketPage />} />
          <Route
            path="/tickets/:ticketId"
            element={<TicketDetailPage tickets={myTickets} messages={messages} users={users} />}
          />
          <Route path="/articles" element={<ArticleListPage />} />
          <Route path="/articles/:articleId" element={<ArticleDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  )
}

export default App
