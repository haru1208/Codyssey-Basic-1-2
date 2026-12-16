import { Layers } from 'lucide-react'
import IconBadge from './IconBadge.jsx'
import { GENRES, GENRE_ICONS, GENRE_TONES } from '../lib/constants.js'

// '내 보드게임 현황' 상자: 전체 개수와 장르별 개수를 보여 줍니다.
// games: 전체 게임 배열 (게임이 추가·삭제되면 숫자도 바로 바뀝니다)
function GameStats({ games }) {
  return (
    <div className="box">
      <h3 className="box-title">내 보드게임 현황</h3>
      <p className="stat-row">
        <IconBadge icon={Layers} tone="wood" />
        전체 {games.length}개
      </p>
      {GENRES.map((genre) => (
        <p key={genre} className="stat-row">
          <IconBadge icon={GENRE_ICONS[genre]} tone={GENRE_TONES[genre]} />
          {genre} {games.filter((game) => game.genre === genre).length}개
        </p>
      ))}
    </div>
  )
}

export default GameStats
