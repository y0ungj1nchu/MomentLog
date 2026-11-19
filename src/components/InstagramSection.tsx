import React from 'react';

export const InstagramSection: React.FC = () => {
  return (
    <section id="instagram" className="py-14 md:py-24 bg-white relative border-t border-purple-50 overflow-hidden">
      {/* 배경 은은한 핑크·퍼플 광원 */}
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-pink-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-100/35 rounded-full blur-3xl -translate-x-1/3 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-3.5 min-[380px]:px-4 sm:px-6 relative z-10">
        
        {/* 헤더 */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#FDF2F8] to-[#F5F3FF] text-[#DB2777] font-extrabold text-xs sm:text-sm mb-3 border border-[#FBCFE8] shadow-2xs">
            <svg className="w-3.5 h-3.5 text-[#EC4899]" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            <span>MomentLog Official Instagram</span>
          </div>
          <h3 className="text-xl sm:text-3xl font-extrabold text-gray-900 tracking-tight break-keep">
            모먼트로그와 함께하는 <span className="gradient-text">일상 케어</span>
          </h3>
          <p className="text-gray-500 text-xs sm:text-base mt-2 break-keep font-medium">
            인스타그램에서 매일 따뜻한 위로와 멘탈 케어 팁을 전해드립니다
          </p>
        </div>

        {/* 한눈에 함께 보기: 모바일 및 데스크톱 2분할 나란히 배치 */}
        <div className="grid grid-cols-2 gap-2.5 min-[380px]:gap-4 sm:gap-8 lg:gap-12 items-stretch max-w-4xl mx-auto">
          
          {/* 좌측: QR 코드 카드 (스마트폰 카메라 스캔 전용) */}
          <div className="flex flex-col items-center justify-between bg-gradient-to-b from-white to-[#FAF7FF] p-2.5 min-[380px]:p-3.5 sm:p-7 rounded-[1.5rem] sm:rounded-[2.2rem] shadow-[0_14px_34px_rgba(139,92,246,0.10)] border border-purple-100 relative group">
            <div className="text-center mb-2 sm:mb-4">
              <span className="text-[9px] min-[380px]:text-[10px] sm:text-xs font-extrabold text-[#7C3AED] bg-[#F3E8FF] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full border border-[#DDD6FE] inline-block mb-1">
                QR 코드
              </span>
              <h4 className="text-[11px] min-[380px]:text-xs sm:text-lg font-extrabold text-gray-900 break-keep leading-tight">
                카메라로 스캔
              </h4>
            </div>

            {/* QR 이미지 액자 */}
            <div className="w-full max-w-[9.5rem] sm:max-w-[17.5rem] rounded-xl sm:rounded-2xl overflow-hidden shadow-md border-2 border-purple-100 select-none my-auto bg-white p-1">
              <img
                src="/instagram_qr.jpg"
                alt="모먼트로그 인스타그램 QR코드"
                className="w-full h-auto object-cover rounded-lg sm:rounded-xl select-none pointer-events-none"
              />
            </div>

            <div className="mt-2.5 sm:mt-4 text-center w-full">
              <span className="text-[9px] min-[380px]:text-[10px] sm:text-xs font-extrabold text-[#6D28D9] bg-purple-50 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full border border-purple-200/80 inline-block mb-1">
                @PEAR.PEER.ING
              </span>
              <p className="text-[9px] sm:text-xs font-medium text-gray-400 break-keep">
                기본 카메라로 스캔
              </p>
            </div>
          </div>

          {/* 우측: 인스타그램 피드 목업 카드 */}
          <div className="flex flex-col items-center justify-between bg-gradient-to-b from-white to-[#FFF7FB] p-2.5 min-[380px]:p-3 sm:p-5 rounded-[1.5rem] sm:rounded-[2.2rem] shadow-[0_14px_34px_rgba(236,72,153,0.10)] border border-pink-100 relative group">
            
            {/* 상단 프로필 헤더 */}
            <div className="flex items-center justify-between w-full px-1 sm:px-2 py-1 mb-1.5 border-b border-pink-100/70">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#EC4899] animate-pulse flex-shrink-0" />
                <span className="font-bold text-[10px] sm:text-xs text-gray-800 truncate max-w-[80px] sm:max-w-none">
                  @pear.peer.ing
                </span>
              </div>
              <a
                href="https://www.instagram.com/pear.peer.ing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] sm:text-xs font-extrabold text-[#DB2777] bg-pink-50 hover:bg-pink-100 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border border-pink-200/60 transition-colors flex items-center gap-0.5 flex-shrink-0"
              >
                <span>방문</span>
                <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>

            {/* 피드 캡처 사진 */}
            <div className="w-full rounded-xl sm:rounded-[1.6rem] overflow-hidden border border-pink-100 shadow-inner bg-gray-50 relative my-auto">
              <img
                src="/instagram_profile.png"
                alt="인스타그램 프로필 및 피드"
                className="w-full h-auto object-cover block select-none group-hover:scale-105 transition-transform duration-500"
              />

              <a
                href="https://www.instagram.com/pear.peer.ing"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 bg-gradient-to-t from-purple-900/40 via-black/20 to-transparent backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
              >
                <span className="bg-white text-[#DB2777] px-3.5 py-1.5 rounded-full font-extrabold text-[10px] sm:text-xs shadow-lg">
                  인스타 보기
                </span>
              </a>
            </div>

            <div className="mt-2 text-center w-full">
              <span className="text-[9px] sm:text-xs font-bold text-[#DB2777]">
                피어링 인스타 피드
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
