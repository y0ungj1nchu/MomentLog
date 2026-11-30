import React from 'react';
import { mbtiDataMap } from '../data/mbtiData';

interface ResultSectionProps {
  mbti?: string;
  onOpenCampus?: () => void;
}

/**
 * 첫 화면(LandingStep)과 동일한 인디 잡지 표지 스타일의 파랑새 벡터 일러스트
 * - 굵은 실루엣(#191F28), 넓은 단색 면(코발트블루 #2558E8, 세룰리안 #66ADFF, 버터 옐로 #FFD23F, 크림 #FBF7EE)
 * - 그라데이션, 광택, 그림 속 텍스트 없음
 */
const ResultBluebirdArtwork: React.FC = () => {
  return (
    <div className="w-full max-w-[320px] aspect-[16/11] rounded-[20px] bg-[#F4F8FF] border-[2.5px] border-[#191F28] overflow-hidden select-none mx-auto mb-5">
      <svg
        viewBox="0 0 360 248"
        className="w-full h-full block"
        role="img"
        aria-label="노란 길 위에서 호기심 어린 표정으로 걸어가는 파랑새 일러스트"
      >
        {/* 배경 클린 스카이 면 */}
        <rect width="360" height="248" fill="#F4F8FF" />

        {/* 뒤쪽 완만한 언덕 면 */}
        <path
          d="M -10 175 C 90 165, 220 168, 370 160 L 370 255 L -10 255 Z"
          fill="#E2EEFF"
        />
        <path
          d="M -10 175 C 90 165, 220 168, 370 160"
          stroke="#191F28"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />

        {/* 화면을 가로질러 휘어지는 맑은 레몬 옐로 길 */}
        <path
          d="M -10 228 C 85 215, 195 190, 370 142 L 370 232 C 255 244, 145 252, -10 252 Z"
          fill="#FFE066"
        />
        <path
          d="M -10 228 C 85 215, 195 190, 370 142"
          stroke="#191F28"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />

        {/* 발밑 단색 그림자 */}
        <ellipse cx="182" cy="218" rx="48" ry="11" fill="#EACC48" />

        {/* 파랑새 캐릭터 (첫 화면과 동일한 캐릭터 비율·색상·굵은 잉크 선) */}
        <g transform="translate(-24, -88) scale(0.82)">
          {/* 왼다리 */}
          <path d="M 218 352 L 214 374" stroke="#191F28" strokeWidth="11" strokeLinecap="round" />
          <path d="M 218 352 L 214 374" stroke="#F07D3A" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M 200 376 L 214 374 L 226 378" stroke="#191F28" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M 200 376 L 214 374 L 226 378" stroke="#F07D3A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />

          {/* 오른다리 */}
          <path d="M 260 348 L 280 364" stroke="#191F28" strokeWidth="11" strokeLinecap="round" />
          <path d="M 260 348 L 280 364" stroke="#F07D3A" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M 276 364 L 294 358 M 278 364 L 292 370" stroke="#191F28" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M 276 364 L 294 358 M 278 364 L 292 370" stroke="#F07D3A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />

          {/* 꼬리깃 */}
          <path
            d="M 168 292 C 138 274, 130 292, 152 306 C 132 302, 130 322, 156 320 Z"
            fill="#2558E8"
            stroke="#191F28"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />

          {/* 몸통 */}
          <path
            d="M 236 164 C 282 162, 312 194, 308 236 C 306 254, 312 274, 306 302 C 298 338, 268 356, 232 356 C 190 356, 164 330, 168 290 C 170 264, 174 248, 174 230 C 174 188, 198 166, 236 164 Z"
            fill="#66ADFF"
            stroke="#191F28"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />

          {/* 정수리 깃털 2개 */}
          <path
            d="M 224 166 C 208 142, 234 132, 240 156 C 246 134, 270 142, 254 166 Z"
            fill="#2558E8"
            stroke="#191F28"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />

          {/* 순백색 배 패치 */}
          <path
            d="M 218 276 C 218 254, 290 254, 294 294 C 298 328, 272 352, 242 352 C 216 352, 206 332, 210 302 C 212 292, 218 284, 218 276 Z"
            fill="#FFFFFF"
            stroke="#191F28"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M 246 286 C 250 293, 257 293, 259 286 C 262 295, 271 295, 275 286"
            stroke="#191F28"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* 날개 */}
          <path
            d="M 192 260 C 168 266, 156 296, 172 318 C 164 326, 176 338, 192 330 C 188 340, 204 344, 218 328 C 232 308, 226 270, 208 262 Z"
            fill="#2558E8"
            stroke="#191F28"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />

          {/* 얼굴 */}
          <ellipse cx="224" cy="236" rx="10.5" ry="6.5" fill="#F48C7F" />
          <ellipse cx="298" cy="232" rx="8" ry="5.5" fill="#F48C7F" />

          <circle cx="238" cy="218" r="12" fill="#FFFFFF" stroke="#191F28" strokeWidth="4" />
          <circle cx="241.5" cy="217" r="7.5" fill="#191F28" />
          <circle cx="244" cy="213.5" r="2.6" fill="#FFFFFF" />

          <circle cx="288" cy="215" r="10.5" fill="#FFFFFF" stroke="#191F28" strokeWidth="4" />
          <circle cx="290.5" cy="214" r="6.5" fill="#191F28" />
          <circle cx="292.5" cy="211" r="2.2" fill="#FFFFFF" />

          <path
            d="M 260 224 C 265 217, 279 218, 282 226 C 279 233, 263 233, 260 224 Z"
            fill="#F5923E"
            stroke="#191F28"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
};

