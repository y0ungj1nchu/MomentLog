import React from 'react';

export const BluebirdInfoSection: React.FC = () => {
  return (
    <section id="bluebird-info" className="py-14 md:py-20 bg-white relative border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-3.5 min-[380px]:px-4 sm:px-6 relative z-10">
        
        {/* 섹션 헤더 */}
        <div className="text-center mb-10 sm:mb-14">
          <span className="inline-block text-[11px] sm:text-xs font-bold tracking-[0.18em] text-[#5B7BF7] uppercase mb-2.5">
            PSYCHOLOGY INSIGHT · 심리학 백과
          </span>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1E293B] tracking-tight leading-tight break-keep">
            <span className="text-[#1B326B]">파랑새 증후군</span>이란?
          </h2>
          
          <div className="max-w-2xl mx-auto mt-3.5 space-y-1.5">
            <p className="text-slate-800 text-sm sm:text-base md:text-lg leading-relaxed break-keep font-semibold">
              “지금 여기가 아니라, 어딘가에 내 진짜 삶이 따로 있을 거야”
            </p>
            <p className="text-slate-500 text-xs sm:text-sm md:text-base leading-relaxed break-keep font-medium">
              현재의 환경에 만족하지 못하고, 막연한 행복과 완벽한 이상만을 끝없이 좇는 심리 상태를 의미합니다.
            </p>
          </div>
        </div>

        {/* 3대 핵심 설명 카드 (모바일 1열, 데스크톱 3열) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          
          {/* 카드 1: 동화 파랑새의 유래 */}
          <div className="bg-[#F8FAFC] p-6 sm:p-7 rounded-2xl border border-slate-200/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-9 h-9 rounded-xl bg-[#EBF0FF] text-[#5B7BF7] flex items-center justify-center">
                  <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                  </svg>
                </div>
                <span className="text-xs font-extrabold text-slate-300 tracking-wider">01</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#1E293B] mb-2.5 break-keep">
                동화 『파랑새』의 역설
              </h3>
              <div className="text-slate-600 text-xs sm:text-sm leading-relaxed break-keep space-y-1.5 text-left">
                <p>
                  동화 속 남매는 행복을 주는 파랑새를 찾아 온 세상을 헤맵니다.
                </p>
                <p className="text-slate-500">
                  하지만 결국 파랑새를 찾은 곳은 머나먼 이상향이 아닌 자신들의 '작은 새장 속'이었습니다.
                </p>
              </div>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-200/70 text-[11px] sm:text-xs font-bold text-[#1B326B]">
              #행복은_가까이에
            </div>
          </div>

          {/* 카드 2: 현대인이 겪는 모습 */}
          <div className="bg-[#F8FAFC] p-6 sm:p-7 rounded-2xl border border-slate-200/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-9 h-9 rounded-xl bg-[#EBF0FF] text-[#5B7BF7] flex items-center justify-center">
                  <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                  </svg>
                </div>
                <span className="text-xs font-extrabold text-slate-300 tracking-wider">02</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#1E293B] mb-2.5 break-keep">
                끝없는 가능성 탐색
              </h3>
              <div className="text-slate-600 text-xs sm:text-sm leading-relaxed break-keep space-y-1.5 text-left">
                <p>
                  새로운 일이나 사람을 만나면 금방 설레지만, 일상이 반복되면 “이건 내 진짜 모습이 아닌데…”라며 망설이게 됩니다.
                </p>
                <p className="text-slate-500">
                  현재에 깊이 머물지 못하고 언제나 또 다른 기회로 시선을 돌리는 상태입니다.
                </p>
              </div>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-200/70 text-[11px] sm:text-xs font-bold text-[#1B326B]">
              #완벽한_선택은_없다
            </div>
          </div>

          {/* 카드 3: 왜 일어날까? */}
          <div className="bg-[#F8FAFC] p-6 sm:p-7 rounded-2xl border border-slate-200/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-9 h-9 rounded-xl bg-[#EBF0FF] text-[#5B7BF7] flex items-center justify-center">
                  <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                  </svg>
                </div>
                <span className="text-xs font-extrabold text-slate-300 tracking-wider">03</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#1E293B] mb-2.5 break-keep">
                현실과 이상의 간극
              </h3>
              <div className="text-slate-600 text-xs sm:text-sm leading-relaxed break-keep space-y-1.5 text-left">
                <p>
                  더 성장하고 싶은 마음은 자연스럽지만, 작은 불편함을 견디기보다 ‘완벽한 다음 선택’으로 도피하려 할 때 파랑새 증후군이 깊어집니다.
                </p>
                <p className="text-slate-500">
                  진짜 성장은 지금 딛고 있는 현실을 통과할 때 시작됩니다.
                </p>
              </div>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-200/70 text-[11px] sm:text-xs font-bold text-[#1B326B]">
              #성장은_불편함을_통과한다
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
