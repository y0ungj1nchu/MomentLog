import React from 'react';

interface NavbarProps {
  onReset?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onReset }) => {
  return (
    <nav className="sticky top-0 z-50 bg-[#F4F8FF]/95 backdrop-blur-md border-b-2 border-[#191F28]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 h-15 flex justify-between items-center">
        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-2 group cursor-pointer focus:outline-none transition-transform active:scale-95"
          aria-label="첫 화면으로 돌아가기"
          title="첫 화면으로 이동"
        >
          <img
            src="/logo.png"
            alt="모먼트로그 로고"
            className="w-7 h-7 rounded-lg object-contain"
          />
          <span className="text-[18px] font-black tracking-tight text-[#191F28]">모먼트로그</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          className="text-[13px] font-extrabold text-[#191F28] bg-white hover:bg-[#E8F2FF] px-3.5 py-1.5 rounded-full border-2 border-[#191F28] shadow-[2px_2px_0px_#191F28] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer"
        >
          다시 테스트하기
        </button>
      </div>
    </nav>
  );
};
