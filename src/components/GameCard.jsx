import { Link } from 'react-router'
import { Clock, Users } from 'lucide-react'
import { formatRange } from '../lib/format.js'

// 게임 한 개를 카드 한 장으로 보여 줍니다.
// game: { id, name, genre, min_players, max_players, min_time, max_time }
// preview: true면 누를 수 없는 '미리보기' 카드로 보여 줍니다 (등록·수정 폼에서 사용)
//          false(기본)면 카드를 누를 때 상세 페이지(/games/번호)로 이동합니다.
function GameCard({ game, preview = false }) {
  const content = (
    <>
      <div className="card-top">
        <h3 className="card-title">{game.name}</h3>
        <span className="genre-tag">{game.genre}</span>
      </div>

      <div className="pills">
        <span className="pill">
          <Users className="pill-icon" aria-hidden="true" />
          {formatRange(game.min_players, game.max_players, '명')}
        </span>
        <span className="pill">
          <Clock className="pill-icon" aria-hidden="true" />
          {formatRange(game.min_time, game.max_time, '분')}
        </span>
      </div>

      <div className="card-foot">
        <span>{preview ? '미리보기' : '상세 보기'}</span>
        {!preview && <span>›</span>}
      </div>
    </>
  )

  if (preview) {
    return <div className="card card-preview">{content}</div>
  }

  return (
    <Link to={`/games/${game.id}`} className="card">
      {content}
    </Link>
  )
}

export default GameCard
