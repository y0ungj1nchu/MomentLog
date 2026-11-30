import React from 'react';

interface FooterProps {
  onReset?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReset }) => {
  return (
    <footer className="bg-[#EAF2FF] border-t-2 border-[#191F28] py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-2 group cursor-pointer focus:outline-none transition-transform active:scale-95"
        >
          <img
            src="/logo.png"
            alt="모먼트로그 로고"
            className="w-6 h-6 rounded-md object-contain"
          />
          <span className="text-[15px] font-black text-[#191F28] group-hover:text-[#2558E8] transition-colors">
            모먼트로그 (MomentLog)
          </span>
        </button>

        <p className="text-[12px] text-[#4E5968] font-semibold">
          © 2026 MomentLog. 청년들의 마음을 보듬는 맞춤형 멘탈 케어.
        </p>
      </div>
    </footer>
  );
};
