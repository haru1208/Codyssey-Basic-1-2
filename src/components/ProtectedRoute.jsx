import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import Loading from './Loading.jsx'

// 로그인한 사람만 들어갈 수 있는 페이지를 감싸는 컴포넌트입니다. (보호 라우트)
// children: 보호할 페이지
// 로그인하지 않았으면 로그인 페이지로 보내고, 로그인한 뒤 원래 가려던 주소로 돌아오게 합니다.
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return <Loading message="로그인 상태를 확인하는 중..." />
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return children
}

export default ProtectedRoute
