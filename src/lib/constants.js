// 여러 파일에서 같이 쓰는 값 모음입니다.
// 장르를 바꾸려면 이 파일과 Supabase games 표의 규칙(games_genre_valid)을 함께 바꿔야 합니다.

export const GENRES = ['전략', '파티', '협력', '가족']

export const GENRE_ICONS = {
  전략: '♟',
  파티: '🎉',
  협력: '🤝',
  가족: '🏠',
}

// 장르 필터에서 '전체'를 뜻하는 값
export const ALL_GENRES = '전체'
