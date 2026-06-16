import Link from "next/link";
import { AppShell } from "../_components/widget/app-shell";
import { OverviewDashboard } from "../_components/widget/overview-dashboard";
import { Button } from "../_components/ui/button";

export default function MainPage() {
  return (
    <AppShell
      eyebrow="Main"
      title="큐레이션 중심 메인"
      subtitle="게시글과 추천 상권을 먼저 보여주고, 유저를 온보딩 또는 지도 흐름으로 보냅니다."
      actionHref="/gpt-5-4-mini-7/onboarding"
      actionLabel="온보딩 시작"
    >
      <div className="space-y-6">
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/gpt-5-4-mini-7/onboarding">설문 시작</Link>
          </Button>
          <Button variant="soft" asChild>
            <Link href="/gpt-5-4-mini-7/map">지도 탐색</Link>
          </Button>
        </div>
        <OverviewDashboard />
      </div>
    </AppShell>
  );
}

