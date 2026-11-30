import React, { useState, useEffect } from 'react';
import { QuestionData, QuestionOption } from '../types';

interface QuestionStepProps {
  data: QuestionData;
  themeColor?: 'blue' | 'purple';
  selectedOptionId?: number | null;
  onSelectOption: (option: QuestionOption) => void;
  onBack: () => void;
}

export const QuestionStep: React.FC<QuestionStepProps> = ({
  data,
  selectedOptionId,
  onSelectOption,
  onBack,
}) => {
  const [selectedId, setSelectedId] = useState<number | null>(selectedOptionId ?? null);

  useEffect(() => {
    setSelectedId(selectedOptionId ?? null);
  }, [data.stepNumber, selectedOptionId]);

  const progressPercent = Math.round((data.stepNumber / data.totalSteps) * 100);

  const handleSelect = (e: React.MouseEvent<HTMLButtonElement>, option: QuestionOption) => {
    e.currentTarget.blur();
    setSelectedId(option.id);

    setTimeout(() => {
      onSelectOption(option);
    }, 240);
  };

  return (
    <section className="h-[100dvh] max-h-[100dvh] w-full flex flex-col justify-center items-center bg-white sm:bg-[#F2F4F6] p-0 sm:p-5 fade-enter overflow-hidden select-none">
      <div className="w-full max-w-[460px] h-full sm:h-[92dvh] sm:max-h-[840px] bg-white sm:rounded-[32px] px-6 py-5 sm:px-8 sm:py-8 sm:shadow-[0_12px_40px_rgba(0,0,0,0.06)] flex flex-col justify-between">
        
        {/* 상단 네비게이션 바 & 솔리드 블루 진행 바 */}
        <div className="w-full flex-shrink-0">
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={onBack}
              className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-[#191F28] hover:bg-[#F2F4F6] active:scale-95 transition-all cursor-pointer"
              aria-label="이전 단계로 이동"
              title="이전으로 돌아가기"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="text-[14px] font-bold text-[#8B95A1]">
              <span className="text-[#3182F6]">{data.stepNumber}</span> / {data.totalSteps}
            </div>
          </div>

          <div className="w-full h-1.5 bg-[#E5E8EB] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-[#3182F6] transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* 질문 타이틀 영역 (불필요한 박스 테두리 제거 -> 토스 설문 스타일의 시원한 여백) */}
        <div className="question-card pt-4 pb-2 text-left flex-shrink-0">
          <h2 className="text-[22px] min-[380px]:text-[24px] sm:text-[26px] font-extrabold text-[#191F28] leading-[1.35] break-keep tracking-[-0.03em]">
            {data.title}
          </h2>
          {data.description && (
            <p className="text-[14px] sm:text-[15px] text-[#8B95A1] mt-2 font-medium break-keep">
              {data.description}
            </p>
          )}
        </div>

        {/* 4지선다 선택지 버튼 리스트 (솔리드 컬러 & 클린 카드) */}
        <div className="flex flex-col gap-2.5 sm:gap-3 w-full flex-1 justify-center my-auto">
          {data.options.map((option) => {
            const isSelected = selectedId === option.id;
            return (
              <button
                key={`q${data.stepNumber}-opt${option.id}`}
                type="button"
                onClick={(e) => handleSelect(e, option)}
                onTouchEnd={(e) => (e.currentTarget as HTMLButtonElement).blur()}
                className={`question-opt-btn w-full p-4 min-[380px]:p-4.5 sm:p-5 rounded-[18px] border-[1.5px] flex items-center justify-between text-left transition-all duration-150 relative cursor-pointer active:scale-[0.99] select-none outline-none focus:outline-none focus:ring-0 min-h-[4.35rem] min-[380px]:min-h-[4.7rem] sm:min-h-[5.1rem] ${
                  isSelected
                    ? 'bg-[#E8F3FF] border-[#3182F6] z-10'
                    : 'bg-[#F9FAFB] border-transparent option-hover-blue'
                }`}
              >
                <div className="flex items-center gap-3.5 relative z-10 w-full pr-1">
                  <span
                    className={`flex-shrink-0 w-7 h-7 min-[380px]:w-8 min-[380px]:h-8 rounded-full font-bold flex items-center justify-center text-[13px] sm:text-[14px] transition-colors ${
                      isSelected
                        ? 'bg-[#3182F6] text-white'
                        : 'bg-[#E5E8EB] text-[#4E5968]'
                    }`}
                  >
                    {option.label || option.id}
                  </span>
                  <p
                    className={`text-[15.5px] min-[380px]:text-[16.5px] sm:text-[17.5px] leading-snug break-keep tracking-[-0.02em] flex-1 ${
                      isSelected ? 'text-[#1B64DA] font-bold' : 'text-[#333D4B] font-semibold'
                    }`}
                  >
                    {option.text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* 하단 미니 브랜딩 */}
        <div className="text-center pt-1 pb-0.5 flex-shrink-0">
          <span className="text-[12px] font-semibold text-[#B0B8C1]">
            모먼트로그
          </span>
        </div>

      </div>
    </section>
  );
};
