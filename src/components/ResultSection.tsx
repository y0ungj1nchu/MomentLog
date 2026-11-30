import React from 'react';
import { mbtiDataMap } from '../data/mbtiData';

interface ResultSectionProps {
  mbti?: string;
}

export const ResultSection: React.FC<ResultSectionProps> = ({ mbti = 'ENFP' }) => {
  const normalizedMbti = mbti.toUpperCase();
  const data = mbtiDataMap[normalizedMbti] || mbtiDataMap['ENFP'];

  return (
    <section id="result" className="pt-6 pb-14 md:pt-12 md:pb-20 bg-[#F2F4F6]">
      <div className="max-w-[560px] mx-auto px-4 sm:px-6 space-y-4">

        {/* 1. 상단 메인 결과 요약 카드 (솔리드 화이트 & 코발트 블루 원포인트) */}
        <div className="bg-white rounded-[28px] p-6 sm:p-10 flex flex-col items-center text-center">
          <span className="text-[13px] sm:text-[14px] font-bold text-[#3182F6] mb-4">
            파랑새 증후군 진단 결과
          </span>

          {/* 파랑새 일러스트 */}
          <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-[28px] bg-[#E8ECFF] overflow-hidden mb-5">
            <img
              src="/bluebird.jpg"
              alt="나만의 파랑새"
              className="w-full h-full object-cover select-none pointer-events-none scale-[1.03]"
            />
          </div>

          {/* MBTI 코드 & 별칭 (그라데이션 제거 -> 강렬한 솔리드 타이포그래피) */}
          <h1 className="text-[44px] sm:text-[54px] font-black tracking-[-0.04em] text-[#191F28] leading-none mb-2">
            {data.mbti}
          </h1>

          <div className="text-[20px] sm:text-[23px] font-bold text-[#333D4B] tracking-[-0.03em] mb-6">
            {data.nickname}
          </div>

          {/* 당신의 파랑새 정의 & 내면의 독백 박스 */}
          <div className="w-full rounded-[20px] bg-[#F2F4F6] p-5 text-center">
            <div className="text-[15px] sm:text-[16px] font-semibold text-[#333D4B] mb-1.5">
              당신의 파랑새는 <strong className="text-[#3182F6] font-extrabold">‘{data.bluebird}’</strong>입니다
            </div>
            <p className="text-[#6B7684] font-medium text-[14px] sm:text-[15px] break-keep leading-relaxed">
              {data.quote}
            </p>
          </div>
        </div>

        {/* 2. 상세 리포트 카드 4종 (알록달록한 무지개 박스 제거 -> 토스/29CM 스타일의 통일된 화이트 카드 & 타이포 위계) */}
        <div className="space-y-3.5 text-left">

          {/* 블록 1: 이런 모습이 자주 보여요 */}
          <div className="bg-white rounded-[24px] p-6 sm:p-7">
            <span className="text-[12px] font-bold text-[#3182F6] block mb-1">
              성향 특징
            </span>
            <h2 className="text-[18px] sm:text-[19px] font-extrabold text-[#191F28] mb-4">
              이런 모습이 자주 보여요
            </h2>
            <ul className="space-y-3">
              {data.traits.map((trait, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[15px] sm:text-[16px] leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#3182F6] flex-shrink-0" />
                  <span className="font-medium text-[#333D4B] break-keep leading-relaxed">{trait}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 블록 2: 파랑새 위험신호 */}
          <div className="bg-white rounded-[24px] p-6 sm:p-7">
            <span className="text-[12px] font-bold text-[#8B95A1] block mb-1">
              주의가 필요한 순간
            </span>
            <h2 className="text-[18px] sm:text-[19px] font-extrabold text-[#191F28] mb-2.5">
              파랑새 위험신호
            </h2>
            <p className="text-[#4E5968] font-medium text-[15px] sm:text-[16px] leading-relaxed break-keep">
              {data.warning}
            </p>
          </div>

          {/* 블록 3: 필요한 처방 */}
          <div className="bg-white rounded-[24px] p-6 sm:p-7">
            <span className="text-[12px] font-bold text-[#3182F6] block mb-1">
              솔루션
            </span>
            <h2 className="text-[18px] sm:text-[19px] font-extrabold text-[#191F28] mb-2.5">
              지금 필요한 마음 처방
            </h2>
            <p className="text-[#333D4B] font-semibold text-[15px] sm:text-[16px] leading-relaxed break-keep">
              {data.prescription}
            </p>
          </div>

          {/* 블록 4: 마음 처방 한마디 (코발트 블루 틴트 원포인트 카드) */}
          <div className="bg-[#E8F3FF] rounded-[24px] p-6 sm:p-7">
            <span className="text-[12px] font-bold text-[#3182F6] block mb-1">
              모먼트로그의 한마디
            </span>
            <p className="text-[#191F28] font-bold text-[16px] sm:text-[17px] leading-relaxed break-keep">
              {data.comment}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
