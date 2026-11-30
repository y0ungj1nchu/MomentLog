import React from 'react';

export const FeaturesSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* 섹션 헤더 */}
        <div className="text-left sm:text-center mb-10 sm:mb-14">
          <span className="inline-block text-[13px] sm:text-[14px] font-bold text-[#3182F6] mb-2">
            서비스 소개
          </span>
          <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#191F28] tracking-[-0.03em] leading-tight break-keep">
            일상의 순간을 기록하는<br className="sm:hidden" /> 맞춤형 멘탈 케어, 모먼트로그
          </h2>
        </div>

        <div className="bg-[#F2F4F6] rounded-[28px] p-6 sm:p-10">
          <div className="grid md:grid-cols-12 gap-8 sm:gap-10 items-center">
            
            {/* 좌측: 모먼트로그 공식 앱 아이콘 */}
            <div className="md:col-span-5 flex justify-center">
              <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-[28px] bg-white p-4 flex items-center justify-center shadow-xs">
                <img
                  src="/app_icon.png"
                  alt="모먼트로그 공식 앱 아이콘"
                  className="w-full h-full object-contain select-none"
                />
              </div>
            </div>

            {/* 우측: 3가지 핵심 기능 리스트 */}
            <div className="md:col-span-7 flex flex-col justify-center text-left">
              <ul className="space-y-3">
                {/* 기능 1 */}
                <li className="flex items-start gap-3.5 p-4 sm:p-5 rounded-[20px] bg-white">
                  <span className="text-[14px] font-extrabold text-[#3182F6] mt-0.5 flex-shrink-0">
                    01
                  </span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-[#191F28] text-[15px] sm:text-[16px] leading-snug break-keep">
                      타인에게 말하기 어려운 고민도 털어놓는 AI 상담
                    </h4>
                    <p className="text-[13px] sm:text-[14px] text-[#6B7684] mt-1 leading-relaxed break-keep font-medium">
                      누구의 눈치도 보지 않고 나의 속마음을 편안하게 기록할 수 있습니다.
                    </p>
                  </div>
                </li>

                {/* 기능 2 */}
                <li className="flex items-start gap-3.5 p-4 sm:p-5 rounded-[20px] bg-white">
                  <span className="text-[14px] font-extrabold text-[#3182F6] mt-0.5 flex-shrink-0">
                    02
                  </span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-[#191F28] text-[15px] sm:text-[16px] leading-snug break-keep">
                      설계 통계를 바탕으로 한 AI 맞춤 솔루션
                    </h4>
                    <p className="text-[13px] sm:text-[14px] text-[#6B7684] mt-1 leading-relaxed break-keep font-medium">
                      심리 데이터와 통계를 기반으로 내 감정 패턴에 맞는 피드백을 제공합니다.
                    </p>
                  </div>
                </li>

                {/* 기능 3 */}
                <li className="flex items-start gap-3.5 p-4 sm:p-5 rounded-[20px] bg-white">
                  <span className="text-[14px] font-extrabold text-[#3182F6] mt-0.5 flex-shrink-0">
                    03
                  </span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-[#191F28] text-[15px] sm:text-[16px] leading-snug break-keep">
                      마음이 지치기 전 미리 챙기는 멘탈케어 처방전
                    </h4>
                    <p className="text-[13px] sm:text-[14px] text-[#6B7684] mt-1 leading-relaxed break-keep font-medium">
                      번아웃이 오기 전 스스로를 돌보고 회복할 수 있는 일상 루틴을 제안합니다.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* 모먼트로그 처방 노트 (솔리드 코발트 블루 틴트 박스) */}
        <div className="mt-5 p-6 sm:p-8 rounded-[24px] bg-[#E8F3FF] text-left sm:text-center">
          <span className="inline-block text-[12px] sm:text-[13px] font-bold text-[#3182F6] mb-2">
            모먼트로그 처방 노트
          </span>
          <h3 className="text-[18px] sm:text-[21px] font-extrabold text-[#191F28] mb-2 break-keep leading-snug">
            “파랑새는 떠나서 찾는 것이 아니라, 지금의 자리에서 발견하는 것입니다.”
          </h3>
          <p className="text-[#4E5968] text-[14px] sm:text-[15px] leading-relaxed break-keep max-w-2xl sm:mx-auto font-medium">
            오늘 내가 경험한 작은 순간과 감정들을 기록하고 소중히 여기는 연습에서 나만의 파랑새가 자라납니다.
          </p>
        </div>

      </div>
    </section>
  );
};
