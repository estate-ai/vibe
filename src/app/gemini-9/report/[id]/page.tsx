"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { initialSavedReports, SavedReport } from "../../_components/fixture/reports";
import ReportWidget from "../../_components/widget/ReportWidget";
import { AlertCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ReportDetailPage() {
  const params = useParams();
  const reportId = params?.id as string;
  const [report] = useState<SavedReport | null>(() => {
    if (!reportId) return null;

    const savedReportsRaw = typeof window !== "undefined" ? localStorage.getItem("g9_saved_reports") : null;
    let localGenerated: SavedReport[] = [];
    if (savedReportsRaw) {
      try {
        localGenerated = JSON.parse(savedReportsRaw);
      } catch {
        localGenerated = [];
      }
    }

    const merged = [...localGenerated];
    initialSavedReports.forEach((initRep) => {
      if (!merged.some((r) => r.id === initRep.id)) {
        merged.push(initRep);
      }
    });

    return merged.find((r) => r.id === reportId) || null;
  });

  if (!report) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto">
        <AlertCircle className="h-10 w-10 text-rose-500 mb-2" />
        <h2 className="text-base font-bold text-zinc-950">리포트를 찾을 수 없습니다</h2>
        <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed">
          요청하신 리포트 식별자({reportId})가 삭제되었거나 존재하지 않는 데이터입니다. 마이페이지 목록에서 다시 확인해주세요.
        </p>
        <Link
          href="/gemini-9/mypage"
          className="mt-5 inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-5 text-xs font-bold text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          마이페이지 목록으로
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-zinc-50/10">
      <ReportWidget report={report} />
    </div>
  );
}
