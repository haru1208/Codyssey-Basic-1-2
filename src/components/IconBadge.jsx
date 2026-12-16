// 선 아이콘을 파스텔 동그라미 안에 넣어 보여 주는 부품
// icon: 보여 줄 아이콘 부품 (lucide-react에서 가져온 것, 예: Brain)
// tone: 동그라미 색 'wood'(나무) / 'blue'(파랑) / 'coral'(산호) / 'sage'(초록) / 'honey'(꿀) / 'red'(빨강)
// size: 'sm'(작게) / 'md'(보통) / 'lg'(크게)
function IconBadge({ icon: Icon, tone = 'wood', size = 'md' }) {
  return (
    <span className={`icon-badge tone-${tone} size-${size}`} aria-hidden="true">
      <Icon strokeWidth={1.9} />
    </span>
  )
}

export default IconBadge
