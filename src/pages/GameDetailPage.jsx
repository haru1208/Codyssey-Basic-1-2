import { useParams } from 'react-router'

function GameDetailPage() {
  const { id } = useParams()

  return (
    <section>
      <h2>게임 상세</h2>
      <p>{id}번 게임의 정보가 여기에 표시됩니다.</p>
    </section>
  )
}

export default GameDetailPage
