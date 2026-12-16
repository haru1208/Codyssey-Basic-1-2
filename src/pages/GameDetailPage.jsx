import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { Clock, Users } from 'lucide-react'
import { useGame } from '../hooks/useGame.js'
import { useAuth } from '../hooks/useAuth.js'
import { useNotification } from '../hooks/useNotification.js'
import { deleteGame } from '../lib/gamesApi.js'
import { formatRange } from '../lib/format.js'
import Button from '../components/Button.jsx'
import Loading from '../components/Loading.jsx'
import ErrorState from '../components/ErrorState.jsx'
import EmptyState from '../components/EmptyState.jsx'
import IconBadge from '../components/IconBadge.jsx'

function GameDetailPage() {
  // 주소 /games/:id 의 id 값 (예: /games/3 → '3')
  const { id } = useParams()
  const navigate = useNavigate()

  // 커스텀 훅: 번호로 게임 하나를 불러옵니다.
  const { game, loading, error, reload } = useGame(id)

  // 전역 상태: 로그인 사용자(수정·삭제 버튼은 로그인했을 때만 보여 줌), 알림 띄우기 함수
  const { user } = useAuth()
  const { notify } = useNotification()

  // 삭제 진행 상태와 삭제 실패 문구
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  async function handleDelete() {
    const ok = window.confirm(`'${game.name}'을(를) 정말 삭제할까요?`)
    if (!ok) return

    setDeleting(true)
    setDeleteError('')

    try {
      await deleteGame(game.id)
      notify(`'${game.name}'을(를) 삭제했습니다.`) // 목록으로 이동한 뒤에도 알림이 보입니다
      navigate('/games') // 성공하면 목록으로 이동 (목록은 새로 불러와서 갱신됩니다)
    } catch {
      setDeleteError('삭제에 실패했습니다. 잠시 후 다시 시도하세요.')
      setDeleting(false)
    }
  }

  // 상태에 따라 다른 화면: 로딩 → 오류 → 없는 게임 → 상세 정보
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
      <div className="detail">
        <div className="detail-header">
          <h2>{game.name}</h2>
          <span className="genre-tag">{game.genre}</span>
        </div>

        {/* 게임 설명: 비어 있으면 안내 문구를 흐리게 보여 줍니다 */}
        <p className={game.description ? 'detail-desc' : 'detail-desc is-empty'}>
          {game.description || '아직 설명이 없습니다.'}
        </p>

        <dl className="detail-info">
          <div>
            <dt>
              <IconBadge icon={Users} tone="wood" size="sm" />
              플레이 인원
            </dt>
            <dd>{formatRange(game.min_players, game.max_players, '명')}</dd>
          </div>
          <div>
            <dt>
              <IconBadge icon={Clock} tone="wood" size="sm" />
              플레이 시간
            </dt>
            <dd>{formatRange(game.min_time, game.max_time, '분')}</dd>
          </div>
        </dl>

        {deleteError && (
          <p className="alert-error" role="alert">
            {deleteError}
          </p>
        )}

        {user ? (
          <div className="detail-actions">
            <Link to={`/games/${game.id}/edit`} className="btn btn-outline">
              수정
            </Link>
            <Button variant="danger" onClick={handleDelete} disabled={deleting}>
              {deleting ? '삭제 중...' : '삭제'}
            </Button>
          </div>
        ) : (
          <p className="detail-note">
            수정·삭제는 <Link to="/login" state={{ from: `/games/${game.id}` }}>로그인</Link> 후 할 수 있습니다.
          </p>
        )}
      </div>
    )
  }

  return (
    <section>
      <Link to="/games" className="back-link">
        ← 목록으로
      </Link>
      {renderContent()}
    </section>
  )
}

export default GameDetailPage
