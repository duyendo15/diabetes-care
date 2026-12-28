import { useState } from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router'
import MainMenu from './components/MainMenu.tsx'
import { articles } from './mocks/articles'
import { messages } from './mocks/messages'
import { tickets as mockTickets } from './mocks/tickets'
import { currentUser, users } from './mocks/users'
import ArticleDetailPage from './pages/ArticleDetailPage.tsx'
import ArticleListPage from './pages/ArticleListPage.tsx'
import NewTicketPage from './pages/NewTicketPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import TicketDetailPage from './pages/TicketDetailPage.tsx'
import TicketListPage from './pages/TicketListPage.tsx'
import type { NewTicket, Ticket } from './types'

function App() {
  const [tickets, setTickets] = useState(mockTickets)
  const navigate = useNavigate()
  const myTickets = tickets.filter((ticket) => ticket.customerId === currentUser.id)

  function handleCreateTicket(newTicket: NewTicket) {
    const ticket: Ticket = {
      ...newTicket,
      id: Math.max(...tickets.map((item) => item.id)) + 1,
      status: 'open',
      customerId: currentUser.id,
      createdAt: new Date().toISOString(),
    }

    setTickets([ticket, ...tickets])
    navigate('/tickets')
  }

  return (
    <>
      <MainMenu />
      <main className="p-6">
        <Routes>
          <Route path="/" element={<Navigate to="/tickets" replace />} />
          <Route path="/tickets" element={<TicketListPage tickets={myTickets} />} />
          <Route path="/tickets/new" element={<NewTicketPage onCreate={handleCreateTicket} />} />
          <Route
            path="/tickets/:ticketId"
            element={<TicketDetailPage tickets={myTickets} messages={messages} users={users} />}
          />
          <Route path="/articles" element={<ArticleListPage articles={articles} />} />
          <Route path="/articles/:articleId" element={<ArticleDetailPage articles={articles} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  )
}

export default App
