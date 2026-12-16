import { createContext } from 'react'

// 사이트 전체에서 같이 쓰는 '알림' 전역 상태의 통로입니다.
// 실제 값은 NotificationProvider가 넣어 주고, 꺼낼 때는 useNotification 훅을 씁니다.
export const NotificationContext = createContext(null)
