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
    <section className="py-10 md:py-14 bg-[#EAF2FF] border-t-2 border-[#191F28]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* 섹션 헤더 (간결하게 1줄) */}
        <div className="text-left sm:text-center mb-7 sm:mb-9">
          <span className="inline-block text-[12px] font-extrabold text-[#191F28] bg-[#FFE066] px-3 py-1 rounded-full border-2 border-[#191F28] mb-2.5">
            데이터로 보는 청년 심리
          </span>
          <h3 className="text-[24px] sm:text-[32px] font-black text-[#191F28] tracking-[-0.035em] leading-tight break-keep">
            나만 힘든 걸까? 당신만 그런 게 아니에요
          </h3>
        </div>

        <div className="flex flex-col gap-4 sm:gap-5">
          
          {/* 차트 1: 픽토그램 */}
          <div className="bg-white rounded-[24px] p-6 sm:p-9 border-2 border-[#191F28] shadow-[5px_5px_0px_#191F28]">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
              
              {/* 사람 픽토그램 영역 (10명 중 6명 코발트 블루 #2558E8) */}
              <div className="w-full md:w-1/2 flex justify-center">
                <div className="grid grid-cols-5 gap-3 sm:gap-4">
                  {[1, 2, 3, 4, 5, 6].map((idx) => (
                    <div
                      key={idx}
                      className="w-8 h-18 sm:w-10 sm:h-22 text-[#2558E8]"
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
                      className="w-8 h-18 sm:w-10 sm:h-22 text-[#D4E3FC]"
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
                <span className="text-[12px] font-extrabold text-[#2558E8] block mb-1">
                  파랑새 증후군 체감 비율
                </span>
                <p className="text-[22px] sm:text-[28px] font-black text-[#191F28] leading-[1.3] mb-2.5 break-keep">
                  청년 10명 중 <span className="text-[#2558E8] bg-[#FFE066] px-1.5 rounded-md border border-[#191F28]">6명(60%)</span>은<br />
                  파랑새 증후군을 겪고 있어요
                </p>
                <p className="text-[12px] text-[#6B7684] font-semibold">출처: 취업포털 사람인 설문조사</p>
              </div>

            </div>
          </div>

          {/* 하단 2열 그리드: 우울증 꺾은선 차트 & 파이 차트 */}
          <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
            
            {/* 차트 2: 청년기 우울증 환자 수 */}
            <div className="bg-white rounded-[24px] p-6 sm:p-7 border-2 border-[#191F28] shadow-[5px_5px_0px_#191F28] flex flex-col justify-between relative overflow-hidden">
              <div className="mb-3">
                <h4 className="text-[17px] sm:text-[18px] font-black text-[#191F28] mb-0.5 leading-snug break-keep">
                  청년기(19~39세) 우울증 환자 수 추이
                </h4>
                <p className="text-[12px] text-[#6B7684] font-medium">자료: 건강보험심사평가원 (단위: 명)</p>
              </div>

              <div className="relative w-full aspect-[420/200] max-h-72 my-auto flex items-center justify-center" id="chart-area-container">
                {tooltip.visible && (
                  <div
                    className="absolute z-30 bg-[#191F28] text-white text-xs py-1.5 px-3 rounded-lg pointer-events-none transform -translate-x-1/2 transition-all duration-150"
                    style={{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }}
                  >
                    <span className="font-bold">{tooltip.text}</span>
                  </div>
                )}

                <svg viewBox="0 0 420 200" className="w-full h-full overflow-visible">
                  <line x1="35" y1="25" x2="410" y2="25" stroke="#E8E0D0" strokeWidth="1.5" />
                  <line x1="35" y1="65" x2="410" y2="65" stroke="#E8E0D0" strokeWidth="1.5" />
                  <line x1="35" y1="105" x2="410" y2="105" stroke="#E8E0D0" strokeWidth="1.5" />
                  <line x1="35" y1="145" x2="410" y2="145" stroke="#E8E0D0" strokeWidth="1.5" />
                  <line x1="35" y1="180" x2="410" y2="180" stroke="#191F28" strokeWidth="2" />

                  <text x="5" y="29" fontSize="10" fill="#4E5968" fontWeight="700">40만</text>
                  <text x="5" y="69" fontSize="10" fill="#4E5968" fontWeight="700">30만</text>
                  <text x="5" y="109" fontSize="10" fill="#4E5968" fontWeight="700">20만</text>
                  <text x="5" y="149" fontSize="10" fill="#4E5968" fontWeight="700">10만</text>
                  <text x="18" y="184" fontSize="10" fill="#4E5968" fontWeight="700">0</text>

                  {/* 단색 소프트 스카이 채움 면 */}
                  <path
                    d="M 55 180 L 55 136.4 C 85 133, 100 130, 122 127.7 C 148 122, 168 116, 188 107.5 C 215 95, 235 88, 255 80.5 C 280 68, 302 52, 322 44.5 C 348 39, 370 38.5, 390 38.3 L 390 180 Z"
                    fill="#DCEBFF"
                  />

                  <path
                    d="M 55 136.4 C 85 133, 100 130, 122 127.7 C 148 122, 168 116, 188 107.5 C 215 95, 235 88, 255 80.5 C 280 68, 302 52, 322 44.5 C 348 39, 370 38.5, 390 38.3"
                    fill="none"
                    stroke="#2558E8"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  <g className="cursor-pointer" onMouseEnter={(e) => handlePointHover(e, '2014년: 112,573명')} onMouseLeave={handlePointLeave}>
                    <circle cx="55" cy="136.4" r="5" fill="#FFFFFF" stroke="#191F28" strokeWidth="2.5" />
                  </g>
                  <g className="cursor-pointer" onMouseEnter={(e) => handlePointHover(e, '2016년: 134,853명')} onMouseLeave={handlePointLeave}>
                    <circle cx="122" cy="127.7" r="5" fill="#FFFFFF" stroke="#191F28" strokeWidth="2.5" />
                  </g>
                  <g className="cursor-pointer" onMouseEnter={(e) => handlePointHover(e, '2018년: 187,057명')} onMouseLeave={handlePointLeave}>
                    <circle cx="188" cy="107.5" r="5" fill="#FFFFFF" stroke="#191F28" strokeWidth="2.5" />
                  </g>
                  <g className="cursor-pointer" onMouseEnter={(e) => handlePointHover(e, '2020년: 256,831명')} onMouseLeave={handlePointLeave}>
                    <circle cx="255" cy="80.5" r="5" fill="#FFFFFF" stroke="#191F28" strokeWidth="2.5" />
                  </g>
                  <g className="cursor-pointer" onMouseEnter={(e) => handlePointHover(e, '2022년: 349,716명')} onMouseLeave={handlePointLeave}>
                    <circle cx="322" cy="44.5" r="5" fill="#FFFFFF" stroke="#191F28" strokeWidth="2.5" />
                  </g>
                  <g className="cursor-pointer" onMouseEnter={(e) => handlePointHover(e, '2023년: 365,603명 (225% 증가)')} onMouseLeave={handlePointLeave}>
                    <circle cx="390" cy="38.3" r="6" fill="#2558E8" stroke="#191F28" strokeWidth="2.5" />
                  </g>

                  <g transform="translate(302, 5)">
                    <rect x="0" y="0" width="90" height="24" rx="12" fill="#FFE066" stroke="#191F28" strokeWidth="2" />
                    <text x="45" y="16" fill="#191F28" fontSize="11.5" fontWeight="900" textAnchor="middle">
                      +225% 증가
                    </text>
                  </g>

                  <text x="55" y="196" fontSize="11" fill="#4E5968" fontWeight="700" textAnchor="middle">2014</text>
                  <text x="122" y="196" fontSize="11" fill="#4E5968" fontWeight="700" textAnchor="middle">2016</text>
                  <text x="188" y="196" fontSize="11" fill="#4E5968" fontWeight="700" textAnchor="middle">2018</text>
                  <text x="255" y="196" fontSize="11" fill="#4E5968" fontWeight="700" textAnchor="middle">2020</text>
                  <text x="322" y="196" fontSize="11" fill="#4E5968" fontWeight="700" textAnchor="middle">2022</text>
                  <text x="390" y="196" fontSize="11" fill="#191F28" fontWeight="900" textAnchor="middle">2023</text>
                </svg>
              </div>
            </div>

            {/* 차트 3: 정신건강 서비스 이용률 */}
            <div className="bg-white rounded-[24px] p-6 sm:p-7 border-2 border-[#191F28] shadow-[5px_5px_0px_#191F28] flex flex-col justify-between items-center text-center">
              <div className="mb-2 w-full text-left">
                <h4 className="text-[17px] sm:text-[18px] font-black text-[#191F28] mb-0.5 leading-snug break-keep">
                  청년층 정신건강 서비스 이용률
                </h4>
                <p className="text-[12px] text-[#6B7684] font-medium">자료: 보건복지부 (2024 국가건강검진위원회)</p>
              </div>

              <div className="relative w-full max-w-[270px] sm:max-w-[300px] aspect-[280/220] my-auto flex items-center justify-center">
                <svg viewBox="0 0 280 220" className="w-full h-full overflow-visible">
                  {/* 84% 조각 */}
                  <path
                    d="M 115 120 L 182.5 77.1 A 80 80 0 1 1 115 40 Z"
                    fill="#F4F8FF"
                    stroke="#191F28"
                    strokeWidth="2.5"
                  />

                  {/* 16% 조각 (코발트 블루 #2558E8) */}
                  <g className="origin-[118px_116px]">
                    <path
                      d="M 118 116 L 118 36 A 80 80 0 0 1 185.5 73.1 Z"
                      fill="#2558E8"
                      stroke="#191F28"
                      strokeWidth="2.5"
                    />
                  </g>

                  <text x="96" y="128" fill="#191F28" fontSize="30" fontWeight="900" textAnchor="middle">
                    84%
                  </text>
                  <text x="96" y="150" fill="#4E5968" fontSize="12.5" fontWeight="800" textAnchor="middle">
                    이용하지 않음
                  </text>

                  <path
                    d="M 158 48 L 190 28 L 265 28"
                    stroke="#191F28"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <circle cx="158" cy="48" r="3.5" fill="#FFD23F" stroke="#191F28" strokeWidth="1.5" />

                  <text x="228" y="20" fill="#191F28" fontSize="12.5" fontWeight="800" textAnchor="middle">
                    이용함
                  </text>
                  <text x="228" y="55" fill="#2558E8" fontSize="25" fontWeight="900" textAnchor="middle">
                    16%
                  </text>
                </svg>
              </div>

              <div className="mt-3 w-full bg-[#F4F8FF] p-3.5 rounded-[16px] border-2 border-[#191F28] text-left sm:text-center">
                <p className="text-[#191F28] text-[13px] sm:text-[13.5px] font-bold leading-snug break-keep">
                  마음이 힘들어도 전문가 도움을 받는 청년은 <strong className="text-[#2558E8] font-black">16%</strong>뿐이에요.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
