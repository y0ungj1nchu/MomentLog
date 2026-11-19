import React from 'react';
import { mbtiDataMap } from '../data/mbtiData';

interface ResultSectionProps {
  mbti?: string;
}

export const ResultSection: React.FC<ResultSectionProps> = ({ mbti = 'ENFP' }) => {
  const normalizedMbti = mbti.toUpperCase();
  const data = mbtiDataMap[normalizedMbti] || mbtiDataMap['ENFP'];

  return (
    <section id="result" className="pt-10 pb-16 md:pt-16 md:pb-24 bg-[#F5F6FE] relative overflow-hidden">
      {/* 배경 화사한 오로라 광원 블러 */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-b from-[#6A88F7]/35 via-[#C084FC]/30 to-[#F472B6]/25 rounded-full blur-3xl -translate-y-1/3 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-t from-[#60A5FA]/30 via-[#A78BFA]/25 to-transparent rounded-full blur-3xl translate-y-1/4 -translate-x-1/4 pointer-events-none" />

      <div className="max-w-2xl mx-auto px-3.5 min-[380px]:px-4 sm:px-6 relative z-10">
        <div className="bg-white/95 backdrop-blur-xl rounded-[2.2rem] sm:rounded-[2.8rem] p-5 min-[380px]:p-6 sm:p-10 md:p-12 shadow-[0_24px_60px_rgba(124,77,255,0.12)] border-2 border-white flex flex-col items-center text-center relative overflow-hidden">

          {/* 카드 상단 은은한 파스텔 후광 */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-48 bg-gradient-to-b from-[#C084FC]/20 via-[#60A5FA]/10 to-transparent rounded-full blur-2xl pointer-events-none" />

          {/* 상단 리포트 캡슐 배지 (커스텀 벡터 별빛 아이콘) */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#EEF2FF] via-[#F5F0FF] to-[#FDF2F8] border border-[#E2D9FF] text-[#6D55CE] text-[11px] sm:text-xs font-extrabold tracking-wide mb-4 shadow-2xs">
            <svg className="w-3.5 h-3.5 text-[#EC64A8]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C12 8 16 12 24 12C16 12 12 16 12 24C12 16 8 12 0 12C8 12 12 8 12 0Z" />
            </svg>
            <span>나만의 파랑새 유형 리포트</span>
          </div>

          {/* 파랑새 엠블럼 그래픽 & 커스텀 벡터 별빛 입자 (시스템 이모지 없이 화려한 일러스트 연출) */}
          <div className="relative w-36 h-36 min-[380px]:w-40 min-[380px]:h-40 sm:w-44 sm:h-44 mb-4 flex items-center justify-center">
            {/* 후광 링 */}
            <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-[#E0E7FF] via-[#F3E8FF] to-[#FCE7F3] border-2 border-white shadow-inner" />

            {/* 커스텀 벡터 반짝임 별빛 3종 */}
            <svg className="absolute top-2 left-4 w-5 h-5 text-[#8B5CF6] sparkle-1 pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C12 8 16 12 24 12C16 12 12 16 12 24C12 16 8 12 0 12C8 12 12 8 12 0Z" />
            </svg>
            <svg className="absolute top-4 right-3 w-4 h-4 text-[#EC4899] sparkle-2 pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C12 8 16 12 24 12C16 12 12 16 12 24C12 16 8 12 0 12C8 12 12 8 12 0Z" />
            </svg>
            <svg className="absolute bottom-4 left-6 w-3.5 h-3.5 text-[#3B82F6] sparkle-3 pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C12 8 16 12 24 12C16 12 12 16 12 24C12 16 8 12 0 12C8 12 12 8 12 0Z" />
            </svg>

            {/* 입체 파랑새 SVG */}
            <div className="relative w-28 h-28 min-[380px]:w-32 min-[380px]:h-32 sm:w-36 sm:h-36 animate-float">
              <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md overflow-visible">
                <defs>
                  <linearGradient id="birdBodyVivid" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8FD3F4" />
                    <stop offset="55%" stopColor="#6A85F1" />
                    <stop offset="100%" stopColor="#7C5DFA" />
                  </linearGradient>
                  <linearGradient id="birdWingVivid" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3B6EF6" />
                    <stop offset="100%" stopColor="#1E3A8A" />
                  </linearGradient>
                </defs>

                {/* 꼬리깃 */}
                <path d="M 38 112 C 18 106, 16 122, 30 126 Z" fill="#3B6EF6" />
                <path d="M 42 124 C 22 130, 26 144, 46 136 Z" fill="#1E3A8A" />

                {/* 매끄러운 파랑새 몸통 */}
                <path
                  d="M 112 28 C 156 28, 174 62, 174 96 C 174 138, 138 160, 102 160 C 66 160, 40 138, 48 104 C 56 70, 76 28, 112 28 Z"
                  fill="url(#birdBodyVivid)"
                />

                {/* 부리 */}
                <path d="M 168 58 L 188 63 L 170 73 Z" fill="#FB923C" stroke="#EA580C" strokeWidth="1.2" strokeLinejoin="round" />

                {/* 눈동자 */}
                <circle cx="144" cy="62" r="5.5" fill="#1E293B" />
                <circle cx="145.8" cy="60.2" r="1.8" fill="#FFFFFF" />

                {/* 발그레한 볼터치 */}
                <circle cx="140" cy="76" r="7.5" fill="#F472B6" opacity="0.6" />

                {/* 날개 */}
                <path
                  d="M 122 82 C 140 116, 122 138, 86 138 C 60 138, 56 116, 78 94 C 94 78, 112 74, 122 82 Z"
                  fill="url(#birdWingVivid)"
                />

                {/* 날개 라인 디테일 */}
                <path d="M 84 108 C 102 100, 112 96, 120 96" stroke="#BAE6FD" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.9" />
                <path d="M 78 118 C 94 110, 106 106, 114 106" stroke="#BAE6FD" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.9" />
              </svg>
            </div>
          </div>

          {/* MBTI 코드 초대형 그라데이션 하이라이트 */}
          <div className="flex flex-col items-center mb-7 w-full relative z-10">
            <h1 className="text-5xl min-[380px]:text-6xl sm:text-7xl font-black tracking-tight bg-gradient-to-r from-[#5575F5] via-[#936DF7] to-[#EC64A8] bg-clip-text text-transparent drop-shadow-2xs mb-1.5">
              {data.mbti}
            </h1>

            {/* 유형 별칭 */}
            <div className="text-lg min-[380px]:text-xl sm:text-2xl md:text-3xl font-extrabold text-[#1E2548] tracking-tight mb-3">
              {data.nickname}
            </div>

            {/* 당신의 파랑새 정의 배지 */}
            <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-gradient-to-r from-[#EEF2FF] via-[#F5F0FF] to-[#FDF2F8] border border-[#DDD6FE] text-gray-800 text-xs min-[380px]:text-sm sm:text-base font-semibold mb-3.5 shadow-2xs">
              <span>당신의 파랑새는</span>
              <strong className="bg-gradient-to-r from-[#5575F5] to-[#936DF7] bg-clip-text text-transparent font-black">
                {data.bluebird}
              </strong>
              <span>입니다</span>
            </div>

            {/* 내면의 독백 */}
            <p className="text-[#5A607F] italic font-semibold text-sm sm:text-base md:text-lg break-keep max-w-md px-2 leading-relaxed">
              {data.quote}
            </p>
          </div>

          {/* 세로 1열 리포트 카드 4종 (블루·코랄·민트·라벤더 파스텔-비비드 컬러감 + 세련된 커스텀 SVG 아이콘) */}
          <div className="w-full space-y-3.5 sm:space-y-4 text-left relative z-10">

            {/* 카드 1 (블루-인디고): 이런 모습이 자주 보여요 */}
            <div className="bg-gradient-to-br from-[#EEF4FF] via-[#F4F6FF] to-[#F6F2FF] border border-[#C7D7FE] rounded-2xl p-4 min-[380px]:p-5 sm:p-6 shadow-xs">
              <div className="flex items-center gap-2.5 font-extrabold text-[#1E293B] text-sm sm:text-base md:text-lg mb-3">
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-[#5575F5] to-[#7C68F7] text-white flex items-center justify-center shadow-sm flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                  </svg>
                </span>
                <span className="text-[#1E2A5E]">이런 모습이 자주 보여요</span>
              </div>
              <ul className="space-y-2.5">
                {data.traits.map((trait, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-gray-700 text-xs sm:text-sm md:text-[15px] leading-relaxed">
                    <span className="mt-1 flex-shrink-0 w-4 h-4 rounded-full bg-[#5575F5]/15 text-[#5575F5] flex items-center justify-center">
                      <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </span>
                    <span className="font-semibold text-[#2A3356] break-keep leading-relaxed">{trait}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 카드 2 (코랄-앰버): 파랑새 위험신호 */}
            <div className="bg-gradient-to-br from-[#FFF2F2] via-[#FFF6F0] to-[#FFF9EB] border border-[#FECDD3] rounded-2xl p-4 min-[380px]:p-5 sm:p-6 shadow-xs">
              <div className="flex items-center gap-2.5 font-extrabold text-[#881337] text-sm sm:text-base md:text-lg mb-2">
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-[#F43F5E] to-[#FB923C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                  </svg>
                </span>
                <span>파랑새 위험신호</span>
              </div>
              <p className="text-[#6B2137] font-semibold text-xs sm:text-sm md:text-[15px] leading-relaxed break-keep pl-0.5">
                {data.warning}
              </p>
            </div>

            {/* 카드 3 (민트-에메랄드): 필요한 처방 */}
            <div className="bg-gradient-to-br from-[#ECFDF5] via-[#F0FDF9] to-[#F0F9FF] border border-[#A7F3D0] rounded-2xl p-4 min-[380px]:p-5 sm:p-6 shadow-xs">
              <div className="flex items-center gap-2.5 font-extrabold text-[#065F46] text-sm sm:text-base md:text-lg mb-2">
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-[#10B981] to-[#0EA5E9] text-white flex items-center justify-center shadow-sm flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <span>필요한 처방</span>
              </div>
              <p className="text-[#064E3B] font-semibold text-xs sm:text-sm md:text-[15px] leading-relaxed break-keep pl-0.5">
                {data.prescription}
              </p>
            </div>

            {/* 카드 4 (라벤더-바이올렛-핑크): 마음 처방 한마디 */}
            <div className="bg-gradient-to-r from-[#F3E8FF]/90 via-[#EEF2FF]/90 to-[#FCE7F3]/90 border border-[#DDD6FE] rounded-2xl p-4 min-[380px]:p-5 sm:p-6 shadow-xs">
              <div className="flex items-center gap-2.5 font-extrabold text-[#4C1D95] text-sm sm:text-base md:text-lg mb-2">
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#EC4899] text-white flex items-center justify-center shadow-sm flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                  </svg>
                </span>
                <span>마음 처방 한마디</span>
              </div>
              <p className="text-[#3B1D74] font-bold text-xs sm:text-sm md:text-[15px] leading-relaxed break-keep pl-0.5">
                {data.comment}
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
