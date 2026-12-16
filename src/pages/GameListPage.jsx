import { useMemo, useState } from 'react'
import { useGames } from '../hooks/useGames.js'
import { ALL, PLAYER_FILTERS, TIME_FILTERS } from '../lib/constants.js'
import SearchBar from '../components/SearchBar.jsx'
import GenreFilter from '../components/GenreFilter.jsx'
import FilterChips from '../components/FilterChips.jsx'
import GameList from '../components/GameList.jsx'
import GameStats from '../components/GameStats.jsx'
import Button from '../components/Button.jsx'
import Loading from '../components/Loading.jsx'
import ErrorState from '../components/ErrorState.jsx'
import EmptyState from '../components/EmptyState.jsx'

// 띄어쓰기와 대소문자를 무시하고 비교하기 위한 함수 (예: '돌팔이약장수'로도 찾을 수 있게)
function normalize(text) {
  return text.replace(/\s/g, '').toLowerCase()
}

function GameListPage() {
  // 커스텀 훅: Supabase에서 게임 목록을 불러오고 로딩·오류 상태를 관리합니다.
  const { games, loading, error, reload } = useGames()

  // 이 페이지가 기억하는 값(state): 검색어, 장르, 인원, 시간
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState(ALL)
  const [players, setPlayers] = useState(ALL)
  const [time, setTime] = useState(ALL)

  // 검색어·장르·인원·시간에 모두 맞는 게임만 걸러 냅니다.
  // useMemo: 아래 [ ] 안의 값 중 하나가 바뀔 때만 다시 계산하고, 아니면 전에 계산한 결과를 씁니다.
  const filteredGames = useMemo(() => {
    const keyword = normalize(search)
    const playerFilter = PLAYER_FILTERS.find((option) => option.value === players)
    const timeFilter = TIME_FILTERS.find((option) => option.value === time)

    return games.filter((game) => {
      const matchesName = normalize(game.name).includes(keyword)
      const matchesGenre = genre === ALL || game.genre === genre
      return matchesName && matchesGenre && playerFilter.match(game) && timeFilter.match(game)
    })
  }, [games, search, genre, players, time])

  // 검색어나 필터를 하나라도 골랐는지
  const isFiltering = search !== '' || genre !== ALL || players !== ALL || time !== ALL

  function resetFilters() {
    setSearch('')
    setGenre(ALL)
    setPlayers(ALL)
    setTime(ALL)
  }

  // 상태에 따라 다른 화면을 보여 줍니다: 로딩 → 오류 → 빈 목록 → 검색 결과 없음 → 카드 목록
  function renderContent() {
    if (loading) {
      return <Loading message="게임 목록을 불러오는 중..." />
    }
    if (error) {
      return <ErrorState onRetry={reload} />
    }
    if (games.length === 0) {
      return <EmptyState />
    }
    if (filteredGames.length === 0) {
      return <EmptyState message="조건에 맞는 게임이 없습니다." />
    }
    return (
      <>
        <p className="list-count">{filteredGames.length}개 표시 중</p>
        <GameList games={filteredGames} />
      </>
    )
  }

  return (
    <section>
      <h2>게임 목록</h2>

      <div className="list-toolbar">
        <SearchBar value={search} onChange={setSearch} />
        <GenreFilter selected={genre} onChange={setGenre} />
        <FilterChips label="인원" options={PLAYER_FILTERS} selected={players} onChange={setPlayers} />
        <FilterChips label="시간" options={TIME_FILTERS} selected={time} onChange={setTime} />
        {isFiltering && (
          <div className="list-toolbar-foot">
            <Button variant="outline" onClick={resetFilters}>
              필터 초기화
            </Button>
          </div>
        )}
      </div>

      <div className="list-layout">
        <div>{renderContent()}</div>
        <aside className="list-side">
          {!loading && !error && <GameStats games={games} />}
        </aside>
      </div>
    </section>
  )
}

export default GameListPage
