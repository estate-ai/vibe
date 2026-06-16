"use client";

import React, { useState } from "react";
import { FilterIcon, SparklesIcon } from "../ui/icons";


interface PlannerFormProps {
  onSearch: (recommendedIds: string[]) => void;
  onSelectDistrictById: (id: string) => void;
}

export const BusinessPlannerForm: React.FC<PlannerFormProps> = ({
  onSearch,
  onSelectDistrictById,
}) => {
  const [budget, setBudget] = useState("medium"); // low (<3000), medium (3000-1억), high (1억-3억), premium (3억+)
  const [sector, setSector] = useState("cafe"); // cafe, food, untact, salad
  const [targetAge, setTargetAge] = useState("2030"); // 1020, 2030, 3040, all
  const [priority, setPriority] = useState("traffic"); // traffic (유동인구), rent (가성비/저임대료), weekend (주말집중), ticket (높은객단가)

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 단순 매칭 알고리즘을 이용한 상권 랭킹 필터링 시뮬레이션
    // seogyo: 20대 중심, F&B, 주말집중형
    // yeoksam: 3040 오피스, 높은 객단가, 주중집중
    // seongsu: 2030 힙스터, 카페, 주말/주중 균형, 로컬브랜드
    // yeouido: 3040 오피스 & 주말쇼핑, 대형몰
    // jongno: 3050 직장인, 전통 한식/안정성

    const scoreBoard: Record<string, number> = {
      seogyo: 0,
      yeoksam: 0,
      seongsu: 0,
      yeouido: 0,
      jongno: 0,
    };

    // 업종 매칭
    if (sector === "cafe") {
      scoreBoard.seogyo += 3;
      scoreBoard.seongsu += 4;
      scoreBoard.yeouido += 2;
    } else if (sector === "food") {
      scoreBoard.seogyo += 3;
      scoreBoard.yeoksam += 4;
      scoreBoard.jongno += 4;
    } else if (sector === "untact") {
      scoreBoard.seogyo += 4;
      scoreBoard.seongsu += 2;
      scoreBoard.yeoksam += 2;
    } else if (sector === "salad") {
      scoreBoard.yeoksam += 4;
      scoreBoard.seongsu += 3;
      scoreBoard.yeouido += 3;
    }

    // 예산 매칭 (low 예산에는 서교/성수 골목이나 배달 특화, high/premium은 역삼, 여의도 중심가)
    if (budget === "low") {
      scoreBoard.seogyo += 3; // 이면 도로 공략 가능
      scoreBoard.seongsu += 2;
      scoreBoard.yeoksam += 0;
      scoreBoard.yeouido += 0;
      scoreBoard.jongno += 1;
    } else if (budget === "medium") {
      scoreBoard.seogyo += 3;
      scoreBoard.seongsu += 4;
      scoreBoard.jongno += 3;
    } else {
      scoreBoard.yeoksam += 4;
      scoreBoard.yeouido += 4;
      scoreBoard.seongsu += 2;
    }

    // 연령층 매칭
    if (targetAge === "1020") {
      scoreBoard.seogyo += 5;
      scoreBoard.seongsu += 2;
    } else if (targetAge === "2030") {
      scoreBoard.seogyo += 4;
      scoreBoard.seongsu += 5;
      scoreBoard.yeouido += 3;
    } else if (targetAge === "3040") {
      scoreBoard.yeoksam += 5;
      scoreBoard.yeouido += 4;
      scoreBoard.jongno += 3;
    } else {
      scoreBoard.jongno += 4;
      scoreBoard.yeouido += 4;
    }

    // 우선순위 매칭
    if (priority === "traffic") {
      scoreBoard.seogyo += 4;
      scoreBoard.yeoksam += 3;
      scoreBoard.seongsu += 3;
    } else if (priority === "rent") {
      scoreBoard.seogyo += 2; // 홍대는 겉보기와 달리 이면도로 저렴
      scoreBoard.jongno += 3;
    } else if (priority === "weekend") {
      scoreBoard.seogyo += 4;
      scoreBoard.seongsu += 3;
      scoreBoard.yeouido += 4; // 더현대 효과
    } else if (priority === "ticket") {
      scoreBoard.yeoksam += 5;
      scoreBoard.yeouido += 4;
      scoreBoard.jongno += 3;
    }

    // 점수가 높은 순으로 정렬하여 상위 2개 상권을 결과로 반환
    const sortedIds = Object.keys(scoreBoard).sort((a, b) => scoreBoard[b] - scoreBoard[a]);
    const recommended = sortedIds.slice(0, 2);

    onSearch(recommended);
    // 가장 매칭이 높은 상권 상세를 바로 로드
    if (recommended.length > 0) {
      onSelectDistrictById(recommended[0]);
    }
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm flex flex-col gap-5">
      <div className="flex items-center gap-2 border-b border-zinc-100 pb-3">
        <FilterIcon size={18} className="text-zinc-700" />
        <h3 className="font-bold text-zinc-900 text-sm">상권 길찾기 조건 입력</h3>
      </div>

      <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
        {/* 창업 예산 선택 */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-zinc-500">1. 가용 창업 예산</label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "low", label: "3천만원 이하" },
              { id: "medium", label: "3천 ~ 1억" },
              { id: "high", label: "1억 ~ 3억" },
              { id: "premium", label: "3억 이상" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setBudget(item.id)}
                className={`py-2 px-3 text-xs rounded-xl font-medium border text-center transition-all cursor-pointer ${
                  budget === item.id
                    ? "bg-zinc-900 border-zinc-900 text-white shadow-sm"
                    : "bg-white border-zinc-200 text-zinc-600 hover:bg-zinc-50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* 희망 창업 업종 */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-zinc-500">2. 창업 희망 업종</label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "cafe", label: "디저트 / 카페" },
              { id: "food", label: "한식 / 요리주점" },
              { id: "untact", label: "무인 스튜디오/편의점" },
              { id: "salad", label: "샐러드 / 웰빙식" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSector(item.id)}
                className={`py-2 px-3 text-xs rounded-xl font-medium border text-center transition-all cursor-pointer ${
                  sector === item.id
                    ? "bg-zinc-900 border-zinc-900 text-white shadow-sm"
                    : "bg-white border-zinc-200 text-zinc-600 hover:bg-zinc-50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* 주 타겟 고객군 */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-zinc-500">3. 주 타겟 연령층</label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "1020", label: "10대 ~ 20대 초반" },
              { id: "2030", label: "20대 중반 ~ 30대" },
              { id: "3040", label: "30대 후반 ~ 40대" },
              { id: "all", label: "가족단위 / 전연령" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTargetAge(item.id)}
                className={`py-2 px-3 text-xs rounded-xl font-medium border text-center transition-all cursor-pointer ${
                  targetAge === item.id
                    ? "bg-zinc-900 border-zinc-900 text-white shadow-sm"
                    : "bg-white border-zinc-200 text-zinc-600 hover:bg-zinc-50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* 중요 가치 기준 */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-zinc-500">4. 상권 입지 우선순위</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full py-2 px-3 text-xs rounded-xl border border-zinc-200 text-zinc-700 bg-white font-medium focus:outline-none focus:ring-1 focus:ring-zinc-500 cursor-pointer"
          >
            <option value="traffic">풍부한 유동인구 우선 (집객력)</option>
            <option value="rent">고정 임대료 최소화 (초기 안정성)</option>
            <option value="weekend">금~일 주말 상권 극대화 (집중도)</option>
            <option value="ticket">단가가 높은 프리미엄 고객군 (객단가)</option>
          </select>
        </div>

        {/* 매칭 실행 버튼 */}
        <button
          type="submit"
          className="mt-2 w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-md cursor-pointer transition-colors"
        >
          <SparklesIcon size={14} className="text-white" />
          <span>매칭 상권 길찾기</span>
        </button>
      </form>
    </div>
  );
};
