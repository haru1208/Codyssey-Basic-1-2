import { useEffect, useState } from 'react'
import { fetchGame } from '../lib/gamesApi.js'

// 주소의 번호(id)로 게임 하나를 불러오는 커스텀 훅입니다.
// 돌려주는 값:
//   game    - 불러온 게임 (없는 번호면 null)
//   loading - 불러오는 중이면 true
//   error   - 실패하면 오류 정보, 아니면 null
//   reload  - 다시 불러오기
export function useGame(id) {
  // 숫자가 아닌 번호(예: /games/abc)는 요청하지 않고 바로 '없음'으로 처리합니다.
  const isValidId = /^\d+$/.test(id)

  const [game, setGame] = useState(null)
  const [loading, setLoading] = useState(isValidId)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  // 화면이 처음 보일 때, 그리고 id나 reloadKey가 바뀔 때 실행됩니다.
  useEffect(() => {
    if (!isValidId) return

    let ignore = false

    async function load() {
      try {
        const data = await fetchGame(id)
        if (!ignore) setGame(data)
      } catch (err) {
        if (!ignore) setError(err)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    load()

    return () => {
      ignore = true
    }
  }, [id, isValidId, reloadKey])

  function reload() {
    setLoading(true)
    setError(null)
    setReloadKey((key) => key + 1)
  }

  return { game, loading, error, reload }
}
