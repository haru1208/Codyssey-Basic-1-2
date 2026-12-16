import { useCallback, useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { AuthContext } from './AuthContext.js'

// 사이트 전체를 감싸서, 어느 페이지에서든 '지금 로그인한 사람'을 알 수 있게 해 주는 컴포넌트입니다.
function AuthProvider({ children }) {
  const [session, setSession] = useState(null) // 로그인 정보 (없으면 null)
  const [loading, setLoading] = useState(true) // 처음에 로그인 상태를 확인하는 중인지

  useEffect(() => {
    let ignore = false

    // 1) 처음 열 때: 브라우저에 저장된 로그인 상태를 확인합니다. (새로고침해도 로그인 유지)
    supabase.auth.getSession().then(({ data }) => {
      if (!ignore) {
        setSession(data.session)
        setLoading(false)
      }
    })

    // 2) 그 뒤로: 로그인·로그아웃이 일어날 때마다 알려 줍니다.
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
      setLoading(false)
    })

    return () => {
      ignore = true
      data.subscription.unsubscribe()
    }
  }, [])

  // 이메일·비밀번호로 로그인합니다. 실패하면 오류를 던집니다(throw).
  const signIn = useCallback(async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
  }, [])

  const signOut = useCallback(async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }, [])

  const value = useMemo(
    () => ({ user: session?.user ?? null, loading, signIn, signOut }),
    [session, loading, signIn, signOut],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}

export default AuthProvider
