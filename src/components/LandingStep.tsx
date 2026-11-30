import React, { useState } from 'react';
import { MoodOption } from '../types';

interface LandingStepProps {
  onStart?: () => void;
  onSelectMood?: (option: MoodOption) => void;
}

/**
 * 인디 잡지 표지 스타일의 '갈림길 앞의 파랑새' 단색 벡터 일러스트
 * - 그라데이션, 광택, 그림 속 글자/표지판 문구 없음
 * - 굵은 실루엣(#191F28), 코발트블루(#2558E8/#5BA1FF), 버터 옐로(#FFD23F), 따뜻한 크림색(#FBF7EE)
 * - 익숙한 직선 길과 화면 밖으로 휘어져 나가는 노란 길 앞에서 호기심 어린 표정으로 한 발을 내미는 파랑새
 */
export const CrossroadsBluebirdPoster: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`relative w-full rounded-[24px] bg-white border-[2.5px] border-[#191F28] overflow-hidden select-none ${className}`}
    >
      <svg
        viewBox="0 0 560 420"
        className="w-full h-full block"
        role="img"
        aria-label="익숙한 직선 길과 노란색으로 휘어지는 갈림길 앞에서 호기심 어린 표정으로 노란 길 쪽으로 한 발을 내미는 파랑새 일러스트"
      >
        {/* 배경: 맑고 깨끗한 화이트 스카이 단색 면 */}
        <rect width="560" height="420" fill="#FFFFFF" />

        {/* 배경 지평선/언덕의 단순하고 넓은 소프트 스카이 블루 단색 면 */}
        <path
          d="M -10 155 C 120 148, 250 152, 570 146 L 570 430 L -10 430 Z"
          fill="#E8F2FF"
        />
        <path
          d="M -10 155 C 120 148, 250 152, 570 146"
          stroke="#191F28"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* 길 1: 익숙한 바닥이 직선으로 이어지는 길 (쿨 슬레이트 블루 그레이) */}
        <path
          d="M 118 425 L 176 151 L 246 151 L 274 425 Z"
          fill="#D4E3FC"
          stroke="#191F28"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* 직선 길 위의 단조로운 보도블록 결 (규칙적인 수평 단선) */}
        <line x1="175" y1="182" x2="245" y2="182" stroke="#191F28" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
        <line x1="166" y1="222" x2="250" y2="222" stroke="#191F28" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
        <line x1="156" y1="268" x2="256" y2="268" stroke="#191F28" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />

        {/* 길 2: 갈림길에서 오른쪽으로 크게 휘어져 화면 밖으로 이어지는 맑은 레몬 옐로 길 */}
        <path
          d="M 150 322 C 235 304, 325 256, 398 184 C 446 135, 502 108, 568 102 L 568 232 C 504 238, 456 266, 405 316 C 344 374, 286 404, 244 425 L 126 425 Z"
          fill="#FFE066"
        />

        {/* 갈림길 외곽 굵은 잉크 실루엣 (살짝 불규칙한 핸드드론 느낌의 선) */}
        {/* 노란 길 위쪽 경계선 (직선 길 우측 경계에서 갈라져 오른쪽 화면 밖으로 휘어짐) */}
        <path
          d="M 255 246 C 312 234, 362 204, 412 158 C 458 116, 510 104, 566 102"
          stroke="#191F28"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* 노란 길 아래쪽 경계선 (오른쪽 화면 밖으로 이어짐) */}
        <path
          d="M 272 414 C 334 382, 382 340, 428 294 C 472 250, 518 236, 566 232"
          stroke="#191F28"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* 노란 길 위의 리듬감 있는 곡선 흔적 (화살표나 글자 없이 길의 흐름만 강조) */}
        <path
          d="M 358 262 C 392 236, 426 202, 464 176"
          stroke="#191F28"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="10 12"
          fill="none"
        />
        <path
          d="M 482 166 C 510 152, 536 146, 562 144"
          stroke="#191F28"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />

        {/* 갈림길 주변의 단순한 풀잎/조약돌 포인트 (단색 면과 굵은 선) */}
        <ellipse cx="86" cy="336" rx="14" ry="8" fill="#D4E3FC" stroke="#191F28" strokeWidth="3.5" />
        <ellipse cx="476" cy="348" rx="18" ry="9" fill="#D4E3FC" stroke="#191F28" strokeWidth="3.5" />
        <circle cx="448" cy="360" r="5" fill="#191F28" />

        {/* 주인공 파랑새 발밑의 단색 그림자 */}
        <ellipse cx="242" cy="364" rx="76" ry="18" fill="#EACC48" />
        <ellipse cx="212" cy="364" rx="46" ry="15" fill="#B8CEF0" />

        {/* ============================================================
            주인공 파랑새 (public/bluebird.jpg의 통통한 비율과 정수리 깃털, 크림색 배를 인디 잡지 단색 벡터로 재해석)
            - 위치: 직선 길과 노란 길이 갈라지는 분기점
            - 동작: 왼발은 기존 바닥에 딛고, 오른발은 노란 길 쪽으로 성큼 내딛는 순간
            - 시선: 오른쪽으로 휘어지는 노란 길을 향해 고개를 살짝 기울인 호기심 가득한 표정
           ============================================================ */}
        <g transform="translate(10, -4)">
          {/* 왼다리 (익숙한 길 쪽에 딛고 선 발) */}
          <path
            d="M 204 332 L 198 358"
            stroke="#191F28"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 204 332 L 198 358"
            stroke="#F07D3A"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* 왼발 발가락 */}
          <path
            d="M 184 360 L 198 358 L 210 363 M 198 358 L 199 367"
            stroke="#191F28"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M 184 360 L 198 358 L 210 363 M 198 358 L 199 367"
            stroke="#F07D3A"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* 오른다리 (노란색으로 휘어지는 길 위로 한 발짝 내미는 발!) */}
          <path
            d="M 252 328 L 278 344"
            stroke="#191F28"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 252 328 L 278 344"
            stroke="#F07D3A"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* 오른발 발가락 (살짝 들려 노란 길 위를 향함) */}
          <path
            d="M 274 344 L 294 338 M 276 344 L 292 350 M 274 344 L 264 352"
            stroke="#191F28"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M 274 344 L 294 338 M 276 344 L 292 350 M 274 344 L 264 352"
            stroke="#F07D3A"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* 꼬리깃 3갈래 (코발트 블루 단색 + 굵은 외곽선) */}
          <path
            d="M 152 266 C 118 244, 108 266, 134 282 C 110 278, 108 300, 138 298 C 118 304, 126 322, 156 308 Z"
            fill="#2558E8"
            stroke="#191F28"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />

          {/* 뒤쪽(오른쪽) 날개 끝 — 호기심에 살짝 들썩인 자세 */}
          <path
            d="M 288 228 C 318 220, 326 248, 300 266 C 316 266, 314 284, 288 282 Z"
            fill="#2558E8"
            stroke="#191F28"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />

          {/* 파랑새 통통한 몸통 & 머리 통합 실루엣 (밝은 세룰리안/스카이 블루 단색 면) */}
          <path
            d="M 226 116 C 278 114, 312 150, 308 198 C 306 218, 314 242, 308 274 C 300 316, 264 338, 222 338 C 174 338, 144 308, 148 262 C 150 232, 156 214, 156 192 C 156 144, 182 118, 226 116 Z"
            fill="#66ADFF"
            stroke="#191F28"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />

          {/* 정수리 위 동글동글한 바보털/깃털 2개 (bluebird.jpg 시그니처 디테일) */}
          <path
            d="M 214 118 C 196 92, 224 80, 232 108 C 238 82, 266 92, 246 118 Z"
            fill="#2558E8"
            stroke="#191F28"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />

          {/* 순백색 배 패치 */}
          <path
            d="M 206 244 C 206 220, 288 220, 294 266 C 298 306, 268 334, 234 334 C 204 334, 192 310, 198 274 C 200 262, 206 254, 206 244 Z"
            fill="#FFFFFF"
            stroke="#191F28"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* 가슴 중앙의 귀여운 3단 물결 깃털 선 */}
          <path
            d="M 238 256 C 242 264, 250 264, 252 256 C 256 266, 266 266, 270 256"
            stroke="#191F28"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* 앞쪽(왼쪽) 날개 (코발트 블루 단색 + 둥근 깃털 끝) */}
          <path
            d="M 176 226 C 148 232, 134 268, 152 292 C 142 302, 156 316, 174 306 C 170 318, 188 322, 204 304 C 222 282, 214 238, 194 228 C 188 225, 182 225, 176 226 Z"
            fill="#2558E8"
            stroke="#191F28"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />

          {/* 호기심 가득한 얼굴 (오른쪽 노란 길을 향해 살짝 고개를 기울인 구도) */}
          <g transform="rotate(-5 248 185)">
            {/* 볼터치 (단색 코랄 원) */}
            <ellipse cx="212" cy="198" rx="12" ry="7.5" fill="#F48C7F" />
            <ellipse cx="296" cy="194" rx="9" ry="6.5" fill="#F48C7F" />

            {/* 왼쪽 눈 (노란 길 쪽인 오른쪽을 바라보는 초롱초롱한 눈동자) */}
            <circle cx="228" cy="178" r="13.5" fill="#FFFFFF" stroke="#191F28" strokeWidth="4" />
            <circle cx="232" cy="177" r="8.5" fill="#191F28" />
            <circle cx="235" cy="173" r="3" fill="#FFFFFF" />

            {/* 오른쪽 눈 */}
            <circle cx="284" cy="175" r="12" fill="#FFFFFF" stroke="#191F28" strokeWidth="4" />
            <circle cx="287" cy="174" r="7.5" fill="#191F28" />
            <circle cx="289.5" cy="170.5" r="2.6" fill="#FFFFFF" />

            {/* 호기심에 살짝 올라간 눈썹 선 */}
            <path d="M 216 158 C 224 152, 234 153, 240 158" stroke="#191F28" strokeWidth="3.8" strokeLinecap="round" fill="none" />
            <path d="M 276 155 C 283 150, 291 151, 296 156" stroke="#191F28" strokeWidth="3.8" strokeLinecap="round" fill="none" />

            {/* 통통하고 귀여운 주황색 부리 ('저쪽엔 뭐가 있지?' 하고 살짝 벌린 미소) */}
            <path
              d="M 252 184 C 258 176, 274 178, 278 187 C 274 194, 256 194, 252 184 Z"
              fill="#F5923E"
              stroke="#191F28"
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            <path
              d="M 255 187 C 259 196, 271 196, 275 188 Z"
              fill="#D96B27"
              stroke="#191F28"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          </g>

          {/* 머리 오른쪽 위 호기심을 표현하는 핸드드론 잉크 선 3개 (글자나 기호 없이 순수 선 터치) */}
          <line x1="322" y1="126" x2="336" y2="112" stroke="#191F28" strokeWidth="4" strokeLinecap="round" />
          <line x1="334" y1="142" x2="352" y2="134" stroke="#191F28" strokeWidth="4" strokeLinecap="round" />
          <line x1="336" y1="160" x2="354" y2="160" stroke="#191F28" strokeWidth="4" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

