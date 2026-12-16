import { Link, NavLink, Outlet } from 'react-router'

function Layout() {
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
    </div>
  )
}

export default Layout
