import { Link } from 'react-router'
import { formatRange } from '../lib/format.js'

// 게임 한 개를 카드 한 장으로 보여 줍니다.
// game: { id, name, genre, min_players, max_players, min_time, max_time }
// 카드를 누르면 상세 페이지(/games/번호)로 이동합니다.
function GameCard({ game }) {
  return (
    <Link to={`/games/${game.id}`} className="card">
      <div className="card-top">
        <h3 className="card-title">{game.name}</h3>
        <span className="genre-tag">{game.genre}</span>
      </div>

      <div className="pills">
        <span className="pill">👥 {formatRange(game.min_players, game.max_players, '명')}</span>
        <span className="pill">⏱ {formatRange(game.min_time, game.max_time, '분')}</span>
      </div>

      <div className="card-foot">
        <span>상세 보기</span>
        <span>›</span>
      </div>
    </Link>
  )
}

export default GameCard
