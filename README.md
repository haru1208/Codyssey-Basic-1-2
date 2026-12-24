# 🎲 Board Game Cabinet

우리 집 보드게임을 등록하고, 찾아보고, 정리하는 **React SPA 보관함**입니다.
보드게임 한 종류의 데이터를 Supabase에 저장하고 **등록·조회·수정·삭제(CRUD)** 할 수 있습니다.

- **배포 주소**: https://board-game-cabinet.vercel.app/
- **배포 환경 동작 확인**: 배포 주소에서 목록·상세·등록·수정·삭제를 직접 확인한 기록은 [9. 배포 환경 동작 확인](#9-배포-환경-동작-확인), 화면 캡처는 [11. 화면 미리보기](#11-화면-미리보기)에 있습니다.
- **GitHub 저장소**: https://github.com/haru1208/Codyssey-Basic-1-2

---

## 1. 주요 기능

| 기능 | 설명 |
|---|---|
| 게임 목록 | 카드 형식으로 전체 게임 표시, 이름순 정렬 |
| 이름 검색 | 입력하는 즉시 목록이 바뀜 (띄어쓰기 무시) |
| 필터 | 장르(전략/파티/협력/가족), 인원(1\~5명, 6명 이상), 플레이 시간(30분 이내/30\~60분/1시간 이상)을 함께 적용, 필터 초기화 |
| 내 보드게임 현황 | 전체 개수와 장르별 개수 |
| 게임 상세 | 주소의 번호(`/games/:id`)로 게임 하나를 불러와 정보와 **한두 줄 설명** 표시 |
| 게임 등록·수정 | 같은 폼 재사용, 입력값 검사, 칸별 에러 문구, 저장 중 버튼 비활성화, 실패 문구, 실시간 미리보기 카드, 설명 입력(선택, 글자 수 표시) |
| 게임 삭제 | 확인 창 → 삭제 중 표시 → 목록으로 이동 |
| 성공 알림 | 등록·수정·삭제 성공 시 화면 오른쪽 아래 알림(3초 후 자동으로 사라짐) |
| 로그인 | 보관함 주인만 로그인(회원가입 없음). 손님은 구경만, 로그인하면 등록·수정·삭제 가능. 새로고침해도 로그인 유지 |
| 로딩·오류·빈 상태 | 모든 데이터 화면에서 같은 컴포넌트로 표시, 오류 시 "다시 시도" 버튼 |

## 2. 기술 스택

| 구분 | 사용 기술 |
|---|---|
| UI 라이브러리 | React 19 (JavaScript) |
| 빌드 도구 | Vite 8 |
| 라우팅 | React Router 8 |
| 백엔드(데이터 저장, 인증) | Supabase (PostgreSQL + Data API + Auth), `@supabase/supabase-js` 2 |
| 스타일 | 순수 CSS (CSS 변수로 색상 관리) |
| 아이콘 | lucide-react (선 아이콘) |
| 코드 검사 | Oxlint |
| 배포 | Vercel |

## 3. 로컬에서 실행하기

### 3-1. 준비물
- **Node.js 22.22 이상** (React Router 8 요구 사항)
- Git
- Supabase 프로젝트 (아래 [5. Supabase 테이블 구조](#5-supabase-테이블-구조) 참고)

### 3-2. 실행 순서 (PowerShell 기준)

1. 저장소 내려받기
   ```powershell
   git clone https://github.com/haru1208/Codyssey-Basic-1-2.git
   cd Codyssey-Basic-1-2
   ```

2. 필요한 패키지 설치
   ```powershell
   npm install
   ```

3. 환경변수 파일 만들기: `.env.example`을 복사해 `.env`를 만든 뒤 값을 채웁니다.
   ```powershell
   Copy-Item .env.example .env
   ```

4. 개발 서버 실행 후 브라우저에서 `http://localhost:5173/` 접속
   ```powershell
   npm run dev
   ```

### 3-3. 그 밖의 명령어

| 명령어 | 하는 일 |
|---|---|
| `npm run build` | 배포용 파일을 `dist` 폴더에 만듭니다 |
| `npm run preview` | 만든 배포용 파일을 내 컴퓨터에서 미리 봅니다 |
| `npm run lint` | 코드 검사(Oxlint)를 합니다 |

## 4. 환경변수

| 이름 | 값 |
|---|---|
| `VITE_SUPABASE_URL` | Supabase 프로젝트 주소 (`https://...supabase.co`) |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase **Publishable key** (`sb_publishable_...`) |

- 값은 Supabase 대시보드의 **Connect** 버튼(Framework: React, Vite) 또는 **Project Settings → API Keys**에서 확인합니다.
- `.env`는 `.gitignore`에 들어 있어 **GitHub에 올라가지 않습니다.** Secret key(`sb_secret_...`)는 절대 사용하지 않습니다.
- Vercel 배포 시에는 Vercel 프로젝트의 **Environment Variables**에 같은 이름으로 등록합니다.
- 값이 비어 있으면 `src/lib/supabase.js`가 "Supabase 설정이 없습니다" 오류를 바로 보여 줍니다.

## 5. Supabase 테이블 구조

`games` 테이블 하나를 사용합니다. (Supabase **SQL Editor**에서 생성)

| 칸 | 형식 | 규칙 |
|---|---|---|
| `id` | bigint | 자동 증가, 기본 키 |
| `name` | text | 필수, 빈 글자 불가 |
| `genre` | text | `전략`, `파티`, `협력`, `가족` 중 하나 |
| `min_players`, `max_players` | integer | 1 이상, 최소 ≤ 최대 |
| `min_time`, `max_time` | integer (분) | 1 이상, 최소 ≤ 최대 |
| `description` | text | 선택 (비어 있으면 null), 200자 이하 |
| `created_at` | timestamptz | 자동 기록 |

- RLS(Row Level Security)를 켜 두었습니다.

| 작업 | 허용 대상 |
|---|---|
| 읽기 (select) | 누구나 (`anon`, `authenticated`) |
| 추가·수정·삭제 (insert, update, delete) | 로그인한 사용자만 (`authenticated`) |

- 로그인 계정은 Supabase 대시보드 **Authentication → Users → Add user**(Auto Confirm User 체크)에서 만듭니다. 사이트에는 회원가입 화면이 없습니다.

## 6. 화면(라우트) 구성

| 주소 | 화면 |
|---|---|
| `/` | 첫 화면: 바로 게임 목록(`/games`)으로 이동 |
| `/games` | 게임 목록: 검색, 장르·인원·시간 필터, 카드 목록, 내 보드게임 현황 |
| `/games/:id` | 게임 상세: 정보, 수정·삭제 |
| `/games/new` | 게임 등록 🔒 |
| `/games/:id/edit` | 게임 수정 🔒 |
| `/login` | 로그인 |
| `*` | Not Found: 잘못된 주소 |

🔒 표시는 **보호 라우트**입니다. 로그인하지 않고 들어가면 로그인 페이지로 이동하고, 로그인하면 원래 가려던 주소로 돌아옵니다.
모든 화면은 공통 레이아웃(헤더, 메뉴, 로그인·로그아웃, 알림)을 사용합니다.
배포 환경에서 상세 주소로 바로 접속하거나 새로고침해도 열리도록 `vercel.json`에서 모든 주소를 `index.html`로 보냅니다.

## 7. 폴더 구조

```
src/
├─ pages/        라우트 단위 화면 (6개)
├─ components/   재사용 UI 컴포넌트
├─ hooks/        커스텀 훅 (useGames, useGame, useNotification, useAuth)
├─ contexts/     전역 상태 (알림, 로그인 사용자 Context)
├─ lib/          Supabase 연결, 데이터 요청 함수, 입력값 검사, 상수
├─ App.jsx       라우트 연결표
├─ main.jsx      앱 시작점 (BrowserRouter, 로그인 Provider, 알림 Provider)
└─ index.css     전체 스타일
```

### 7-1. 재사용 컴포넌트 (17개, 모두 props로 표시나 동작이 달라짐)

| 컴포넌트 | 주요 props |
|---|---|
| Button | `variant`(기본/테두리/삭제), `disabled` |
| Input | `label`, `error` |
| Textarea | `label`, `maxLength`(글자 수 표시), `error` |
| Select | `label`, `options`, `error` |
| Loading | `message` |
| ErrorState | `message`, `onRetry` |
| EmptyState | `message` |
| GameCard | `game`, `preview` |
| GameList | `games` |
| FilterChips | `label`, `options`, `selected`, `onChange` |
| GenreFilter | `selected`, `onChange` |
| SearchBar | `value`, `onChange` |
| GameStats | `games` |
| GameForm | `initialValues`, `submitLabel`, `onSubmit`, `onCancel` |
| Toast | `message`, `type`, `onClose` |
| ProtectedRoute | `children` (로그인했을 때만 보여 줄 페이지) |
| IconBadge | `icon`(아이콘), `tone`(동그라미 색), `size`(크기) |

공통 레이아웃 `Layout`은 props 없이 모든 페이지를 감쌉니다.

## 8. 미션 요구사항 확인

### 8-1. 기본 과제

| 요구사항 | 구현 위치 |
|---|---|
| 라우트 5개 이상, 목록·상세, Not Found | `src/App.jsx` (7개: `/`는 목록으로 이동) |
| 메뉴 링크, 공통 레이아웃 | `src/components/Layout.jsx` |
| pages / components / hooks·lib 분리 | `src/` 폴더 구조 |
| 재사용 컴포넌트 8개 이상 | `src/components/` (17개) |
| 로딩·오류·빈 상태 통일 | `Loading`, `ErrorState`, `EmptyState`를 모든 데이터 화면에서 사용 |
| 커스텀 훅으로 데이터 조회 분리 | `src/hooks/useGames.js`, `src/hooks/useGame.js` |
| 폼 controlled input | `src/components/GameForm.jsx` |
| 필수값 검증, 에러 문구, 제출 중 표시, 실패 표시 | `src/lib/validateGame.js`, `GameForm.jsx` |
| Supabase 원격 데이터 CRUD | `src/lib/gamesApi.js` |
| 상태 변경 → 렌더링 변화 3곳 이상 | ① 검색어 입력 → 목록 변경 ② 장르·인원·시간 필터 → 목록 변경 ③ 폼 입력 → 미리보기 카드 변경 ④ 저장·삭제 성공 → 알림 표시 ⑤ 제출 중 → 버튼 "저장 중..." |
| 배포 (Vercel) + 환경변수 등록 | https://board-game-cabinet.vercel.app/ (배포 환경 CRUD 확인 기록: [9번 항목](#9-배포-환경-동작-확인), 캡처: [11번 항목](#11-화면-미리보기)) |

### 8-2. 보너스 과제

| 과제 | 상태 | 구현 위치 |
|---|---|---|
| 전역 상태 (Context) | ✅ 알림, 로그인 사용자 | `src/contexts/`, `src/hooks/useNotification.js`, `src/hooks/useAuth.js` |
| 메모이제이션 | ✅ `useMemo`(목록 필터링, Context 값), `useCallback`(알림·로그인 함수) | `GameListPage.jsx`, `NotificationProvider.jsx`, `AuthProvider.jsx` |
| 인증 + 보호 라우트 | ✅ Supabase Auth 이메일 로그인, 등록·수정 페이지 보호, 손님에게 수정·삭제 버튼 숨김, RLS로 쓰기 권한 제한 | `src/pages/LoginPage.jsx`, `src/components/ProtectedRoute.jsx`, `src/App.jsx` |

## 9. 배포 환경 동작 확인

[배포 주소](https://board-game-cabinet.vercel.app/)에서 직접 확인한 결과입니다. (2026-12-16)

### 9-1. CRUD와 라우팅
| 번호 | 확인한 동작 | 결과 |
|---|---|---|
| 1 | 첫 화면(`/`) → 게임 목록으로 바로 이동, 현황에 전체 88개 표시 (Supabase 데이터를 읽어 옴 = 환경변수 정상) | ✅ |
| 2 | 게임 목록: 검색, 장르·인원·시간 필터 | ✅ |
| 3 | 카드 클릭 → 상세 화면 (`/games/:id`), 게임 설명 표시 | ✅ |
| 4 | 상세 화면에서 새로고침(F5): 404 없이 그대로 표시 (`vercel.json`) | ✅ |
| 5 | 등록: `테스트 게임`(설명 포함) 등록 → 성공 알림 → 상세로 이동 | ✅ |
| 6 | 수정: 플레이 시간 변경 → 성공 알림 → 바뀐 값 표시 | ✅ |
| 7 | 삭제: 확인 창 → 성공 알림 → 목록으로 이동, 다시 88개 | ✅ |
| 8 | 잘못된 주소(`/abc`) → Not Found 화면 | ✅ |

### 9-2. 로그인과 보호 라우트 (보너스)
| 번호 | 확인한 동작 | 결과 |
|---|---|---|
| 1 | 메뉴에 로그인 버튼 표시 | ✅ |
| 2 | 로그인하지 않고 게임 등록 → 로그인 페이지로 이동 | ✅ |
| 3 | 로그인 → 알림 → 원래 가려던 등록 페이지로 돌아감 | ✅ |
| 4 | 로그인 상태에서 등록 → 수정 → 삭제 | ✅ |
| 5 | 로그아웃 → 상세 화면에서 수정·삭제 버튼 사라짐 | ✅ |

## 10. Supabase를 고른 이유와 연동하며 어려웠던 점

### 10-1. 왜 Firebase가 아니라 Supabase인가
| 비교 | Supabase (선택) | Firebase (Firestore) |
|---|---|---|
| 데이터 모양 | 표(테이블). 칸이 정해진 행 | 문서(JSON 모양) 모음 |
| 이 프로젝트와 맞는 정도 | 보드게임은 이름·장르·인원·시간처럼 **칸이 모두 같아** 표가 자연스러움 | 칸이 자유로운 데이터에 더 유리 |
| 데이터 규칙 | `CHECK` 조건으로 "최소 ≤ 최대", "장르는 4개 중 하나"를 **DB에서도** 막음 | 보안 규칙(Security Rules) 문법을 따로 익혀야 함 |
| 데이터 넣기 | SQL Editor에서 게임 88개를 한 번에 넣음 | 콘솔에서 문서를 하나씩 넣거나 스크립트 필요 |
| 로그인·권한 | Auth와 RLS(행 단위 권한)가 같은 곳에 있음 | Auth와 Rules로 비슷하게 가능 |

### 10-2. 연동하며 어려웠던 점과 해결
| 어려웠던 점 | 해결 |
|---|---|
| `.env`가 GitHub에 올라가지 않아, 다른 컴퓨터와 Vercel에서는 값이 없음 | Vercel **Environment Variables**에 같은 이름으로 따로 등록. 값이 없으면 `src/lib/supabase.js`가 바로 알려 주게 함 |
| Vite는 `VITE_`로 시작하는 환경변수만 화면 코드에 넘겨 줌 | 이름을 `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`로 정함 |
| 키가 두 종류(Publishable, Secret)라 헷갈림 | 브라우저에 보이는 코드에는 **Publishable key만** 사용. Secret key는 쓰지 않음 |
| 화면에서 수정·삭제 버튼만 숨기면, 키를 아는 사람이 직접 요청해 데이터를 바꿀 수 있음 | RLS 규칙을 "읽기는 누구나, 추가·수정·삭제는 로그인한 사용자만"으로 바꿈. 로그인 없이 추가 요청 → 거부(401), 수정·삭제 요청 → 바뀐 행 0개로 확인 |
| 없는 번호(`/games/9999`)로 상세 요청 시 처리 | `.single()` 대신 `.maybeSingle()`을 써서 "없음"을 오류가 아닌 빈 결과로 받고 Not Found 문구 표시 |
| 로그인 실패 메시지가 영어(`Invalid login credentials`)로 옴 | 한국어 문구로 바꿔서 표시 |

## 11. 화면 미리보기

배포 사이트에서 찍은 화면입니다.

### 11-1. 게임 목록: 검색, 장르·인원·시간 필터, 내 보드게임 현황
장르 칩 "협력"을 누르면 목록이 5개로 바뀝니다. (상태 변경 → 목록 변경)

![게임 목록](screenshots/01-list.png)

### 11-2. 게임 상세: 설명, 인원, 시간 (로그인하면 수정·삭제 버튼)

![게임 상세](screenshots/02-detail.png)

### 11-3. 등록 폼: 입력값 검사, 칸별 에러 문구, 실시간 미리보기, 설명 글자 수
최소 인원에 `2`를 넣자 그 칸의 에러가 사라지고 미리보기가 `2~?명`으로 바뀝니다.

![등록 폼](screenshots/03-form.png)

### 11-4. 저장 성공 알림 (Toast)

![저장 성공 알림](screenshots/04-toast.png)

### 11-5. 빈 상태: 조건에 맞는 게임이 없을 때

![빈 상태](screenshots/05-empty.png)

### 11-6. Not Found: 잘못된 주소 (`/abc`)

![Not Found](screenshots/06-not-found.png)
