import Link from "next/link";
import { AppShell } from "./_components/widget/app-shell";
import { OverviewDashboard } from "./_components/widget/overview-dashboard";
import { Button } from "./_components/ui/button";

export default function GptMiniHome() {
  return (
    <AppShell
      eyebrow="Overview"
      title="gpt-5-4-mini-7"
      subtitle="메인 피드에서 온보딩, 지도, 리포트로 이어지는 전체 플로우의 시작점"
      actionHref="/gpt-5-4-mini-7/main"
      actionLabel="Main으로 이동"
    >
      <div className="space-y-6">
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/gpt-5-4-mini-7/main">Main</Link>
          </Button>
          <Button variant="soft" asChild>
            <Link href="/gpt-5-4-mini-7/onboarding">Onboarding</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/gpt-5-4-mini-7/map">Map</Link>
          </Button>
        </div>
        <OverviewDashboard />
      </div>
    </AppShell>
  );
}

