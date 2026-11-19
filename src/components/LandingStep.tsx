import React, { useState } from 'react';
import { MoodOption } from '../types';

interface LandingStepProps {
  onStart?: () => void;
  onSelectMood?: (option: MoodOption) => void;
}

export const LandingStep: React.FC<LandingStepProps> = ({ onStart, onSelectMood }) => {
  const [isPressed, setIsPressed] = useState(false);

  const handleStart = () => {
    setIsPressed(true);

    // 부드러운 탭 피드백 후 1단계 질문(q1)으로 전환
    setTimeout(() => {
      if (onStart) {
        onStart();
      } else if (onSelectMood) {
        onSelectMood({ id: 'A', name: '시작' });
      }
    }, 220);
  };

  return (
    <section className="h-[100dvh] max-h-[100dvh] w-full flex flex-col justify-center items-center bg-[#F4F6FB] p-2 sm:p-4 fade-enter overflow-hidden relative select-none">
      {/* 메인 랜딩 포스터 카드 (화면 꽉 채움 & 무스크롤) */}
      <div className="landing-card relative h-[96dvh] max-h-[880px] w-full max-w-[420px] rounded-[2rem] sm:rounded-[2.6rem] p-3.5 min-[380px]:p-4.5 sm:p-6 shadow-[0_20px_50px_rgba(27,50,107,0.08)] border-[3px] border-white bg-gradient-to-b from-[#FFFFFF] via-[#F9FAFF] to-[#F4F6FD] flex flex-col justify-between overflow-hidden select-none">

        {/* 좌측 하단 은은한 장식 루프 라인 SVG (원본 포스터 디테일) */}
        <svg
          className="absolute -bottom-3 -left-4 w-24 h-24 pointer-events-none opacity-35 overflow-visible"
          viewBox="0 0 100 100"
          fill="none"
        >
          <path
            d="M 5 45 C 25 35, 55 55, 42 74 C 32 88, 14 76, 28 62 C 44 48, 72 68, 86 98"
            stroke="#B8C4E8"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        {/* 1. 상단 브랜딩 & 로고 영역 */}
        <div className="flex flex-col items-center text-center pt-1 sm:pt-2 relative z-10">
          {/* 모먼트로그 공식 심볼 마크 (원본 시계+펼쳐진 책 라인아트) */}
          <div className="landing-brand-logo relative w-12 h-12 min-[380px]:w-13 min-[380px]:h-13 sm:w-15 sm:h-15 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="logoSymbolGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#6E89F5" />
                  <stop offset="50%" stopColor="#9D84E8" />
                  <stop offset="100%" stopColor="#E58CAE" />
                </linearGradient>
              </defs>

              {/* 우측 상단 4각 별빛 포인트 */}
              <g transform="translate(72, 10)">
                <path
                  d="M 7 0 C 7 5 9 7 14 7 C 9 7 7 9 7 14 C 7 9 5 7 0 7 C 5 7 7 5 7 0 Z"
                  fill="#E58CAE"
                />
                <circle cx="15" cy="2" r="1.4" fill="#9D84E8" />
                <circle cx="14" cy="14" r="1.4" fill="#9D84E8" />
              </g>

              {/* 시계+책 일체형 외곽 실루엣 */}
              <path
                d="M 24 76 C 27 68 25 58 22 48 C 19 32 31 16 50 16 C 69 16 81 32 78 48 C 75 58 73 68 76 76 C 64 75 56 78 50 84 C 44 78 36 75 24 76 Z"
                stroke="url(#logoSymbolGrad)"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />

              {/* 안쪽 펼쳐진 책 페이지 곡선 */}
              <path
                d="M 33 67 C 41 66 46 69 50 74 C 54 69 59 66 67 67"
                stroke="url(#logoSymbolGrad)"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />

              {/* 시계 바늘 (L자 12:10 각도) */}
              <path
                d="M 48 31 L 48 48 L 59 42"
                stroke="#8574C8"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />

              {/* 시계 우측 2개의 도트 */}
              <circle cx="67" cy="46" r="2.3" fill="#D586B5" />
              <circle cx="66" cy="56" r="2.3" fill="#9B89D9" />
            </svg>
          </div>

          {/* 브랜드 타이포그래피 */}
          <h2 className="landing-brand-title text-xl min-[380px]:text-[22px] sm:text-2xl font-extrabold text-[#333D5B] tracking-tight mt-0.5">
            모먼트로그
          </h2>
          <span className="text-[8.5px] min-[380px]:text-[9.5px] font-semibold text-[#8E98B4] tracking-[0.28em] uppercase">
            M O M E N T L O G
          </span>
          <p className="text-[10px] min-[380px]:text-[11px] sm:text-xs font-medium text-[#6E7791] tracking-tight mt-0.5">
            순간을 기록하고, 나를 이해하는 시간
          </p>
        </div>

        {/* 2. 메인 헤드라인 카피 (원본처럼 AI / 는 / 알아볼까? 색상 분리) */}
        <div className="text-center my-1 sm:my-1.5 relative z-10 flex flex-col items-center">
          <h3 className="landing-headline-sub text-lg min-[360px]:text-xl sm:text-2xl font-extrabold text-[#232D4B] tracking-tight">
            나도 몰랐던 내 마음,
          </h3>

          <div className="relative inline-flex items-baseline gap-1 mt-0.5">
            <h1 className="landing-headline-main text-2xl min-[360px]:text-[1.95rem] min-[400px]:text-[2.2rem] sm:text-[2.45rem] font-black tracking-tight leading-none">
              <span className="text-[#748DF6]">AI</span>
              <span className="text-[#263252]">는 </span>
              <span className="relative inline-block bg-gradient-to-r from-[#A589E8] via-[#CF82C4] to-[#E67DA8] bg-clip-text text-transparent">
                알아볼까?
                {/* 알아볼까? 하단 손그림 언더라인 SVG */}
                <svg
                  className="w-full h-2.5 sm:h-3 mt-0.5 overflow-visible"
                  viewBox="0 0 140 12"
                  fill="none"
                >
                  <path
                    d="M 4 7 C 32 3, 62 3, 72 6 C 64 8, 58 9, 68 9 C 90 8, 114 4, 136 8"
                    stroke="#C8B5EE"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </h1>
          </div>
        </div>

        {/* 3. 중앙 비주얼: 살짝 기울어진 입체 스마트폰 + 사선 책상 위 3D 캐릭터 + 손그림 라인 아이콘 캡슐 6종 */}
        <div className="landing-phone-visual relative w-full flex-1 flex items-center justify-center my-0.5 min-h-0">
          <div className="landing-phone-box relative w-[175px] min-[360px]:w-[195px] min-[400px]:w-[215px] sm:w-[230px] h-[270px] min-[360px]:h-[305px] min-[400px]:h-[335px] sm:h-[370px]">

            {/* 중앙 스마트폰 디바이스 프레임 (원본 포스터처럼 자연스러운 우향 입체 기울기) */}
            <div className="w-full h-full rounded-[2.1rem] sm:rounded-[2.6rem] p-[5px] sm:p-[6px] bg-gradient-to-br from-[#FFFFFF] via-[#E4E7F5] to-[#CFD5EC] shadow-[0_18px_40px_rgba(45,60,115,0.13)] rotate-[5deg] relative z-10">
              <div className="w-full h-full rounded-[1.85rem] sm:rounded-[2.3rem] border-[2px] border-white bg-gradient-to-b from-[#FFFFFF] via-[#FBFBFF] to-[#F3F5FD] flex flex-col items-center pt-5 sm:pt-7 overflow-hidden relative">

                {/* 폰 상단 미니 로고 & 인사말 */}
                <div className="flex flex-col items-center text-center -rotate-[4deg]">
                  <div className="w-9 h-9 sm:w-11 sm:h-11">
                    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                      <g transform="translate(72, 10)">
                        <path
                          d="M 6 0 C 6 4 8 6 12 6 C 8 6 6 8 6 12 C 6 8 4 6 0 6 C 4 6 6 4 6 0 Z"
                          fill="#E58CAE"
                        />
                      </g>
                      <path
                        d="M 24 76 C 27 68 25 58 22 48 C 19 32 31 16 50 16 C 69 16 81 32 78 48 C 75 58 73 68 76 76 C 64 75 56 78 50 84 C 44 78 36 75 24 76 Z"
                        stroke="url(#logoSymbolGrad)"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                      <path
                        d="M 33 67 C 41 66 46 69 50 74 C 54 69 59 66 67 67"
                        stroke="url(#logoSymbolGrad)"
                        strokeWidth="4.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                      <path
                        d="M 48 31 L 48 48 L 59 42"
                        stroke="#8574C8"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                      <circle cx="67" cy="46" r="2.3" fill="#D586B5" />
                      <circle cx="66" cy="56" r="2.3" fill="#9B89D9" />
                    </svg>
                  </div>
                  <p className="text-[10px] min-[360px]:text-[11px] sm:text-xs text-[#9AA3BC] font-medium mt-1 leading-snug">
                    오늘도<br />수고했어요 :)
                  </p>
                </div>

                {/* 폰 하단에서 사선 쿠션/책상 너머로 빼꼼 내민 입체 캐릭터 */}
                <div className="absolute -bottom-3 inset-x-0 flex justify-center items-end -rotate-[5deg]">
                  <div className="relative w-36 min-[360px]:w-40 sm:w-48 h-28 min-[360px]:h-32 sm:h-36">
                    <svg viewBox="0 0 180 135" className="w-full h-full overflow-visible">
                      <defs>
                        {/* 부드러운 3D 클레이 음영 그라데이션 */}
                        <radialGradient id="clayHeadGrad" cx="38%" cy="28%" r="68%">
                          <stop offset="0%" stopColor="#FFFFFF" />
                          <stop offset="48%" stopColor="#F5F0FF" />
                          <stop offset="82%" stopColor="#E3D8F8" />
                          <stop offset="100%" stopColor="#CFC0EE" />
                        </radialGradient>
                        <radialGradient id="clayPawGrad" cx="40%" cy="30%" r="70%">
                          <stop offset="0%" stopColor="#FFFFFF" />
                          <stop offset="65%" stopColor="#F3EEFC" />
                          <stop offset="100%" stopColor="#DDD0F4" />
                        </radialGradient>
                        <radialGradient id="cheekBlush" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#F098B8" stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#F098B8" stopOpacity="0" />
                        </radialGradient>
                      </defs>

                      {/* 우측 상단 손그림 반짝임 선 3개 (원본 포스터 위치) */}
                      <line x1="126" y1="22" x2="128" y2="13" stroke="#6E89F5" strokeWidth="2.8" strokeLinecap="round" />
                      <line x1="136" y1="27" x2="143" y2="20" stroke="#6E89F5" strokeWidth="2.8" strokeLinecap="round" />
                      <line x1="140" y1="37" x2="149" y2="35" stroke="#6E89F5" strokeWidth="2.8" strokeLinecap="round" />

                      {/* 동글동글한 3D 캐릭터 머리 */}
                      <path
                        d="M 32 108 C 28 45, 138 36, 146 105 Z"
                        fill="url(#clayHeadGrad)"
                        filter="drop-shadow(0 -2px 12px rgba(120, 105, 180, 0.14))"
                      />

                      {/* 살짝 기울어진 귀여운 캡슐형 두 눈 */}
                      <g transform="rotate(-10 88 75)">
                        <rect x="69" y="65" width="7.5" height="17" rx="3.75" fill="#3B3355" />
                        <rect x="98" y="65" width="7.5" height="17" rx="3.75" fill="#3B3355" />
                      </g>

                      {/* 은은한 볼터치 */}
                      <circle cx="58" cy="82" r="9" fill="url(#cheekBlush)" />
                      <circle cx="118" cy="76" r="9" fill="url(#cheekBlush)" />

                      {/* 하단 사선 화이트 쿠션/선반 */}
                      <path
                        d="M -25 94 L 205 116 L 205 145 L -25 145 Z"
                        fill="#FFFFFF"
                        filter="drop-shadow(0 -3px 8px rgba(100, 110, 160, 0.1))"
                      />

                      {/* 선반 위에 살포시 올린 3D 양손(앞발) */}
                      <ellipse
                        cx="52"
                        cy="98"
                        rx="15"
                        ry="8.5"
                        transform="rotate(7 52 98)"
                        fill="url(#clayPawGrad)"
                        filter="drop-shadow(0 3px 5px rgba(110, 95, 165, 0.15))"
                      />
                      <ellipse
                        cx="126"
                        cy="106"
                        rx="16"
                        ry="9"
                        transform="rotate(8 126 106)"
                        fill="url(#clayPawGrad)"
                        filter="drop-shadow(0 3px 5px rgba(110, 95, 165, 0.15))"
                      />
                    </svg>
                  </div>
                </div>

              </div>
            </div>

            {/* 좌측 3대 감정 플로팅 캡슐 (시스템 이모지 없이 원본 손그림 라인 SVG 아이콘 적용) */}
            {/* 1. 행복한 + 손그림 스마일 */}
            <div className="absolute left-0 -translate-x-[48%] top-[10%] sm:top-[11%] z-20 pointer-events-none">
              <div className="anim-capsule-1 pointer-events-auto">
                <div className="-rotate-[3deg] bg-[#F5F2FF]/95 backdrop-blur-md px-2.5 min-[360px]:px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-[0_6px_16px_rgba(100,90,160,0.10)] border-[1.5px] border-white text-[#524B75] text-[10px] min-[360px]:text-[11px] sm:text-xs font-bold flex items-center gap-1.5 whitespace-nowrap">
                  <span>행복한</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8370C2] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="9" cy="10" r="1" fill="currentColor" />
                    <circle cx="15" cy="10" r="1" fill="currentColor" />
                    <path d="M 8.5 14.5 C 9.8 16.2 14.2 16.2 15.5 14.5" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 2. 지친... + 손그림 감은 눈 표정 */}
            <div className="absolute left-0 -translate-x-[52%] top-[40%] sm:top-[41%] z-20 pointer-events-none">
              <div className="anim-capsule-2 pointer-events-auto">
                <div className="-rotate-[2deg] bg-[#F1F6FE]/95 backdrop-blur-md px-2.5 min-[360px]:px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-[0_6px_16px_rgba(80,110,160,0.10)] border-[1.5px] border-white text-[#4E617D] text-[10px] min-[360px]:text-[11px] sm:text-xs font-bold flex items-center gap-1.5 whitespace-nowrap">
                  <span>지친...</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#6380A6] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M 8 10.5 C 8.8 11.3 10 11.3 10.5 10.5" />
                    <path d="M 13.5 10.5 C 14.3 11.3 15.5 11.3 16 10.5" />
                    <path d="M 9.5 15.5 C 10.8 14.6 13.2 14.6 14.5 15.5" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 3. 설레는 + 파스텔 하트 SVG */}
            <div className="absolute left-0 -translate-x-[40%] top-[67%] sm:top-[68%] z-20 pointer-events-none">
              <div className="anim-capsule-3 pointer-events-auto">
                <div className="-rotate-[4deg] bg-[#FDF1F6]/95 backdrop-blur-md px-2.5 min-[360px]:px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-[0_6px_16px_rgba(170,90,130,0.10)] border-[1.5px] border-white text-[#6D4C63] text-[10px] min-[360px]:text-[11px] sm:text-xs font-bold flex items-center gap-1.5 whitespace-nowrap">
                  <span>설레는</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#DF7BA4] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 20.5c-.4 0-.8-.1-1.1-.4C6.4 16.3 3 13.1 3 9.2 3 6.3 5.3 4 8.2 4c1.6 0 3.1.8 3.8 2 .7-1.2 2.2-2 3.8-2C18.7 4 21 6.3 21 9.2c0 3.9-3.4 7.1-7.9 10.9-.3.3-.7.4-1.1.4z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 우측 3대 감정 플로팅 캡슐 */}
            {/* 4. 복잡한 + 손그림 엉킨 실타래 SVG */}
            <div className="absolute right-0 translate-x-[44%] top-[16%] sm:top-[17%] z-20 pointer-events-none">
              <div className="anim-capsule-4 pointer-events-auto">
                <div className="rotate-[4deg] bg-[#F3F4FE]/95 backdrop-blur-md px-2.5 min-[360px]:px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-[0_6px_16px_rgba(80,95,155,0.10)] border-[1.5px] border-white text-[#485078] text-[10px] min-[360px]:text-[11px] sm:text-xs font-bold flex items-center gap-1.5 whitespace-nowrap">
                  <span>복잡한</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#555F94] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <path d="M12 5C7 5 5 9 8 13c3 4 10 2 9-3s-8-6-10-1 3 10 8 8 6-7 2-10-8 1-6 6 6 5 8 1" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 5. 괜찮은 것 같아 + 손그림 잎사귀 SVG */}
            <div className="absolute right-0 translate-x-[46%] top-[44%] sm:top-[45%] z-20 pointer-events-none">
              <div className="anim-capsule-5 pointer-events-auto">
                <div className="-rotate-[4deg] bg-[#EFFAF5]/95 backdrop-blur-md px-2.5 min-[360px]:px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-[0_6px_16px_rgba(70,140,115,0.10)] border-[1.5px] border-white text-[#446A5D] text-[10px] min-[360px]:text-[11px] sm:text-xs font-bold flex items-center gap-1.5 whitespace-nowrap">
                  <span>괜찮은 것 같아</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#58A58A] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 4C10 4 5 9 5 16c0 1.1.9 2 2 2 7 0 12-5 12-12 0-1.1-.9-2-2-2z" />
                    <path d="M5 19L15 9" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 6. 조금 불안해 + 손그림 구름 SVG */}
            <div className="absolute right-0 translate-x-[42%] top-[70%] sm:top-[71%] z-20 pointer-events-none">
              <div className="anim-capsule-6 pointer-events-auto">
                <div className="bg-[#F2F4FC]/95 backdrop-blur-md px-2.5 min-[360px]:px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-[0_6px_16px_rgba(90,105,155,0.10)] border-[1.5px] border-white text-[#525E82] text-[10px] min-[360px]:text-[11px] sm:text-xs font-bold flex items-center gap-1.5 whitespace-nowrap">
                  <span>조금 불안해</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7E8EC2] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.5 19H7a5 5 0 0 1-.7-9.95A6.5 6.5 0 0 1 19 10.5a4.5 4.5 0 0 1-1.5 8.5z" />
                  </svg>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 4. 하단 액션 & 시작 버튼 영역 */}
        <div className="w-full flex flex-col items-center pt-1 sm:pt-2 pb-1 sm:pb-0 relative z-20">
          {/* 지금 여기서 잠깐 나를 돌아보는 시간 */}
          <div className="text-center mb-1.5 sm:mb-2 text-[11px] min-[360px]:text-xs sm:text-[13px] font-semibold text-[#5A6582] tracking-tight flex items-center justify-center gap-1 select-none">
            <span>지금 여기서 잠깐 나를 돌아보는 시간</span>
            <svg className="w-3 h-3 text-[#7B83C4] inline-block" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>

          {/* 시작 버튼 '지금, 내 마음 확인하기 →' (원본 포스터의 파스텔 블루~라벤더~로즈 톤을 차분하고 고급스럽게 정제) */}
          <button
            type="button"
            onClick={handleStart}
            aria-label="지금, 내 마음 확인하기 시작"
            className={`landing-btn w-full max-w-[350px] py-3 min-[360px]:py-3.5 sm:py-4 px-5 sm:px-6 rounded-full bg-gradient-to-r from-[#6E8CF7] via-[#9C84EA] to-[#E283AF] text-white font-bold text-sm min-[360px]:text-base sm:text-[17px] shadow-[0_10px_24px_rgba(110,140,247,0.28)] hover:shadow-[0_12px_28px_rgba(110,140,247,0.36)] active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2 group ${
              isPressed ? 'scale-95 ring-4 ring-[#6E8CF7]/30' : ''
            }`}
          >
            <span>지금, 내 마음 확인하기</span>
            <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
            </svg>
          </button>

          {/* 개발 중 안내 문구 (원본 포스터와 동일한 좌측 3선 강조 마크) */}
          <div className="relative text-center mt-2 sm:mt-2.5 text-[10px] min-[360px]:text-[11px] sm:text-xs text-[#4A5578] leading-snug">
            <div className="inline-flex items-center justify-center gap-1.5 font-medium relative">
              {/* 좌측 손그림 강조 선 3개 */}
              <svg className="w-3.5 h-3.5 text-[#748DF6] -ml-1 flex-shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <line x1="14" y1="4" x2="8" y2="2" />
                <line x1="13" y1="10" x2="6" y2="10" />
                <line x1="14" y1="16" x2="8" y2="18" />
              </svg>
              <span>
                <strong className="font-extrabold text-[#232D4B]">현재</strong> 개발 중인 서비스입니다.
              </span>
            </div>
            <div className="font-medium text-[#4A5578] mt-0.5">
              <strong className="font-extrabold text-[#232D4B]">여러분</strong>의 솔직한 의견이 필요해요!
            </div>
          </div>

          {/* 하단 홈 바 인디케이터 */}
          <div className="w-24 sm:w-28 h-1 bg-[#CBD2E6] rounded-full mx-auto mt-1.5 sm:mt-2.5 opacity-80" />
        </div>

      </div>
    </section>
  );
};
