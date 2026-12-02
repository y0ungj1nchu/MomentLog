import React, { useState } from 'react';
import { createPortal } from 'react-dom';

interface CampusPartnerStepProps {
  onBack: () => void;
  onStartQuiz: () => void;
}

export interface PartnerUniversity {
  name: string;
  region: '서울' | '부천' | '인천' | '경기·기타';
}

export const PARTNER_UNIVERSITIES: PartnerUniversity[] = [
  // 1. 서울 (13개교)
  { name: '중앙대학교 서울캠퍼스', region: '서울' },
  { name: '홍익대학교 서울캠퍼스', region: '서울' },
  { name: '서강대학교', region: '서울' },
  { name: '총신대학교', region: '서울' },
  { name: '서울호서직업전문학교 서울캠퍼스', region: '서울' },
  { name: '서울호서예술실용전문학교', region: '서울' },
  { name: '동양미래대학교', region: '서울' },
  { name: '강서대학교', region: '서울' },
  { name: '아세아항공직업전문학교', region: '서울' },
  { name: '가천대학교 메디컬캠퍼스', region: '서울' },
  { name: '숭실대학교', region: '서울' },
  { name: '숙명여자대학교', region: '서울' },
  { name: '한국폴리텍대학 서울강서캠퍼스', region: '서울' },
  // 2. 부천 (5개교)
  { name: '가톨릭대학교', region: '부천' },
  { name: '부천대학교', region: '부천' },
  { name: '유한대학교', region: '부천' },
  { name: '서울신학대학교', region: '부천' },
  { name: '성공회대학교', region: '부천' },
  // 3. 인천 (6개교)
  { name: '인하대학교', region: '인천' },
  { name: '인하공업전문대학', region: '인천' },
  { name: '인천재능대학교', region: '인천' },
  { name: '경인여자대학교', region: '인천' },
  { name: '경인교육대학교 인천캠퍼스', region: '인천' },
  { name: '한국폴리텍대학 인천캠퍼스', region: '인천' },
  // 4. 기타 지역 - 경기 안산·안양·고양 등 (6개교)
  { name: '신안산대학교', region: '경기·기타' },
  { name: '안산대학교', region: '경기·기타' },
  { name: '안양대학교', region: '경기·기타' },
  { name: '연성대학교', region: '경기·기타' },
  { name: '대림대학교', region: '경기·기타' },
  { name: '한국항공대학교', region: '경기·기타' },
];

const REGION_TABS: Array<{ key: '서울' | '부천' | '인천' | '경기·기타'; label: string; count: number }> = [
  { key: '서울', label: '서울', count: 13 },
  { key: '부천', label: '부천', count: 5 },
  { key: '인천', label: '인천', count: 6 },
  { key: '경기·기타', label: '경기·기타', count: 6 },
];

