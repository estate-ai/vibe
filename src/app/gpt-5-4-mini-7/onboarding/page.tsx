import Link from "next/link";
import { AppShell } from "../_components/widget/app-shell";
import { OnboardingFlow } from "../_components/widget/onboarding-flow";
import { Button } from "../_components/ui/button";

export default function OnboardingPage() {
  return (
    <AppShell
      eyebrow="Onboarding"
      title="유저 타워 생성"
      subtitle="짧은 질문을 통해 창업 성향을 정리하고 추천 상권을 바로 노출합니다."
      actionHref="/gpt-5-4-mini-7/map"
      actionLabel="추천 지도 보기"
    >
      <div className="space-y-6">
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/gpt-5-4-mini-7/map">추천 상권 확인</Link>
          </Button>
          <Button variant="soft" asChild>
            <Link href="/gpt-5-4-mini-7/report">리포트 초안 보기</Link>
          </Button>
        </div>
        <OnboardingFlow />
      </div>
    </AppShell>
  );
}

