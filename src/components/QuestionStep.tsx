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
    // 모바일 터치 시 버튼 포커스 잔류 방지
    e.currentTarget.blur();
    setSelectedId(option.id);

    // 깔끔한 선택 피드백 후 다음 단계 이동
    setTimeout(() => {
      onSelectOption(option);
    }, 280);
  };

  return (
    <section className="h-[100dvh] max-h-[100dvh] w-full flex flex-col justify-between bg-[#F7F9FC] px-3.5 min-[380px]:px-4.5 sm:px-6 py-2 min-[380px]:py-2.5 sm:py-5 fade-enter overflow-hidden select-none">
      {/* 핸드폰 세로 방향(Portrait) 기준 최적화 컨테이너 */}
      <div className="w-full max-w-[480px] mx-auto flex flex-col flex-1 justify-between gap-2 min-[380px]:gap-2.5 sm:gap-4 my-auto h-full max-h-full py-0.5 sm:py-1">
        
        {/* 상단 네비게이션 바: 뒤로가기 버튼 & 진행률 */}
        <div className="w-full flex-shrink-0">
          <div className="flex items-center justify-between mb-2 sm:mb-2.5">
            {/* 뒤로가기 버튼 */}
            <button
              type="button"
              onClick={onBack}
              className="w-9 h-9 min-[380px]:w-10 min-[380px]:h-10 sm:w-11 sm:h-11 rounded-full bg-white shadow-xs border border-slate-200/80 flex items-center justify-center text-slate-700 hover:text-slate-900 hover:bg-slate-50 active:scale-95 transition-all cursor-pointer"
              aria-label="이전 단계로 이동"
              title="이전으로 돌아가기"
            >
              <svg className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* 단계 표시 (단정한 숫자 배지) */}
            <div className="flex items-center gap-1 px-3 py-1 bg-white rounded-full border border-slate-200/80 shadow-xs">
              <span className="text-[13px] sm:text-sm font-extrabold text-[#1B326B]">
                {data.stepNumber}
              </span>
              <span className="text-[13px] sm:text-sm font-medium text-slate-300">/</span>
              <span className="text-[13px] sm:text-sm font-semibold text-slate-400">
                {data.totalSteps}
              </span>
            </div>
          </div>

          {/* 미니멀 진행 상태 프로그레스 바 */}
          <div className="w-full h-1.5 sm:h-2 bg-slate-200/75 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-[#1B326B] transition-all duration-400 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* 질문 카드 */}
        <div className="question-card bg-white rounded-2xl sm:rounded-3xl p-4 min-[380px]:p-5 sm:p-6 shadow-xs border border-slate-200/75 text-left flex-shrink-0">
          <h2 className="text-[17px] min-[380px]:text-[18.5px] sm:text-[22px] font-extrabold text-[#1E293B] leading-snug break-keep tracking-tight">
            {data.title}
          </h2>
          {data.description && (
            <p className="text-[12.5px] min-[380px]:text-[14px] sm:text-[15px] text-slate-500 mt-1.5 font-medium break-keep">
              {data.description}
            </p>
          )}
        </div>

        {/* 4지선다 선택지 버튼 리스트 (토스 설문 스타일의 단정한 카드 버튼) */}
        <div className="flex flex-col gap-2 min-[380px]:gap-2.5 sm:gap-3 w-full flex-1 justify-center">
          {data.options.map((option) => {
            const isSelected = selectedId === option.id;
            return (
              <button
                key={`q${data.stepNumber}-opt${option.id}`}
                type="button"
                onClick={(e) => handleSelect(e, option)}
                onTouchEnd={(e) => (e.currentTarget as HTMLButtonElement).blur()}
                className={`question-opt-btn w-full p-3.5 min-[380px]:p-4 sm:p-4.5 rounded-2xl flex items-center justify-between text-left transition-all duration-150 relative cursor-pointer active:scale-[0.985] select-none outline-none focus:outline-none focus:ring-0 min-h-[4.15rem] min-[380px]:min-h-[4.55rem] sm:min-h-[5rem] border ${
                  isSelected
                    ? 'bg-[#F3F6FF] border-[#5B7BF7] ring-2 ring-[#5B7BF7]/15 shadow-xs z-10'
                    : 'bg-white border-slate-200/80 shadow-xs option-hover-blue'
                }`}
              >
                <div className="flex items-center gap-3 min-[380px]:gap-3.5 relative z-10 w-full pr-1">
                  <span
                    className={`flex-shrink-0 w-7 h-7 min-[380px]:w-8 min-[380px]:h-8 sm:w-9 sm:h-9 rounded-full font-bold flex items-center justify-center text-xs min-[380px]:text-sm sm:text-[15px] transition-colors ${
                      isSelected
                        ? 'bg-[#1B326B] text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {option.label || option.id}
                  </span>
                  <p
                    className={`text-[14.5px] min-[380px]:text-[16px] sm:text-[17.5px] leading-snug break-keep flex-1 ${
                      isSelected ? 'text-[#1B326B] font-bold' : 'text-slate-800 font-semibold'
                    }`}
                  >
                    {option.text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* 하단 미니 브랜딩 문구 */}
        <div className="text-center pt-0.5 pb-0.5 flex-shrink-0">
          <span className="text-[11px] min-[380px]:text-xs font-semibold text-slate-400 tracking-wider">
            MOMENTLOG · 나만의 파랑새 찾기
          </span>
        </div>

      </div>
    </section>
  );
};
