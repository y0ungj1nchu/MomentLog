import React from 'react';
import { mbtiDataMap } from '../data/mbtiData';

interface ResultSectionProps {
  mbti?: string;
}

export const ResultSection: React.FC<ResultSectionProps> = ({ mbti = 'ENFP' }) => {
  const normalizedMbti = mbti.toUpperCase();
  const data = mbtiDataMap[normalizedMbti] || mbtiDataMap['ENFP'];
  const compactTag = data.bluebird.replace(/\s+/g, '');

  return (
    <section id="result" className="pt-8 pb-16 md:pt-14 md:pb-24 bg-[#F5F6FE] relative overflow-hidden">
      {/* 배경 화사한 오로라 광원 블러 */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-b from-[#6A88F7]/30 via-[#C084FC]/25 to-[#F472B6]/20 rounded-full blur-3xl -translate-y-1/3 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-t from-[#60A5FA]/25 via-[#A78BFA]/20 to-transparent rounded-full blur-3xl translate-y-1/4 -translate-x-1/4 pointer-events-none" />

      {/* 모바일에서 이중 카드 패딩(박스 안의 박스)을 제거하여 가로 폭을 시원하게 확보 */}
      <div className="max-w-xl mx-auto px-4 sm:px-6 relative z-10 space-y-5">

        {/* 1. 상단 공유/인증샷용 '나만의 파랑새 ID 티켓 카드' (방구석연구소 / 스포티파이 랩드 스타일) */}
        <div className="bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(124,77,255,0.13)] border-2 border-white overflow-hidden relative">
          
          {/* 티켓 상단 바 */}
          <div className="bg-gradient-to-r from-[#4F6EF7] via-[#8B5CF6] to-[#EC4899] px-5 py-3 flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="로고" className="w-5 h-5 rounded-md bg-white p-0.5 object-contain" />
              <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.14em] uppercase">
                MOMENTLOG REPORT
              </span>
            </div>
            <span className="text-[11px] font-bold bg-white/20 backdrop-blur-xs px-2.5 py-0.5 rounded-full">
              TYPE · {data.mbti}
            </span>
          </div>

          {/* 티켓 메인 비주얼 & MBTI 타이틀 영역 */}
          <div className="px-5 pt-7 pb-6 sm:px-8 sm:pt-8 sm:pb-7 bg-gradient-to-b from-[#FAF8FF] via-white to-[#FDF9FF] flex flex-col items-center text-center relative">
            
            {/* 커스텀 벡터 별빛 장식 */}
            <svg className="absolute top-6 left-7 w-4 h-4 text-[#8B5CF6] sparkle-1 pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C12 8 16 12 24 12C16 12 12 16 12 24C12 16 8 12 0 12C8 12 12 8 12 0Z" />
            </svg>
            <svg className="absolute top-10 right-7 w-4 h-4 text-[#EC4899] sparkle-2 pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C12 8 16 12 24 12C16 12 12 16 12 24C12 16 8 12 0 12C8 12 12 8 12 0Z" />
            </svg>

            {/* 공식 브랜드 그래픽 & 파랑새 심볼 엠블럼 */}
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-tr from-[#EEF2FF] via-[#F5F0FF] to-[#FDF2F8] border-2 border-white shadow-[0_12px_28px_rgba(139,92,246,0.15)] flex items-center justify-center mb-4 p-3 animate-float">
              <img
                src="/app_icon.png"
                alt="모먼트로그 파랑새 심볼"
                className="w-full h-full object-contain select-none"
              />
            </div>

            {/* MBTI 초대형 타이틀 */}
            <h1 className="text-5xl sm:text-6xl font-black tracking-[-0.04em] bg-gradient-to-r from-[#4F6EF7] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent leading-none mb-2">
              {data.mbti}
            </h1>

            {/* 유형 별칭 */}
            <div className="text-[20px] sm:text-[24px] font-black text-[#1E2548] tracking-[-0.03em] mb-3.5">
              {data.nickname}
            </div>

            {/* 당신의 파랑새 정의 하이라이트 박스 */}
            <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-gradient-to-r from-[#EEF2FF] via-[#F5F0FF] to-[#FDF2F8] border border-[#DDD6FE] text-[#263056] text-[14px] sm:text-[15px] font-bold shadow-2xs">
              <span>당신의 파랑새는</span>
              <strong className="bg-gradient-to-r from-[#4F6EF7] to-[#9333EA] bg-clip-text text-transparent font-black">
                ‘{data.bluebird}’
              </strong>
              <span>입니다</span>
            </div>

            {/* 핵심 키워드 태그 3종 */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 mt-3.5">
              <span className="px-2.5 py-1 rounded-lg bg-[#F3F4F8] text-[#5A607F] text-[11px] sm:text-xs font-bold">
                #{compactTag}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#F3EEFF] text-[#7C3AED] text-[11px] sm:text-xs font-bold">
                #파랑새증후군진단
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#FCE7F3]/70 text-[#DB2777] text-[11px] sm:text-xs font-bold">
                #모먼트로그
              </span>
            </div>
          </div>

          {/* 티켓 절취선 디테일 (좌우 반원 홈 + 점선) */}
          <div className="relative flex items-center justify-between bg-white px-3">
            <div className="w-5 h-5 rounded-full bg-[#F5F6FE] -ml-5 border-r border-purple-100" />
            <div className="w-full border-t-2 border-dashed border-purple-100/90 my-1" />
            <div className="w-5 h-5 rounded-full bg-[#F5F6FE] -mr-5 border-l border-purple-100" />
          </div>

          {/* 티켓 하단 내면의 독백 인용구 */}
          <div className="px-6 py-4 sm:px-8 sm:py-5 bg-[#FAF9FF] text-center">
            <span className="text-[10px] font-extrabold tracking-widest text-[#8B5CF6] uppercase block mb-1">
              INNER VOICE · 내면의 독백
            </span>
            <p className="text-[#263056] font-extrabold text-[15px] sm:text-[17px] break-keep leading-snug">
              {data.quote}
            </p>
          </div>
        </div>

        {/* 2. 상세 리포트 카드 4종 (이중 박스 없이 시원한 풀폭 배치 + 파스텔-비비드 컬러감) */}
        <div className="space-y-3.5 sm:space-y-4 text-left">

          {/* 카드 1 (블루-인디고): 이런 모습이 자주 보여요 */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-[0_10px_30px_rgba(79,110,247,0.07)] border border-[#DCE5FF]">
            <div className="flex items-center gap-3 font-extrabold text-[#1E2548] text-[16px] sm:text-[18px] mb-3.5">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#4F6EF7] to-[#7C5DFA] text-white flex items-center justify-center shadow-xs flex-shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
              </span>
              <span>이런 모습이 자주 보여요</span>
            </div>
            <ul className="space-y-2.5">
              {data.traits.map((trait, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-[14.5px] sm:text-[15.5px] leading-relaxed bg-[#F6F8FF] p-3 rounded-2xl border border-[#EBF0FF]">
                  <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-[#4F6EF7] text-white flex items-center justify-center">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </span>
                  <span className="font-semibold text-[#263056] break-keep leading-snug">{trait}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 카드 2 (코랄-로즈): 파랑새 위험신호 */}
          <div className="bg-gradient-to-br from-white via-[#FFF7F8] to-[#FFF2F4] rounded-3xl p-5 sm:p-6 shadow-[0_10px_30px_rgba(244,63,94,0.06)] border border-[#FECDD3]">
            <div className="flex items-center gap-3 font-extrabold text-[#881337] text-[16px] sm:text-[18px] mb-2.5">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#F43F5E] to-[#FB923C] text-white flex items-center justify-center shadow-xs flex-shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
              </span>
              <span>파랑새 위험신호</span>
            </div>
            <p className="text-[#6B2137] font-semibold text-[14.5px] sm:text-[15.5px] leading-relaxed break-keep">
              {data.warning}
            </p>
          </div>

          {/* 카드 3 (민트-에메랄드): 필요한 처방 */}
          <div className="bg-gradient-to-br from-white via-[#F4FDF9] to-[#ECFDF5] rounded-3xl p-5 sm:p-6 shadow-[0_10px_30px_rgba(16,185,129,0.06)] border border-[#A7F3D0]">
            <div className="flex items-center gap-3 font-extrabold text-[#065F46] text-[16px] sm:text-[18px] mb-2.5">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#10B981] to-[#0EA5E9] text-white flex items-center justify-center shadow-xs flex-shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              <span>필요한 처방</span>
            </div>
            <p className="text-[#064E3B] font-semibold text-[14.5px] sm:text-[15.5px] leading-relaxed break-keep">
              {data.prescription}
            </p>
          </div>

          {/* 카드 4 (라벤더-바이올렛): 마음 처방 한마디 */}
          <div className="bg-gradient-to-r from-[#F3E8FF] via-[#EEF2FF] to-[#FCE7F3] rounded-3xl p-5 sm:p-6 shadow-[0_12px_32px_rgba(139,92,246,0.12)] border-2 border-white">
            <div className="flex items-center gap-3 font-extrabold text-[#4C1D95] text-[16px] sm:text-[18px] mb-2.5">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#EC4899] text-white flex items-center justify-center shadow-xs flex-shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                </svg>
              </span>
              <span>마음 처방 한마디</span>
            </div>
            <p className="text-[#3B1D74] font-extrabold text-[15px] sm:text-[16.5px] leading-relaxed break-keep">
              {data.comment}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
