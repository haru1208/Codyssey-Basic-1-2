// 여러 줄 입력칸 (게임 설명처럼 긴 글을 쓸 때)
// label: 입력칸 위에 보이는 이름표
// maxLength: 최대 글자 수. 입력칸 아래에 '지금 글자 수 / 최대'를 보여 줍니다
// error: 값이 있으면 빨간 테두리 + 입력칸 아래에 에러 문구를 보여 줍니다
function Textarea({ id, label, value, onChange, placeholder, maxLength, error }) {
  return (
    <div className="field">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <textarea
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={3}
        className={error ? 'field-input field-textarea is-invalid' : 'field-input field-textarea'}
      />
      <div className="field-foot">
        {error ? <p className="field-error">{error}</p> : <span />}
        {maxLength && (
          <span className={value.length > maxLength ? 'field-count is-over' : 'field-count'}>
            {value.length} / {maxLength}
          </span>
        )}
      </div>
    </div>
  )
}

export default Textarea
