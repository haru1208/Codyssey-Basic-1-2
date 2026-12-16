// 공통 선택칸 (예: 장르 고르기)
// options: 고를 수 있는 항목 목록 (예: ['전략', '파티', '협력', '가족'])
// error: 값이 있으면 빨간 테두리 + 아래에 에러 문구를 보여 줍니다
function Select({ id, label, value, onChange, options, error }) {
  return (
    <div className="field">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <select
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        className={error ? 'field-input is-invalid' : 'field-input'}
      >
        <option value="">선택하세요</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}

export default Select
