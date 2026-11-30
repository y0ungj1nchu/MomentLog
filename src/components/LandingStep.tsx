import React, { useState } from 'react';
import { MoodOption } from '../types';

interface LandingStepProps {
  onStart?: () => void;
  onSelectMood?: (option: MoodOption) => void;
}

export const LandingStep: React.FC<LandingStepProps> = ({ onStart, onSelectMood }) => {
  const [isPressed, setIsPressed] = useState(false);

  const handleStart = () => {
    setIsPressed(true);
    setTimeout(() => {
      if (onStart) {
        onStart();
      } else if (onSelectMood) {
        onSelectMood({ id: 'A', name: '시작' });
      }
    }, 180);
  };

  return (
    <section className="h-[100dvh] max-h-[100dvh] w-full flex flex-col justify-center items-center bg-white sm:bg-[#F2F4F6] p-0 sm:p-5 fade-enter overflow-hidden select-none">
      {/* 모바일에서는 순백색 풀스크린 앱 화면, 데스크톱에서는 단정한 카드 컨테이너 */}
      <div className="relative h-full sm:h-[92dvh] sm:max-h-[840px] w-full max-w-[440px] bg-white sm:rounded-[32px] px-6 py-6 sm:px-8 sm:py-8 sm:shadow-[0_12px_40px_rgba(0,0,0,0.06)] flex flex-col justify-between overflow-hidden">

        {/* 1. 상단 브랜드 헤더 */}
        <header className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="모먼트로그"
              className="w-6 h-6 rounded-md object-contain"
            />
            <span className="text-[15px] font-bold text-[#191F28] tracking-tight">
              모먼트로그
            </span>
          </div>
          <span className="text-[12px] font-semibold text-[#8B95A1]">
            파랑새 증후군 테스트
          </span>
        </header>

        {/* 2. 메인 타이틀 영역 (그라데이션 없는 솔리드 타이포그래피) */}
        <div className="text-left mt-3 sm:mt-4">
          <span className="inline-block text-[13px] sm:text-[14px] font-bold text-[#3182F6] mb-2">
            30초 심리 성향 진단
          </span>
          <h1 className="landing-headline-main text-[28px] min-[380px]:text-[32px] sm:text-[34px] font-extrabold text-[#191F28] tracking-[-0.035em] leading-[1.28] break-keep">
            나도 몰랐던 내 마음,<br />
            <span className="text-[#3182F6]">AI는 알아볼까?</span>
          </h1>
          <p className="text-[14px] sm:text-[15px] text-[#4E5968] font-medium mt-2.5 leading-relaxed break-keep">
            현실이 답답하고 어딘가에 더 나은 삶이 있을 것만 같다면, 지금 내 마음속 파랑새를 확인해 보세요.
          </p>
        </div>

        {/* 3. 중앙 비주얼 카드 (파랑새 일러스트 + 담백한 감정 키워드 태그) */}
        <div className="w-full my-auto py-2">
          <div className="w-full rounded-[24px] bg-[#F2F4F6] p-5 sm:p-6 flex flex-col items-center text-center">
            <div className="landing-hero-img w-36 h-36 min-[380px]:w-40 min-[380px]:h-40 sm:w-44 sm:h-44 rounded-[24px] overflow-hidden bg-[#E8ECFF] shadow-xs mb-4">
              <img
                src="/bluebird.jpg"
                alt="모먼트로그 파랑새"
                className="w-full h-full object-cover select-none pointer-events-none scale-[1.03]"
              />
            </div>

            <p className="text-[15px] sm:text-[16px] font-bold text-[#191F28] mb-1">
              “오늘도 수고했어요”
            </p>
            <p className="text-[13px] text-[#6B7684] font-medium mb-4">
              요즘 내 마음에 가장 자주 떠오르는 감정은 무엇인가요?
            </p>

            {/* 정돈된 솔리드 감정 칩 (둥둥 떠다니는 애니메이션 제거) */}
            <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 max-w-[320px]">
              <span className="px-3 py-1.5 rounded-full bg-white text-[#333D4B] text-[12px] sm:text-[13px] font-semibold">
                행복한
              </span>
              <span className="px-3 py-1.5 rounded-full bg-white text-[#333D4B] text-[12px] sm:text-[13px] font-semibold">
                지친 하루
              </span>
              <span className="px-3 py-1.5 rounded-full bg-white text-[#3182F6] text-[12px] sm:text-[13px] font-bold">
                설레는
              </span>
              <span className="px-3 py-1.5 rounded-full bg-white text-[#333D4B] text-[12px] sm:text-[13px] font-semibold">
                복잡한 마음
              </span>
              <span className="px-3 py-1.5 rounded-full bg-white text-[#333D4B] text-[12px] sm:text-[13px] font-semibold">
                괜찮은 것 같아
              </span>
              <span className="px-3 py-1.5 rounded-full bg-white text-[#333D4B] text-[12px] sm:text-[13px] font-semibold">
                조금 불안해
              </span>
            </div>
          </div>
        </div>

        {/* 4. 하단 솔리드 블루 액션 버튼 (토스 스타일 CTA) */}
        <div className="w-full pt-1">
          <button
            type="button"
            onClick={handleStart}
            aria-label="내 마음 확인하기 시작"
            className={`landing-btn w-full py-4 px-6 rounded-[16px] bg-[#3182F6] hover:bg-[#1B64DA] text-white font-bold text-[16px] sm:text-[17px] active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              isPressed ? 'bg-[#1B64DA] scale-[0.99]' : ''
            }`}
          >
            <span>내 마음 확인하기</span>
            <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <p className="text-center mt-3 text-[12px] text-[#8B95A1] font-medium">
            현재 개발 중인 서비스입니다 · 여러분의 솔직한 의견이 필요해요
          </p>
        </div>

      </div>
    </section>
  );
};
