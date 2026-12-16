import { Layers } from 'lucide-react'
import FilterChips from './FilterChips.jsx'
import { ALL, GENRES, GENRE_ICONS, GENRE_TONES } from '../lib/constants.js'

// 장르 필터 칩 (전체 / 전략 / 파티 / 협력 / 가족)
// selected: 지금 고른 장르
// onChange: 칩을 누르면 누른 장르 이름을 넘겨 실행되는 함수
// 공통 부품 FilterChips에 장르 선택지(장르별 색 선 아이콘 포함)를 넣어서 만듭니다.
const GENRE_OPTIONS = [
  {
    value: ALL,
    label: (
      <>
        <Layers className="chip-icon tone-wood" aria-hidden="true" />
        전체
      </>
    ),
  },
  ...GENRES.map((genre) => {
    const Icon = GENRE_ICONS[genre]
    return {
      value: genre,
      label: (
        <>
          <Icon className={`chip-icon tone-${GENRE_TONES[genre]}`} aria-hidden="true" />
          {genre}
        </>
      ),
    }
  }),
]

function GenreFilter({ selected, onChange }) {
  return <FilterChips label="장르" options={GENRE_OPTIONS} selected={selected} onChange={onChange} />
}

export default GenreFilter
