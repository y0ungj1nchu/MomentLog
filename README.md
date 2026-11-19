# MomentLog (모먼트로그)

**순간을 기록하고, 나를 이해하는 시간**  
청년층의 '파랑새 증후군(Bluebird Syndrome)' 성향을 4가지 MBTI 지표(E/I, N/S, T/F, J/P)로 진단하고, 개인화된 심리 리포트와 멘탈 케어 솔루션을 제안하는 모바일 퍼스트 인터랙티브 웹 애플리케이션입니다.

---

## 1. Product Flow & Funnel Architecture

오프라인 부스·전시 및 모바일 유입 환경에서 사용자의 이탈을 최소화하고 최종 액션(서비스 인지 및 인스타그램 채널 유입)까지 자연스럽게 이어지도록 **단방향 상태 머신(`Step`)과 마케팅 퍼널 구조**로 설계되어 있습니다.

```text
[Landing]           100dvh 풀스크린 감정 위젯 프리뷰 & 테스트 진입
   │
   ▼
[Q1 ~ Q4]           4단계 MBTI 양극 지표 설문 (E/I → N/S → T/F → J/P)
   │                - 100dvh 뷰포트 스크롤 잠금 (One-Thumb 세로 1열 레이아웃)
   │                - 상단 이전 단계(Back) 복귀 및 선택 상태 보존
   ▼
[Analyzing]         1.35초 마이크로 로딩 인터랙션 (응답 데이터 매칭 연출)
   │
   ▼
[Main Report]       스크롤 잠금 해제 & 5단계 스토리텔링 퍼널
                    ├─ 1. ResultSection       : 16종 MBTI별 파랑새 ID 티켓 & 4대 진단 카드
                    ├─ 2. BluebirdInfoSection : 파랑새 증후군의 심리학적 배경과 3대 메커니즘
                    ├─ 3. StatisticsSection   : 청년 60% 공감 통계 & 우울증/상담 이용률 시각화
                    ├─ 4. FeaturesSection     : 모먼트로그 앱 3대 핵심 기능 & 마음 처방 노트
                    └─ 5. InstagramSection    : 현장 카메라 QR 스캔 & 공식 인스타그램 연동
```

---

## 2. Key Frontend Engineering Decisions

### 2.1. 모바일 뷰포트 제어 및 스크롤 격리 (`100dvh` Scroll Lock)
- 모바일 브라우저(iOS Safari, Android Chrome)의 주소창 영역 변화로 인한 레이아웃 밀림을 방지하기 위해 동적 뷰포트 단위(`100dvh`)를 적용했습니다.
- `step !== 'main'` 구간(랜딩, Q1~Q4, 분석 화면)에서는 `document.body`와 `document.documentElement`의 `overflow`를 제어하여 불필요한 바운스(Rubber-banding)와 수직 스크롤을 원천 차단하고, 결과 페이지(`main`) 진입 시 즉시 해제합니다.
- 세로 높이가 작은 소형 기기(`max-height: 740px` / `640px`)를 위한 반응형 스케일 미디어 쿼리를 분리하여 화면 잘림 없이 단일 화면 내에 모든 선택지가 수납됩니다.

### 2.2. iOS WebKit 터치 환경의 Sticky `:hover` 및 포커스 잔상 해결
- 모바일 터치 기기에서 선택지를 탭한 뒤 다음 문항으로 넘어갈 때 이전 터치 좌표에 `:hover` 및 `:focus` 스타일이 잔류하는 iOS Safari 고유의 렌더링 이슈를 3중으로 차단했습니다.
  1. **Tailwind Configuration**: `future: { hoverOnlyWhenSupported: true }` 활성화
  2. **Media Query Isolation**: `@media (hover: hover) and (pointer: fine)` 조건에서만 호버 보더 및 그림자가 동작하도록 CSS 분리
  3. **DOM Lifecycle & Blur**: 문항별 고유 `key`(`q${stepNumber}-opt${id}`) 부여를 통한 DOM 노드 재사용 방지 및 `onClick`/`onTouchEnd` 시점의 즉시 `blur()` 처리

