import { Link, NavLink, Outlet } from 'react-router'
import { useNotification } from '../hooks/useNotification.js'
import Toast from './Toast.jsx'

function Layout() {
  // 전역 알림: 어느 페이지에서 띄운 알림이든 여기서 보여 줍니다.
  const { notification, dismiss } = useNotification()

  return (
    <div className="layout">
      <div className="wood-bar" />

      <header className="header">
        <div className="header-inner">
          <Link to="/" className="logo">
            <span className="logo-mark">🎲</span>
            Board Game Cabinet
          </Link>

          <nav className="nav">
            <NavLink to="/" end>홈</NavLink>
            <NavLink to="/games" end>게임 목록</NavLink>
            <NavLink to="/games/new">게임 등록</NavLink>
          </nav>
        </div>
      </header>

      <main className="main">
        <Outlet />
      </main>

      {notification && (
        <Toast
          key={notification.id}
          message={notification.message}
          type={notification.type}
          onClose={dismiss}
        />
      )}
    </div>
  )
}

export default Layout
