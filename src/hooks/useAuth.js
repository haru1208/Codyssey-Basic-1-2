import { useContext } from 'react'
import { AuthContext } from '../contexts/AuthContext.js'

// 어느 컴포넌트에서든 로그인 사용자 전역 상태를 꺼내 쓰는 커스텀 훅입니다.
// 돌려주는 값:
//   user    - 로그인한 사용자 (로그인 안 했으면 null)
//   loading - 처음에 로그인 상태를 확인하는 중이면 true
//   signIn  - 로그인 함수 (email, password)
//   signOut - 로그아웃 함수
export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth는 AuthProvider 안에서만 쓸 수 있습니다.')
  }

  return context
}
