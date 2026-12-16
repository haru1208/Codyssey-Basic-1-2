import { Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import GameListPage from './pages/GameListPage.jsx'
import GameDetailPage from './pages/GameDetailPage.jsx'
import GameNewPage from './pages/GameNewPage.jsx'
import GameEditPage from './pages/GameEditPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/games" element={<GameListPage />} />
        <Route path="/games/new" element={<GameNewPage />} />
        <Route path="/games/:id" element={<GameDetailPage />} />
        <Route path="/games/:id/edit" element={<GameEditPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
