import React, { useState, useEffect } from 'react';
import { QuestionData, QuestionOption } from '../types';

interface QuestionStepProps {
  data: QuestionData;
  themeColor: 'blue' | 'purple';
  selectedOptionId?: number | null;
  onSelectOption: (option: QuestionOption) => void;
  onBack: () => void;
}

export const QuestionStep: React.FC<QuestionStepProps> = ({
  data,
  themeColor,
  selectedOptionId,
  onSelectOption,
  onBack,
}) => {
  const [selectedId, setSelectedId] = useState<number | null>(selectedOptionId ?? null);

  useEffect(() => {
    setSelectedId(selectedOptionId ?? null);
  }, [data.stepNumber, selectedOptionId]);

  const isPurple = themeColor === 'purple';
  const progressPercent = Math.round((data.stepNumber / data.totalSteps) * 100);

  const handleSelect = (e: React.MouseEvent<HTMLButtonElement>, option: QuestionOption) => {
    // 모바일 터치 시 버튼 포커스 잔류 방지
    e.currentTarget.blur();
    setSelectedId(option.id);

    // 화사한 선택 피드백 후 다음 단계 이동
    setTimeout(() => {
      onSelectOption(option);
    }, 300);
  };

  return (
    <section className="h-[100dvh] max-h-[100dvh] w-full flex flex-col justify-between bg-[#F5F6FE] px-3.5 min-[380px]:px-4.5 sm:px-6 py-2 min-[380px]:py-2.5 sm:py-5 fade-enter overflow-hidden select-none relative">
      {/* 배경 은은한 오로라 파스텔 광원 */}
      <div
        className={`absolute -top-16 -right-16 w-72 h-72 rounded-full blur-3xl pointer-events-none ${
          isPurple ? 'bg-[#C084FC]/25' : 'bg-[#60A5FA]/25'
        }`}
      />
      <div
        className={`absolute -bottom-16 -left-16 w-72 h-72 rounded-full blur-3xl pointer-events-none ${
          isPurple ? 'bg-[#F472B6]/20' : 'bg-[#A78BFA]/20'
        }`}
      />

      {/* 핸드폰 세로 방향(Portrait) 기준 최적화 컨테이너 */}
      <div className="w-full max-w-[480px] mx-auto flex flex-col flex-1 justify-between gap-2 min-[380px]:gap-2.5 sm:gap-4 my-auto h-full max-h-full py-0.5 sm:py-1 relative z-10">
        
        {/* 상단 네비게이션 바: 뒤로가기 버튼 & 진행률 */}
        <div className="w-full flex-shrink-0">
          <div className="flex items-center justify-between mb-1.5 sm:mb-2">
            {/* 뒤로가기 버튼 */}
            <button
              type="button"
              onClick={onBack}
              className="w-9 h-9 min-[380px]:w-10 min-[380px]:h-10 sm:w-11 sm:h-11 rounded-full bg-white shadow-sm border border-purple-100 flex items-center justify-center text-gray-700 hover:text-gray-900 hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
              aria-label="이전 단계로 이동"
              title="이전으로 돌아가기"
            >
              <svg className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* 단계 표시 (컬러 포인트 숫자 배지) */}
            <div className="flex items-center gap-1 px-3.5 py-1 bg-white rounded-full border border-purple-100/90 shadow-sm">
              <span className={`text-[13px] sm:text-sm font-black ${isPurple ? 'text-[#8B5CF6]' : 'text-[#5575F5]'}`}>
                {data.stepNumber}
              </span>
              <span className="text-[13px] sm:text-sm font-bold text-gray-300">/</span>
              <span className="text-[13px] sm:text-sm font-bold text-gray-400">
                {data.totalSteps}
              </span>
            </div>
          </div>

          {/* 화사한 그라데이션 진행 상태 프로그레스 바 */}
          <div className="w-full h-2 sm:h-2.5 bg-white/90 border border-purple-100/70 rounded-full overflow-hidden p-0.5 shadow-inner">
            <div
              className="h-full rounded-full gradient-bg transition-all duration-400 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* 질문 카드 */}
        <div className="question-card bg-white/95 backdrop-blur-md rounded-[1.5rem] min-[380px]:rounded-[1.8rem] sm:rounded-[2.2rem] p-4 min-[380px]:p-5 sm:p-6 shadow-[0_10px_28px_rgba(106,133,241,0.08)] border-2 border-white text-left flex-shrink-0">
          <h2 className="text-[17px] min-[380px]:text-[18.5px] sm:text-[22px] font-black text-[#1E2548] leading-snug break-keep">
            {data.title}
          </h2>
          {data.description && (
            <p className="text-[12.5px] min-[380px]:text-[14px] sm:text-[15px] text-[#7A7E9A] mt-1 font-medium break-keep">
              {data.description}
            </p>
          )}
        </div>

        {/* 4지선다 선택지 버튼 리스트 (화사한 파스텔-비비드 원형 배지 & 무따옴표 클린 텍스트) */}
        <div className="flex flex-col gap-2 min-[380px]:gap-2.5 sm:gap-3 w-full flex-1 justify-center">
          {data.options.map((option) => {
            const isSelected = selectedId === option.id;
            return (
              <button
                key={`q${data.stepNumber}-opt${option.id}`}
                type="button"
                onClick={(e) => handleSelect(e, option)}
                onTouchEnd={(e) => (e.currentTarget as HTMLButtonElement).blur()}
                className={`question-opt-btn w-full p-3.5 min-[380px]:p-4 sm:p-4.5 rounded-2xl sm:rounded-[1.35rem] bg-white border-2 flex items-center justify-between text-left transition-all duration-150 relative cursor-pointer active:scale-[0.98] select-none outline-none focus:outline-none focus:ring-0 min-h-[4.15rem] min-[380px]:min-h-[4.55rem] sm:min-h-[5rem] ${
                  isSelected
                    ? isPurple
                      ? 'bg-[#FAF6FF] border-[#936DF7] ring-3 ring-[#936DF7]/25 shadow-[0_8px_22px_rgba(147,109,247,0.22)] z-10'
                      : 'bg-[#F4F7FF] border-[#5575F5] ring-3 ring-[#5575F5]/25 shadow-[0_8px_22px_rgba(85,117,245,0.22)] z-10'
                    : isPurple
                    ? 'border-white shadow-[0_4px_14px_rgba(147,109,247,0.06)] option-hover-purple'
                    : 'border-white shadow-[0_4px_14px_rgba(85,117,245,0.06)] option-hover-blue'
                }`}
              >
                <div className="flex items-center gap-3 min-[380px]:gap-4 relative z-10 w-full pr-1">
                  <span
                    className={`flex-shrink-0 w-8 h-8 min-[380px]:w-9 min-[380px]:h-9 sm:w-10 sm:h-10 rounded-full font-black flex items-center justify-center text-sm min-[380px]:text-[15px] sm:text-base transition-all ${
                      isSelected
                        ? 'gradient-bg text-white shadow-sm scale-105'
                        : isPurple
                        ? 'bg-[#F3EEFF] text-[#8B5CF6] border border-[#E4D9FF]'
                        : 'bg-[#EDF2FF] text-[#5575F5] border border-[#DCE5FF]'
                    }`}
                  >
                    {option.label || option.id}
                  </span>
                  <p
                    className={`text-[14.5px] min-[380px]:text-[16px] sm:text-[17.5px] leading-snug break-keep flex-1 ${
                      isSelected ? 'text-[#1E2548] font-bold' : 'text-gray-800 font-semibold'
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
          <span className="text-[11px] min-[380px]:text-xs font-bold text-[#A5A9C6] tracking-wider">
            MOMENTLOG · 나만의 파랑새 찾기
          </span>
        </div>

      </div>
    </section>
  );
};
