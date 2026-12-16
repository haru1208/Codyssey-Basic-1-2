// 화면 오른쪽 아래에 잠깐 떴다가 사라지는 알림
// message: 알림 문구
// type: 'success'(✅ 성공) / 'error'(⚠️ 실패)
// onClose: × 버튼을 누르면 실행되는 함수
function Toast({ message, type = 'success', onClose }) {
  return (
    <div className={`toast toast-${type}`} role="status">
      <span aria-hidden="true">{type === 'success' ? '✅' : '⚠️'}</span>
      <p>{message}</p>
      <button type="button" className="toast-close" onClick={onClose} aria-label="알림 닫기">
        ×
      </button>
    </div>
  )
}

export default Toast
