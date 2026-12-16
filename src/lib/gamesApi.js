import { supabase } from './supabase.js'

// Supabase 창고(games 표)에 보내는 요청 함수 모음입니다.
// 실패하면 error를 던져서(throw), 부르는 쪽에서 "실패" 화면을 보여 줄 수 있게 합니다.

const GAME_COLUMNS = 'id, name, genre, min_players, max_players, min_time, max_time, description'

// 게임 목록 전체를 이름 순서로 가져옵니다.
export async function fetchGames() {
  const { data, error } = await supabase
    .from('games')
    .select(GAME_COLUMNS)
    .order('name', { ascending: true })

  if (error) {
    throw error
  }

  return data
}

// 번호(id)로 게임 하나를 가져옵니다. 없는 번호면 null을 돌려줍니다.
export async function fetchGame(id) {
  const { data, error } = await supabase
    .from('games')
    .select(GAME_COLUMNS)
    .eq('id', id)
    .maybeSingle()

  if (error) {
    throw error
  }

  return data
}

// 새 게임을 저장하고, 저장된 게임(새 번호 포함)을 돌려줍니다.
export async function createGame(game) {
  const { data, error } = await supabase
    .from('games')
    .insert(game)
    .select(GAME_COLUMNS)
    .single()

  if (error) {
    throw error
  }

  return data
}

// 번호(id)의 게임을 수정하고, 수정된 게임을 돌려줍니다.
export async function updateGame(id, game) {
  const { data, error } = await supabase
    .from('games')
    .update(game)
    .eq('id', id)
    .select(GAME_COLUMNS)
    .single()

  if (error) {
    throw error
  }

  return data
}

// 번호(id)의 게임을 삭제합니다.
export async function deleteGame(id) {
  const { error } = await supabase.from('games').delete().eq('id', id)

  if (error) {
    throw error
  }
}
