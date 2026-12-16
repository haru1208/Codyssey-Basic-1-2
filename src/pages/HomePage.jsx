import { useState } from 'react'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'
import Select from '../components/Select.jsx'
import Loading from '../components/Loading.jsx'
import ErrorState from '../components/ErrorState.jsx'
import EmptyState from '../components/EmptyState.jsx'

const GENRES = ['전략', '파티', '협력', '가족']

function HomePage() {
  // 부품 미리보기용 임시 값 (5단계에서 미리보기와 함께 지울 예정)
  const [name, setName] = useState('')
  const [genre, setGenre] = useState('')

  return (
    <section>
      <h2>홈</h2>
      <p>우리 집 보드게임을 등록하고 관리하는 곳입니다.</p>

      {/* ===== 임시: 부품 미리보기 (5단계에서 삭제) ===== */}
      <div className="preview">
        <h3 className="preview-title">부품 미리보기 (임시)</h3>

        <h4 className="preview-label">Button: variant, disabled에 따라 모양이 바뀝니다</h4>
        <div className="preview-row">
          <Button>저장</Button>
          <Button variant="outline">취소</Button>
          <Button variant="danger">삭제</Button>
          <Button disabled>저장 중...</Button>
        </div>

        <h4 className="preview-label">Input, Select: 비어 있으면 error가 보입니다</h4>
        <div className="preview-form">
          <Input
            id="preview-name"
            label="이름 *"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="게임 이름"
            error={name.trim() === '' ? '이름을 입력해 주세요.' : ''}
          />
          <Select
            id="preview-genre"
            label="장르 *"
            value={genre}
            onChange={(event) => setGenre(event.target.value)}
            options={GENRES}
            error={genre === '' ? '장르를 선택해 주세요.' : ''}
          />
        </div>

        <h4 className="preview-label">Loading / ErrorState / EmptyState</h4>
        <div className="preview-states">
          <Loading />
          <ErrorState onRetry={() => alert('다시 시도 버튼을 눌렀습니다.')} />
          <EmptyState />
        </div>
      </div>
    </section>
  )
}

export default HomePage
