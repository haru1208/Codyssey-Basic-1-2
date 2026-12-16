import { createClient } from '@supabase/supabase-js'

// .env 파일의 값을 읽어 옵니다. (Vite는 VITE_로 시작하는 값만 전달합니다)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// 값이 비어 있으면 바로 알려 줍니다.
// (예: 배포할 때 Vercel에 환경변수 등록을 깜빡한 경우)
if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    'Supabase 설정이 없습니다. .env 파일(배포 환경에서는 Vercel 환경변수)에 ' +
      'VITE_SUPABASE_URL과 VITE_SUPABASE_PUBLISHABLE_KEY를 넣어 주세요.',
  )
}

// 사이트 전체에서 같이 쓰는 Supabase 창구 담당자(client)입니다.
export const supabase = createClient(supabaseUrl, supabaseKey)
