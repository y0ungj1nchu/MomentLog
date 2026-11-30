import React from 'react';

export const InstagramSection: React.FC = () => {
  return (
    <section id="instagram" className="py-16 md:py-24 bg-[#F2F4F6]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* 헤더 */}
        <div className="text-left sm:text-center mb-8 sm:mb-12">
          <span className="inline-block text-[13px] sm:text-[14px] font-bold text-[#3182F6] mb-2">
            공식 채널
          </span>
          <h3 className="text-[24px] sm:text-[32px] font-extrabold text-[#191F28] tracking-[-0.03em] break-keep">
            모먼트로그와 함께하는 일상 케어
          </h3>
          <p className="text-[#6B7684] text-[14px] sm:text-[15px] mt-2 break-keep font-medium">
            인스타그램에서 매일 따뜻한 위로와 멘탈 케어 팁을 만나보세요.
          </p>
        </div>

        {/* 모바일 및 데스크톱 2분할 나란히 배치 */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 items-stretch max-w-3xl mx-auto">
          
          {/* 좌측: QR 코드 카드 */}
          <div className="flex flex-col items-center justify-between bg-white p-4 sm:p-7 rounded-[24px]">
            <div className="text-center mb-3">
              <span className="text-[11px] sm:text-[12px] font-bold text-[#3182F6] block mb-0.5">
                QR 스캔
              </span>
              <h4 className="text-[14px] sm:text-[18px] font-extrabold text-[#191F28] break-keep">
                카메라로 스캔하기
              </h4>
            </div>

            <div className="w-full max-w-[9.5rem] sm:max-w-[15rem] rounded-[16px] overflow-hidden border border-[#E5E8EB] select-none my-auto bg-white p-1.5">
              <img
                src="/instagram_qr.jpg"
                alt="모먼트로그 인스타그램 QR코드"
                className="w-full h-auto object-cover rounded-[12px] select-none pointer-events-none"
              />
            </div>

            <div className="mt-3 text-center w-full">
              <span className="text-[11px] sm:text-[13px] font-bold text-[#333D4B] block">
                @pear.peer.ing
              </span>
              <p className="text-[11px] sm:text-[12px] font-medium text-[#8B95A1] mt-0.5">
                스마트폰 기본 카메라 스캔
              </p>
            </div>
          </div>

          {/* 우측: 인스타그램 피드 카드 */}
          <div className="flex flex-col items-center justify-between bg-white p-4 sm:p-6 rounded-[24px] group">
            
            <div className="flex items-center justify-between w-full pb-2.5 mb-2.5 border-b border-[#F2F4F6]">
              <span className="font-bold text-[11px] sm:text-[13px] text-[#191F28] truncate">
                @pear.peer.ing
              </span>
              <a
                href="https://www.instagram.com/pear.peer.ing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] sm:text-[12px] font-bold text-[#3182F6] hover:text-[#1B64DA] transition-colors flex items-center gap-0.5 flex-shrink-0"
              >
                <span>바로가기</span>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <div className="w-full rounded-[16px] overflow-hidden border border-[#E5E8EB] bg-[#F9FAFB] relative my-auto">
              <img
                src="/instagram_profile.png"
                alt="인스타그램 프로필 및 피드"
                className="w-full h-auto object-cover block select-none"
              />

              <a
                href="https://www.instagram.com/pear.peer.ing"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
              >
                <span className="bg-white text-[#191F28] px-3.5 py-1.5 rounded-full font-bold text-[11px] sm:text-xs shadow-md">
                  인스타그램 방문
                </span>
              </a>
            </div>

            <div className="mt-3 text-center w-full">
              <span className="text-[11px] sm:text-[12px] font-medium text-[#8B95A1]">
                공식 인스타그램 피드
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
