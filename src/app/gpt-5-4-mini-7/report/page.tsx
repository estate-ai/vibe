import Link from "next/link";
import { AppShell } from "../_components/widget/app-shell";
import { ReportStudio } from "../_components/widget/report-studio";
import { Button } from "../_components/ui/button";

export default function ReportPage() {
  return (
    <AppShell
      eyebrow="Report"
      title="AI 리포트 스튜디오"
      subtitle="대화 기록을 기반으로 상권 분석 문서를 빠르게 조립합니다."
      actionHref="/gpt-5-4-mini-7/mypage"
      actionLabel="개인 페이지 보기"
    >
      <div className="space-y-6">
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/gpt-5-4-mini-7/district/hongdae-backstreet">
              상권 상세로 이동
            </Link>
          </Button>
          <Button variant="soft" asChild>
            <Link href="/gpt-5-4-mini-7/mypage">저장함 보기</Link>
          </Button>
        </div>
        <ReportStudio />
      </div>
    </AppShell>
  );
}

