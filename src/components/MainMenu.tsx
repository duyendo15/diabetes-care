import { NavLink } from 'react-router'

const menuItems = [
  { to: '/tickets', label: 'Câu hỏi của tôi' },
  { to: '/tickets/new', label: 'Gửi câu hỏi' },
  { to: '/articles', label: 'Bài viết' },
]

function MainMenu() {
  return (
    <nav aria-label="Menu chính" className="flex flex-wrap gap-2 border-b border-gray-200 p-4">
      {menuItems.map(({ to, label }) => (
        // `end` keeps /tickets from being highlighted on /tickets/new.
        <NavLink
          key={to}
          to={to}
          end
          className={({ isActive }) =>
            `rounded px-3 py-2 ${isActive ? 'bg-blue-700 text-white' : 'text-gray-700 hover:bg-gray-100'}`
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  )
}

export default MainMenu
