import { Link, NavLink, Outlet, useNavigate } from 'react-router'
import { Dices } from 'lucide-react'
import { useAuth } from '../hooks/useAuth.js'
import { useNotification } from '../hooks/useNotification.js'
import Toast from './Toast.jsx'

function Layout() {
  const navigate = useNavigate()

  // 전역 상태 1: 로그인 사용자
  const { user, signOut } = useAuth()

  // 전역 상태 2: 알림. 어느 페이지에서 띄운 알림이든 여기서 보여 줍니다.
  const { notification, notify, dismiss } = useNotification()

  async function handleLogout() {
    try {
      await signOut()
      notify('로그아웃했습니다.')
      navigate('/games')
    } catch {
      notify('로그아웃에 실패했습니다. 잠시 후 다시 시도하세요.', 'error')
    }
  }

  return (
    <div className="layout">
      <div className="wood-bar" />

      <header className="header">
        <div className="header-inner">
          <Link to="/games" className="logo">
            <Dices className="logo-mark" strokeWidth={1.8} aria-hidden="true" />
            Board Game Cabinet
          </Link>

          <nav className="nav">
            <NavLink to="/games" end>게임 목록</NavLink>
            <NavLink to="/games/new">게임 등록</NavLink>
            {user ? (
              <button type="button" className="nav-button" onClick={handleLogout}>
                로그아웃
              </button>
            ) : (
              <NavLink to="/login">로그인</NavLink>
            )}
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