export const ResultSection: React.FC<ResultSectionProps> = ({ mbti = 'ENFP', onOpenCampus }) => {
  const normalizedMbti = mbti.toUpperCase();
  const data = mbtiDataMap[normalizedMbti] || mbtiDataMap['ENFP'];

  return (
    <section id="result" className="pt-6 pb-10 md:pt-10 md:pb-14 bg-[#F4F8FF]">
      <div className="max-w-[600px] mx-auto px-4 sm:px-6 space-y-5">

        {/* 1. 파랑새 결과 카드 (시안 A: 상단에 MBTI 대형 스탬프·별명으로 공감대 형성 → 바로 아래 파랑새 메인 타이틀 연결) */}
        <div className="bg-white rounded-[24px] p-6 sm:p-8 border-[2.5px] border-[#191F28] shadow-[6px_6px_0px_#191F28] text-center">
          {/* 상단 MBTI 대형 공감 헤더 */}
          <div className="rounded-[18px] bg-[#E8F2FF] border-2 border-[#191F28] px-4 py-3.5 sm:px-5 sm:py-4 mb-5">
            <span className="block text-[11px] sm:text-[12px] font-extrabold text-[#2558E8] tracking-tight mb-2">
              4문항으로 살펴본 나의 마음 성향
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              <span className="inline-block px-3.5 py-1 rounded-[12px] bg-[#FFE066] border-2 border-[#191F28] shadow-[2px_2px_0px_#191F28] text-[24px] sm:text-[28px] font-black tracking-[0.06em] text-[#191F28] leading-tight">
                {data.mbti}
              </span>
              <span className="text-[19px] sm:text-[22px] font-black text-[#191F28] tracking-[-0.03em] break-keep">
                {data.nickname}
              </span>
            </div>
          </div>

          <span className="inline-block text-[13px] sm:text-[15px] font-extrabold text-[#2558E8] mb-1.5">
            지금 <span className="underline decoration-2 underline-offset-4">{data.mbti}</span>가 찾고 있는 파랑새
          </span>

          {/* 가장 큰 제목: data.bluebird */}
          <h1 className="text-[34px] min-[380px]:text-[38px] sm:text-[46px] font-black tracking-[-0.04em] text-[#191F28] leading-[1.15] break-keep mb-4">
            “{data.bluebird}”
          </h1>

          {/* 첫 화면과 동일한 인디 잡지 그림체의 파랑새 일러스트 */}
          <ResultBluebirdArtwork />

          {/* 내면의 독백 */}
          <div className="rounded-[16px] bg-[#F4F8FF] border-[1.5px] border-[#191F28]/25 px-4 py-3.5">
            <p className="text-[#191F28] font-bold text-[15px] sm:text-[17px] break-keep leading-snug">
              {data.quote}
            </p>
          </div>
        </div>

        {/* 2. 현장 인터뷰 대화 프롬프트 카드 (소프트 스카이 블루 박스 + 레몬 옐로 소형 배지) */}
        <div className="bg-[#E8F2FF] rounded-[22px] p-5 sm:p-6 border-[2.5px] border-[#191F28] shadow-[4px_4px_0px_#191F28] text-left flex items-center justify-between gap-4">
          <div>
            <span className="inline-block text-[12px] font-extrabold text-[#191F28] bg-[#FFE066] px-2.5 py-0.5 rounded-full border border-[#191F28] mb-2">
              함께 이야기해 봐요
            </span>
            <h2 className="text-[19px] sm:text-[22px] font-black text-[#191F28] tracking-[-0.03em] leading-snug break-keep">
              평소 내 MBTI와 비슷한가요?<br className="sm:hidden" /> 공감되는 부분이 있었나요?
            </h2>
            <p className="text-[13.5px] sm:text-[14.5px] font-bold text-[#333D4B] mt-1 break-keep">
              내가 찾고 있는 파랑새({data.bluebird})에 대해 편하게 들려주세요.
            </p>
          </div>
          {/* 말풍선 미니 일러스트 */}
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-[16px] bg-white border-2 border-[#191F28] flex-shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
              <path
                d="M 12 18 C 12 13, 16 10, 22 10 L 42 10 C 48 10, 52 13, 52 18 L 52 34 C 52 39, 48 42, 42 42 L 28 42 L 18 51 L 19 42 C 15 41, 12 38, 12 34 Z"
                fill="#2558E8"
                stroke="#191F28"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <circle cx="24" cy="26" r="3" fill="#FFE066" />
              <circle cx="32" cy="26" r="3" fill="#FFE066" />
              <circle cx="40" cy="26" r="3" fill="#FFE066" />
            </svg>
          </div>
        </div>

        {/* 3. 모먼트로그 핵심 기능 2개 소개 (미니 일러스트 + 1줄 요약) */}
        <div className="bg-white rounded-[24px] p-5 sm:p-7 border-[2.5px] border-[#191F28] shadow-[6px_6px_0px_#191F28] text-left">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b-2 border-[#191F28]/15">
            <div>
              <span className="text-[12px] font-extrabold text-[#2558E8] block mb-0.5">
                모먼트로그 안내
              </span>
              <h3 className="text-[18px] sm:text-[20px] font-black text-[#191F28] tracking-[-0.03em]">
                앞으로 만날 앱 핵심 기능
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#E8F2FF] border-[1.5px] border-[#2558E8] text-[#2558E8] text-[11.5px] font-extrabold">
              현재 체험 중 · 4문항 퀴즈
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3.5 sm:gap-4">
            {/* 핵심 기능 1: 미니 일러스트 + 1줄 핵심 문구 */}
            <div className="rounded-[18px] bg-[#F4F8FF] p-4 sm:p-5 border-2 border-[#191F28] flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[12px] font-extrabold text-[#2558E8]">
                  핵심 기능 01
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#191F28] text-white text-[11px] font-bold">
                  앱 개발 예정
                </span>
              </div>
              <div className="flex items-center gap-3.5">
                {/* 일기장 & AI 대화 미니 일러스트 */}
                <div className="w-13 h-13 rounded-[14px] bg-white border-2 border-[#191F28] flex-shrink-0 flex items-center justify-center p-1.5">
                  <svg viewBox="0 0 56 56" className="w-10 h-10" aria-hidden="true">
                    <rect x="10" y="8" width="30" height="40" rx="5" fill="#66ADFF" stroke="#191F28" strokeWidth="3.2" />
                    <rect x="16" y="15" width="18" height="10" rx="2" fill="#FFFFFF" stroke="#191F28" strokeWidth="2.5" />
                    <line x1="16" y1="32" x2="32" y2="32" stroke="#191F28" strokeWidth="3" strokeLinecap="round" />
                    <line x1="16" y1="39" x2="26" y2="39" stroke="#191F28" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="40" cy="38" r="9" fill="#FFE066" stroke="#191F28" strokeWidth="3" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-[16px] sm:text-[17px] font-black text-[#191F28] mb-1 break-keep leading-snug">
                    속마음 기록 & AI 대화
                  </h4>
                  <p className="text-[13px] sm:text-[13.5px] text-[#333D4B] font-semibold leading-snug break-keep">
                    말 못 할 고민을 눈치 보지 않고 털어놓아요.
                  </p>
                </div>
              </div>
            </div>

            {/* 핵심 기능 2: 미니 일러스트 + 1줄 핵심 문구 */}
            <div className="rounded-[18px] bg-[#F4F8FF] p-4 sm:p-5 border-2 border-[#191F28] flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[12px] font-extrabold text-[#2558E8]">
                  핵심 기능 02
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#191F28] text-white text-[11px] font-bold">
                  앱 개발 예정
                </span>
              </div>
              <div className="flex items-center gap-3.5">
                {/* 마음 처방 & 새싹 루틴 미니 일러스트 */}
                <div className="w-13 h-13 rounded-[14px] bg-white border-2 border-[#191F28] flex-shrink-0 flex items-center justify-center p-1.5">
                  <svg viewBox="0 0 56 56" className="w-10 h-10" aria-hidden="true">
                    <circle cx="28" cy="30" r="18" fill="#FFE066" stroke="#191F28" strokeWidth="3.2" />
                    <path d="M 28 38 L 28 22" stroke="#191F28" strokeWidth="3.2" strokeLinecap="round" />
                    <path d="M 28 28 C 20 28, 18 19, 26 19 C 28 19, 28 24, 28 28 Z" fill="#2558E8" stroke="#191F28" strokeWidth="2.8" strokeLinejoin="round" />
                    <path d="M 28 25 C 36 25, 38 16, 30 16 C 28 16, 28 21, 28 25 Z" fill="#66ADFF" stroke="#191F28" strokeWidth="2.8" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-[16px] sm:text-[17px] font-black text-[#191F28] mb-1 break-keep leading-snug">
                    마음 처방 & 회복 루틴
                  </h4>
                  <p className="text-[13px] sm:text-[13.5px] text-[#333D4B] font-semibold leading-snug break-keep">
                    지치기 전에 나를 돌보는 작은 실천을 제안해요.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. 캠퍼스 프리패스 제휴 대학 안내 배너 카드 (1줄 요약 + 버튼) */}
        <div className="bg-white rounded-[24px] p-5 sm:p-6 border-[2.5px] border-[#191F28] shadow-[6px_6px_0px_#191F28] text-left">
          <div className="flex items-center justify-between gap-3 mb-3.5">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full bg-[#FFE066] border-2 border-[#191F28] text-[#191F28] text-[11.5px] font-extrabold">
                  캠퍼스 프리패스
                </span>
                <span className="text-[12px] font-extrabold text-[#2558E8]">
                  수도권 30개 제휴 대학
                </span>
              </div>
              <h3 className="text-[18px] sm:text-[20px] font-black text-[#191F28] tracking-[-0.03em] leading-snug break-keep">
                우리 학교가 제휴 대학이라면 전면 무료!
              </h3>
              <p className="text-[13px] sm:text-[14px] text-[#4E5968] font-bold mt-0.5 break-keep">
                무제한 AI 상담 · 진로 리포트 · 우리 학교 익명 통계 제공
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenCampus}
            className="w-full py-3.5 px-5 rounded-[16px] bg-[#2558E8] hover:bg-[#1B45C4] text-white font-extrabold text-[15.5px] sm:text-[16.5px] border-2 border-[#191F28] shadow-[4px_4px_0px_#191F28] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0px_#191F28] transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span>우리 학교 있는지 확인하기</span>
            <span aria-hidden="true" className="text-[18px] leading-none">→</span>
          </button>
        </div>

      </div>
    </section>
  );
};

/**
 * 파랑새 미니 일러스트 3종 (상세 리포트의 각 카드에 들어갈 시각 일러스트)
 */
const ReportMiniArtwork: React.FC<{ variant: 'traits' | 'warning' | 'prescription' }> = ({ variant }) => {
  if (variant === 'traits') {
    // 1. 호기심으로 눈이 반짝이는 파랑새 얼굴 일러스트
    return (
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-[18px] bg-[#F4F8FF] border-2 border-[#191F28] flex-shrink-0 overflow-hidden">
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <rect width="80" height="80" fill="#F4F8FF" />
          <circle cx="40" cy="46" r="24" fill="#66ADFF" stroke="#191F28" strokeWidth="3.5" />
          <path d="M 35 22 C 30 12, 40 10, 42 20 C 45 11, 53 14, 47 23 Z" fill="#2558E8" stroke="#191F28" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="33" cy="42" r="5" fill="#FFFFFF" stroke="#191F28" strokeWidth="2.8" />
          <circle cx="34" cy="42" r="2.5" fill="#191F28" />
          <circle cx="49" cy="42" r="5" fill="#FFFFFF" stroke="#191F28" strokeWidth="2.8" />
          <circle cx="50" cy="42" r="2.5" fill="#191F28" />
          <path d="M 38 48 L 46 48 L 42 54 Z" fill="#F5923E" stroke="#191F28" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M 62 20 L 66 28 M 68 24 L 60 24" stroke="#FFE066" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (variant === 'warning') {
    // 2. 두 갈래 길 앞에서 땀 흘리며 망설이는 파랑새 일러스트
    return (
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-[18px] bg-[#F4F8FF] border-2 border-[#191F28] flex-shrink-0 overflow-hidden">
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <rect width="80" height="80" fill="#F4F8FF" />
          {/* 두 갈래 화살표 길 */}
          <path d="M 40 72 L 40 46 L 20 26" stroke="#191F28" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M 40 46 L 60 26" stroke="#2558E8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="40" cy="52" r="16" fill="#FFE066" stroke="#191F28" strokeWidth="3.5" />
          <text x="40" y="58" textAnchor="middle" fontSize="18" fontWeight="900" fill="#191F28">!</text>
        </svg>
      </div>
    );
  }

  // 3. 노란 새싹과 함께 편안하게 숨 고르는 파랑새 처방 일러스트
  return (
    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-[18px] bg-white border-2 border-[#191F28] flex-shrink-0 overflow-hidden">
      <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
        <rect width="80" height="80" fill="#FFFFFF" />
        <path d="M 10 64 Q 40 56 70 64 L 70 80 L 10 80 Z" fill="#FFE066" stroke="#191F28" strokeWidth="3" />
        <circle cx="36" cy="46" r="16" fill="#66ADFF" stroke="#191F28" strokeWidth="3.5" />
        <path d="M 30 44 Q 33 41 36 44" stroke="#191F28" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <path d="M 40 44 Q 43 41 46 44" stroke="#191F28" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <path d="M 36 48 L 41 48 L 38.5 52 Z" fill="#F5923E" stroke="#191F28" strokeWidth="2.2" strokeLinejoin="round" />
        {/* 옆에 돋아난 새싹 */}
        <path d="M 58 58 L 58 40" stroke="#191F28" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 58 46 C 50 46, 50 36, 58 38 Z" fill="#2558E8" stroke="#191F28" strokeWidth="2.5" />
        <path d="M 58 43 C 66 43, 66 33, 58 35 Z" fill="#FFE066" stroke="#191F28" strokeWidth="2.5" />
      </svg>
    </div>
  );
};

/**
 * 파랑새 증후군 설명(BluebirdInfoSection) 아래의 상세 리포트 섹션
 * - 긴 줄글 대신 [파랑새 미니 일러스트 + 1줄 핵심 문구] 카드 3개로 압축
 */
export const ResultDetailSection: React.FC<ResultSectionProps> = ({ mbti = 'ENFP' }) => {
  const normalizedMbti = mbti.toUpperCase();
  const data = mbtiDataMap[normalizedMbti] || mbtiDataMap['ENFP'];

  return (
    <section className="py-10 md:py-14 bg-[#F4F8FF] border-t-2 border-[#191F28]">
      <div className="max-w-[600px] mx-auto px-4 sm:px-6 space-y-3.5 text-left">
        <div className="mb-4">
          <span className="inline-block text-[12.5px] font-extrabold text-[#2558E8] mb-0.5">
            상세 리포트 · {data.mbti}
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-black text-[#191F28] tracking-[-0.035em]">
            ‘{data.bluebird}’ 파랑새 한눈에 보기
          </h2>
        </div>

        {/* 카드 1: 성향 특징 (파랑새 일러스트 + 짧은 핵심 포인트) */}
        <div className="bg-white rounded-[22px] p-5 sm:p-6 border-2 border-[#191F28] shadow-[4px_4px_0px_#191F28] flex items-start gap-4">
          <ReportMiniArtwork variant="traits" />
          <div className="flex-1 min-w-0">
            <span className="text-[11.5px] font-extrabold text-[#2558E8] block mb-0.5">
              01 · 성향 특징
            </span>
            <h3 className="text-[17px] sm:text-[18px] font-black text-[#191F28] mb-2">
              이런 모습이 자주 보여요
            </h3>
            <ul className="space-y-1.5">
              {data.traits.map((trait, idx) => (
                <li key={idx} className="flex items-start gap-2 text-[13.5px] sm:text-[14.5px] leading-snug">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2558E8] flex-shrink-0" />
                  <span className="font-semibold text-[#191F28] break-keep">{trait}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 카드 2: 파랑새 위험신호 (갈림길 일러스트 + 1줄 핵심 문구) */}
        <div className="bg-white rounded-[22px] p-5 sm:p-6 border-2 border-[#191F28] shadow-[4px_4px_0px_#191F28] flex items-center gap-4">
          <ReportMiniArtwork variant="warning" />
          <div className="flex-1 min-w-0">
            <span className="text-[11.5px] font-extrabold text-[#6B7684] block mb-0.5">
              02 · 주의할 순간
            </span>
            <h3 className="text-[17px] sm:text-[18px] font-black text-[#191F28] mb-1">
              파랑새 위험신호
            </h3>
            <p className="text-[#333D4B] font-semibold text-[13.5px] sm:text-[14.5px] leading-snug break-keep">
              {data.warning}
            </p>
          </div>
        </div>

        {/* 카드 3: 지금 필요한 마음 처방 + 한마디 통합 (소프트 스카이 블루 박스 + 레몬 옐로 배지) */}
        <div className="bg-[#E8F2FF] rounded-[22px] p-5 sm:p-6 border-2 border-[#191F28] shadow-[4px_4px_0px_#191F28] flex items-start gap-4">
          <ReportMiniArtwork variant="prescription" />
          <div className="flex-1 min-w-0">
            <span className="inline-block text-[11px] font-extrabold text-[#191F28] bg-[#FFE066] px-2.5 py-0.5 rounded-full border border-[#191F28] mb-1.5">
              03 · 지금 필요한 마음 처방
            </span>
            <h3 className="text-[16px] sm:text-[17.5px] font-black text-[#191F28] leading-snug break-keep mb-1.5">
              {data.prescription}
            </h3>
            <p className="text-[#333D4B] font-bold text-[13px] sm:text-[13.5px] leading-snug break-keep">
              {data.comment}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
