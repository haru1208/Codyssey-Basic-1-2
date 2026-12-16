import { useParams } from 'react-router'

function GameEditPage() {
  const { id } = useParams()

  return (
    <section>
      <h2>게임 수정</h2>
      <p>{id}번 게임을 수정하는 폼이 여기에 표시됩니다.</p>
    </section>
  )
}

export default GameEditPage
