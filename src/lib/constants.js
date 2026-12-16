import { ChessRook, Handshake, House, PartyPopper } from 'lucide-react'

// 여러 파일에서 같이 쓰는 값 모음입니다.
// 장르를 바꾸려면 이 파일과 Supabase games 표의 규칙(games_genre_valid)을 함께 바꿔야 합니다.

export const GENRES = ['전략', '파티', '협력', '가족']

// 장르별 선 아이콘 (lucide-react 아이콘 부품)
export const GENRE_ICONS = {
  전략: ChessRook,
  파티: PartyPopper,
  협력: Handshake,
  가족: House,
}

// 장르별 파스텔 동그라미 색 (IconBadge의 tone 값)
export const GENRE_TONES = {
  전략: 'blue',
  파티: 'coral',
  협력: 'sage',
  가족: 'honey',
}

// 필터에서 '전체(거르지 않음)'를 뜻하는 값
export const ALL = '전체'

// 인원 필터 선택지
// match: 이 게임이 조건에 맞으면 true
export const PLAYER_FILTERS = [
  { value: ALL, label: '전체', match: () => true },
  ...[1, 2, 3, 4, 5].map((count) => ({
    value: String(count),
    label: `${count}명`,
    // 예: 4명 → 최소 인원 ≤ 4 ≤ 최대 인원인 게임
    match: (game) => game.min_players <= count && count <= game.max_players,
  })),
  { value: '6+', label: '6명 이상', match: (game) => game.max_players >= 6 },
]

// 플레이 시간 필터 선택지
export const TIME_FILTERS = [
  { value: ALL, label: '전체', match: () => true },
  // 30분 안에 끝낼 수 있는 게임
  { value: 'short', label: '30분 이내', match: (game) => game.min_time <= 30 },
  // 30~60분 사이에 할 수 있는 게임 (시간 범위가 30~60분과 겹침)
  { value: 'middle', label: '30~60분', match: (game) => game.min_time <= 60 && game.max_time >= 30 },
  // 1시간 이상 길게 할 수 있는 게임
  { value: 'long', label: '1시간 이상', match: (game) => game.max_time >= 60 },
]
