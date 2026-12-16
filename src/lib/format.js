// 최소~최대 범위를 글자로 바꿔 줍니다.
// 예: formatRange(2, 4, '명') → '2~4명', formatRange(30, 30, '분') → '30분'
export function formatRange(min, max, unit) {
  if (min === max) {
    return `${min}${unit}`
  }
  return `${min}~${max}${unit}`
}
