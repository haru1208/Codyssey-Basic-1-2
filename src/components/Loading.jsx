// 데이터를 불러오는 동안 보여 주는 화면
// message: 빙글빙글 도는 표시 아래에 보이는 문구
function Loading({ message = '불러오는 중...' }) {
  return (
    <div className="state" role="status">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  )
}

export default Loading
