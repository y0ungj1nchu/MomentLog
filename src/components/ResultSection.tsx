import React from 'react';
import { mbtiDataMap } from '../data/mbtiData';

interface ResultSectionProps {
  mbti?: string;
}

export const ResultSection: React.FC<ResultSectionProps> = ({ mbti = 'ENFP' }) => {
  const normalizedMbti = mbti.toUpperCase();
  const data = mbtiDataMap[normalizedMbti] || mbtiDataMap['ENFP'];

  return (
    <section id="result" className="pt-8 pb-14 md:pt-14 md:pb-20 bg-[#F7F9FC] relative overflow-hidden">
      <div className="max-w-2xl mx-auto px-3.5 min-[380px]:px-4 sm:px-6 relative z-10">
        <div className="bg-white rounded-3xl sm:rounded-[2rem] p-5 min-[380px]:p-6 sm:p-10 md:p-12 shadow-[0_12px_36px_rgba(27,50,107,0.06)] border border-slate-200/80 flex flex-col items-center text-center">

          {/* 상단 리포트 라벨 */}
          <span className="text-[11px] sm:text-xs font-bold tracking-[0.18em] text-[#5B7BF7] uppercase mb-4">
            BLUEBIRD SYNDROME REPORT
          </span>

          {/* 미니멀 파랑새 엠블럼 그래픽 (불필요한 이모지 및 복잡한 다리 제거, 정제된 심볼화) */}
          <div className="relative w-28 h-28 min-[380px]:w-32 min-[380px]:h-32 sm:w-36 sm:h-36 rounded-full bg-[#F3F6FF] border border-[#E2E8F8] flex items-center justify-center mb-5 shadow-inner">
            <div className="w-20 h-20 min-[380px]:w-24 min-[380px]:h-24 sm:w-28 sm:h-28 animate-float">
              <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="birdBodyClean" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7DA0FA" />
                    <stop offset="100%" stopColor="#4B6BFB" />
                  </linearGradient>
                  <linearGradient id="birdWingClean" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2A488C" />
                    <stop offset="100%" stopColor="#1B326B" />
                  </linearGradient>
                </defs>

                {/* 꼬리깃 */}
                <path d="M 38 112 C 18 106, 16 122, 30 126 Z" fill="#2A488C" />
                <path d="M 42 124 C 22 130, 26 144, 46 136 Z" fill="#1B326B" />

                {/* 매끄러운 파랑새 몸통 */}
                <path
                  d="M 112 28 C 156 28, 174 62, 174 96 C 174 138, 138 160, 102 160 C 66 160, 40 138, 48 104 C 56 70, 76 28, 112 28 Z"
                  fill="url(#birdBodyClean)"
                />

                {/* 부리 */}
                <path d="M 168 58 L 188 63 L 170 73 Z" fill="#F59E0B" stroke="#D97706" strokeWidth="1" strokeLinejoin="round" />

                {/* 눈동자 */}
                <circle cx="144" cy="62" r="5" fill="#1E293B" />
                <circle cx="145.5" cy="60.5" r="1.6" fill="#FFFFFF" />

                {/* 날개 */}
                <path
                  d="M 122 82 C 140 116, 122 138, 86 138 C 60 138, 56 116, 78 94 C 94 78, 112 74, 122 82 Z"
                  fill="url(#birdWingClean)"
                />

                {/* 날개 라인 디테일 */}
                <path d="M 84 108 C 102 100, 112 96, 120 96" stroke="#93B4FD" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.85" />
                <path d="M 78 118 C 94 110, 106 106, 114 106" stroke="#93B4FD" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.85" />
              </svg>
            </div>
          </div>

          {/* MBTI 코드 & 유형 타이틀 */}
          <div className="flex flex-col items-center mb-7 w-full">
            <h1 className="text-4xl min-[380px]:text-5xl sm:text-6xl font-black tracking-tight text-[#1B326B] mb-1.5">
              {data.mbti}
            </h1>

            {/* 유형 별칭 */}
            <div className="text-lg min-[380px]:text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-3">
              {data.nickname}
            </div>

            {/* 당신의 파랑새 정의 배지 */}
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F3F6FF] border border-[#DCE5FC] text-slate-700 text-xs min-[380px]:text-sm sm:text-base font-medium mb-3.5">
              <span>당신의 파랑새는</span>
              <strong className="text-[#1B326B] font-extrabold">{data.bluebird}</strong>
              <span>입니다</span>
            </div>

            {/* 내면의 독백 */}
            <p className="text-slate-500 font-medium text-sm sm:text-base break-keep max-w-md px-2 leading-relaxed">
              {data.quote}
            </p>
          </div>

          {/* 구분선 */}
          <div className="w-full h-px bg-slate-100 mb-6" />

          {/* 세로 1열 리포트 카드 4종 (신호등 배경색 및 기본 이모지 제거, 통일된 프로덕트 리포트 스타일) */}
          <div className="w-full space-y-3.5 sm:space-y-4 text-left">

            {/* 카드 1: 이런 모습이 자주 보여요 */}
            <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-2xl p-4 min-[380px]:p-5 sm:p-6">
              <div className="flex items-center gap-2.5 font-bold text-[#1E293B] text-sm sm:text-base md:text-lg mb-3">
                <span className="w-7 h-7 rounded-lg bg-[#EBF0FF] text-[#5B7BF7] flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                  </svg>
                </span>
                <span>이런 모습이 자주 보여요</span>
              </div>
              <ul className="space-y-2.5">
                {data.traits.map((trait, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-slate-700 text-xs sm:text-sm md:text-[15px] leading-relaxed">
                    <span className="mt-1 flex-shrink-0 w-4 h-4 rounded-full bg-[#1B326B]/10 text-[#1B326B] flex items-center justify-center">
                      <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </span>
                    <span className="font-medium text-slate-700 break-keep leading-relaxed">{trait}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 카드 2: 파랑새 위험신호 */}
            <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-2xl p-4 min-[380px]:p-5 sm:p-6">
              <div className="flex items-center gap-2.5 font-bold text-[#1E293B] text-sm sm:text-base md:text-lg mb-2">
                <span className="w-7 h-7 rounded-lg bg-slate-200/70 text-[#1B326B] flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                  </svg>
                </span>
                <span>파랑새 위험신호</span>
              </div>
              <p className="text-slate-600 font-medium text-xs sm:text-sm md:text-[15px] leading-relaxed break-keep pl-0.5">
                {data.warning}
              </p>
            </div>

            {/* 카드 3: 필요한 처방 */}
            <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-2xl p-4 min-[380px]:p-5 sm:p-6">
              <div className="flex items-center gap-2.5 font-bold text-[#1E293B] text-sm sm:text-base md:text-lg mb-2">
                <span className="w-7 h-7 rounded-lg bg-[#EBF0FF] text-[#5B7BF7] flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <span>필요한 처방</span>
              </div>
              <p className="text-slate-700 font-semibold text-xs sm:text-sm md:text-[15px] leading-relaxed break-keep pl-0.5">
                {data.prescription}
              </p>
            </div>

            {/* 카드 4: 마음 처방 한마디 */}
            <div className="bg-[#F3F6FF] border border-[#DCE5FC] rounded-2xl p-4 min-[380px]:p-5 sm:p-6">
              <div className="flex items-center gap-2.5 font-bold text-[#1B326B] text-sm sm:text-base md:text-lg mb-2">
                <span className="w-7 h-7 rounded-lg bg-[#1B326B] text-white flex items-center justify-center flex-shrink-0">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                  </svg>
                </span>
                <span>마음 처방 한마디</span>
              </div>
              <p className="text-[#1B326B] font-semibold text-xs sm:text-sm md:text-[15px] leading-relaxed break-keep pl-0.5">
                {data.comment}
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
