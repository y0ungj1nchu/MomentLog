import React, { useState } from 'react';

interface TooltipState {
  visible: boolean;
  text: string;
  x: number;
  y: number;
}

export const StatisticsSection: React.FC = () => {
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    text: '',
    x: 0,
    y: 0,
  });

  const handlePointHover = (e: React.MouseEvent<SVGGElement>, text: string) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const container = e.currentTarget.closest('#chart-area-container')?.getBoundingClientRect();
    if (container) {
      setTooltip({
        visible: true,
        text,
        x: rect.left - container.left + rect.width / 2,
        y: rect.top - container.top - 38,
      });
    }
  };

  const handlePointLeave = () => {
    setTooltip((prev) => ({ ...prev, visible: false }));
  };

  return (
    <section className="py-16 md:py-24 bg-[#F2F4F6]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* 섹션 헤더 */}
        <div className="text-left sm:text-center mb-10 sm:mb-14">
          <span className="inline-block text-[13px] sm:text-[14px] font-bold text-[#3182F6] mb-2">
            데이터로 보는 청년 심리
          </span>
          <h3 className="text-[26px] sm:text-[34px] font-extrabold text-[#191F28] tracking-[-0.03em] leading-tight break-keep">
            나만 힘든 걸까 고민했다면,<br className="sm:hidden" /> 당신만 그런 것이 아닙니다
          </h3>
          <p className="text-[#6B7684] text-[14px] sm:text-[15px] mt-2.5 break-keep font-medium">
            지친 일상 속에서 방황하는 청년들의 진짜 목소리를 숫자로 확인해 보세요.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:gap-5">
          
          {/* 차트 1: 픽토그램 */}
          <div className="bg-white rounded-[24px] p-6 sm:p-9">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
              
              {/* 사람 픽토그램 영역 (10명 중 6명 코발트 블루 #3182F6) */}
              <div className="w-full md:w-1/2 flex justify-center">
                <div className="grid grid-cols-5 gap-3 sm:gap-4">
                  {[1, 2, 3, 4, 5, 6].map((idx) => (
                    <div
                      key={idx}
                      className="w-8 h-18 sm:w-10 sm:h-22 text-[#3182F6]"
                    >
                      <svg viewBox="0 0 100 200" fill="currentColor" className="w-full h-full">
                        <circle cx="50" cy="22" r="16" />
                        <path d="M 14 55 C 14 43, 28 43, 28 55 L 28 115 C 28 125, 14 125, 14 115 Z" />
                        <path d="M 72 55 C 72 43, 86 43, 86 55 L 86 115 C 86 125, 72 125, 72 115 Z" />
                        <path d="M 32 55 C 32 43, 68 43, 68 55 L 68 175 C 68 185, 54 185, 54 175 L 54 120 L 46 120 L 46 175 C 46 185, 32 185, 32 175 Z" />
                      </svg>
                    </div>
                  ))}

                  {[7, 8, 9, 10].map((idx) => (
                    <div
                      key={idx}
                      className="w-8 h-18 sm:w-10 sm:h-22 text-[#E5E8EB]"
                    >
                      <svg viewBox="0 0 100 200" fill="currentColor" className="w-full h-full">
                        <circle cx="50" cy="22" r="16" />
                        <path d="M 14 55 C 14 43, 28 43, 28 55 L 28 115 C 28 125, 14 125, 14 115 Z" />
                        <path d="M 72 55 C 72 43, 86 43, 86 55 L 86 115 C 86 125, 72 125, 72 115 Z" />
                        <path d="M 32 55 C 32 43, 68 43, 68 55 L 68 175 C 68 185, 54 185, 54 175 L 54 120 L 46 120 L 46 175 C 46 185, 32 185, 32 175 Z" />
                      </svg>
                    </div>
                  ))}
                </div>
              </div>

              {/* 텍스트 영역 */}
              <div className="w-full md:w-1/2 text-center md:text-left">
                <span className="text-[12px] font-bold text-[#8B95A1] block mb-1">
                  파랑새 증후군 체감 비율
                </span>
                <p className="text-[22px] sm:text-[28px] font-extrabold text-[#191F28] leading-[1.3] mb-2.5 break-keep">
                  청년 10명 중 <span className="text-[#3182F6]">6명(60%)</span>은<br />
                  파랑새 증후군을 겪고 있어요
                </p>
                <p className="text-[12px] text-[#8B95A1] font-medium">출처: 취업포털 사람인 설문조사</p>
              </div>

            </div>
          </div>

          {/* 하단 2열 그리드: 우울증 꺾은선 차트 & 파이 차트 */}
          <div className="grid md:grid-cols-2 gap-4 sm:gap-5">
            
            {/* 차트 2: 청년기 우울증 환자 수 */}
            <div className="bg-white rounded-[24px] p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden">
              <div className="mb-3">
                <h4 className="text-[16px] sm:text-[17px] font-extrabold text-[#191F28] mb-0.5 leading-snug break-keep">
                  청년기(19~39세) 우울증 환자 수 추이
                </h4>
                <p className="text-[12px] text-[#8B95A1]">자료: 건강보험심사평가원 (단위: 명)</p>
              </div>

              <div className="relative w-full aspect-[420/200] max-h-72 my-auto flex items-center justify-center" id="chart-area-container">
                {tooltip.visible && (
                  <div
                    className="absolute z-30 bg-[#191F28] text-white text-xs py-1.5 px-3 rounded-lg shadow-md pointer-events-none transform -translate-x-1/2 transition-all duration-150"
                    style={{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }}
                  >
                    <span className="font-bold">{tooltip.text}</span>
                  </div>
                )}

                <svg viewBox="0 0 420 200" className="w-full h-full overflow-visible">
                  <defs>
                    <linearGradient id="areaGradientSolid" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3182F6" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#3182F6" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  <line x1="35" y1="25" x2="410" y2="25" stroke="#F2F4F6" strokeWidth="1.5" />
                  <line x1="35" y1="65" x2="410" y2="65" stroke="#F2F4F6" strokeWidth="1.5" />
                  <line x1="35" y1="105" x2="410" y2="105" stroke="#F2F4F6" strokeWidth="1.5" />
                  <line x1="35" y1="145" x2="410" y2="145" stroke="#F2F4F6" strokeWidth="1.5" />
                  <line x1="35" y1="180" x2="410" y2="180" stroke="#E5E8EB" strokeWidth="1.5" />

                  <text x="5" y="29" fontSize="10" fill="#8B95A1" fontWeight="600">40만</text>
                  <text x="5" y="69" fontSize="10" fill="#8B95A1" fontWeight="600">30만</text>
                  <text x="5" y="109" fontSize="10" fill="#8B95A1" fontWeight="600">20만</text>
                  <text x="5" y="149" fontSize="10" fill="#8B95A1" fontWeight="600">10만</text>
                  <text x="18" y="184" fontSize="10" fill="#8B95A1" fontWeight="600">0</text>

                  <path
                    d="M 55 180 L 55 136.4 C 85 133, 100 130, 122 127.7 C 148 122, 168 116, 188 107.5 C 215 95, 235 88, 255 80.5 C 280 68, 302 52, 322 44.5 C 348 39, 370 38.5, 390 38.3 L 390 180 Z"
                    fill="url(#areaGradientSolid)"
                  />

                  <path
                    d="M 55 136.4 C 85 133, 100 130, 122 127.7 C 148 122, 168 116, 188 107.5 C 215 95, 235 88, 255 80.5 C 280 68, 302 52, 322 44.5 C 348 39, 370 38.5, 390 38.3"
                    fill="none"
                    stroke="#3182F6"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  <g className="cursor-pointer" onMouseEnter={(e) => handlePointHover(e, '2014년: 112,573명')} onMouseLeave={handlePointLeave}>
                    <circle cx="55" cy="136.4" r="4.5" fill="#FFFFFF" stroke="#3182F6" strokeWidth="2.5" />
                  </g>
                  <g className="cursor-pointer" onMouseEnter={(e) => handlePointHover(e, '2016년: 134,853명')} onMouseLeave={handlePointLeave}>
                    <circle cx="122" cy="127.7" r="4.5" fill="#FFFFFF" stroke="#3182F6" strokeWidth="2.5" />
                  </g>
                  <g className="cursor-pointer" onMouseEnter={(e) => handlePointHover(e, '2018년: 187,057명')} onMouseLeave={handlePointLeave}>
                    <circle cx="188" cy="107.5" r="4.5" fill="#FFFFFF" stroke="#3182F6" strokeWidth="2.5" />
                  </g>
                  <g className="cursor-pointer" onMouseEnter={(e) => handlePointHover(e, '2020년: 256,831명')} onMouseLeave={handlePointLeave}>
                    <circle cx="255" cy="80.5" r="4.5" fill="#FFFFFF" stroke="#3182F6" strokeWidth="2.5" />
                  </g>
                  <g className="cursor-pointer" onMouseEnter={(e) => handlePointHover(e, '2022년: 349,716명')} onMouseLeave={handlePointLeave}>
                    <circle cx="322" cy="44.5" r="4.5" fill="#FFFFFF" stroke="#3182F6" strokeWidth="2.5" />
                  </g>
                  <g className="cursor-pointer" onMouseEnter={(e) => handlePointHover(e, '2023년: 365,603명 (225% 증가)')} onMouseLeave={handlePointLeave}>
                    <circle cx="390" cy="38.3" r="5.5" fill="#3182F6" stroke="#FFFFFF" strokeWidth="2" />
                  </g>

                  <g transform="translate(305, 7)">
                    <rect x="0" y="0" width="88" height="23" rx="11.5" fill="#E8F3FF" />
                    <text x="44" y="15.5" fill="#3182F6" fontSize="11.5" fontWeight="800" textAnchor="middle">
                      +225% 증가
                    </text>
                  </g>

                  <text x="55" y="196" fontSize="11" fill="#8B95A1" fontWeight="600" textAnchor="middle">2014</text>
                  <text x="122" y="196" fontSize="11" fill="#8B95A1" fontWeight="600" textAnchor="middle">2016</text>
                  <text x="188" y="196" fontSize="11" fill="#8B95A1" fontWeight="600" textAnchor="middle">2018</text>
                  <text x="255" y="196" fontSize="11" fill="#8B95A1" fontWeight="600" textAnchor="middle">2020</text>
                  <text x="322" y="196" fontSize="11" fill="#8B95A1" fontWeight="600" textAnchor="middle">2022</text>
                  <text x="390" y="196" fontSize="11" fill="#3182F6" fontWeight="800" textAnchor="middle">2023</text>
                </svg>
              </div>
            </div>

            {/* 차트 3: 정신건강 서비스 이용률 */}
            <div className="bg-white rounded-[24px] p-6 sm:p-7 flex flex-col justify-between items-center text-center">
              <div className="mb-2 w-full text-left">
                <h4 className="text-[16px] sm:text-[17px] font-extrabold text-[#191F28] mb-0.5 leading-snug break-keep">
                  청년층 정신건강 서비스 이용률
                </h4>
                <p className="text-[12px] text-[#8B95A1]">자료: 보건복지부 (2024 국가건강검진위원회)</p>
              </div>

              <div className="relative w-full max-w-[270px] sm:max-w-[300px] aspect-[280/220] my-auto flex items-center justify-center">
                <svg viewBox="0 0 280 220" className="w-full h-full overflow-visible">
                  {/* 84% 조각 */}
                  <path
                    d="M 115 120 L 182.5 77.1 A 80 80 0 1 1 115 40 Z"
                    fill="#F2F4F6"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                  />

                  {/* 16% 조각 (코발트 블루 #3182F6) */}
                  <g className=" origin-[118px_116px]">
                    <path
                      d="M 118 116 L 118 36 A 80 80 0 0 1 185.5 73.1 Z"
                      fill="#3182F6"
                      stroke="#FFFFFF"
                      strokeWidth="3"
                    />
                  </g>

                  <text x="96" y="128" fill="#191F28" fontSize="30" fontWeight="800" textAnchor="middle">
                    84%
                  </text>
                  <text x="96" y="150" fill="#6B7684" fontSize="12.5" fontWeight="700" textAnchor="middle">
                    이용하지 않음
                  </text>

                  <path
                    d="M 158 48 L 190 28 L 265 28"
                    stroke="#3182F6"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <circle cx="158" cy="48" r="3" fill="#3182F6" />

                  <text x="228" y="20" fill="#3182F6" fontSize="12.5" fontWeight="700" textAnchor="middle">
                    이용함
                  </text>
                  <text x="228" y="55" fill="#3182F6" fontSize="25" fontWeight="800" textAnchor="middle">
                    16%
                  </text>
                </svg>
              </div>

              <div className="mt-3 w-full bg-[#F2F4F6] p-3.5 rounded-[16px] text-left sm:text-center">
                <p className="text-[#4E5968] text-[13px] sm:text-[14px] font-medium leading-relaxed break-keep">
                  많은 청년들이 마음의 어려움을 겪고 있지만, 전문적인 도움을 받는 비율은 <strong className="text-[#3182F6] font-bold">16%</strong>에 불과합니다.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
