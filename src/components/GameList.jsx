import GameCard from './GameCard.jsx'

// 게임 목록을 카드 바둑판으로 보여 줍니다.
// games: 보여 줄 게임 배열
function GameList({ games }) {
  return (
    <div className="card-grid">
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  )
}

export default GameList
