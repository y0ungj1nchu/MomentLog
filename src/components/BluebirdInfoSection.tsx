import React from 'react';

export const BluebirdInfoSection: React.FC = () => {
  return (
    <section id="bluebird-info" className="py-10 md:py-14 bg-[#EAF2FF] border-t-2 border-[#191F28]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        {/* 섹션 헤더 (핵심 1줄로 간결하게) */}
        <div className="text-left sm:text-center mb-7 sm:mb-9">
          <span className="inline-block text-[12px] font-extrabold text-[#191F28] bg-[#FFE066] px-3 py-1 rounded-full border-2 border-[#191F28] mb-2.5">
            3컷으로 보는 심리 백과
          </span>

          <h2 className="text-[24px] sm:text-[32px] font-black text-[#191F28] tracking-[-0.035em] leading-tight break-keep">
            파랑새 증후군이란?
          </h2>

          <p className="text-[#4E5968] text-[14px] sm:text-[15.5px] mt-1.5 leading-snug break-keep font-bold">
            “지금 여기가 아니라, 어딘가에 내 진짜 삶이 따로 있을 거야”
          </p>
        </div>

        {/* 3컷 일러스트 + 1줄 핵심 설명 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* 카드 1: 동화 파랑새의 역설 (새장 속 파랑새 일러스트 + 1줄 요약) */}
          <div className="bg-white p-5 rounded-[22px] border-2 border-[#191F28] shadow-[4px_4px_0px_#191F28] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#2558E8] text-white border-2 border-[#191F28] text-[12px] font-black">
                  01
                </span>
                <span className="text-[11.5px] font-extrabold text-[#2558E8]">
                  #행복은_가까이에
                </span>
              </div>

              {/* 1컷 일러스트: 집 안 새장 속의 파랑새 */}
              <div className="w-full h-28 rounded-[16px] bg-[#F4F8FF] border-2 border-[#191F28] mb-3.5 overflow-hidden">
                <img
                  src="/icons/story-birdcage.jpg"
                  alt="동화 파랑새의 역설 일러스트"
                  className="w-full h-full object-cover block select-none"
                />
              </div>

              <h3 className="text-[17px] font-black text-[#191F28] mb-1 break-keep">
                동화 『파랑새』의 역설
              </h3>
              <p className="text-[#333D4B] text-[13.5px] leading-snug break-keep font-semibold">
                온 세상을 헤매며 찾던 행복의 파랑새는 결국 내 방 작은 새장 속에 있었어요.
              </p>
            </div>
          </div>

          {/* 카드 2: 끝없는 가능성 탐색 (갈림길 표지판 일러스트 + 1줄 요약) */}
          <div className="bg-white p-5 rounded-[22px] border-2 border-[#191F28] shadow-[4px_4px_0px_#191F28] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#FFE066] text-[#191F28] border-2 border-[#191F28] text-[12px] font-black">
                  02
                </span>
                <span className="text-[11.5px] font-extrabold text-[#2558E8]">
                  #완벽한_선택은_없다
                </span>
              </div>

              {/* 2컷 일러스트: 여러 갈래 이정표 */}
              <div className="w-full h-28 rounded-[16px] bg-[#F4F8FF] border-2 border-[#191F28] mb-3.5 overflow-hidden">
                <img
                  src="/icons/story-crossroads.jpg"
                  alt="끝없는 갈림길 기웃거리기 일러스트"
                  className="w-full h-full object-cover block select-none"
                />
              </div>

              <h3 className="text-[17px] font-black text-[#191F28] mb-1 break-keep">
                끝없는 갈림길 기웃거리기
              </h3>
              <p className="text-[#333D4B] text-[13.5px] leading-snug break-keep font-semibold">
                새로울 땐 설레지만 익숙해지면 “내 길이 아닌가 봐” 하며 또 다른 길만 바라봐요.
              </p>
            </div>
          </div>

          {/* 카드 3: 현실과 이상의 간극 (발밑에서 피어나는 꽃 일러스트 + 1줄 요약) */}
          <div className="bg-white p-5 rounded-[22px] border-2 border-[#191F28] shadow-[4px_4px_0px_#191F28] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#2558E8] text-white border-2 border-[#191F28] text-[12px] font-black">
                  03
                </span>
                <span className="text-[11.5px] font-extrabold text-[#2558E8]">
                  #지금_여기서_시작
                </span>
              </div>

              {/* 3컷 일러스트: 지금 서 있는 땅에서 피어나는 노란 꽃 */}
              <div className="w-full h-28 rounded-[16px] bg-[#F4F8FF] border-2 border-[#191F28] mb-3.5 overflow-hidden">
                <img
                  src="/icons/story-bloom.jpg"
                  alt="지금 딛고 선 땅에서 자라기 일러스트"
                  className="w-full h-full object-cover block select-none"
                />
              </div>

              <h3 className="text-[17px] font-black text-[#191F28] mb-1 break-keep">
                지금 딛고 선 땅에서 자라기
              </h3>
              <p className="text-[#333D4B] text-[13.5px] leading-snug break-keep font-semibold">
                완벽한 다음 선택으로 도망치기보다, 지금 선 자리의 작은 불편함을 통과할 때 성장해요.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
