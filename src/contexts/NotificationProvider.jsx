import { useCallback, useEffect, useMemo, useState } from 'react'
import { NotificationContext } from './NotificationContext.js'

const AUTO_HIDE_MS = 3000

// 사이트 전체를 감싸서, 어느 페이지에서든 알림을 띄울 수 있게 해 주는 컴포넌트입니다.
// 페이지가 바뀌어도 이 컴포넌트는 그대로 있어서 알림이 사라지지 않습니다.
function NotificationProvider({ children }) {
  // 지금 보여 줄 알림 { id, message, type } (없으면 null)
  const [notification, setNotification] = useState(null)

  // 알림 띄우기. type: 'success'(성공) / 'error'(실패)
  // useCallback: 이 함수를 매번 새로 만들지 않고 기억해 둡니다.
  const notify = useCallback((message, type = 'success') => {
    setNotification({ id: Date.now(), message, type })
  }, [])

  const dismiss = useCallback(() => {
    setNotification(null)
  }, [])

  // 알림이 생기면 3초 뒤에 자동으로 지웁니다.
  useEffect(() => {
    if (!notification) return

    const timer = setTimeout(() => setNotification(null), AUTO_HIDE_MS)
    return () => clearTimeout(timer)
  }, [notification])

  // useMemo: notification이 바뀔 때만 새 묶음을 만들어서, 불필요한 다시 그리기를 줄입니다.
  const value = useMemo(() => ({ notification, notify, dismiss }), [notification, notify, dismiss])

  return <NotificationContext value={value}>{children}</NotificationContext>
}

export default NotificationProvider
