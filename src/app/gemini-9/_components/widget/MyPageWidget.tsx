"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { initialSavedReports, SavedReport } from "../fixture/reports";
import { userTowers, UserTower } from "../fixture/onboarding";
import {
  FileText,
  Trash2,
  Award,
  Calendar,
  DollarSign,
  ShieldCheck,
  Info,
  RefreshCw,
} from "lucide-react";

export default function MyPageWidget() {
  const router = useRouter();
  const [reports, setReports] = useState<SavedReport[]>([]);
  const [userTower, setUserTower] = useState<UserTower | null>(null);

  // Startup Checklist state
  const defaultChecklist = [
    { id: 1, text: "상권 분석 및 최종 업종 매칭 완료", checked: true },
    { id: 2, text: "자금 조달 계획 수립 및 대출 한도 조회", checked: false },
    { id: 3, text: "점포 가계약 및 권리금/보증금 협상", checked: false },
    {
      id: 4,
      text: "위생 교육 수료 및 보건소 보건증 신규 발급",
      checked: false,
    },
    { id: 5, text: "구청 위생과 영업 신고서 접수", checked: false },
    {
      id: 6,
      text: "세무서 사업자 등록 신청 및 세금 혜택 체크",
      checked: false,
    },
    {
      id: 7,
      text: "인테리어 평면 레이아웃 도면 확정 및 주방 공사",
      checked: false,
    },
    {
      id: 8,
      text: "카드사 가맹점 번호 신청 및 포스(POS) 연동",
      checked: false,
    },
    {
      id: 9,
      text: "배달 대행업체 계약 및 배달의민족/쿠팡이츠 입점 신청",
      checked: false,
    },
    { id: 10, text: "개업 리허설 시뮬레이션 및 그랜드 오픈", checked: false },
  ];
  const [checklist, setChecklist] = useState(defaultChecklist);

  // Loan calculator states
  const [creditScore, setCreditScore] = useState("excellent"); // excellent, good, normal
  const [annualIncome, setAnnualIncome] = useState(45); // in million KRW
  const [collateralValue, setCollateralValue] = useState(0); // in million KRW
  const [loanResult, setLoanResult] = useState<{
    amount: number;
    rate: number;
  } | null>(null);

  // Fire Insurance states
  const [spaceSize, setSpaceSize] = useState("20"); // 10, 20, 35, 50+
  const [insuranceSector, setInsuranceSector] = useState("요식업-화기다룸"); // 요식업-화기다룸, 요식업-일반, 비요식-소매
  const [insuranceEstimate, setInsuranceEstimate] = useState<number | null>(
    null,
  );
  const [isSubmittingInsurance, setIsSubmittingInsurance] = useState(false);

  // On mount
  useEffect(() => {
    // 1. User profile
    const savedTower = localStorage.getItem("g9_user_tower");
    if (savedTower && userTowers[savedTower]) {
      const timer = setTimeout(() => {
        setUserTower(userTowers[savedTower]);
      }, 0);
      return () => clearTimeout(timer);
    }

    // 2. Saved reports: merge default reports with localStorage generated ones
    const savedReportsRaw = localStorage.getItem("g9_saved_reports");
    let localGenerated: SavedReport[] = [];
    if (savedReportsRaw) {
      try {
        localGenerated = JSON.parse(savedReportsRaw);
      } catch (_e) {
        localGenerated = [];
      }
    }

    // De-duplicate: filter initial reports that aren't already overridden
    const merged = [...localGenerated];
    initialSavedReports.forEach((initRep) => {
      if (!merged.some((r) => r.id === initRep.id)) {
        merged.push(initRep);
      }
    });
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReports(merged);

    // 3. Checklist persistent load
    const savedChecklist = localStorage.getItem("g9_startup_checklist");
    if (savedChecklist) {
      try {
        setChecklist(JSON.parse(savedChecklist));
      } catch (_e) {
        setChecklist(defaultChecklist);
      }
    }
  }, [defaultChecklist]);

  // Sync checklist changes
  const handleToggleCheck = (id: number) => {
    const updated = checklist.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item,
    );
    setChecklist(updated);
    localStorage.setItem("g9_startup_checklist", JSON.stringify(updated));
  };

  // Delete Report
  const handleDeleteReport = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("정말 이 리포트를 삭제하시겠습니까?")) return;

    const filtered = reports.filter((r) => r.id !== id);
    setReports(filtered);

    // Update localStorage for generated ones
    const savedReportsRaw = localStorage.getItem("g9_saved_reports");
    if (savedReportsRaw) {
      try {
        const localList: SavedReport[] = JSON.parse(savedReportsRaw);
        const updatedLocal = localList.filter((r) => r.id !== id);
        localStorage.setItem("g9_saved_reports", JSON.stringify(updatedLocal));
      } catch (_e) {
        // ignore
      }
    }
  };

  // Reset Onboarding
  const handleResetProfile = () => {
    if (!confirm("진단 결과를 초기화하고 다시 성향 테스트를 진행하시겠습니까?"))
      return;
    localStorage.removeItem("g9_user_tower");
    window.dispatchEvent(new Event("g9_user_tower_updated"));
    router.push("/gemini-9/onboarding");
  };

  // Calculate Loan
  const handleCalculateLoan = (e: React.FormEvent) => {
    e.preventDefault();
    let multiplier = 1.5;
    let baseRate = 4.2;

    if (creditScore === "excellent") {
      multiplier = 2.2;
      baseRate = 3.9;
    } else if (creditScore === "good") {
      multiplier = 1.7;
      baseRate = 4.8;
    } else {
      multiplier = 1.0;
      baseRate = 6.2;
    }

    const calculatedAmount = Math.round(
      annualIncome * multiplier + collateralValue * 0.6,
    );
    // Max ceiling
    const finalAmount = Math.min(calculatedAmount, 35000); // Max 3억 5천

    setLoanResult({
      amount: finalAmount,
      rate: Number((baseRate + (collateralValue > 0 ? -0.4 : 0)).toFixed(2)),
    });
  };

  // Fire Insurance Calculator
  const handleCalculateInsurance = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingInsurance(true);

    setTimeout(() => {
      let basePrice = 12000;
      const space = Number(spaceSize);

      if (insuranceSector === "요식업-화기다룸") {
        basePrice = space * 1200 + 15000;
      } else if (insuranceSector === "요식업-일반") {
        basePrice = space * 900 + 12000;
      } else {
        basePrice = space * 650 + 9000;
      }

      setInsuranceEstimate(Math.round(basePrice));
      setIsSubmittingInsurance(false);
    }, 800);
  };

  const completedCount = checklist.filter((c) => c.checked).length;
  const progressPercent = Math.round((completedCount / checklist.length) * 100);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight">
          마이페이지 & 창업 키트
        </h1>
        <p className="text-sm text-zinc-500 mt-1">
          저장한 분석 리포트를 관리하고 창업 인허가 일정 및 제휴 금융 상품을
          모의 조회하세요.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: User profile & saved reports (Span 2) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* User Tower Profile Card */}
          <div className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            {userTower ? (
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 shadow-sm">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-zinc-950 text-base">
                      {userTower.title}
                    </h3>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${userTower.badgeColor} ${userTower.borderColor}`}
                    >
                      성향 일치
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed max-w-lg">
                    {userTower.description}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-zinc-50 border border-zinc-150 text-zinc-400">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-zinc-950 text-base">
                    미분석 유저 프로필
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    성향 설문 조사를 진행하시면 귀하의 예산에 맞춘 전문 맞춤형
                    피드백을 수령하실 수 있습니다.
                  </p>
                </div>
              </div>
            )}

            <button
              onClick={handleResetProfile}
              className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 text-xs font-bold text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50 transition-colors"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              다시 진단하기
            </button>
          </div>

          {/* Saved Reports Browser */}
          <div className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm flex-1 flex flex-col">
            <h2 className="text-base font-bold text-zinc-900 flex items-center gap-2 mb-4.5">
              <FileText className="h-5 w-5 text-indigo-600" />
              보관 중인 분석 리포트 목록 ({reports.length})
            </h2>

            {reports.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-12 text-zinc-400 border border-dashed border-zinc-200 rounded-2xl">
                <Info className="h-9 w-9 text-zinc-300 mb-2" />
                <p className="text-sm font-bold text-zinc-500">
                  생성된 리포트가 없습니다
                </p>
                <p className="text-xs text-zinc-400 mt-1.5">
                  지도 찾기 폼의 [AI 심층 리포트 생성]을 실행하면 나만의
                  보고서가 이곳에 평생 저장됩니다.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {reports.map((rep) => (
                  <div
                    key={rep.id}
                    onClick={() => router.push(`/gemini-9/report/${rep.id}`)}
                    className="group border border-zinc-200 hover:border-indigo-300 bg-white rounded-2xl p-4.5 flex flex-col justify-between cursor-pointer transition-all shadow-sm relative overflow-hidden"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-3 mb-2.5">
                        <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-md">
                          {rep.districtName.split(" ")[0]} · {rep.sector}
                        </span>
                        <button
                          onClick={(e) => handleDeleteReport(rep.id, e)}
                          className="text-zinc-400 hover:text-red-600 transition-colors p-1 rounded-lg hover:bg-zinc-50"
                          title="리포트 삭제"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <h4 className="font-bold text-zinc-950 text-xs sm:text-sm group-hover:text-indigo-600 transition-colors line-clamp-2 leading-snug mb-2">
                        {rep.title}
                      </h4>
                      <p className="text-xs text-zinc-500 line-clamp-3 leading-relaxed mb-4">
                        {rep.summary}
                      </p>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-zinc-400 font-bold border-t border-zinc-100 pt-3">
                      <span>분석일자: {rep.date}</span>
                      <span className="text-indigo-600 group-hover:translate-x-0.5 transition-transform">
                        리포트 열기 →
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right column: Startup Checklist & Tools (Span 1) */}
        <div className="flex flex-col gap-6">
          {/* Startup Checklist */}
          <div className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm flex flex-col">
            <h2 className="text-base font-bold text-zinc-900 flex items-center gap-2 mb-3">
              <Calendar className="h-5 w-5 text-indigo-600" />
              10대 점포 개업 타임라인
            </h2>

            {/* Progress Bar */}
            <div className="mb-4.5">
              <div className="flex justify-between items-center text-[11px] font-bold text-zinc-500 mb-1.5">
                <span>창업 인허가 완수 현황</span>
                <span className="text-indigo-600">
                  {completedCount} / {checklist.length} ({progressPercent}%)
                </span>
              </div>
              <div className="w-full h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-600 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Checklist items */}
            <div className="flex flex-col gap-2 max-h-76 overflow-y-auto pr-1">
              {checklist.map((item) => (
                <label
                  key={item.id}
                  className={`flex items-start gap-2.5 p-2 rounded-xl border cursor-pointer select-none transition-colors ${
                    item.checked
                      ? "border-zinc-150 bg-zinc-50/50 text-zinc-400 line-through"
                      : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50/30"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => handleToggleCheck(item.id)}
                    className="mt-0.5 h-3.5 w-3.5 accent-indigo-600 cursor-pointer"
                  />
                  <span className="text-xs font-semibold leading-normal">
                    {item.id}. {item.text}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Quick Loan limits Tool */}
          <div className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm">
            <h2 className="text-base font-bold text-zinc-900 flex items-center gap-2 mb-1.5">
              <DollarSign className="h-5 w-5 text-indigo-600" />
              신용보증재단 연계 대출조회
            </h2>
            <p className="text-[11px] text-zinc-400 mb-4">
              가상 창업 자금 한도를 신용 등급 기준으로 가산출합니다.
            </p>

            <form
              onSubmit={handleCalculateLoan}
              className="flex flex-col gap-3"
            >
              <div>
                <label className="text-[10px] font-bold text-zinc-500">
                  신용 평점 등급
                </label>
                <select
                  value={creditScore}
                  onChange={(e) => setCreditScore(e.target.value)}
                  className="w-full h-9 mt-1 px-2.5 rounded-lg border border-zinc-200 bg-white text-xs font-semibold text-zinc-800 outline-none"
                >
                  <option value="excellent">
                    우량 (1-2등급 / KCB 900점 이상)
                  </option>
                  <option value="good">일반 (3-5등급 / KCB 750점 이상)</option>
                  <option value="normal">
                    보통 (6등급 이하 / KCB 600점 이상)
                  </option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-zinc-500">
                  작년 기준 연소득액
                </label>
                <div className="relative mt-1 flex items-center">
                  <input
                    type="number"
                    value={annualIncome}
                    onChange={(e) => setAnnualIncome(Number(e.target.value))}
                    className="w-full h-9 pl-3 pr-8 rounded-lg border border-zinc-200 text-xs font-semibold outline-none focus:border-indigo-500"
                  />
                  <span className="absolute right-3 text-[10px] font-bold text-zinc-400">
                    만원
                  </span>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-zinc-500">
                  보유 담보 자금 (부동산 등)
                </label>
                <div className="relative mt-1 flex items-center">
                  <input
                    type="number"
                    value={collateralValue}
                    onChange={(e) => setCollateralValue(Number(e.target.value))}
                    className="w-full h-9 pl-3 pr-8 rounded-lg border border-zinc-200 text-xs font-semibold outline-none focus:border-indigo-500"
                  />
                  <span className="absolute right-3 text-[10px] font-bold text-zinc-400">
                    만원
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-9 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white shadow shadow-indigo-100 transition-all hover:scale-[1.01]"
              >
                한도 산출하기
              </button>
            </form>

            {loanResult && (
              <div className="mt-4 p-4 border border-indigo-100 bg-indigo-50/20 rounded-2xl flex flex-col gap-1.5">
                <span className="text-[10px] font-bold text-indigo-700">
                  모의 신용 한도조회 결과
                </span>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-zinc-500 font-semibold">
                    최대 한도
                  </span>
                  <span className="text-sm font-extrabold text-zinc-900">
                    {(loanResult.amount * 10000).toLocaleString()} 원
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-zinc-500 font-semibold">
                    예상 이율
                  </span>
                  <span className="text-xs font-bold text-indigo-600">
                    연 {loanResult.rate}% 선 (변동)
                  </span>
                </div>
                <p className="text-[9px] text-zinc-400 mt-1 leading-normal">
                  * 실제 보증 심사 시 보증 신용보증재단 연계 심사 결과와 오차가
                  날 수 있습니다.
                </p>
              </div>
            )}
          </div>

          {/* Fire Insurance Estimate */}
          <div className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm">
            <h2 className="text-base font-bold text-zinc-900 flex items-center gap-2 mb-1.5">
              <ShieldCheck className="h-5 w-5 text-indigo-600" />
              다중이용업소 화재자재 보험
            </h2>
            <p className="text-[11px] text-zinc-400 mb-4">
              다중이용업소 의무화 소방 화재보험 보장 요율 조회.
            </p>

            <form
              onSubmit={handleCalculateInsurance}
              className="flex flex-col gap-3"
            >
              <div>
                <label className="text-[10px] font-bold text-zinc-500">
                  매장 바닥 실면적 규모
                </label>
                <select
                  value={spaceSize}
                  onChange={(e) => setSpaceSize(e.target.value)}
                  className="w-full h-9 mt-1 px-2.5 rounded-lg border border-zinc-200 bg-white text-xs font-semibold text-zinc-800 outline-none"
                >
                  <option value="10">10평형 미만 (소형)</option>
                  <option value="20">20평형대 (표준 요식업)</option>
                  <option value="35">35평형대 (대형 가맹)</option>
                  <option value="50">50평형 이상 (대형 로드숍)</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-zinc-500">
                  화기 사용 업태
                </label>
                <select
                  value={insuranceSector}
                  onChange={(e) => setInsuranceSector(e.target.value)}
                  className="w-full h-9 mt-1 px-2.5 rounded-lg border border-zinc-200 bg-white text-xs font-semibold text-zinc-800 outline-none"
                >
                  <option value="요식업-화기다룸">
                    요식 F&B (화기 사용 - 고기집, 치킨점 등)
                  </option>
                  <option value="요식업-일반">
                    요식 F&B (화기 미사용 - 샌드위치, 완제품 등)
                  </option>
                  <option value="비요식-소매">
                    비요식업 (의류 도소매, 일반 사무 등)
                  </option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isSubmittingInsurance}
                className="w-full h-9 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white shadow shadow-indigo-100 transition-all hover:scale-[1.01]"
              >
                {isSubmittingInsurance ? "연산 중..." : "보험료 조회하기"}
              </button>
            </form>

            {insuranceEstimate && (
              <div className="mt-4 p-4 border border-indigo-100 bg-indigo-50/20 rounded-2xl flex flex-col gap-1">
                <span className="text-[10px] font-bold text-indigo-700">
                  월 예상 화재보험료
                </span>
                <span className="text-base font-extrabold text-zinc-900">
                  {insuranceEstimate.toLocaleString()} 원{" "}
                  <span className="text-xs text-zinc-400 font-bold">/ 월</span>
                </span>
                <p className="text-[9px] text-zinc-400 mt-1 leading-normal">
                  * 실화책임법에 의거한 의무 대물/대인 보장 한도 20억 충족 플랜
                  기준입니다.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