### 2.3. 왜곡 없는 타이포그래피 & 탈(脫) 중첩 레이아웃
- 루트 `html` 폰트 사이즈를 브라우저 표준 `100%(16px)`로 유지하여 `rem` 기반 여백과 라운딩 비율의 왜곡을 방지하고, 헤드라인과 선택지에는 음수 자간(`letter-spacing: -0.03em`)과 명시적 픽셀 스케일을 적용해 가독성을 높였습니다.
- 모바일 화면에서 불필요한 다중 카드 중첩(Nested Card Padding)을 제거하여 소형 디바이스에서도 넉넉한 가로 텍스트 폭을 확보했습니다.

### 2.4. Zero-Runtime Chart & Icon Dependency
- 무거운 외부 차트 라이브러리(Chart.js, Recharts)나 아이콘 패키지에 의존하지 않고, 모든 데이터 시각화(픽토그램, 2.1:1 랜드스케이프 Area Chart, 고대비 파이 차트)와 손그림 라인 아이콘을 **경량 인라인 SVG 컴포넌트**로 직접 구현했습니다.
- 프로덕션 빌드 기준 전체 JS 번들 크기를 **약 66KB (gzipped)** 수준으로 유지하여 현장 모바일 네트워크에서도 즉각적인 초기 로딩(FCP)을 보장합니다.

---

## 3. Tech Stack

| 구분 | 기술 스택 | 비고 |
| :--- | :--- | :--- |
| **Core** | React 18, TypeScript 5 | 함수형 컴포넌트 및 엄격한 타입 정의 |
| **Build Tool** | Vite 6 | 고속 HMR 및 최적화된 프로덕션 번들링 |
| **Styling** | Tailwind CSS 3, PostCSS | 유틸리티 퍼스트 스타일링 및 커스텀 키프레임 |
| **Data & Assets** | Static TypeScript Dataset | 16종 MBTI별 맞춤형 파랑새 진단 데이터셋 (`mbtiData.ts`) |

---

## 4. Project Structure

```text
MomentLog/
├── public/
│   ├── logo.png                   # 모먼트로그 심볼 로고
│   ├── app_icon.png               # 공식 앱 아이콘 그래픽
│   ├── landing_poster.png         # 오리지널 포스터 아트워크
│   ├── instagram_qr.jpg           # 공식 인스타그램 카메라 스캔용 QR
│   └── instagram_profile.png      # 인스타그램 피드 프리뷰 이미지
├── src/
│   ├── components/
│   │   ├── LandingStep.tsx        # 첫 화면 (감정 위젯 쇼케이스 & 시작 액션)
│   │   ├── QuestionStep.tsx       # Q1~Q4 4지선다 설문 화면
│   │   ├── Navbar.tsx             # 상단 고정 내비게이션 (첫 화면 리셋 연동)
│   │   ├── ResultSection.tsx      # MBTI별 파랑새 ID 티켓 & 4대 상세 진단 리포트
│   │   ├── BluebirdInfoSection.tsx# 파랑새 증후군 개념 및 3대 심리 메커니즘
│   │   ├── StatisticsSection.tsx  # 청년 심리 상태 데이터 시각화 대시보드
│   │   ├── FeaturesSection.tsx    # 모먼트로그 앱 핵심 기능 & 처방 노트
│   │   ├── InstagramSection.tsx   # 인스타그램 QR 스캔 및 프로필 연동
│   │   └── Footer.tsx             # 하단 푸터 (첫 화면 리셋 연동)
│   ├── data/
│   │   └── mbtiData.ts            # 16개 MBTI 유형별 파랑새 진단/처방 데이터셋
│   ├── types/
│   │   └── index.ts               # Step, QuestionData, UserSelections 타입 정의
│   ├── App.tsx                    # 전역 Step 상태 머신 및 뷰포트 스크롤 제어
│   ├── main.tsx                   # React 18 엔트리 포인트
│   └── index.css                  # 글로벌 스타일, 애니메이션, 반응형 미디어 쿼리
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 5. Getting Started

### 의존성 설치
```bash
npm install
```

### 로컬 개발 서버 실행
```bash
# 로컬 PC 접속 전용
npm run dev

# 동일 Wi-Fi 내 스마트폰(iPhone / Android) 실기기 테스트 시
npm run dev -- --port 5173 --host
```

### 타입 검증 및 프로덕션 빌드
```bash
npm run build
```
빌드 완료 후 `dist/` 디렉터리에 정적 배포용 파일이 생성되며, `npm run preview`로 프로덕션 빌드를 로컬에서 사전 검증할 수 있습니다.
