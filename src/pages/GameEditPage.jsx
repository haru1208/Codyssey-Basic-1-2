import { Link, useNavigate, useParams } from 'react-router'
import { useGame } from '../hooks/useGame.js'
import { useNotification } from '../hooks/useNotification.js'
import { updateGame } from '../lib/gamesApi.js'
import GameForm from '../components/GameForm.jsx'
import Loading from '../components/Loading.jsx'
import ErrorState from '../components/ErrorState.jsx'
import EmptyState from '../components/EmptyState.jsx'

// 불러온 게임 정보를 폼의 처음 값 모양으로 바꿉니다. (입력칸은 글자를 다루므로 숫자를 글자로)
function toFormValues(game) {
  return {
    name: game.name,
    genre: game.genre,
    min_players: String(game.min_players),
    max_players: String(game.max_players),
    min_time: String(game.min_time),
    max_time: String(game.max_time),
    description: game.description ?? '', // 설명이 없으면(null) 빈칸으로
  }
}

function GameEditPage() {
  // 주소 /games/:id/edit 의 id 값
  const { id } = useParams()
  const navigate = useNavigate()
  const { notify } = useNotification()

  // 상세 페이지와 같은 커스텀 훅을 재사용해서 원래 게임 정보를 불러옵니다.
  const { game, loading, error, reload } = useGame(id)

  // 폼이 검사를 통과하면 실행됩니다. 실패하면 오류가 GameForm으로 전달되어 실패 문구가 보입니다.
  async function handleUpdate(values) {
    const updated = await updateGame(game.id, values)
    notify(`'${updated.name}'을(를) 수정했습니다.`)
    navigate(`/games/${updated.id}`) // 상세 페이지로 돌아가기
  }

  // 상태에 따라 다른 화면: 로딩 → 오류 → 없는 게임 → 수정 폼
  function renderContent() {
    if (loading) {
      return <Loading message="게임 정보를 불러오는 중..." />
    }
    if (error) {
      return <ErrorState onRetry={reload} />
    }
    if (!game) {
      return <EmptyState message="게임을 찾을 수 없습니다." />
    }

    return (
      <GameForm
        key={game.id}
        initialValues={toFormValues(game)}
        submitLabel="수정 완료"
        onSubmit={handleUpdate}
        onCancel={() => navigate(`/games/${game.id}`)}
      />
    )
  }

  return (
    <section>
      <Link to={game ? `/games/${game.id}` : '/games'} className="back-link">
        ← {game ? '상세로' : '목록으로'}
      </Link>
      <h2>게임 수정</h2>
      {renderContent()}
    </section>
  )
}

export default GameEditPage
