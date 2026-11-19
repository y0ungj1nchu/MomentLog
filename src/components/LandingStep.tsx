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
    <section className="h-[100dvh] max-h-[100dvh] w-full flex flex-col justify-center items-center bg-[#F2F3FC] p-2 sm:p-4 fade-enter overflow-hidden relative select-none">
      {/* 배경 화사한 오로라 파스텔 광원 블러 (지나가는 사람의 시선을 사로잡는 화사한 조명감) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-gradient-to-br from-[#6A88F7]/35 via-[#B284F8]/35 to-[#F472B6]/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-6 left-6 w-72 h-72 bg-[#60A5FA]/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-8 right-6 w-72 h-72 bg-[#F472B6]/25 rounded-full blur-3xl pointer-events-none" />

      {/* 메인 랜딩 포스터 카드 (화면 꽉 채움 & 무스크롤) */}
      <div className="landing-card relative h-[96dvh] max-h-[880px] w-full max-w-[420px] rounded-[2.2rem] sm:rounded-[2.8rem] p-3.5 min-[380px]:p-4.5 sm:p-6 shadow-[0_24px_60px_rgba(124,77,255,0.16)] border-[3.5px] sm:border-4 border-white bg-gradient-to-b from-[#F9F6FF] via-[#FDF9FF] to-[#FFF2F9] flex flex-col justify-between overflow-hidden select-none">

        {/* 카드 내부 오로라 하이라이트 광원 */}
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-gradient-to-bl from-[#F472B6]/20 via-[#C084FC]/15 to-transparent rounded-full blur-2xl pointer-events-none" />
        <div className="absolute top-1/2 -left-16 w-52 h-52 bg-gradient-to-tr from-[#60A5FA]/20 via-[#A78BFA]/15 to-transparent rounded-full blur-2xl pointer-events-none" />

        {/* 배경 반짝이는 커스텀 벡터 별빛 장식 */}
        <svg className="absolute top-14 left-7 w-4 h-4 text-[#A78BFA] sparkle-1 pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C12 8 16 12 24 12C16 12 12 16 12 24C12 16 8 12 0 12C8 12 12 8 12 0Z" />
        </svg>
        <svg className="absolute top-28 right-7 w-3.5 h-3.5 text-[#F472B6] sparkle-2 pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C12 8 16 12 24 12C16 12 12 16 12 24C12 16 8 12 0 12C8 12 12 8 12 0Z" />
        </svg>

        {/* 좌측 하단 장식용 리본 루프 라인 SVG */}
        <svg
          className="absolute -bottom-3 -left-4 w-26 h-26 pointer-events-none opacity-55 overflow-visible"
          viewBox="0 0 100 100"
          fill="none"
        >
          <path
            d="M 5 45 C 25 35, 55 55, 42 74 C 32 88, 14 76, 28 62 C 44 48, 72 68, 86 98"
            stroke="#C4B5FD"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>

        {/* 1. 상단 브랜딩 & 로고 영역 */}
        <div className="flex flex-col items-center text-center pt-1 sm:pt-2 relative z-10">
          {/* 모먼트로그 공식 심볼 마크 (화사한 블루~퍼플~핑크 그라데이션) */}
          <div className="landing-brand-logo relative w-12 h-12 min-[380px]:w-13 min-[380px]:h-13 sm:w-15 sm:h-15 flex items-center justify-center drop-shadow-xs">
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="logoSymbolGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#5575F5" />
                  <stop offset="50%" stopColor="#936DF7" />
                  <stop offset="100%" stopColor="#EC62A8" />
                </linearGradient>
              </defs>

              {/* 우측 상단 4각 별빛 포인트 */}
              <g transform="translate(72, 10)" className="sparkle-3">
                <path
                  d="M 7 0 C 7 5 9 7 14 7 C 9 7 7 9 7 14 C 7 9 5 7 0 7 C 5 7 7 5 7 0 Z"
                  fill="#EC62A8"
                />
                <circle cx="15" cy="2" r="1.5" fill="#936DF7" />
                <circle cx="14" cy="14" r="1.5" fill="#EC62A8" />
              </g>

              {/* 시계+책 일체형 외곽 실루엣 */}
              <path
                d="M 24 76 C 27 68 25 58 22 48 C 19 32 31 16 50 16 C 69 16 81 32 78 48 C 75 58 73 68 76 76 C 64 75 56 78 50 84 C 44 78 36 75 24 76 Z"
                stroke="url(#logoSymbolGrad)"
                strokeWidth="4.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />

              {/* 안쪽 펼쳐진 책 페이지 곡선 */}
              <path
                d="M 33 67 C 41 66 46 69 50 74 C 54 69 59 66 67 67"
                stroke="url(#logoSymbolGrad)"
                strokeWidth="4.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />

              {/* 시계 바늘 (L자 12:10 각도) */}
              <path
                d="M 48 31 L 48 48 L 59 42"
                stroke="#7C5DFA"
                strokeWidth="5.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />

              {/* 시계 우측 2개의 도트 */}
              <circle cx="67" cy="46" r="2.5" fill="#EC62A8" />
              <circle cx="66" cy="56" r="2.5" fill="#936DF7" />
            </svg>
          </div>

          {/* 브랜드 타이포그래피 */}
          <h2 className="landing-brand-title text-xl min-[380px]:text-[22px] sm:text-2xl font-black text-[#263056] tracking-tight mt-0.5">
            모먼트로그
          </h2>
          <span className="text-[8.5px] min-[380px]:text-[9.5px] font-bold text-[#8B82B8] tracking-[0.28em] uppercase">
            M O M E N T L O G
          </span>
          <p className="text-[10px] min-[380px]:text-[11px] sm:text-xs font-semibold text-[#64608A] tracking-tight mt-0.5">
            순간을 기록하고, 나를 이해하는 시간
          </p>
        </div>

        {/* 2. 메인 헤드라인 카피 (시선을 확 끄는 비비드 컬러 대비) */}
        <div className="text-center my-1 sm:my-1.5 relative z-10 flex flex-col items-center">
          <h3 className="landing-headline-sub text-lg min-[360px]:text-xl sm:text-2xl font-extrabold text-[#1E2548] tracking-tight">
            나도 몰랐던 내 마음,
          </h3>

          <div className="relative inline-flex items-baseline gap-1 mt-0.5">
            <h1 className="landing-headline-main text-2xl min-[360px]:text-[2rem] min-[400px]:text-[2.25rem] sm:text-[2.5rem] font-black tracking-tight leading-none drop-shadow-xs">
              <span className="bg-gradient-to-b from-[#5575F5] to-[#7B68F7] bg-clip-text text-transparent">AI</span>
              <span className="text-[#232B52]">는 </span>
              <span className="relative inline-block bg-gradient-to-r from-[#8E64F7] via-[#C85DF2] to-[#F2579D] bg-clip-text text-transparent">
                알아볼까?
                {/* 알아볼까? 하단 손그림 물결 언더라인 SVG */}
                <svg
                  className="w-full h-2.5 sm:h-3 mt-0.5 overflow-visible"
                  viewBox="0 0 140 12"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="waveLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#818CF8" />
                      <stop offset="50%" stopColor="#C084FC" />
                      <stop offset="100%" stopColor="#F472B6" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 4 7 C 32 2, 62 2, 72 6 C 64 8, 58 9, 68 9 C 90 8, 114 3, 136 8"
                    stroke="url(#waveLineGrad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </h1>
          </div>
        </div>

        {/* 3. 중앙 비주얼: 살짝 기울어진 입체 스마트폰 + 사선 책상 위 3D 캐릭터 + 화사한 파스텔 캡슐 6종 */}
        <div className="landing-phone-visual relative w-full flex-1 flex items-center justify-center my-0.5 min-h-0">
          <div className="landing-phone-box relative w-[175px] min-[360px]:w-[195px] min-[400px]:w-[215px] sm:w-[230px] h-[270px] min-[360px]:h-[305px] min-[400px]:h-[335px] sm:h-[370px]">

            {/* 폰 뒤쪽 화사한 후광 효과 */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#6A88F7]/25 via-[#C084FC]/25 to-[#F472B6]/25 rounded-[3rem] blur-xl pointer-events-none" />

            {/* 중앙 스마트폰 디바이스 프레임 (입체 베젤 & 화사한 그라데이션) */}
            <div className="w-full h-full rounded-[2.1rem] sm:rounded-[2.6rem] p-[5px] sm:p-[6px] bg-gradient-to-br from-[#FFFFFF] via-[#E4DDFA] to-[#C8C3F4] shadow-[0_20px_45px_rgba(124,77,255,0.20)] rotate-[5deg] relative z-10">
              <div className="w-full h-full rounded-[1.85rem] sm:rounded-[2.3rem] border-[2.5px] border-white bg-gradient-to-b from-[#FFFFFF] via-[#FAF6FF] to-[#EFF4FF] flex flex-col items-center pt-5 sm:pt-7 overflow-hidden relative">

                {/* 폰 상단 미니 로고 & 인사말 */}
                <div className="flex flex-col items-center text-center -rotate-[4deg]">
                  <div className="w-9 h-9 sm:w-11 sm:h-11">
                    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                      <g transform="translate(72, 10)">
                        <path
                          d="M 6 0 C 6 4 8 6 12 6 C 8 6 6 8 6 12 C 6 8 4 6 0 6 C 4 6 6 4 6 0 Z"
                          fill="#EC62A8"
                        />
                      </g>
                      <path
                        d="M 24 76 C 27 68 25 58 22 48 C 19 32 31 16 50 16 C 69 16 81 32 78 48 C 75 58 73 68 76 76 C 64 75 56 78 50 84 C 44 78 36 75 24 76 Z"
                        stroke="url(#logoSymbolGrad)"
                        strokeWidth="4.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                      <path
                        d="M 33 67 C 41 66 46 69 50 74 C 54 69 59 66 67 67"
                        stroke="url(#logoSymbolGrad)"
                        strokeWidth="4.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                      <path
                        d="M 48 31 L 48 48 L 59 42"
                        stroke="#7C5DFA"
                        strokeWidth="5.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                      <circle cx="67" cy="46" r="2.5" fill="#EC62A8" />
                      <circle cx="66" cy="56" r="2.5" fill="#936DF7" />
                    </svg>
                  </div>
                  <p className="text-[10px] min-[360px]:text-[11px] sm:text-xs text-[#8C84B5] font-semibold mt-1 leading-snug">
                    오늘도<br />수고했어요 :)
                  </p>
                </div>

                {/* 폰 하단에서 사선 쿠션/책상 너머로 빼꼼 내민 입체 캐릭터 */}
                <div className="absolute -bottom-3 inset-x-0 flex justify-center items-end -rotate-[5deg]">
                  <div className="relative w-36 min-[360px]:w-40 sm:w-48 h-28 min-[360px]:h-32 sm:h-36">
                    <svg viewBox="0 0 180 135" className="w-full h-full overflow-visible">
                      <defs>
                        {/* 화사하고 입체적인 3D 라벤더-핑크 클레이 쉐이딩 */}
                        <radialGradient id="clayHeadGrad" cx="38%" cy="26%" r="68%">
                          <stop offset="0%" stopColor="#FFFFFF" />
                          <stop offset="42%" stopColor="#F5EBFF" />
                          <stop offset="78%" stopColor="#DEC8FA" />
                          <stop offset="100%" stopColor="#C4A9F3" />
                        </radialGradient>
                        <radialGradient id="clayPawGrad" cx="40%" cy="30%" r="70%">
                          <stop offset="0%" stopColor="#FFFFFF" />
                          <stop offset="60%" stopColor="#F3EAFF" />
                          <stop offset="100%" stopColor="#D7C1F6" />
                        </radialGradient>
                        <radialGradient id="cheekBlush" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#F472B6" stopOpacity="0.6" />
                          <stop offset="100%" stopColor="#F472B6" stopOpacity="0" />
                        </radialGradient>
                      </defs>

                      {/* 우측 상단 손그림 반짝임 선 3개 */}
                      <line x1="126" y1="22" x2="128" y2="12" stroke="#5B7BF7" strokeWidth="3" strokeLinecap="round" />
                      <line x1="136" y1="27" x2="144" y2="19" stroke="#7C5DFA" strokeWidth="3" strokeLinecap="round" />
                      <line x1="140" y1="37" x2="150" y2="35" stroke="#936DF7" strokeWidth="3" strokeLinecap="round" />

                      {/* 동글동글한 3D 캐릭터 머리 */}
                      <path
                        d="M 32 108 C 28 45, 138 36, 146 105 Z"
                        fill="url(#clayHeadGrad)"
                        filter="drop-shadow(0 -3px 14px rgba(147, 109, 247, 0.22))"
                      />

                      {/* 살짝 기울어진 귀여운 캡슐형 두 눈 */}
                      <g transform="rotate(-10 88 75)">
                        <rect x="69" y="65" width="7.8" height="17.5" rx="3.9" fill="#31274F" />
                        <rect x="98" y="65" width="7.8" height="17.5" rx="3.9" fill="#31274F" />
                        <circle cx="71.8" cy="69" r="1.8" fill="#FFFFFF" />
                        <circle cx="100.8" cy="69" r="1.8" fill="#FFFFFF" />
                      </g>

                      {/* 발그레한 볼터치 */}
                      <circle cx="57" cy="82" r="10" fill="url(#cheekBlush)" />
                      <circle cx="119" cy="76" r="10" fill="url(#cheekBlush)" />

                      {/* 하단 사선 화이트 쿠션/선반 */}
                      <path
                        d="M -25 94 L 205 116 L 205 145 L -25 145 Z"
                        fill="#FFFFFF"
                        filter="drop-shadow(0 -4px 10px rgba(139, 92, 246, 0.14))"
                      />

                      {/* 선반 위에 살포시 올린 3D 양손(앞발) */}
                      <ellipse
                        cx="52"
                        cy="98"
                        rx="15"
                        ry="8.5"
                        transform="rotate(7 52 98)"
                        fill="url(#clayPawGrad)"
                        filter="drop-shadow(0 3px 6px rgba(139, 92, 246, 0.2))"
                      />
                      <ellipse
                        cx="126"
                        cy="106"
                        rx="16"
                        ry="9"
                        transform="rotate(8 126 106)"
                        fill="url(#clayPawGrad)"
                        filter="drop-shadow(0 3px 6px rgba(139, 92, 246, 0.2))"
                      />
                    </svg>
                  </div>
                </div>

              </div>
            </div>

            {/* 좌측 3대 감정 플로팅 캡슐 (화사한 캔디 파스텔 배경 + 손그림 라인 SVG 아이콘) */}
            {/* 1. 행복한 + 손그림 스마일 */}
            <div className="absolute left-0 -translate-x-[48%] top-[10%] sm:top-[11%] z-20 pointer-events-none">
              <div className="anim-capsule-1 pointer-events-auto">
                <div className="-rotate-[3deg] bg-gradient-to-r from-[#F2ECFF] to-[#F8F5FF] px-2.5 min-[360px]:px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-[0_8px_20px_rgba(139,92,246,0.16)] border-2 border-white text-[#53428B] text-[10px] min-[360px]:text-[11px] sm:text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap">
                  <span>행복한</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7C5DFA] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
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
                <div className="-rotate-[2deg] bg-gradient-to-r from-[#EBF3FF] to-[#F4F8FF] px-2.5 min-[360px]:px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-[0_8px_20px_rgba(85,117,245,0.15)] border-2 border-white text-[#415A8C] text-[10px] min-[360px]:text-[11px] sm:text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap">
                  <span>지친...</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#5575F5] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M 8 10.5 C 8.8 11.3 10 11.3 10.5 10.5" />
                    <path d="M 13.5 10.5 C 14.3 11.3 15.5 11.3 16 10.5" />
                    <path d="M 9.5 15.5 C 10.8 14.6 13.2 14.6 14.5 15.5" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 3. 설레는 + 화사한 핑크 하트 SVG */}
            <div className="absolute left-0 -translate-x-[40%] top-[67%] sm:top-[68%] z-20 pointer-events-none">
              <div className="anim-capsule-3 pointer-events-auto">
                <div className="-rotate-[4deg] bg-gradient-to-r from-[#FFEAF3] to-[#FFF2F8] px-2.5 min-[360px]:px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-[0_8px_20px_rgba(236,100,168,0.18)] border-2 border-white text-[#883D68] text-[10px] min-[360px]:text-[11px] sm:text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap">
                  <span>설레는</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#EC64A8] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 20.5c-.4 0-.8-.1-1.1-.4C6.4 16.3 3 13.1 3 9.2 3 6.3 5.3 4 8.2 4c1.6 0 3.1.8 3.8 2 .7-1.2 2.2-2 3.8-2C18.7 4 21 6.3 21 9.2c0 3.9-3.4 7.1-7.9 10.9-.3.3-.7.4-1.1.4z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 우측 3대 감정 플로팅 캡슐 */}
            {/* 4. 복잡한 + 손그림 엉킨 실타래 SVG */}
            <div className="absolute right-0 translate-x-[44%] top-[16%] sm:top-[17%] z-20 pointer-events-none">
              <div className="anim-capsule-4 pointer-events-auto">
                <div className="rotate-[4deg] bg-gradient-to-r from-[#EEF0FF] to-[#F5F6FF] px-2.5 min-[360px]:px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-[0_8px_20px_rgba(99,102,241,0.16)] border-2 border-white text-[#43487E] text-[10px] min-[360px]:text-[11px] sm:text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap">
                  <span>복잡한</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#6366F1] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
                    <path d="M12 5C7 5 5 9 8 13c3 4 10 2 9-3s-8-6-10-1 3 10 8 8 6-7 2-10-8 1-6 6 6 5 8 1" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 5. 괜찮은 것 같아 + 손그림 민트 잎사귀 SVG */}
            <div className="absolute right-0 translate-x-[46%] top-[44%] sm:top-[45%] z-20 pointer-events-none">
              <div className="anim-capsule-5 pointer-events-auto">
                <div className="-rotate-[4deg] bg-gradient-to-r from-[#E6FBF3] to-[#F2FDF9] px-2.5 min-[360px]:px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-[0_8px_20px_rgba(16,185,129,0.15)] border-2 border-white text-[#2E6B58] text-[10px] min-[360px]:text-[11px] sm:text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap">
                  <span>괜찮은 것 같아</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#10B981] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 4C10 4 5 9 5 16c0 1.1.9 2 2 2 7 0 12-5 12-12 0-1.1-.9-2-2-2z" />
                    <path d="M5 19L15 9" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 6. 조금 불안해 + 손그림 구름 SVG */}
            <div className="absolute right-0 translate-x-[42%] top-[70%] sm:top-[71%] z-20 pointer-events-none">
              <div className="anim-capsule-6 pointer-events-auto">
                <div className="bg-gradient-to-r from-[#EDF1FF] to-[#F5F7FF] px-2.5 min-[360px]:px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-[0_8px_20px_rgba(106,133,241,0.16)] border-2 border-white text-[#485585] text-[10px] min-[360px]:text-[11px] sm:text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap">
                  <span>조금 불안해</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#6A85F1] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.5 19H7a5 5 0 0 1-.7-9.95A6.5 6.5 0 0 1 19 10.5a4.5 4.5 0 0 1-1.5 8.5z" />
                  </svg>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 4. 하단 액션 & 시작 버튼 영역 (하단 회색 홈 바 제거 완료) */}
        <div className="w-full flex flex-col items-center pt-1 sm:pt-2 pb-1 relative z-20">
          {/* 지금 여기서 잠깐 나를 돌아보는 시간 */}
          <div className="text-center mb-1.5 sm:mb-2 text-[11px] min-[360px]:text-xs sm:text-[13px] font-bold text-[#5A5482] tracking-tight flex items-center justify-center gap-1 select-none">
            <span>지금 여기서 잠깐 나를 돌아보는 시간</span>
            <svg className="w-3.5 h-3.5 text-[#936DF7] inline-block" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>

          {/* 대형 시작 버튼 '지금, 내 마음 확인하기 →' (은은한 광채 Shimmer 애니메이션 + 화사한 3색 그라데이션) */}
          <button
            type="button"
            onClick={handleStart}
            aria-label="지금, 내 마음 확인하기 시작"
            className={`landing-btn relative overflow-hidden w-full max-w-[355px] py-3 min-[360px]:py-3.5 sm:py-4 px-5 sm:px-6 rounded-full bg-gradient-to-r from-[#5B7BF7] via-[#936DF7] to-[#EC64A8] text-white font-extrabold text-sm min-[360px]:text-base sm:text-[17px] shadow-[0_12px_28px_rgba(147,109,247,0.38)] hover:shadow-[0_14px_34px_rgba(147,109,247,0.50)] active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2 group ${
              isPressed ? 'scale-95 ring-4 ring-[#936DF7]/40' : ''
            }`}
          >
            {/* 버튼 위를 흐르는 은은한 빛(Shimmer) 효과 */}
            <span className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none btn-shimmer-effect" />
            <span className="relative z-10">지금, 내 마음 확인하기</span>
            <svg className="relative z-10 w-4 h-4 sm:w-4.5 sm:h-4.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
            </svg>
          </button>

          {/* 개발 중 안내 문구 (하단 회색 바 없이 깔끔하게 마무리) */}
          <div className="relative text-center mt-2 sm:mt-2.5 text-[10px] min-[360px]:text-[11px] sm:text-xs text-[#4A5072] leading-snug">
            <div className="inline-flex items-center justify-center gap-1.5 font-medium relative">
              <svg className="w-3.5 h-3.5 text-[#6A85F1] -ml-1 flex-shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
                <line x1="14" y1="4" x2="8" y2="2" />
                <line x1="13" y1="10" x2="6" y2="10" />
                <line x1="14" y1="16" x2="8" y2="18" />
              </svg>
              <span>
                <strong className="font-extrabold text-[#1E2548]">현재</strong> 개발 중인 서비스입니다.
              </span>
            </div>
            <div className="font-medium text-[#4A5072] mt-0.5">
              <strong className="font-extrabold text-[#1E2548]">여러분</strong>의 솔직한 의견이 필요해요!
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