export const LandingStep: React.FC<LandingStepProps> = ({ onStart, onSelectMood }) => {
  const [isPressed, setIsPressed] = useState(false);

  const handleStart = () => {
    setIsPressed(true);
    setTimeout(() => {
      if (onStart) {
        onStart();
      } else if (onSelectMood) {
        onSelectMood({ id: 'A', name: '시작' });
      }
    }, 150);
  };

  return (
    <section className="min-h-[100dvh] w-full bg-[#F4F8FF] text-[#191F28] flex items-center justify-center px-5 py-4 sm:px-8 sm:py-6 md:px-12 md:py-10 fade-enter overflow-y-auto">
      {/*
        - 모바일 세로(< md): 브랜드명 → 제목/설명 → 큰 그림 → 시작 버튼 순서로 한 화면에 수납 (작은 화면/확대 시 스크롤 허용)
        - 태블릿/데스크톱 가로(>= md): 좁은 카드 폭 제한을 해제하고 좌측(브랜드·제목·설명·버튼) + 우측(화면 절반 크기의 일러스트) 2열 포스터 구성
      */}
      <div className="w-full max-w-[1120px] mx-auto flex flex-col md:grid md:grid-cols-12 md:gap-10 lg:gap-14 md:items-center justify-between min-h-[calc(100dvh-2rem)] md:min-h-0">

        {/* 좌측 컬럼 (모바일에서는 상단: 브랜드명 + 제목 + 설명) */}
        <div className="md:col-span-5 flex flex-col justify-center text-left">
          {/* 1. 브랜드명 */}
          <div className="flex items-center gap-2 mb-3 sm:mb-4 md:mb-6">
            <img
              src="/logo.png"
              alt="모먼트로그"
              className="w-6 h-6 sm:w-7 sm:h-7 rounded-md object-contain"
            />
            <span className="text-[15px] sm:text-[16px] font-extrabold text-[#191F28] tracking-tight">
              모먼트로그
            </span>
          </div>

          {/* 2. 제목 & 짧은 설명 */}
          <h1 className="text-[32px] min-[380px]:text-[36px] sm:text-[42px] md:text-[46px] lg:text-[52px] font-black text-[#191F28] tracking-[-0.04em] leading-[1.16] break-keep">
            계속 갈까?<br />
            다른 길로 갈까?
          </h1>

          <p className="text-[15px] sm:text-[16px] md:text-[18px] text-[#4E5968] font-semibold mt-2.5 sm:mt-3.5 leading-relaxed break-keep">
            질문 4개로 지금 내가 바라는 변화를 찾아봐요.
          </p>

          {/* 태블릿/데스크톱(md 이상) 전용 시작 버튼: 왼쪽 텍스트 아래에 배치되어 오른쪽 그림과 경쟁하지 않음 */}
          <div className="hidden md:block mt-8 lg:mt-10">
            <button
              type="button"
              onClick={handleStart}
              className={`w-full max-w-[320px] py-4 px-7 rounded-[16px] bg-[#2558E8] hover:bg-[#1B45C4] text-white font-extrabold text-[18px] border-[2.5px] border-[#191F28] shadow-[4px_4px_0px_#191F28] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#191F28] transition-all cursor-pointer flex items-center justify-between ${
                isPressed ? 'translate-x-[2px] translate-y-[2px] shadow-[2px_2px_0px_#191F28]' : ''
              }`}
            >
              <span>내 파랑새 찾기</span>
              <span aria-hidden="true" className="text-[20px] leading-none">→</span>
            </button>
          </div>
        </div>

        {/* 우측 컬럼 (모바일에서는 중앙: 갈림길 앞의 파랑새 포스터 일러스트) */}
        <div className="md:col-span-7 my-3 sm:my-4 md:my-0 w-full flex items-center justify-center">
          <CrossroadsBluebirdPoster className="max-h-[44dvh] sm:max-h-[50dvh] md:max-h-none aspect-[4/3] w-full shadow-[6px_6px_0px_#191F28]" />
        </div>

        {/* 모바일(md 미만) 전용 시작 버튼: 브랜드명 → 제목 → 그림 → 시작 버튼 순서의 마지막 요소 */}
        <div className="md:hidden w-full pt-1 pb-1">
          <button
            type="button"
            onClick={handleStart}
            className={`w-full py-4 px-6 rounded-[16px] bg-[#2558E8] hover:bg-[#1B45C4] text-white font-extrabold text-[17px] border-[2.5px] border-[#191F28] shadow-[4px_4px_0px_#191F28] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#191F28] transition-all cursor-pointer flex items-center justify-center gap-2 ${
              isPressed ? 'translate-x-[2px] translate-y-[2px] shadow-[2px_2px_0px_#191F28]' : ''
            }`}
          >
            <span>내 파랑새 찾기</span>
            <span aria-hidden="true" className="text-[19px] leading-none">→</span>
          </button>
        </div>

      </div>
    </section>
  );
};
