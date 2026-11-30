import React from 'react';

export const InstagramSection: React.FC = () => {
  return (
    <section id="instagram" className="py-10 md:py-14 bg-[#F4F8FF] border-t-2 border-[#191F28]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* 헤더 */}
        <div className="text-left sm:text-center mb-6 sm:mb-9">
          <span className="inline-block text-[12px] font-extrabold text-[#191F28] bg-[#FFE066] px-3 py-1 rounded-full border-2 border-[#191F28] mb-2.5">
            공식 채널
          </span>
          <h3 className="text-[22px] sm:text-[30px] font-black text-[#191F28] tracking-[-0.035em] break-keep">
            인스타그램에서 매일 마음 케어 팁 보기
          </h3>
        </div>

        {/* 모바일 및 데스크톱 2분할 나란히 배치 */}
        <div className="grid grid-cols-2 gap-3.5 sm:gap-6 items-stretch max-w-3xl mx-auto">
          
          {/* 좌측: QR 코드 카드 */}
          <div className="flex flex-col items-center justify-between bg-white p-4 sm:p-7 rounded-[24px] border-2 border-[#191F28] shadow-[5px_5px_0px_#191F28]">
            <div className="text-center mb-3">
              <span className="text-[11px] sm:text-[12px] font-extrabold text-[#2558E8] block mb-0.5">
                QR 스캔
              </span>
              <h4 className="text-[14px] sm:text-[18px] font-black text-[#191F28] break-keep">
                카메라로 스캔하기
              </h4>
            </div>

            <div className="w-full max-w-[9.5rem] sm:max-w-[15rem] rounded-[16px] overflow-hidden border-2 border-[#191F28] select-none my-auto bg-white p-1.5">
              <img
                src="/instagram_qr.jpg"
                alt="모먼트로그 인스타그램 QR코드"
                className="w-full h-auto object-cover rounded-[10px] select-none pointer-events-none"
              />
            </div>

            <div className="mt-3 text-center w-full">
              <span className="text-[11px] sm:text-[13px] font-extrabold text-[#191F28] block">
                @pear.peer.ing
              </span>
              <p className="text-[11px] sm:text-[12px] font-semibold text-[#6B7684] mt-0.5">
                스마트폰 기본 카메라 스캔
              </p>
            </div>
          </div>

          {/* 우측: 인스타그램 피드 카드 */}
          <div className="flex flex-col items-center justify-between bg-white p-4 sm:p-6 rounded-[24px] border-2 border-[#191F28] shadow-[5px_5px_0px_#191F28] group">
            
            <div className="flex items-center justify-between w-full pb-2.5 mb-2.5 border-b-2 border-[#191F28]/15">
              <span className="font-extrabold text-[11px] sm:text-[13px] text-[#191F28] truncate">
                @pear.peer.ing
              </span>
              <a
                href="https://www.instagram.com/pear.peer.ing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] sm:text-[12px] font-extrabold text-[#2558E8] hover:text-[#1B45C4] transition-colors flex items-center gap-0.5 flex-shrink-0"
              >
                <span>바로가기</span>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <div className="w-full rounded-[16px] overflow-hidden border-2 border-[#191F28] bg-[#F4F8FF] relative my-auto">
              <img
                src="/instagram_profile.png"
                alt="인스타그램 프로필 및 피드"
                className="w-full h-auto object-cover block select-none"
              />

              <a
                href="https://www.instagram.com/pear.peer.ing"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 bg-[#191F28]/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
              >
                <span className="bg-[#FFE066] text-[#191F28] border-2 border-[#191F28] px-3.5 py-1.5 rounded-full font-extrabold text-[11px] sm:text-xs shadow-[2px_2px_0px_#191F28]">
                  인스타그램 방문
                </span>
              </a>
            </div>

            <div className="mt-3 text-center w-full">
              <span className="text-[11px] sm:text-[12px] font-semibold text-[#6B7684]">
                공식 인스타그램 피드
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
