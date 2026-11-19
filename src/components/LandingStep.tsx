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
    setTimeout(() => {
      if (onStart) {
        onStart();
      } else if (onSelectMood) {
        onSelectMood({ id: 'A', name: '시작' });
      }
    }, 220);
  };

  return (
    <section className="h-[100dvh] max-h-[100dvh] w-full flex flex-col justify-center items-center bg-gradient-to-b from-[#F5F3FF] via-[#FBF9FF] to-[#FFF2F8] sm:bg-[#EEF0FA] p-0 sm:p-4 fade-enter overflow-hidden relative select-none">
      {/* 배경 오로라 파스텔 광원 블러 */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-gradient-to-br from-[#6A88F7]/30 via-[#B284F8]/30 to-[#F472B6]/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#60A5FA]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#F472B6]/20 rounded-full blur-3xl pointer-events-none" />

      {/* 모바일에서는 3중 액자 테두리 없이 풀스크린 네이티브 앱처럼, 데스크톱에서는 깔끔한 모바일 쇼케이스 프레임으로 동작 */}
      <div className="relative h-full sm:h-[94dvh] sm:max-h-[860px] w-full max-w-[440px] sm:rounded-[2.6rem] px-5 py-5 sm:px-7 sm:py-7 sm:shadow-[0_24px_60px_rgba(109,77,255,0.14)] sm:border-[3px] sm:border-white sm:bg-gradient-to-b sm:from-[#FAF8FF] sm:via-[#FDFBFF] sm:to-[#FFF4FA] flex flex-col justify-between overflow-hidden select-none z-10">

        {/* 1. 상단 브랜드 헤더 (실제 공식 로고 에셋 + 날렵한 타이포그래피) */}
        <div className="flex flex-col items-center text-center pt-1 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-purple-100/90 shadow-[0_4px_14px_rgba(139,92,246,0.08)] mb-2">
            <img
              src="/logo.png"
              alt="모먼트로그 심볼"
              className="w-5 h-5 rounded-md object-contain"
            />
            <span className="text-[12px] font-extrabold text-[#263056] tracking-tight">모먼트로그</span>
            <span className="w-1 h-1 rounded-full bg-purple-300" />
            <span className="text-[11px] font-bold text-[#7C5DFA]">심리 성향 테스트</span>
          </div>

          <p className="text-[12px] sm:text-[13px] font-semibold text-[#6E6A94] tracking-tight">
            순간을 기록하고, 나를 이해하는 시간
          </p>
        </div>

        {/* 2. 메인 헤드라인 카피 (강렬한 시선 집중 타이포그래피) */}
        <div className="text-center my-1 relative z-10 flex flex-col items-center">
          <h2 className="landing-headline-sub text-[21px] min-[380px]:text-[23px] sm:text-[26px] font-extrabold text-[#1E2548] tracking-[-0.03em] leading-snug">
            나도 몰랐던 내 마음,
          </h2>

          <div className="relative inline-flex items-baseline gap-1.5 mt-0.5">
            <h1 className="landing-headline-main text-[32px] min-[380px]:text-[36px] sm:text-[40px] font-black tracking-[-0.035em] leading-tight">
              <span className="bg-gradient-to-b from-[#4F6EF7] to-[#7C5DFA] bg-clip-text text-transparent">AI</span>
              <span className="text-[#1E2548]">는 </span>
              <span className="relative inline-block bg-gradient-to-r from-[#8B5CF6] via-[#C056F2] to-[#EC4899] bg-clip-text text-transparent">
                알아볼까?
                <svg
                  className="w-full h-2.5 sm:h-3 -mt-0.5 overflow-visible"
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

        {/* 3. 중앙 비주얼: 어색한 프로그래머 아트 대신 '실제 공식 그래픽(/app_icon.png) + 입체 글래스모피즘 감정 위젯 + 6종 플로팅 캡슐' */}
        <div className="landing-widget-wrap relative w-full flex-1 flex items-center justify-center my-1 min-h-0">
          <div className="relative w-[220px] min-[380px]:w-[238px] sm:w-[256px] h-[275px] min-[380px]:h-[300px] sm:h-[325px] flex items-center justify-center">

            {/* 뒤쪽 화사한 오로라 후광 */}
            <div className="absolute -inset-5 bg-gradient-to-tr from-[#5575F5]/25 via-[#A855F7]/25 to-[#EC4899]/25 rounded-[2.8rem] blur-2xl pointer-events-none" />

            {/* 중앙 글래스모피즘 앱 위젯 카드 (단일 프레임으로 깔끔하고 세련된 깊이감) */}
            <div className="w-full h-full rounded-[2.2rem] bg-white/90 backdrop-blur-xl border-2 border-white shadow-[0_20px_50px_rgba(124,77,255,0.16)] p-4 sm:p-5 flex flex-col items-center justify-between relative z-10 overflow-hidden">
              
              {/* 위젯 상단 LIVE 상태 바 */}
              <div className="w-full flex items-center justify-between px-1">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#8B5CF6] animate-pulse" />
                  <span className="text-[10px] font-extrabold text-[#6D55CE] tracking-wider uppercase">
                    MOMENT AI LOG
                  </span>
                </div>
                <span className="text-[10px] font-bold text-[#9AA0BC] bg-[#F4F5FB] px-2 py-0.5 rounded-full">
                  파랑새 진단
                </span>
              </div>

              {/* 중앙 공식 브랜드 아트워크 (/app_icon.png 실제 디자이너 그래픽 활용) */}
              <div className="relative my-auto flex flex-col items-center">
                <div className="w-28 h-28 min-[380px]:w-32 min-[380px]:h-32 sm:w-36 sm:h-36 rounded-3xl bg-gradient-to-b from-[#FAF8FF] to-white shadow-[0_10px_25px_rgba(139,92,246,0.12)] border border-purple-100/80 p-2.5 flex items-center justify-center animate-float">
                  <img
                    src="/app_icon.png"
                    alt="모먼트로그 공식 심볼"
                    className="w-full h-full object-contain select-none pointer-events-none"
                  />
                </div>
              </div>

              {/* 위젯 하단 따뜻한 공감 메시지 & 미니 스펙트럼 바 */}
              <div className="w-full bg-gradient-to-r from-[#F5F3FF] via-[#F3F6FF] to-[#FDF2F8] rounded-2xl p-2.5 sm:p-3 border border-purple-100/80 text-center">
                <p className="text-[12px] sm:text-[13px] font-extrabold text-[#263056] leading-snug">
                  “오늘도 수고했어요 :)”
                </p>
                <p className="text-[10.5px] sm:text-[11px] font-semibold text-[#6E6A94] mt-0.5">
                  내 마음속 파랑새는 어디에 있을까?
                </p>
                <div className="w-full h-1.5 bg-white rounded-full overflow-hidden mt-2 p-0.5">
                  <div className="w-3/4 h-full rounded-full gradient-bg" />
                </div>
              </div>
            </div>

            {/* 좌측 3대 감정 플로팅 캡슐 (손그림 라인 SVG 아이콘 + 캔디 파스텔 칩) */}
            <div className="absolute left-0 -translate-x-[38%] top-[8%] z-20 pointer-events-none">
              <div className="anim-capsule-1 pointer-events-auto">
                <div className="-rotate-[3deg] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-[0_8px_20px_rgba(139,92,246,0.15)] border border-purple-100 text-[#4C3D82] text-[11px] sm:text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap">
                  <span>행복한</span>
                  <svg className="w-4 h-4 text-[#7C5DFA] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="9" cy="10" r="1" fill="currentColor" />
                    <circle cx="15" cy="10" r="1" fill="currentColor" />
                    <path d="M 8.5 14.5 C 9.8 16.2 14.2 16.2 15.5 14.5" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="absolute left-0 -translate-x-[44%] top-[41%] z-20 pointer-events-none">
              <div className="anim-capsule-2 pointer-events-auto">
                <div className="-rotate-[2deg] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-[0_8px_20px_rgba(85,117,245,0.15)] border border-blue-100 text-[#3B5284] text-[11px] sm:text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap">
                  <span>지친...</span>
                  <svg className="w-4 h-4 text-[#5575F5] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M 8 10.5 C 8.8 11.3 10 11.3 10.5 10.5" />
                    <path d="M 13.5 10.5 C 14.3 11.3 15.5 11.3 16 10.5" />
                    <path d="M 9.5 15.5 C 10.8 14.6 13.2 14.6 14.5 15.5" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="absolute left-0 -translate-x-[34%] top-[73%] z-20 pointer-events-none">
              <div className="anim-capsule-3 pointer-events-auto">
                <div className="-rotate-[4deg] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-[0_8px_20px_rgba(236,100,168,0.16)] border border-pink-100 text-[#883D68] text-[11px] sm:text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap">
                  <span>설레는</span>
                  <svg className="w-4 h-4 text-[#EC4899] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 20.5c-.4 0-.8-.1-1.1-.4C6.4 16.3 3 13.1 3 9.2 3 6.3 5.3 4 8.2 4c1.6 0 3.1.8 3.8 2 .7-1.2 2.2-2 3.8-2C18.7 4 21 6.3 21 9.2c0 3.9-3.4 7.1-7.9 10.9-.3.3-.7.4-1.1.4z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 우측 3대 감정 플로팅 캡슐 */}
            <div className="absolute right-0 translate-x-[38%] top-[12%] z-20 pointer-events-none">
              <div className="anim-capsule-4 pointer-events-auto">
                <div className="rotate-[3deg] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-[0_8px_20px_rgba(99,102,241,0.15)] border border-indigo-100 text-[#43487E] text-[11px] sm:text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap">
                  <span>복잡한</span>
                  <svg className="w-4 h-4 text-[#6366F1] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
                    <path d="M12 5C7 5 5 9 8 13c3 4 10 2 9-3s-8-6-10-1 3 10 8 8 6-7 2-10-8 1-6 6 6 5 8 1" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="absolute right-0 translate-x-[42%] top-[43%] z-20 pointer-events-none">
              <div className="anim-capsule-5 pointer-events-auto">
                <div className="-rotate-[3deg] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-[0_8px_20px_rgba(16,185,129,0.15)] border border-emerald-100 text-[#2E6B58] text-[11px] sm:text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap">
                  <span>괜찮은 것 같아</span>
                  <svg className="w-4 h-4 text-[#10B981] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 4C10 4 5 9 5 16c0 1.1.9 2 2 2 7 0 12-5 12-12 0-1.1-.9-2-2-2z" />
                    <path d="M5 19L15 9" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="absolute right-0 translate-x-[36%] top-[74%] z-20 pointer-events-none">
              <div className="anim-capsule-6 pointer-events-auto">
                <div className="rotate-[2deg] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-[0_8px_20px_rgba(106,133,241,0.15)] border border-blue-100 text-[#485585] text-[11px] sm:text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap">
                  <span>조금 불안해</span>
                  <svg className="w-4 h-4 text-[#6A85F1] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.5 19H7a5 5 0 0 1-.7-9.95A6.5 6.5 0 0 1 19 10.5a4.5 4.5 0 0 1-1.5 8.5z" />
                  </svg>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 4. 하단 CTA 액션 영역 (하단 회색 홈 바 완전 제거, 30초 소요 배지 및 Shimmer 버튼) */}
        <div className="w-full flex flex-col items-center pt-1 relative z-20">
          <div className="text-center mb-2 text-[12px] sm:text-[13px] font-bold text-[#5A5482] tracking-tight flex items-center justify-center gap-1.5 select-none">
            <span>지금 여기서 잠깐 나를 돌아보는 시간</span>
            <span className="px-2 py-0.5 rounded-full bg-purple-100/80 text-[#7C3AED] text-[11px] font-extrabold">
              30초 완성
            </span>
          </div>

          <button
            type="button"
            onClick={handleStart}
            aria-label="지금, 내 마음 확인하기 시작"
            className={`landing-btn relative overflow-hidden w-full max-w-[370px] py-4 px-6 rounded-2xl bg-gradient-to-r from-[#4F6EF7] via-[#8B5CF6] to-[#EC4899] text-white font-extrabold text-[16px] sm:text-[17px] shadow-[0_14px_30px_rgba(139,92,246,0.36)] hover:shadow-[0_16px_36px_rgba(139,92,246,0.48)] active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2 group ${
              isPressed ? 'scale-95 ring-4 ring-[#8B5CF6]/40' : ''
            }`}
          >
            <span className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none btn-shimmer-effect" />
            <span className="relative z-10">지금, 내 마음 확인하기</span>
            <svg className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
            </svg>
          </button>

          <div className="text-center mt-2.5 text-[11px] sm:text-xs text-[#5A607F] leading-snug">
            <span>
              <strong className="font-extrabold text-[#1E2548]">현재 개발 중인 서비스</strong>입니다 · 여러분의 솔직한 의견이 필요해요!
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
