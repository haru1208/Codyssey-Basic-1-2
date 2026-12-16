import { useContext } from 'react'
import { NotificationContext } from '../contexts/NotificationContext.js'

// 어느 컴포넌트에서든 알림 전역 상태를 꺼내 쓰는 커스텀 훅입니다.
// 예: const { notify } = useNotification()
//     notify('저장했습니다.')
export function useNotification() {
  const context = useContext(NotificationContext)

  if (!context) {
    throw new Error('useNotification은 NotificationProvider 안에서만 쓸 수 있습니다.')
  }

  return context
}
