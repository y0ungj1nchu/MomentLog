import React from 'react';

export const BluebirdInfoSection: React.FC = () => {
  return (
    <section id="bluebird-info" className="py-16 md:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* 섹션 헤더 */}
        <div className="text-left sm:text-center mb-10 sm:mb-14">
          <span className="inline-block text-[13px] sm:text-[14px] font-bold text-[#3182F6] mb-2">
            심리학 백과
          </span>
          
          <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#191F28] tracking-[-0.03em] leading-tight break-keep">
            파랑새 증후군이란?
          </h2>
          
          <div className="max-w-2xl sm:mx-auto mt-3.5 space-y-1.5">
            <p className="text-[#333D4B] text-[15px] sm:text-[17px] leading-relaxed break-keep font-bold">
              “지금 여기가 아니라, 어딘가에 내 진짜 삶이 따로 있을 거야”
            </p>
            <p className="text-[#6B7684] text-[14px] sm:text-[15px] leading-relaxed break-keep font-medium">
              현재의 환경에 만족하지 못하고, 막연한 행복과 완벽한 이상만을 끝없이 좇는 심리 상태를 의미합니다.
            </p>
          </div>
        </div>

        {/* 3대 핵심 설명 카드 (통일된 솔리드 톤 & 넘버링 위계) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          
          {/* 카드 1 */}
          <div className="bg-[#F2F4F6] p-6 sm:p-7 rounded-[24px] flex flex-col justify-between">
            <div>
              <span className="text-[14px] font-extrabold text-[#3182F6] block mb-3">
                01
              </span>
              <h3 className="text-[18px] font-extrabold text-[#191F28] mb-2.5 break-keep">
                동화 『파랑새』의 역설
              </h3>
              <div className="text-[#4E5968] text-[14px] leading-relaxed break-keep space-y-2 text-left font-medium">
                <p>
                  동화 속 남매는 행복을 주는 파랑새를 찾아 온 세상을 헤맵니다.
                </p>
                <p className="text-[#6B7684]">
                  하지만 결국 파랑새를 찾은 곳은 머나먼 이상향이 아닌 자신들의 작은 새장 속이었습니다.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-3.5 border-t border-[#E5E8EB] text-[12px] font-bold text-[#3182F6]">
              #행복은_가까이에
            </div>
          </div>

          {/* 카드 2 */}
          <div className="bg-[#F2F4F6] p-6 sm:p-7 rounded-[24px] flex flex-col justify-between">
            <div>
              <span className="text-[14px] font-extrabold text-[#3182F6] block mb-3">
                02
              </span>
              <h3 className="text-[18px] font-extrabold text-[#191F28] mb-2.5 break-keep">
                끝없는 가능성 탐색
              </h3>
              <div className="text-[#4E5968] text-[14px] leading-relaxed break-keep space-y-2 text-left font-medium">
                <p>
                  새로운 일이나 사람을 만나면 금방 설레지만, 일상이 반복되면 “이건 내 진짜 모습이 아닌데…”라며 망설이게 됩니다.
                </p>
                <p className="text-[#6B7684]">
                  현재에 깊이 머물지 못하고 언제나 또 다른 기회로 시선을 돌리는 상태입니다.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-3.5 border-t border-[#E5E8EB] text-[12px] font-bold text-[#3182F6]">
              #완벽한_선택은_없다
            </div>
          </div>

          {/* 카드 3 */}
          <div className="bg-[#F2F4F6] p-6 sm:p-7 rounded-[24px] flex flex-col justify-between">
            <div>
              <span className="text-[14px] font-extrabold text-[#3182F6] block mb-3">
                03
              </span>
              <h3 className="text-[18px] font-extrabold text-[#191F28] mb-2.5 break-keep">
                현실과 이상의 간극
              </h3>
              <div className="text-[#4E5968] text-[14px] leading-relaxed break-keep space-y-2 text-left font-medium">
                <p>
                  더 성장하고 싶은 마음은 자연스럽지만, 작은 불편함을 견디기보다 완벽한 다음 선택으로 도피하려 할 때 깊어집니다.
                </p>
                <p className="text-[#6B7684]">
                  진짜 성장은 지금 딛고 있는 현실을 통과할 때 시작됩니다.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-3.5 border-t border-[#E5E8EB] text-[12px] font-bold text-[#3182F6]">
              #성장은_불편함을_통과한다
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
