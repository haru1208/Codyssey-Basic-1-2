import { GENRES } from './constants.js'

// 등록·수정 폼의 입력값 검사 규칙입니다.
// values: 폼에 입력된 값 (숫자 칸도 글자로 들어옵니다)
// 돌려주는 값: { 칸이름: '에러 문구' } — 문제가 없으면 빈 객체 {}

const MAX_PLAYERS = 99
const MAX_TIME = 999
export const MAX_DESCRIPTION = 200 // 설명 최대 글자 수 (Supabase 표의 규칙과 같음)

// 숫자 칸 하나를 검사합니다. 문제가 없으면 빈 문자열을 돌려줍니다.
function checkNumber(value, label, max) {
  const text = String(value).trim()

  if (text === '') {
    return `${label}을 입력해 주세요.`
  }
  if (!/^\d+$/.test(text) || Number(text) < 1) {
    return `${label}은 1 이상의 정수로 입력해 주세요.`
  }
  if (Number(text) > max) {
    return `${label}은 ${max} 이하로 입력해 주세요.`
  }
  return ''
}

export function validateGame(values) {
  const errors = {}

  // 이름: 필수, 50자 이하
  const name = values.name.trim()
  if (name === '') {
    errors.name = '이름을 입력해 주세요.'
  } else if (name.length > 50) {
    errors.name = '이름은 50자 이하로 입력해 주세요.'
  }

  // 장르: 4가지 중 하나
  if (!GENRES.includes(values.genre)) {
    errors.genre = '장르를 선택해 주세요.'
  }

  // 인원, 시간: 1 이상의 정수
  const numberFields = [
    ['min_players', '최소 인원', MAX_PLAYERS],
    ['max_players', '최대 인원', MAX_PLAYERS],
    ['min_time', '최소 시간', MAX_TIME],
    ['max_time', '최대 시간', MAX_TIME],
  ]
  numberFields.forEach(([field, label, max]) => {
    const message = checkNumber(values[field], label, max)
    if (message) errors[field] = message
  })

  // 최소 ≤ 최대 (두 칸 모두 올바른 숫자일 때만 비교)
  if (!errors.min_players && !errors.max_players && Number(values.min_players) > Number(values.max_players)) {
    errors.max_players = '최대 인원은 최소 인원보다 작을 수 없습니다.'
  }
  if (!errors.min_time && !errors.max_time && Number(values.min_time) > Number(values.max_time)) {
    errors.max_time = '최대 시간은 최소 시간보다 짧을 수 없습니다.'
  }

  // 설명: 선택 입력 (비워도 됨), 200자 이하
  if (values.description.trim().length > MAX_DESCRIPTION) {
    errors.description = `설명은 ${MAX_DESCRIPTION}자 이하로 입력해 주세요.`
  }

  return errors
}

// 검사를 통과한 폼 값을 Supabase에 보낼 모양으로 바꿉니다. (글자 → 숫자, 앞뒤 공백 제거)
export function toGamePayload(values) {
  return {
    name: values.name.trim(),
    genre: values.genre,
    min_players: Number(values.min_players),
    max_players: Number(values.max_players),
    min_time: Number(values.min_time),
    max_time: Number(values.max_time),
    description: values.description.trim() || null, // 비어 있으면 '설명 없음(null)'으로 저장
  }
}
