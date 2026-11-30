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
    }, 220);
  };

  return (
    <section className="h-[100dvh] max-h-[100dvh] w-full flex flex-col justify-center items-center bg-[#F4F8FF] p-0 sm:p-5 fade-enter overflow-hidden select-none">
      <div className="w-full max-w-[520px] h-full sm:h-[92dvh] sm:max-h-[840px] px-5 py-4 sm:px-8 sm:py-7 flex flex-col justify-between">
        
        {/* 상단 네비게이션 바 & 인디 잡지 스타일 진행 바 */}
        <div className="w-full flex-shrink-0">
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white border-2 border-[#191F28] shadow-[2px_2px_0px_#191F28] flex items-center justify-center text-[#191F28] hover:bg-[#E8F2FF] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer"
              aria-label="이전 단계로 이동"
              title="이전으로 돌아가기"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="px-3.5 py-1 rounded-full bg-white border-2 border-[#191F28] text-[13px] font-black text-[#191F28]">
              <span className="text-[#2558E8]">{data.stepNumber}</span>
              <span className="mx-1 text-[#191F28]/40">/</span>
              <span>{data.totalSteps}</span>
            </div>
          </div>

          <div className="w-full h-3 bg-white border-2 border-[#191F28] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#2558E8] border-r-2 border-[#191F28] transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* 질문 타이틀 영역 */}
        <div className="question-card pt-3 pb-1 text-left flex-shrink-0">
          <h2 className="text-[22px] min-[380px]:text-[24px] sm:text-[27px] font-black text-[#191F28] leading-[1.3] break-keep tracking-[-0.035em]">
            {data.title}
          </h2>
          {data.description && (
            <p className="text-[14px] sm:text-[15px] text-[#4E5968] mt-1.5 font-semibold break-keep">
              {data.description}
            </p>
          )}
        </div>

        {/* 4지선다 선택지 버튼 리스트 (클린 스카이 & 화이트 톤) */}
        <div className="flex flex-col gap-2.5 sm:gap-3 w-full flex-1 justify-center my-auto">
          {data.options.map((option) => {
            const isSelected = selectedId === option.id;
            return (
              <button
                key={`q${data.stepNumber}-opt${option.id}`}
                type="button"
                onClick={(e) => handleSelect(e, option)}
                onTouchEnd={(e) => (e.currentTarget as HTMLButtonElement).blur()}
                className={`question-opt-btn w-full p-4 sm:p-5 rounded-[18px] border-2 border-[#191F28] flex items-center justify-between text-left transition-all duration-150 relative cursor-pointer select-none outline-none focus:outline-none focus:ring-0 min-h-[4.25rem] min-[380px]:min-h-[4.65rem] sm:min-h-[5rem] ${
                  isSelected
                    ? 'bg-[#E8F2FF] shadow-[4px_4px_0px_#191F28] -translate-y-[1px] z-10'
                    : 'bg-white shadow-[3px_3px_0px_#191F28] option-hover-blue active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_#191F28]'
                }`}
              >
                <div className="flex items-center gap-3.5 relative z-10 w-full pr-1">
                  <span
                    className={`flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 border-[#191F28] font-black flex items-center justify-center text-[13px] sm:text-[14px] transition-colors ${
                      isSelected
                        ? 'bg-[#2558E8] text-white'
                        : 'bg-[#F4F8FF] text-[#191F28]'
                    }`}
                  >
                    {option.label || option.id}
                  </span>
                  <p
                    className={`text-[15.5px] min-[380px]:text-[16.5px] sm:text-[17.5px] leading-snug break-keep tracking-[-0.02em] flex-1 ${
                      isSelected ? 'text-[#191F28] font-extrabold' : 'text-[#191F28] font-bold'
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
          <span className="text-[12px] font-extrabold text-[#191F28]/45 tracking-wide">
            모먼트로그 · 내 파랑새 찾기
          </span>
        </div>

      </div>
    </section>
  );
};
