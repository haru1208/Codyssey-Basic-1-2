import { NavLink, Outlet } from 'react-router'

function Layout() {
  return (
    <div className="layout">
      <header className="header">
        <h1 className="logo">우리 집 보드게임 보관함</h1>
        <nav className="nav">
          <NavLink to="/" end>홈</NavLink>
          <NavLink to="/games" end>게임 목록</NavLink>
          <NavLink to="/games/new">게임 등록</NavLink>
        </nav>
      </header>

      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
