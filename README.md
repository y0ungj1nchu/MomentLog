# MomentLog (모먼트로그)

**순간을 기록하고, 나를 이해하는 시간**  
청년층의 '파랑새 증후군(Bluebird Syndrome)' 성향을 4대 MBTI 양극 지표(`E/I`, `N/S`, `T/F`, `J/P`) 기반으로 진단하고, 개인화된 심리 분석 리포트와 맞춤형 멘탈 케어 솔루션을 제공하는 모바일 퍼스트 웹 애플리케이션입니다.

---

## 1. System Architecture & Execution Model

오프라인 부스·전시 현장 등 단시간에 트래픽이 집중되는 환경에서 **서버 왕복 지연(Network Latency)과 단일 장애점(SPOF) 없이 즉각적인 진단 경험**을 제공하기 위해, 클라이언트 결정론적 진단 엔진(Client-Side Deterministic Engine)과 정적 엣지 서빙(Static Edge Delivery) 구조로 설계되었습니다.

```text
┌────────────────────────────────────────────────────────────────────────────┐
│                        Client Application (React 18)                       │
│                                                                            │
│  ┌──────────────┐    ┌──────────────────────┐    ┌──────────────────────┐  │
│  │ LandingStep  │───▶│ Question State (Q1~4)│───▶│  MBTI Scoring Engine │  │
│  │ (100dvh Lock)│    │  E/I · N/S · T/F · J/P│    │  4-Axis Combination  │  │
│  └──────────────┘    └──────────────────────┘    └──────────┬───────────┘  │
│                                                             │              │
│                                                             ▼              │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │                 Conversion & Content Funnel (Main)                   │  │
│  │  1. ResultSection (O(1) Hash Lookup via mbtiDataMap[16])             │  │
│  │  2. BluebirdInfoSection (Domain Mechanism)                           │  │
│  │  3. StatisticsSection (SVG Telemetry Visualization)                  │  │
│  │  4. FeaturesSection (Product Value Proposition)                      │  │
│  │  5. InstagramSection (QR / Deep-Link Channel Acquisition)            │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────────────┘
```

### 1.1. 결정론적 성향 산출 및 `O(1)` 도메인 매핑 엔진
- **4축 양극 지표 모델링**: 각 문항은 단일 심리 축(`E vs I`, `N vs S`, `T vs F`, `J vs P`)과 강도 가중치(`score: 1 | 2`)를 가지며, 사용자의 응답 시퀀스(`UserSelections`)를 상태 트리에 불변(Immutable) 객체로 기록합니다.
- **상수 시간(`O(1)`) 결과 매칭**: Q4 응답 완료 시 4개의 지표 문자를 조합하여 16종 정규화 키(`ENFP` ~ `ISTJ`)를 생성하고, 인메모리 해시 맵(`mbtiDataMap`)에서 `O(1)` 복잡도로 진단 리포트(성향 특징, 위험 신호, 맞춤 처방, 코멘트)를 조회합니다.

### 1.2. 단계별 상태 머신(Finite State Machine) 및 퍼널 설계
- 전역 `Step` 상태(`landing` → `q1` → `q2` → `q3` → `q4` → `analyzing` → `main`)를 단일 진실 공급원(Single Source of Truth)으로 관리합니다.
- 이전 단계 복귀(`onBack`) 시 직전 단계의 응답 상태를 유지하고 후속 단계의 더티 상태(Dirty State)만 선택적으로 초기화하여, 설문 중 뒤로가기를 반복해도 데이터 정합성이 깨지지 않습니다.

---

## 2. Data Domain Schema & Backend Extension Spec

현재 정적 데이터셋(`src/data/mbtiData.ts`)과 클라이언트 상태(`src/types/index.ts`)는 향후 백엔드 API(로그 수집, 코호트 통계 집계, 결과 공유 URL 발급) 연동 시 스키마 변경 없이 그대로 직렬화(Serialization)할 수 있도록 정규화되어 있습니다.

