import { Search } from 'lucide-react'

// 이름 검색창
// value: 지금 입력된 검색어
// onChange: 글자를 입력할 때마다 새 검색어를 넘겨 실행되는 함수
// placeholder: 비어 있을 때 보이는 안내 문구
function SearchBar({ value, onChange, placeholder = '게임 이름으로 검색' }) {
  return (
    <div className="search">
      <Search className="search-icon" aria-hidden="true" />
      <input
        type="search"
        className="search-input"
        aria-label="게임 이름 검색"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </div>
  )
}

export default SearchBar
