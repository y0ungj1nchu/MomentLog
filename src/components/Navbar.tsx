import React from 'react';

interface NavbarProps {
  onReset?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onReset }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#F2F4F6]">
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
          <span className="text-[18px] font-extrabold tracking-tight text-[#191F28]">모먼트로그</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          className="text-[13px] font-bold text-[#4E5968] hover:text-[#191F28] bg-[#F2F4F6] hover:bg-[#E5E8EB] px-3.5 py-1.5 rounded-full transition-colors cursor-pointer"
        >
          다시 테스트하기
        </button>
      </div>
    </nav>
  );
};
