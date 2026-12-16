import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useNotification } from '../hooks/useNotification.js'
import Input from '../components/Input.jsx'
import Button from '../components/Button.jsx'

// 로그인 폼 입력값 검사
function validateLogin({ email, password }) {
  const errors = {}
  if (email.trim() === '') {
    errors.email = '이메일을 입력해 주세요.'
  } else if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
    errors.email = '이메일 형식이 올바르지 않습니다.'
  }
  if (password === '') {
    errors.password = '비밀번호를 입력해 주세요.'
  }
  return errors
}

function LoginPage() {
  const { user, signIn } = useAuth()
  const { notify } = useNotification()
  const navigate = useNavigate()
  const location = useLocation()

  // 보호 라우트에서 보내졌다면 원래 가려던 주소, 아니면 목록 페이지
  const redirectTo = location.state?.from ?? '/games'

  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  // 이미 로그인했으면 로그인 페이지 대신 원래 가려던 곳으로 보냅니다.
  if (user && !submitting) {
    return <Navigate to={redirectTo} replace />
  }

  function handleChange(event) {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = validateLogin(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setSubmitError('')

    try {
      await signIn(values.email.trim(), values.password)
      notify('로그인했습니다.')
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setSubmitError(
        err.message === 'Invalid login credentials'
          ? '이메일 또는 비밀번호가 올바르지 않습니다.'
          : '로그인에 실패했습니다. 잠시 후 다시 시도하세요.',
      )
      setSubmitting(false)
    }
  }

  return (
    <section>
      <h2>로그인</h2>
      <p>게임 등록·수정·삭제는 보관함 주인만 할 수 있습니다.</p>

      <form className="form-panel login-panel" onSubmit={handleSubmit} noValidate>
        {submitError && (
          <p className="alert-error" role="alert">
            {submitError}
          </p>
        )}

        <Input
          id="email"
          label="이메일"
          type="email"
          value={values.email}
          onChange={handleChange}
          autoComplete="email"
          error={errors.email}
        />
        <Input
          id="password"
          label="비밀번호"
          type="password"
          value={values.password}
          onChange={handleChange}
          autoComplete="current-password"
          error={errors.password}
        />

        <div className="form-actions">
          <Button type="submit" disabled={submitting}>
            {submitting ? '로그인 중...' : '로그인'}
          </Button>
        </div>
      </form>
    </section>
  )
}

export default LoginPage