export const CampusPartnerStep: React.FC<CampusPartnerStepProps> = ({
  onBack,
  onStartQuiz,
}) => {
  const [activeRegion, setActiveRegion] = useState<'서울' | '부천' | '인천' | '경기·기타'>('서울');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUniv, setSelectedUniv] = useState<PartnerUniversity | null>(null);

  const trimmedQuery = searchQuery.trim();
  const displayedUniversities = trimmedQuery
    ? PARTNER_UNIVERSITIES.filter((u) =>
        u.name.toLowerCase().includes(trimmedQuery.toLowerCase()) ||
        u.region.toLowerCase().includes(trimmedQuery.toLowerCase())
      )
    : PARTNER_UNIVERSITIES.filter((u) => u.region === activeRegion);

  return (
    <div className="min-h-screen bg-[#F4F8FF] text-[#191F28] fade-enter">
      {/* 상단 고정 네비게이션 바: 첫 화면으로 돌아가기 */}
      <header className="sticky top-0 z-40 bg-[#F4F8FF]/95 backdrop-blur-md border-b-2 border-[#191F28]">
        <div className="max-w-[680px] mx-auto px-4 sm:px-6 h-15 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white hover:bg-[#E8F2FF] border-2 border-[#191F28] shadow-[2px_2px_0px_#191F28] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none text-[13px] sm:text-[14px] font-extrabold text-[#191F28] transition-all cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            <span>첫 화면으로</span>
          </button>

          <span className="text-[12px] sm:text-[13px] font-extrabold text-[#2558E8]">
            총 30개 제휴 대학
          </span>
        </div>
      </header>

      <main className="max-w-[680px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        {/* 페이지 타이틀 & 3대 혜택 요약 헤더 카드 */}
        <div className="bg-white rounded-[24px] p-6 sm:p-8 border-[2.5px] border-[#191F28] shadow-[6px_6px_0px_#191F28] text-left">
          <span className="inline-block px-3 py-1 rounded-full bg-[#FFE066] border-2 border-[#191F28] text-[#191F28] text-[12px] font-extrabold mb-3">
            모먼트로그 캠퍼스 프리패스
          </span>
          <h1 className="text-[24px] sm:text-[30px] font-black text-[#191F28] tracking-[-0.035em] leading-tight break-keep mb-2">
            우리 학교가 제휴 대학인지<br className="sm:hidden" /> 확인해 보세요
          </h1>
          <p className="text-[14px] sm:text-[15px] text-[#4E5968] font-semibold leading-relaxed break-keep mb-5">
            아래 제휴 대학 재학생은 앱 출시 시 <strong className="text-[#191F28] font-extrabold">무제한 AI 속마음 상담</strong>, <strong className="text-[#191F28] font-extrabold">전공·진로 갈림길 심층 리포트</strong>, <strong className="text-[#2558E8] font-extrabold">우리 학교 익명 갈림길 통계</strong>를 무료로 이용할 수 있어요.
          </p>

          {/* 학교 이름 빠른 검색창 */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="학교 이름을 검색해 보세요 (예: 중앙대, 인하대, 가톨릭대)"
              aria-label="학교 이름 검색"
              className="w-full py-3.5 pl-11 pr-10 rounded-[16px] bg-[#F4F8FF] border-2 border-[#191F28] text-[14.5px] sm:text-[15px] font-bold text-[#191F28] placeholder:text-[#8B95A1] placeholder:font-medium focus:outline-none focus:bg-white transition-colors"
            />
            <svg
              className="w-5 h-5 text-[#191F28] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="검색어 지우기"
                className="w-6 h-6 rounded-full bg-[#191F28] text-white text-[12px] font-bold flex items-center justify-center absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* 권역별 탭 & 모바일 2열 대학 리스트 카드 (아이폰에서도 글자가 깨지거나 넘치지 않도록 균일 너비 및 줄바꿈 처리) */}
        <div className="bg-white rounded-[24px] p-4 sm:p-8 border-[2.5px] border-[#191F28] shadow-[6px_6px_0px_#191F28] text-left">
          {/* 검색 중이 아닐 때 4개 권역 탭 표시 (한 번에 5~13개씩만 깔끔하게 노출) */}
          {!trimmedQuery ? (
            <div className="mb-5">
              <span className="text-[12px] font-extrabold text-[#4E5968] block mb-2.5">
                지역을 선택해 주세요
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {REGION_TABS.map((tab) => {
                  const isActive = activeRegion === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveRegion(tab.key)}
                      className={`py-2.5 px-3 rounded-[14px] text-[13px] font-extrabold border-2 border-[#191F28] transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                        isActive
                          ? 'bg-[#2558E8] text-white shadow-[2px_2px_0px_#191F28]'
                          : 'bg-[#F4F8FF] text-[#191F28] hover:bg-[#E8F2FF]'
                      }`}
                    >
                      <span className="truncate">{tab.label}</span>
                      <span
                        className={`px-1.5 py-0.2 rounded-full text-[11px] font-black ${
                          isActive ? 'bg-white text-[#2558E8]' : 'bg-[#191F28]/10 text-[#191F28]'
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-[#191F28]/10">
              <span className="text-[14px] font-extrabold text-[#191F28]">
                ‘{trimmedQuery}’ 검색 결과 ({displayedUniversities.length}개교)
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-[12.5px] font-extrabold text-[#2558E8] underline cursor-pointer"
              >
                지역별 보기로 돌아가기
              </button>
            </div>
          )}

          {/* 안내 캡션 */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-[12.5px] font-bold text-[#4E5968]">
              학교를 누르면 상세 제휴 혜택 창이 열립니다
            </span>
          </div>

          {/* 모바일 2열(grid-cols-2), 태블릿/데스크톱 3열(sm:grid-cols-3) 그리드 */}
          {displayedUniversities.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
              {displayedUniversities.map((univ) => (
                <button
                  key={univ.name}
                  type="button"
                  onClick={() => setSelectedUniv(univ)}
                  className="group min-w-0 w-full overflow-hidden p-3 sm:p-4 rounded-[16px] bg-[#F4F8FF] hover:bg-[#E8F2FF] border-2 border-[#191F28] shadow-[2px_2px_0px_#191F28] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all text-left flex flex-col justify-between cursor-pointer min-h-[82px]"
                >
                  <div className="flex items-center justify-between gap-1 w-full mb-1.5 min-w-0">
                    <span className="text-[11px] font-extrabold text-[#2558E8] group-hover:text-[#191F28] whitespace-nowrap flex-shrink-0">
                      {univ.region}
                    </span>
                    <span className="text-[10.5px] sm:text-[11px] font-bold text-[#191F28]/60 group-hover:text-[#191F28] whitespace-nowrap flex-shrink-0">
                      <span className="hidden sm:inline">혜택 보기</span>
                      <span className="sm:hidden">혜택</span> →
                    </span>
                  </div>
                  <span className="block w-full text-[13px] min-[390px]:text-[13.5px] sm:text-[14.5px] font-black text-[#191F28] leading-[1.32] break-keep [overflow-wrap:anywhere]">
                    {univ.name}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center rounded-[18px] bg-[#F4F8FF] border-2 border-dashed border-[#191F28]/30">
              <p className="text-[15px] font-extrabold text-[#191F28] mb-1">
                검색된 학교가 없습니다
              </p>
              <p className="text-[13px] text-[#6B7684] font-medium">
                학교 이름을 다시 확인하거나 지역 탭에서 찾아보세요.
              </p>
            </div>
          )}
        </div>

        {/* 하단 파랑새 퀴즈 시작하기 CTA 버튼 */}
        <div className="pt-2 pb-6">
          <button
            type="button"
            onClick={onStartQuiz}
            className="w-full py-4 px-6 rounded-[16px] bg-[#2558E8] hover:bg-[#1B45C4] text-white font-extrabold text-[16px] sm:text-[17px] border-[2.5px] border-[#191F28] shadow-[4px_4px_0px_#191F28] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0px_#191F28] transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span>파랑새 퀴즈 시작하기</span>
            <span aria-hidden="true" className="text-[18px] leading-none">→</span>
          </button>
        </div>
      </main>

      {/* 학교 클릭 시 뜨는 캠퍼스 제휴 혜택 상세 모달 (createPortal로 뷰포트 정중앙 고정) */}
      {selectedUniv &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] bg-[#191F28]/65 backdrop-blur-2xs flex items-center justify-center p-4"
            onClick={() => setSelectedUniv(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="campus-modal-title"
          >
            <div
              className="w-full max-w-[440px] max-h-[88dvh] overflow-y-auto bg-white rounded-[24px] p-5 sm:p-7 border-[2.5px] border-[#191F28] shadow-[8px_8px_0px_#191F28] text-left relative fade-enter"
              onClick={(e) => e.stopPropagation()}
            >
              {/* 상단 닫기 버튼 & 권역 배지 */}
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="px-3 py-1 rounded-full bg-[#FFE066] border-2 border-[#191F28] text-[#191F28] text-[11.5px] font-extrabold">
                  {selectedUniv.region} · 캠퍼스 프리패스
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedUniv(null)}
                  aria-label="모달 닫기"
                  className="w-8 h-8 flex-shrink-0 rounded-full bg-[#F4F8FF] hover:bg-[#E8F2FF] border-2 border-[#191F28] flex items-center justify-center text-[#191F28] font-black text-[15px] cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* 모달 타이틀 & 1줄 인증 안내 */}
              <h3
                id="campus-modal-title"
                className="text-[20px] sm:text-[23px] font-black text-[#191F28] tracking-[-0.035em] leading-snug break-keep mb-1"
              >
                {selectedUniv.name}<br />
                <span className="text-[#2558E8]">재학생 무료 혜택 3가지</span>
              </h3>
              <p className="text-[12.5px] sm:text-[13.5px] text-[#4E5968] font-bold leading-snug break-keep mb-4">
                학교 이메일(.ac.kr) · 학생증 인증으로 출시 시 무료 이용
              </p>

              {/* 3가지 핵심 제휴 혜택 가로형 카드 (왼쪽 56px 일러스트 + 오른쪽 짧은 제목 · 1줄 요약) */}
              <div className="space-y-2.5 mb-5">
                {/* 혜택 01 */}
                <div className="p-3.5 rounded-[16px] bg-[#F4F8FF] border-2 border-[#191F28] flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-[14px] bg-white border-2 border-[#191F28] flex-shrink-0 overflow-hidden">
                    <img
                      src="/icons/feature-journal-ai.jpg"
                      alt="무제한 AI 상담 및 다이어리 일러스트"
                      className="w-full h-full object-cover block select-none"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-[11px] font-extrabold text-[#2558E8]">
                        혜택 01
                      </span>
                      <span className="px-1.5 py-0.2 rounded bg-[#191F28] text-white text-[10px] font-bold">
                        전면 무료
                      </span>
                    </div>
                    <h4 className="text-[14.5px] sm:text-[15.5px] font-black text-[#191F28] leading-snug break-keep">
                      무제한 AI 상담 & 다이어리
                    </h4>
                    <p className="text-[12.5px] text-[#333D4B] font-semibold leading-snug break-keep mt-0.5">
                      고민·감정을 횟수 제한 없이 털어놓아요.
                    </p>
                  </div>
                </div>

                {/* 혜택 02 */}
                <div className="p-3.5 rounded-[16px] bg-[#F4F8FF] border-2 border-[#191F28] flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-[14px] bg-white border-2 border-[#191F28] flex-shrink-0 overflow-hidden">
                    <img
                      src="/icons/feature-routine.jpg"
                      alt="진로 전공 리포트 및 회복 루틴 일러스트"
                      className="w-full h-full object-cover block select-none"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-[11px] font-extrabold text-[#2558E8]">
                        혜택 02
                      </span>
                      <span className="px-1.5 py-0.2 rounded bg-[#191F28] text-white text-[10px] font-bold">
                        대학생 특화
                      </span>
                    </div>
                    <h4 className="text-[14.5px] sm:text-[15.5px] font-black text-[#191F28] leading-snug break-keep">
                      진로·전공 리포트 & 루틴
                    </h4>
                    <p className="text-[12.5px] text-[#333D4B] font-semibold leading-snug break-keep mt-0.5">
                      휴학·전과·취업 갈림길 맞춤 처방을 받아요.
                    </p>
                  </div>
                </div>

                {/* 혜택 03 */}
                <div className="p-3.5 rounded-[16px] bg-[#E8F2FF] border-2 border-[#191F28] flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-[14px] bg-white border-2 border-[#191F28] flex-shrink-0 overflow-hidden">
                    <img
                      src="/icons/campus-stats.jpg"
                      alt="우리 학교 익명 통계 및 공감 피드 일러스트"
                      className="w-full h-full object-cover block select-none"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-[11px] font-extrabold text-[#191F28]">
                        혜택 03
                      </span>
                      <span className="px-1.5 py-0.2 rounded bg-[#2558E8] text-white text-[10px] font-bold">
                        캠퍼스 전용
                      </span>
                    </div>
                    <h4 className="text-[14.5px] sm:text-[15.5px] font-black text-[#191F28] leading-snug break-keep">
                      {selectedUniv.name} 익명 통계
                    </h4>
                    <p className="text-[12.5px] text-[#191F28]/85 font-semibold leading-snug break-keep mt-0.5">
                      우리 학교 학우들의 실시간 고민을 함께 봐요.
                    </p>
                  </div>
                </div>
              </div>

              {/* 하단 바로 퀴즈 시작하기 CTA 버튼 */}
              <button
                type="button"
                onClick={() => {
                  setSelectedUniv(null);
                  onStartQuiz();
                }}
                className="w-full py-3.5 px-6 rounded-[14px] bg-[#2558E8] hover:bg-[#1B45C4] text-white font-extrabold text-[15.5px] border-2 border-[#191F28] shadow-[3px_3px_0px_#191F28] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>파랑새 퀴즈 시작하기</span>
                <span aria-hidden="true" className="text-[17px] leading-none">→</span>
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
