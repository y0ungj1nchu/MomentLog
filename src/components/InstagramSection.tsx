import React from 'react';

export const InstagramSection: React.FC = () => {
  return (
    <section id="instagram" className="py-14 md:py-20 bg-[#F7F9FC] relative border-t border-slate-200/60">
      <div className="max-w-5xl mx-auto px-3.5 min-[380px]:px-4 sm:px-6">
        
        {/* 헤더 */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold tracking-[0.16em] text-[#5B7BF7] uppercase mb-2.5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            <span>OFFICIAL INSTAGRAM</span>
          </div>
          <h3 className="text-xl sm:text-3xl font-extrabold text-[#1E293B] tracking-tight break-keep">
            모먼트로그와 함께하는 일상 케어
          </h3>
          <p className="text-slate-500 text-xs sm:text-base mt-2 break-keep font-medium">
            인스타그램에서 매일 따뜻한 위로와 멘탈 케어 팁을 전해드립니다
          </p>
        </div>

        {/* 한눈에 함께 보기: 모바일 및 데스크톱 2분할 나란히 배치 */}
        <div className="grid grid-cols-2 gap-3 min-[380px]:gap-4 sm:gap-8 lg:gap-10 items-stretch max-w-4xl mx-auto">
          
          {/* 좌측: QR 코드 카드 (스마트폰 카메라 스캔 전용) */}
          <div className="flex flex-col items-center justify-between bg-white p-3 min-[380px]:p-4 sm:p-7 rounded-2xl sm:rounded-3xl shadow-xs border border-slate-200/80 relative">
            <div className="text-center mb-2 sm:mb-4">
              <span className="text-[9px] min-[380px]:text-[10px] sm:text-xs font-bold text-[#5B7BF7] bg-[#F3F6FF] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full border border-[#DCE5FC] inline-block mb-1.5">
                QR CODE
              </span>
              <h4 className="text-xs sm:text-lg font-bold text-[#1E293B] break-keep leading-tight">
                카메라로 스캔
              </h4>
            </div>

            {/* QR 이미지 액자 */}
            <div className="w-full max-w-[9.5rem] sm:max-w-[16.5rem] rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200/75 select-none my-auto">
              <img
                src="/instagram_qr.jpg"
                alt="모먼트로그 인스타그램 QR코드"
                className="w-full h-auto object-cover select-none pointer-events-none"
              />
            </div>

            <div className="mt-2.5 sm:mt-4 text-center w-full">
              <span className="text-[9px] min-[380px]:text-[10px] sm:text-xs font-bold text-[#1B326B] bg-slate-100 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full inline-block mb-1">
                @PEAR.PEER.ING
              </span>
              <p className="text-[9px] sm:text-xs font-medium text-slate-400 break-keep">
                기본 카메라로 스캔
              </p>
            </div>
          </div>

          {/* 우측: 인스타그램 피드 목업 카드 */}
          <div className="flex flex-col items-center justify-between bg-white p-3 min-[380px]:p-4 sm:p-5 rounded-2xl sm:rounded-3xl shadow-xs border border-slate-200/80 relative group">
            
            {/* 상단 프로필 헤더 */}
            <div className="flex items-center justify-between w-full px-1 sm:px-2 py-1 mb-2 border-b border-slate-100">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#5B7BF7] flex-shrink-0" />
                <span className="font-bold text-[10px] sm:text-xs text-slate-800 truncate max-w-[80px] sm:max-w-none">
                  @pear.peer.ing
                </span>
              </div>
              <a
                href="https://www.instagram.com/pear.peer.ing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] sm:text-xs font-bold text-[#1B326B] bg-[#F3F6FF] hover:bg-[#E5ECFF] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full transition-colors flex items-center gap-1 flex-shrink-0"
              >
                <span>방문</span>
                <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>

            {/* 피드 캡처 사진 */}
            <div className="w-full rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-50 relative my-auto">
              <img
                src="/instagram_profile.png"
                alt="인스타그램 프로필 및 피드"
                className="w-full h-auto object-cover block select-none group-hover:scale-[1.02] transition-transform duration-300"
              />

              <a
                href="https://www.instagram.com/pear.peer.ing"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 bg-[#1B326B]/25 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
              >
                <span className="bg-white text-[#1B326B] px-3.5 py-1.5 rounded-full font-bold text-[10px] sm:text-xs shadow-md">
                  인스타그램 보기
                </span>
              </a>
            </div>

            <div className="mt-2.5 text-center w-full">
              <span className="text-[10px] sm:text-xs font-semibold text-slate-500">
                공식 인스타그램 피드
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
