import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <section>
      <h2>페이지를 찾을 수 없습니다</h2>
      <p>주소가 잘못되었거나 없는 페이지입니다.</p>
      <Link to="/games">게임 목록으로 돌아가기</Link>
    </section>
  )
}

export default NotFoundPage
