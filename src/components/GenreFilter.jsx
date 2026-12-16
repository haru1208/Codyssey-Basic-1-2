import { ALL_GENRES, GENRES, GENRE_ICONS } from '../lib/constants.js'

// 장르 필터 칩 (전체 / 전략 / 파티 / 협력 / 가족)
// selected: 지금 고른 장르 (고른 칩은 세이지 그린으로 표시)
// onChange: 칩을 누르면 누른 장르 이름을 넘겨 실행되는 함수
function GenreFilter({ selected, onChange }) {
  const options = [ALL_GENRES, ...GENRES]

  return (
    <div className="chips" role="group" aria-label="장르 필터">
      {options.map((genre) => (
        <button
          key={genre}
          type="button"
          className={genre === selected ? 'chip active' : 'chip'}
          aria-pressed={genre === selected}
          onClick={() => onChange(genre)}
        >
          {genre === ALL_GENRES ? '☰' : GENRE_ICONS[genre]} {genre}
        </button>
      ))}
    </div>
  )
}

export default GenreFilter
