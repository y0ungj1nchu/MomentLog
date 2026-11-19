import React from 'react';

export const BluebirdInfoSection: React.FC = () => {
  return (
    <section id="bluebird-info" className="py-14 md:py-20 bg-white relative border-t border-purple-50 overflow-hidden">
      {/* 배경 은은한 파스텔 광원 효과 */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-100/35 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/3 pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-purple-100/35 rounded-full blur-3xl translate-x-1/4 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-3.5 min-[380px]:px-4 sm:px-6 relative z-10">
        
        {/* 섹션 헤더 */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#EEF2FF] to-[#F5F0FF] text-[#6D55CE] font-extrabold text-xs sm:text-sm mb-3 border border-[#DDD6FE] shadow-2xs">
            <svg className="w-3.5 h-3.5 text-[#8B5CF6]" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
            </svg>
            <span>심리학 백과</span>
          </div>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight break-keep">
            <span className="gradient-text">파랑새 증후군</span>이란?
          </h2>
          
          <div className="max-w-2xl mx-auto mt-3.5 space-y-1.5">
            <p className="text-gray-800 text-sm sm:text-base md:text-lg leading-relaxed break-keep font-bold">
              “지금 여기가 아니라, 어딘가에 내 진짜 삶이 따로 있을 거야”
            </p>
            <p className="text-gray-500 text-xs sm:text-sm md:text-base leading-relaxed break-keep font-medium">
              현재의 환경에 만족하지 못하고, 막연한 행복과 완벽한 이상만을 끝없이 좇는 심리 상태를 의미합니다.
            </p>
          </div>
        </div>

        {/* 3대 핵심 설명 카드 (블루 · 바이올렛 · 코랄앰버 파스텔-비비드 3색 조화 + 커스텀 SVG 아이콘) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          
          {/* 카드 1 (블루): 동화 파랑새의 유래 */}
          <div className="bg-gradient-to-b from-[#F4F7FF] to-[#FAFBFF] p-6 sm:p-7 rounded-2xl sm:rounded-3xl border border-[#DCE5FF] shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#5575F5] to-[#7C68F7] text-white flex items-center justify-center shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                  </svg>
                </div>
                <span className="text-xs font-black text-[#A5B8FC] tracking-wider">01</span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#1E2548] mb-2.5 break-keep">
                동화 『파랑새』의 역설
              </h3>
              <div className="text-gray-600 text-xs sm:text-sm leading-relaxed break-keep space-y-1.5 text-left">
                <p>
                  동화 속 남매는 행복을 주는 파랑새를 찾아 온 세상을 헤맵니다.
                </p>
                <p className="text-gray-500">
                  하지만 결국 파랑새를 찾은 곳은 머나먼 이상향이 아닌 자신들의 '작은 새장 속'이었습니다.
                </p>
              </div>
            </div>
            <div className="mt-5 pt-3 border-t border-blue-100/80 text-[11px] sm:text-xs font-extrabold text-[#5575F5]">
              #행복은_가까이에
            </div>
          </div>

          {/* 카드 2 (바이올렛): 현대인이 겪는 모습 */}
          <div className="bg-gradient-to-b from-[#F7F3FF] to-[#FCFaff] p-6 sm:p-7 rounded-2xl sm:rounded-3xl border border-[#E9D8FD] shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#C084FC] text-white flex items-center justify-center shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                  </svg>
                </div>
                <span className="text-xs font-black text-[#C4B5FD] tracking-wider">02</span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#1E2548] mb-2.5 break-keep">
                끝없는 가능성 탐색
              </h3>
              <div className="text-gray-600 text-xs sm:text-sm leading-relaxed break-keep space-y-1.5 text-left">
                <p>
                  새로운 일이나 사람을 만나면 금방 설레지만, 일상이 반복되면 “이건 내 진짜 모습이 아닌데…”라며 망설이게 됩니다.
                </p>
                <p className="text-gray-500">
                  현재에 깊이 머물지 못하고 언제나 또 다른 기회로 시선을 돌리는 상태입니다.
                </p>
              </div>
            </div>
            <div className="mt-5 pt-3 border-t border-purple-100/80 text-[11px] sm:text-xs font-extrabold text-[#8B5CF6]">
              #완벽한_선택은_없다
            </div>
          </div>

          {/* 카드 3 (로즈-코랄): 왜 일어날까? */}
          <div className="bg-gradient-to-b from-[#FFF3F8] to-[#FFF9FC] p-6 sm:p-7 rounded-2xl sm:rounded-3xl border border-[#FBCFE8] shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#EC4899] to-[#F472B6] text-white flex items-center justify-center shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                  </svg>
                </div>
                <span className="text-xs font-black text-[#F9A8D4] tracking-wider">03</span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#1E2548] mb-2.5 break-keep">
                현실과 이상의 간극
              </h3>
              <div className="text-gray-600 text-xs sm:text-sm leading-relaxed break-keep space-y-1.5 text-left">
                <p>
                  더 성장하고 싶은 마음은 자연스럽지만, 작은 불편함을 견디기보다 ‘완벽한 다음 선택’으로 도피하려 할 때 파랑새 증후군이 깊어집니다.
                </p>
                <p className="text-gray-500">
                  진짜 성장은 지금 딛고 있는 현실을 통과할 때 시작됩니다.
                </p>
              </div>
            </div>
            <div className="mt-5 pt-3 border-t border-pink-100/80 text-[11px] sm:text-xs font-extrabold text-[#EC4899]">
              #성장은_불편함을_통과한다
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
