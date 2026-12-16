// 보여 줄 데이터가 하나도 없을 때 보여 주는 화면
// message: 안내 문구
function EmptyState({ message = '표시할 데이터가 없습니다.' }) {
  return (
    <div className="state">
      <span className="state-icon">📦</span>
      <p>{message}</p>
    </div>
  )
}

export default EmptyState