### 2.1. Core Domain Models (`src/types/index.ts`)
```typescript
export type Step = 'landing' | 'q1' | 'q2' | 'q3' | 'q4' | 'analyzing' | 'main';

export interface QuestionOption {
  id: number;
  label: 'A' | 'B' | 'C' | 'D';
  text: string;
  letter: 'E' | 'I' | 'N' | 'S' | 'T' | 'F' | 'J' | 'P';
  score: 1 | 2; // 응답 확신도 가중치 (Strong: 2, Moderate: 1)
}

export interface UserSelections {
  mood: MoodOption | null;
  q1: QuestionOption | null; // Energy Axis (E/I)
  q2: QuestionOption | null; // Perception Axis (N/S)
  q3: QuestionOption | null; // Judgment Axis (T/F)
  q4: QuestionOption | null; // Lifestyle Axis (J/P)
  mbti: string;              // Computed 4-letter MBTI Code
}
```

### 2.2. API & Persistence 확장 설계 (Telemetry Payload 규격)
백엔드 수집 엔드포인트(`POST /api/v1/diagnostics/sessions`) 연동 시 `UserSelections` 객체는 아래와 같이 직렬화되어 코호트 통계에 활용됩니다.
```json
{
  "mbti": "ENFP",
  "axes": {
    "EI": { "letter": "E", "score": 2, "optionId": 1 },
    "NS": { "letter": "N", "score": 2, "optionId": 1 },
    "TF": { "letter": "F", "score": 1, "optionId": 3 },
    "JP": { "letter": "P", "score": 2, "optionId": 4 }
  },
  "clientMeta": {
    "viewport": "mobile-portrait",
    "referrer": "offline-booth-qr"
  }
}
```

---

## 3. Frontend & Mobile UX Engineering

### 3.1. 모바일 동적 뷰포트 잠금 (`100dvh` Scroll Isolation)
- 모바일 브라우저(iOS Safari, Android Chrome)의 상·하단 주소창 노출 여부에 따른 뷰포트 높이 왜곡을 막기 위해 `100dvh`를 기준으로 레이아웃을 고정했습니다.
- 설문 진행 구간(`step !== 'main'`)에서는 `document.body` 및 `document.documentElement`의 `overflow: hidden`을 동기화하여 터치 드래그로 인한 화면 바운스(Rubber-banding)를 차단하고, 결과 리포트(`step === 'main'`) 진입 시 즉시 해제합니다.

### 3.2. iOS WebKit Sticky `:hover` 및 포커스 잔상 제어
- 모바일 터치 기기에서 문항 선택 후 다음 단계로 전환될 때 동일 좌표의 버튼에 `:hover` 및 `:focus` 스타일이 남는 WebKit 렌더링 버그를 3중으로 격리했습니다.
  1. **Tailwind Compiler Flag**: `future: { hoverOnlyWhenSupported: true }` 적용
  2. **Pointer Media Query**: `@media (hover: hover) and (pointer: fine)` 환경에서만 호버 스타일 활성화
  3. **DOM Key Isolation & Blur**: 문항별 복합 키(`q${stepNumber}-opt${id}`)로 컴포넌트 언마운트/리마운트를 강제하고, `onClick` 및 `onTouchEnd`에서 즉시 `blur()` 호출

### 3.3. 무의존성(Zero-Dependency) SVG 데이터 시각화 & 번들 최적화
- Chart.js, Recharts 등 무거운 런타임 차트 라이브러리를 배제하고, 통계 섹션의 픽토그램·2.1:1 랜드스케이프 Area Chart(베지어 곡선 보간 및 좌표 기반 인터랙티브 툴팁)·고대비 파이 차트를 **순수 React 상태와 네이티브 SVG**로 구현했습니다.
- 프로덕션 빌드 기준 전체 JS 번들 크기를 **약 66KB (gzipped)**로 억제하여 모바일 네트워크 환경에서도 즉각적인 초기 렌더링(FCP/LCP)을 달성했습니다.

