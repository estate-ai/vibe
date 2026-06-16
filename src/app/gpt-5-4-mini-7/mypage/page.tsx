import Link from "next/link";
import { AppShell } from "../_components/widget/app-shell";
import { LibraryDashboard } from "../_components/widget/library-dashboard";
import { Button } from "../_components/ui/button";

export default function MyPage() {
  return (
    <AppShell
      eyebrow="My Page"
      title="개인 문서 보관함"
      subtitle="리포트, 온보딩 결과, 창업 준비 체크리스트를 관리합니다."
      actionHref="/gpt-5-4-mini-7/onboarding"
      actionLabel="새 온보딩"
    >
      <div className="space-y-6">
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/gpt-5-4-mini-7/report">리포트 생성</Link>
          </Button>
          <Button variant="soft" asChild>
            <Link href="/gpt-5-4-mini-7/map">지도 다시 보기</Link>
          </Button>
        </div>
        <LibraryDashboard />
      </div>
    </AppShell>
  );
}

