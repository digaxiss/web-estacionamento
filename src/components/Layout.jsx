import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import './Layout.css'

const Layout = ({ children }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const { logout } = useAuth()

  const menuItems = [
    { text: 'Início', path: '/veiculos', icon: '🏠' },
    { text: 'Entradas', path: '/entradas', icon: '⬇️' },
    { text: 'Saídas', path: '/saidas', icon: '⬆️' },
  ]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <nav className="menu">
          {menuItems.map((item) => (
            <button
              key={item.path}
              className={`menu-item ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              <span className="menu-icon">{item.icon}</span>
              <span className="menu-text">{item.text}</span>
            </button>
          ))}
        </nav>
        <button className="menu-item logout" onClick={handleLogout}>
          <span className="menu-icon">⬅️</span>
          <span className="menu-text">Sair</span>
        </button>
      </aside>
      <main className="content">{children}</main>
    </div>
  )
}

export default Layout
