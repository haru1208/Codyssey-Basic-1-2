import { useState } from 'react'
import { GENRES } from '../lib/constants.js'
import { MAX_DESCRIPTION, toGamePayload, validateGame } from '../lib/validateGame.js'
import Input from './Input.jsx'
import Select from './Select.jsx'
import Textarea from './Textarea.jsx'
import Button from './Button.jsx'
import GameCard from './GameCard.jsx'

// 등록·수정 화면에서 같이 쓰는 게임 입력 폼입니다.
// initialValues: 처음 채워 둘 값 (등록: 빈칸, 수정: 원래 게임 정보)
// submitLabel: 저장 버튼 글자 (예: '등록', '수정 완료')
// onSubmit: 검사를 통과한 값으로 저장을 요청하는 함수. 실패하면 오류를 던집니다(throw).
// onCancel: 취소 버튼을 누르면 실행되는 함수
function GameForm({ initialValues, submitLabel, onSubmit, onCancel }) {
  // 폼이 기억하는 값(state)
  const [values, setValues] = useState(initialValues) // 입력값 (controlled input)
  const [errors, setErrors] = useState({}) // 칸별 에러 문구
  const [submitted, setSubmitted] = useState(false) // 저장을 한 번이라도 눌렀는지
  const [submitting, setSubmitting] = useState(false) // 저장 요청 중인지
  const [submitError, setSubmitError] = useState('') // 저장 실패 문구

  // 입력할 때마다 값을 바꿉니다. 저장을 한 번 눌렀다면 바로 다시 검사해서 에러 문구를 고쳐 줍니다.
  function handleChange(event) {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)

    if (submitted) {
      setErrors(validateGame(nextValues))
    }
  }

  async function handleSubmit(event) {
    event.preventDefault() // 브라우저가 페이지를 새로고침하지 않게 막습니다.
    setSubmitted(true)

    // 1) 입력값 검사: 문제가 있으면 저장하지 않고 에러 문구만 보여 줍니다.
    const nextErrors = validateGame(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    // 2) 저장 요청: 기다리는 동안 버튼을 막습니다.
    setSubmitting(true)
    setSubmitError('')

    try {
      await onSubmit(toGamePayload(values))
      // 성공하면 부모 페이지가 다른 페이지로 이동시킵니다.
    } catch {
      setSubmitError('저장에 실패했습니다. 잠시 후 다시 시도하세요.')
      setSubmitting(false)
    }
  }

  // 오른쪽 미리보기 카드에 보여 줄 값 (비어 있으면 안내 글자)
  const previewGame = {
    name: values.name.trim() || '게임 이름',
    genre: values.genre || '장르',
    min_players: values.min_players || '?',
    max_players: values.max_players || '?',
    min_time: values.min_time || '?',
    max_time: values.max_time || '?',
  }

  return (
    <div className="form-layout">
      <form className="form-panel" onSubmit={handleSubmit} noValidate>
        {submitError && (
          <p className="alert-error" role="alert">
            {submitError}
          </p>
        )}

        <Input
          id="name"
          label="이름 *"
          value={values.name}
          onChange={handleChange}
          placeholder="예: 카탄"
          error={errors.name}
        />

        <Select
          id="genre"
          label="장르 *"
          value={values.genre}
          onChange={handleChange}
          options={GENRES}
          error={errors.genre}
        />

        <div className="field-pair">
          <Input
            id="min_players"
            label="최소 인원 (명) *"
            type="number"
            min="1"
            value={values.min_players}
            onChange={handleChange}
            error={errors.min_players}
          />
          <Input
            id="max_players"
            label="최대 인원 (명) *"
            type="number"
            min="1"
            value={values.max_players}
            onChange={handleChange}
            error={errors.max_players}
          />
        </div>

        <div className="field-pair">
          <Input
            id="min_time"
            label="최소 시간 (분) *"
            type="number"
            min="1"
            value={values.min_time}
            onChange={handleChange}
            error={errors.min_time}
          />
          <Input
            id="max_time"
            label="최대 시간 (분) *"
            type="number"
            min="1"
            value={values.max_time}
            onChange={handleChange}
            error={errors.max_time}
          />
        </div>

        <Textarea
          id="description"
          label="설명 (선택)"
          value={values.description}
          onChange={handleChange}
          placeholder="어떤 게임인지 한두 줄로 적어 주세요."
          maxLength={MAX_DESCRIPTION}
          error={errors.description}
        />

        <div className="form-actions">
          <Button type="submit" disabled={submitting}>
            {submitting ? '저장 중...' : submitLabel}
          </Button>
          <Button variant="outline" onClick={onCancel} disabled={submitting}>
            취소
          </Button>
        </div>
      </form>

      <aside className="form-preview">
        <p className="form-preview-label">입력하면 바로 바뀌는 미리보기</p>
        <GameCard game={previewGame} preview />
      </aside>
    </div>
  )
}

export default GameForm