---

## 4. Tech Stack

| Layer | Technology | Role & Details |
| :--- | :--- | :--- |
| **UI Runtime** | React 18.3, TypeScript 5.7 | 엄격한 타입 검증(`tsc`) 및 선언적 상태 머신 렌더링 |
| **Bundler** | Vite 6 | ESBuild 기반 고속 트랜스파일링 및 Rollup 청크 최적화 |
| **Styling** | Tailwind CSS 3.4, PostCSS | 유틸리티 퍼스트 스타일링, 뷰포트 높이(`max-height`) 반응형 분기 |
| **Domain Data** | In-Memory TypeScript Map | 16종 MBTI 진단·처방 데이터셋 및 공공 보건/설문 통계 데이터 |

---

## 5. Directory Structure

```text
MomentLog/
├── public/
│   ├── logo.png                   # 모먼트로그 브랜드 심볼
│   ├── app_icon.png               # 공식 앱 아이콘 아트워크
│   ├── landing_poster.png         # 오리지널 포스터 아트워크
│   ├── instagram_qr.jpg           # 오프라인 부스 스캔용 인스타그램 QR
│   └── instagram_profile.png      # 인스타그램 피드 목업 이미지
├── src/
│   ├── components/
│   │   ├── LandingStep.tsx        # 첫 화면 (감정 위젯 프리뷰 & 테스트 시작 CTA)
│   │   ├── QuestionStep.tsx       # Q1~Q4 4지선다 설문 (100dvh 무스크롤 & 터치 최적화)
│   │   ├── Navbar.tsx             # 상단 고정 헤더 (세션 초기화 및 첫 화면 복귀)
│   │   ├── ResultSection.tsx      # 공유용 파랑새 ID 티켓 & 4대 상세 진단 리포트
│   │   ├── BluebirdInfoSection.tsx# 파랑새 증후군 정의 및 3대 심리 메커니즘
│   │   ├── StatisticsSection.tsx  # 청년 심리 통계 대시보드 (SVG Area/Pie/Pictogram)
│   │   ├── FeaturesSection.tsx    # 모먼트로그 핵심 기능 소개 & 처방 노트
│   │   ├── InstagramSection.tsx   # 인스타그램 QR 스캔 및 외부 채널 연동
│   │   └── Footer.tsx             # 푸터 (세션 초기화 및 저작권 명시)
│   ├── data/
│   │   └── mbtiData.ts            # 16종 MBTI별 파랑새 진단/위험신호/처방 데이터셋
│   ├── types/
│   │   └── index.ts               # 도메인 모델 및 상태 인터페이스
│   ├── App.tsx                    # 전역 상태 머신, 분석 로딩 전환, 뷰포트 스크롤 락
│   ├── main.tsx                   # React DOM 루트 마운트
│   └── index.css                  # 글로벌 타이포그래피, 키프레임, 소형 뷰포트 미디어 쿼리
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 6. Local Development & Deployment

### 6.1. 환경 요구사항 및 설치
- **Node.js**: `v18.0.0` 이상 권장
```bash
npm install
```

### 6.2. 개발 서버 구동
```bash
# 로컬 개발 환경 (http://localhost:5173)
npm run dev

# 동일 네트워크(Wi-Fi) 내 모바일 실기기(iOS / Android) 접속 테스트
npm run dev -- --port 5173 --host
```

### 6.3. 프로덕션 빌드 및 정적 배포 검증
```bash
# TypeScript 컴파일 검증(tsc) 후 프로덕션 번들 생성(dist/)
npm run build

# 빌드된 정적 번들 로컬 프리뷰 서버 구동
npm run preview
```
- **Deployment Target**: Vercel, Netlify, Cloudflare Pages, AWS S3 + CloudFront 등 모든 정적 호스팅 및 CDN 엣지 환경에 별도 서버 설정 없이 즉시 배포 가능합니다.
