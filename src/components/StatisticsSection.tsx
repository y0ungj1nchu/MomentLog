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
    <section className="py-16 md:py-24 bg-white relative border-t border-purple-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* 섹션 헤더 */}
        <div className="text-center mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#EEF2FF] to-[#F5F0FF] text-[#1B326B] font-extrabold text-xs sm:text-sm mb-3.5 border border-[#DDD6FE] shadow-2xs">
            <span className="flex items-center justify-center w-5 h-5 rounded-full gradient-bg text-white shadow-xs">
              <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </span>
            <span>"나만 힘든 걸까?" 고민했던 당신에게</span>
          </div>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight break-keep">
            당신만 그런 것이 아닙니다.<br className="sm:hidden" />
            <span className="text-[#1B326B]"> 데이터로 보는 청년들의 심리 상태</span>
          </h3>
          <p className="text-gray-500 text-xs sm:text-base mt-2.5 break-keep max-w-xl mx-auto font-medium">
            지친 일상 속에서 방황하는 청년들의 진짜 목소리를 숫자로 확인해보세요
          </p>
        </div>

        <div className="flex flex-col gap-6 sm:gap-8">
          
          {/* 차트 1: 직장인 퇴사증후군 픽토그램 */}
          <div className="bg-gradient-to-br from-[#F4F6FF] via-[#F9F6FF] to-[#FFF5FA] rounded-[2.2rem] p-7 sm:p-10 shadow-sm border border-purple-100/80 relative overflow-hidden group">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
              
              {/* 사람 픽토그램 영역 (10명 중 6명 진남색 #1B326B, 모바일 5명씩 2줄) */}
              <div className="w-full md:w-1/2 flex justify-center">
                <div className="grid grid-cols-5 gap-3 sm:gap-4 md:gap-5">
                  {/* 1~6번: 진남색 (#1B326B) */}
                  {[1, 2, 3, 4, 5, 6].map((idx) => (
                    <div
                      key={idx}
                      className="w-9 h-20 sm:w-11 sm:h-24 text-[#1B326B] hover:-translate-y-1.5 transition-transform duration-300 cursor-pointer"
                    >
                      <svg viewBox="0 0 100 200" fill="currentColor" className="w-full h-full drop-shadow">
                        <circle cx="50" cy="22" r="16" />
                        <path d="M 14 55 C 14 43, 28 43, 28 55 L 28 115 C 28 125, 14 125, 14 115 Z" />
                        <path d="M 72 55 C 72 43, 86 43, 86 55 L 86 115 C 86 125, 72 125, 72 115 Z" />
                        <path d="M 32 55 C 32 43, 68 43, 68 55 L 68 175 C 68 185, 54 185, 54 175 L 54 120 L 46 120 L 46 175 C 46 185, 32 185, 32 175 Z" />
                      </svg>
                    </div>
                  ))}

                  {/* 7~10번: 연그레이 (#D1D5DB) */}
                  {[7, 8, 9, 10].map((idx) => (
                    <div
                      key={idx}
                      className="w-9 h-20 sm:w-11 sm:h-24 text-gray-300 hover:-translate-y-1.5 transition-transform duration-300 cursor-pointer"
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
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  &lt;파랑새 증후군&gt;
                </span>
                <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1E293B] leading-tight mb-3 break-keep">
                  청년 10명 중 <span className="text-[#1B326B] font-black">6명(60%)</span>은<br />
                  '<span className="gradient-text">파랑새 증후군</span>'을 겪는다
                </p>
                <p className="text-xs text-slate-400 font-medium">출처: 취업포털 사람인 설문조사</p>
              </div>

            </div>
          </div>

          {/* 하단 2열 그리드: 우울증 꺾은선 차트 & 파이 차트 */}
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            
            {/* 차트 2: 청년기 우울증 환자 수 (자연스럽게 가로로 길고 완만한 2.1:1 랜드스케이프 차트) */}
            <div className="bg-white rounded-[2.2rem] p-5 sm:p-8 shadow-md border border-purple-100/70 flex flex-col justify-between relative overflow-hidden">
              <div className="mb-2">
                <h4 className="text-base sm:text-lg font-bold text-[#1E293B] mb-0.5 leading-snug break-keep">
                  &lt;청년기(19~39세) 우울증 환자 수&gt;
                </h4>
                <p className="text-xs text-slate-400">자료: 건강보험심사평가원 / 단위: 명</p>
              </div>

              {/* 자체 고정밀 SVG Area Chart (가로로 길고 자연스러운 비례) */}
              <div className="relative w-full aspect-[420/200] max-h-72 my-auto flex items-center justify-center" id="chart-area-container">
                {/* 툴팁 */}
                {tooltip.visible && (
                  <div
                    className="absolute z-30 bg-[#1E293B] text-white text-xs py-1.5 px-3 rounded-xl shadow-lg pointer-events-none transform -translate-x-1/2 transition-all duration-150"
                    style={{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }}
                  >
                    <span className="font-bold">{tooltip.text}</span>
                  </div>
                )}

                <svg viewBox="0 0 420 200" className="w-full h-full overflow-visible">
                  <defs>
                    <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#936DF7" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#936DF7" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>

                  {/* 가로 보조선 그리드 */}
                  <line x1="35" y1="25" x2="410" y2="25" stroke="#F1F5F9" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="35" y1="65" x2="410" y2="65" stroke="#F1F5F9" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="35" y1="105" x2="410" y2="105" stroke="#F1F5F9" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="35" y1="145" x2="410" y2="145" stroke="#F1F5F9" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="35" y1="180" x2="410" y2="180" stroke="#E2E8F0" strokeWidth="1.5" />

                  {/* Y축 눈금 라벨 */}
                  <text x="5" y="29" fontSize="10" fill="#9CA3AF" fontWeight="600">40만</text>
                  <text x="5" y="69" fontSize="10" fill="#9CA3AF" fontWeight="600">30만</text>
                  <text x="5" y="109" fontSize="10" fill="#9CA3AF" fontWeight="600">20만</text>
                  <text x="5" y="149" fontSize="10" fill="#9CA3AF" fontWeight="600">10만</text>
                  <text x="18" y="184" fontSize="10" fill="#9CA3AF" fontWeight="600">0</text>

                  {/* 그라데이션 채움 영역 (Area) */}
                  <path
                    d="M 55 180 L 55 136.4 C 85 133, 100 130, 122 127.7 C 148 122, 168 116, 188 107.5 C 215 95, 235 88, 255 80.5 C 280 68, 302 52, 322 44.5 C 348 39, 370 38.5, 390 38.3 L 390 180 Z"
                    fill="url(#areaGradient)"
                  />

                  {/* 진남색 굵은 곡선 (Stroke) */}
                  <path
                    d="M 55 136.4 C 85 133, 100 130, 122 127.7 C 148 122, 168 116, 188 107.5 C 215 95, 235 88, 255 80.5 C 280 68, 302 52, 322 44.5 C 348 39, 370 38.5, 390 38.3"
                    fill="none"
                    stroke="#1B326B"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  {/* 데이터 포인트 점들 */}
                  <g
                    className="cursor-pointer"
                    onMouseEnter={(e) => handlePointHover(e, '2014년: 112,573명')}
                    onMouseLeave={handlePointLeave}
                  >
                    <circle cx="55" cy="136.4" r="5" fill="#FFFFFF" stroke="#1B326B" strokeWidth="3" />
                  </g>
                  <g
                    className="cursor-pointer"
                    onMouseEnter={(e) => handlePointHover(e, '2016년: 134,853명')}
                    onMouseLeave={handlePointLeave}
                  >
                    <circle cx="122" cy="127.7" r="5" fill="#FFFFFF" stroke="#1B326B" strokeWidth="3" />
                  </g>
                  <g
                    className="cursor-pointer"
                    onMouseEnter={(e) => handlePointHover(e, '2018년: 187,057명')}
                    onMouseLeave={handlePointLeave}
                  >
                    <circle cx="188" cy="107.5" r="5" fill="#FFFFFF" stroke="#1B326B" strokeWidth="3" />
                  </g>
                  <g
                    className="cursor-pointer"
                    onMouseEnter={(e) => handlePointHover(e, '2020년: 256,831명')}
                    onMouseLeave={handlePointLeave}
                  >
                    <circle cx="255" cy="80.5" r="5" fill="#FFFFFF" stroke="#1B326B" strokeWidth="3" />
                  </g>
                  <g
                    className="cursor-pointer"
                    onMouseEnter={(e) => handlePointHover(e, '2022년: 349,716명')}
                    onMouseLeave={handlePointLeave}
                  >
                    <circle cx="322" cy="44.5" r="5" fill="#FFFFFF" stroke="#1B326B" strokeWidth="3" />
                  </g>
                  <g
                    className="cursor-pointer"
                    onMouseEnter={(e) => handlePointHover(e, '2023년: 365,603명 (225% 증가)')}
                    onMouseLeave={handlePointLeave}
                  >
                    <circle cx="390" cy="38.3" r="6" fill="#1B326B" stroke="#FFFFFF" strokeWidth="2.5" />
                  </g>

                  {/* 225% 증가 뱃지 (꺾은선 그래프 안쪽 우측 상단 배치) */}
                  <g transform="translate(300, 7)">
                    <rect
                      x="0"
                      y="0"
                      width="94"
                      height="24"
                      rx="12"
                      fill="#1B326B"
                    />
                    <text
                      x="47"
                      y="16.5"
                      fill="#FFFFFF"
                      fontSize="12"
                      fontWeight="900"
                      textAnchor="middle"
                    >
                      225% ⬆
                    </text>
                  </g>

                  {/* X축 연도 라벨 */}
                  <text x="55" y="196" fontSize="11" fill="#9CA3AF" fontWeight="bold" textAnchor="middle">2014</text>
                  <text x="122" y="196" fontSize="11" fill="#9CA3AF" fontWeight="bold" textAnchor="middle">2016</text>
                  <text x="188" y="196" fontSize="11" fill="#9CA3AF" fontWeight="bold" textAnchor="middle">2018</text>
                  <text x="255" y="196" fontSize="11" fill="#9CA3AF" fontWeight="bold" textAnchor="middle">2020</text>
                  <text x="322" y="196" fontSize="11" fill="#9CA3AF" fontWeight="bold" textAnchor="middle">2022</text>
                  <text x="390" y="196" fontSize="11" fill="#1B326B" fontWeight="900" textAnchor="middle">2023</text>
                </svg>
              </div>
            </div>

            {/* 차트 3: 정신건강 서비스 이용률 (단독 그래프 & 겹침 없는 텍스트 디자인) */}
            <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-xs border border-slate-200/80 flex flex-col justify-between items-center text-center">
              <div className="mb-2 w-full text-left sm:text-center">
                <h4 className="text-base sm:text-lg font-bold text-[#1E293B] mb-0.5 leading-snug break-keep">
                  &lt;우리나라 청년층 정신건강 서비스 이용률&gt;
                </h4>
                <p className="text-xs text-slate-400">자료: 보건복지부 (2024 제3회 국가건강검진위원회)</p>
              </div>

              {/* 고대비 파이 차트 (단독 그래프: 문자 & 퍼센트 완벽 분리 및 최적의 폰트 위치) */}
              <div className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-[280/220] my-auto flex items-center justify-center">
                <svg viewBox="0 0 280 220" className="w-full h-full overflow-visible">
                  <defs>
                    <filter id="pieShadow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="2" dy="4" stdDeviation="3" floodOpacity="0.25" floodColor="#1B326B" />
                    </filter>
                  </defs>

                  {/* 84% 조각 (연한 슬레이트 그레이) */}
                  <path
                    d="M 115 120 L 182.5 77.1 A 80 80 0 1 1 115 40 Z"
                    fill="#E2E8F0"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                  />

                  {/* 16% 조각 (진남색 #1B326B - 돌출 그림자 적용) */}
                  <g filter="url(#pieShadow)" className="hover:scale-105 transition-transform origin-[118px_116px] cursor-pointer">
                    <path
                      d="M 118 116 L 118 36 A 80 80 0 0 1 185.5 73.1 Z"
                      fill="#1B326B"
                      stroke="#FFFFFF"
                      strokeWidth="3"
                    />
                  </g>

                  {/* 84% 텍스트 라벨 (84% 수치를 중앙 상단에, '이용하지 않음' 설명을 하단에 넓게 배치하여 완벽한 가독성 확보) */}
                  <text x="96" y="128" fill="#1E293B" fontSize="32" fontWeight="900" textAnchor="middle">
                    84%
                  </text>
                  <text x="96" y="152" fill="#475569" fontSize="13" fontWeight="bold" textAnchor="middle">
                    이용하지 않음
                  </text>

                  {/* 16% 슬라이스 지시선 (Leader line) */}
                  <path
                    d="M 158 48 L 190 28 L 265 28"
                    stroke="#1B326B"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <circle cx="158" cy="48" r="3" fill="#1B326B" />

                  {/* 16% 텍스트 라벨 (지시선 위: 문자 / 지시선 아래: 수치) */}
                  <text x="228" y="20" fill="#1B326B" fontSize="13" fontWeight="bold" textAnchor="middle">
                    이용함
                  </text>
                  <text x="228" y="56" fill="#1B326B" fontSize="26" fontWeight="900" textAnchor="middle">
                    16%
                  </text>
                </svg>
              </div>

              {/* 하단 공감 텍스트 박스 */}
              <div className="mt-4 w-full bg-blue-50/70 p-3.5 sm:p-4 rounded-2xl border border-blue-100">
                <p className="text-gray-700 text-xs sm:text-sm font-medium leading-relaxed break-keep">
                  대다수의 청년들이 마음의 병을 앓고 있지만, <br className="hidden sm:block" />
                  전문적인 도움을 받는 비율은 <strong className="text-[#1B326B] font-bold">16%로 현저히 낮습니다.</strong>
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
