// 공통 버튼
// variant: 'primary'(기본, 갈색) / 'outline'(테두리) / 'danger'(삭제, 빨간 테두리)
// disabled: true면 눌리지 않고 흐리게 보입니다 (예: 저장 중)
function Button({ children, variant = 'primary', type = 'button', disabled = false, onClick }) {
  const className = variant === 'primary' ? 'btn' : `btn btn-${variant}`

  return (
    <button type={type} className={className} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button
