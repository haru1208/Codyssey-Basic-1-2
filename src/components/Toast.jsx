import { CircleAlert, CircleCheck } from 'lucide-react'
import IconBadge from './IconBadge.jsx'

// 화면 오른쪽 아래에 잠깐 떴다가 사라지는 알림
// message: 알림 문구
// type: 'success'(초록 체크) / 'error'(빨간 느낌표)
// onClose: × 버튼을 누르면 실행되는 함수
function Toast({ message, type = 'success', onClose }) {
  const isSuccess = type === 'success'

  return (
    <div className={`toast toast-${type}`} role="status">
      <IconBadge icon={isSuccess ? CircleCheck : CircleAlert} tone={isSuccess ? 'sage' : 'red'} size="sm" />
      <p>{message}</p>
      <button type="button" className="toast-close" onClick={onClose} aria-label="알림 닫기">
        ×
      </button>
    </div>
  )
}

export default Toast
