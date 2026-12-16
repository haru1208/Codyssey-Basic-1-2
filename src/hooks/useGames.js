import { useEffect, useState } from 'react'
import { fetchGames } from '../lib/gamesApi.js'

// 게임 목록을 불러오는 커스텀 훅입니다.
// 돌려주는 값:
//   games   - 불러온 게임 목록 (처음엔 빈 배열)
//   loading - 불러오는 중이면 true
//   error   - 실패하면 오류 정보, 아니면 null
//   reload  - 다시 불러오기 (오류 화면의 '다시 시도' 버튼에서 사용)
export function useGames() {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  // 화면이 처음 보일 때, 그리고 reloadKey가 바뀔 때마다 실행됩니다.
  useEffect(() => {
    // 화면을 벗어난 뒤 늦게 도착한 응답은 무시하기 위한 표시
    let ignore = false

    async function load() {
      try {
        const data = await fetchGames()
        if (!ignore) setGames(data)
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
  }, [reloadKey])

  // '다시 시도'를 누르면: 불러오는 중으로 바꾸고, reloadKey를 바꿔 위의 useEffect를 다시 실행합니다.
  function reload() {
    setLoading(true)
    setError(null)
    setReloadKey((key) => key + 1)
  }

  return { games, loading, error, reload }
}
