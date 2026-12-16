import FilterChips from './FilterChips.jsx'
import { ALL, GENRES, GENRE_ICONS } from '../lib/constants.js'

// 장르 필터 칩 (전체 / 전략 / 파티 / 협력 / 가족)
// selected: 지금 고른 장르
// onChange: 칩을 누르면 누른 장르 이름을 넘겨 실행되는 함수
// 공통 부품 FilterChips에 장르 선택지(아이콘 포함)를 넣어서 만듭니다.
const GENRE_OPTIONS = [
  { value: ALL, label: '☰ 전체' },
  ...GENRES.map((genre) => ({ value: genre, label: `${GENRE_ICONS[genre]} ${genre}` })),
]

function GenreFilter({ selected, onChange }) {
  return <FilterChips label="장르" options={GENRE_OPTIONS} selected={selected} onChange={onChange} />
}

export default GenreFilter
