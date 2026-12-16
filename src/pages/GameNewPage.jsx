import { Link, useNavigate } from 'react-router'
import { createGame } from '../lib/gamesApi.js'
import { useNotification } from '../hooks/useNotification.js'
import GameForm from '../components/GameForm.jsx'

// 등록 폼의 처음 값 (모두 빈칸)
const EMPTY_GAME = {
  name: '',
  genre: '',
  min_players: '',
  max_players: '',
  min_time: '',
  max_time: '',
  description: '',
}

function GameNewPage() {
  const navigate = useNavigate()
  const { notify } = useNotification()

  // 폼이 검사를 통과하면 실행됩니다. 실패하면 오류가 GameForm으로 전달되어 실패 문구가 보입니다.
  async function handleCreate(game) {
    const created = await createGame(game)
    notify(`'${created.name}'을(를) 등록했습니다.`)
    navigate(`/games/${created.id}`) // 새 게임의 상세 페이지로 이동
  }

  return (
    <section>
      <Link to="/games" className="back-link">
        ← 목록으로
      </Link>
      <h2>게임 등록</h2>
      <GameForm
        initialValues={EMPTY_GAME}
        submitLabel="등록"
        onSubmit={handleCreate}
        onCancel={() => navigate('/games')}
      />
    </section>
  )
}

export default GameNewPage
