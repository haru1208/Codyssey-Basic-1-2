// 공통 입력칸
// label: 입력칸 위에 보이는 이름표
// error: 값이 있으면 빨간 테두리 + 입력칸 아래에 에러 문구를 보여 줍니다
// autoComplete: 브라우저 자동 완성 종류 (예: 'email', 'current-password')
function Input({ id, label, type = 'text', value, onChange, placeholder, min, autoComplete, error }) {
  return (
    <div className="field">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        min={min}
        autoComplete={autoComplete}
        className={error ? 'field-input is-invalid' : 'field-input'}
      />
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}

export default Input
