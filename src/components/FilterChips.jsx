// 칩 묶음 필터 (장르, 인원, 시간 필터에 함께 씁니다)
// label: 줄 앞에 보이는 이름표 (예: '인원')
// options: 고를 항목 목록 [{ value, label }]
// selected: 지금 고른 항목의 value (고른 칩은 세이지 그린으로 표시)
// onChange: 칩을 누르면 누른 항목의 value를 넘겨 실행되는 함수
function FilterChips({ label, options, selected, onChange }) {
  return (
    <div className="filter-row">
      <span className="filter-label">{label}</span>
      <div className="chips" role="group" aria-label={`${label} 필터`}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={option.value === selected ? 'chip active' : 'chip'}
            aria-pressed={option.value === selected}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default FilterChips
