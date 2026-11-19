import React from 'react';

export const FeaturesSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white relative border-t border-slate-100">
      <div className="max-w-5xl mx-auto px-3.5 min-[380px]:px-4 sm:px-6">
        <div className="bg-[#F8FAFC] rounded-3xl sm:rounded-[2rem] p-5 min-[380px]:p-7 sm:p-11 md:p-12 border border-slate-200/80">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
            
            {/* 좌측: 모먼트로그 공식 앱 아이콘 그래픽 */}
            <div className="flex justify-center items-center">
              <div className="relative w-52 h-52 min-[380px]:w-64 min-[380px]:h-64 sm:w-76 sm:h-76 rounded-3xl sm:rounded-[2.2rem] p-3 sm:p-4 bg-white shadow-[0_14px_34px_rgba(27,50,107,0.06)] border border-slate-200/75 flex items-center justify-center overflow-hidden">
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-white flex items-center justify-center p-2">
                  <img
                    src="/app_icon.png"
                    alt="모먼트로그 공식 앱 아이콘 - 순간을 기록하고, 나를 이해하는 시간"
                    className="w-full h-full object-contain select-none"
                  />
                </div>
              </div>
            </div>

            {/* 우측: 텍스트 설명 영역 */}
            <div className="flex flex-col justify-center text-left">
              {/* 브랜드 타이틀 */}
              <div className="flex items-center gap-2.5 mb-1.5">
                <img
                  src="/logo.png"
                  alt="모먼트로그 로고"
                  className="w-8 h-8 rounded-xl object-contain shadow-xs border border-slate-100"
                />
                <span className="text-2xl font-extrabold tracking-tight text-[#1B326B]">모먼트로그</span>
              </div>
              <p className="text-sm sm:text-base text-slate-500 font-semibold mb-6">
                청년을 위한 맞춤형 AI 멘탈 케어 서비스
              </p>

              {/* 3가지 핵심 기능 리스트 (단정한 단일 톤 배지) */}
              <ul className="space-y-3 sm:space-y-3.5">
                {/* 기능 1 */}
                <li className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200/75">
                  <div className="w-8 h-8 rounded-lg bg-[#F3F6FF] text-[#1B326B] font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    01
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-[#1E293B] text-sm sm:text-base leading-snug break-keep">
                      타인에게 얘기하기 어려운 고민도 털어놓는 AI 상담
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed break-keep font-medium">
                      누구의 눈치도 보지 않고 나의 속마음을 편안하게 고백할 수 있습니다.
                    </p>
                  </div>
                </li>

                {/* 기능 2 */}
                <li className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200/75">
                  <div className="w-8 h-8 rounded-lg bg-[#F3F6FF] text-[#1B326B] font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    02
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-[#1E293B] text-sm sm:text-base leading-snug break-keep">
                      설계 통계를 바탕으로 한 AI 맞춤 솔루션
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed break-keep font-medium">
                      수만 건의 심리 데이터와 전문 통계를 기반으로 정밀한 피드백을 제공합니다.
                    </p>
                  </div>
                </li>

                {/* 기능 3 */}
                <li className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200/75">
                  <div className="w-8 h-8 rounded-lg bg-[#F3F6FF] text-[#1B326B] font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    03
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-[#1E293B] text-sm sm:text-base leading-snug break-keep">
                      마음이 지치기 전, 사전에 준비하는 나만의 멘탈케어 처방전
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed break-keep font-medium">
                      번아웃이 오기 전 미리 스스로를 돌보고 회복할 수 있는 루틴을 제시합니다.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* 모먼트로그 처방 노트 (앱 소개 하단 연계) */}
        <div className="mt-6 sm:mt-8 p-6 sm:p-9 rounded-3xl bg-[#F3F6FF] border border-[#DCE5FC] text-center">
          <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold tracking-[0.16em] text-[#5B7BF7] uppercase mb-3">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
            </svg>
            <span>MOMENTLOG PRESCRIPTION NOTE</span>
          </div>
          <h3 className="text-lg sm:text-2xl font-extrabold text-[#1E293B] mb-3 break-keep leading-snug">
            “파랑새는 떠나서 찾는 것이 아니라, 지금의 자리에서 발견하는 것입니다.”
          </h3>
          <div className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed break-keep max-w-2xl mx-auto font-medium space-y-1">
            <p>
              진짜 나다운 삶은 더 완벽한 환경으로 이동했을 때 비로소 시작되는 것이 아닙니다.
            </p>
            <p className="text-[#1B326B] font-bold">
              오늘 내가 경험한 작은 순간과 감정들을 기록하고 소중히 여기는 연습에서 나만의 파랑새가 자라납니다.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
