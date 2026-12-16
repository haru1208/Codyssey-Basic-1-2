import { PackageOpen } from 'lucide-react'
import IconBadge from './IconBadge.jsx'

// 보여 줄 데이터가 하나도 없을 때 보여 주는 화면
// message: 안내 문구
function EmptyState({ message = '표시할 데이터가 없습니다.' }) {
  return (
    <div className="state">
      <IconBadge icon={PackageOpen} tone="wood" size="lg" />
      <p>{message}</p>
    </div>
  )
}

export default EmptyState
