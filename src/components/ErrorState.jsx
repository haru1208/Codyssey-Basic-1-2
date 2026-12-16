import { CircleAlert } from 'lucide-react'
import Button from './Button.jsx'
import IconBadge from './IconBadge.jsx'

// 요청이 실패했을 때 보여 주는 화면
// message: 실패 안내 문구
// onRetry: 넣어 주면 '다시 시도' 버튼이 생기고, 누르면 이 함수가 실행됩니다
function ErrorState({ message = '요청에 실패했습니다. 다시 시도하세요.', onRetry }) {
  return (
    <div className="state state-error" role="alert">
      <IconBadge icon={CircleAlert} tone="red" size="lg" />
      <p>{message}</p>
      {onRetry && (
        <Button variant="outline" onClick={onRetry}>
          다시 시도
        </Button>
      )}
    </div>
  )
}

export default ErrorState
