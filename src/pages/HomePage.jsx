import { Link } from 'react-router'
import { useGames } from '../hooks/useGames.js'
import GameStats from '../components/GameStats.jsx'
import Loading from '../components/Loading.jsx'
import ErrorState from '../components/ErrorState.jsx'

function HomePage() {
  // 목록 페이지와 같은 커스텀 훅을 재사용해서 현황 숫자를 보여 줍니다.
  const { games, loading, error, reload } = useGames()

  return (
    <section>
      <h2>Board Game Cabinet에 오신 것을 환영합니다</h2>
      <p>우리 집 보드게임을 등록하고, 찾아보고, 정리하는 보관함입니다.</p>

      <div className="home-actions">
        <Link to="/games" className="btn">
          게임 목록 보기
        </Link>
        <Link to="/games/new" className="btn btn-outline">
          게임 등록
        </Link>
      </div>

      <div className="home-stats">
        {loading && <Loading message="현황을 불러오는 중..." />}
        {error && <ErrorState onRetry={reload} />}
        {!loading && !error && <GameStats games={games} />}
      </div>
    </section>
  )
}

export default HomePage
