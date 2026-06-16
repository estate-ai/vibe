import Link from "next/link";
import { AppShell } from "../_components/widget/app-shell";
import { MapWorkspace } from "../_components/widget/map-workspace";
import { Button } from "../_components/ui/button";

export default function MapPage() {
  return (
    <AppShell
      eyebrow="Map"
      title="상권 탐색 지도"
      subtitle="폼으로 조건을 좁히고, 지도 카드와 AI 에이전트로 추천을 재정렬합니다."
      actionHref="/gpt-5-4-mini-7/report"
      actionLabel="리포트 생성"
    >
      <div className="space-y-6">
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/gpt-5-4-mini-7/onboarding">온보딩으로 돌아가기</Link>
          </Button>
          <Button variant="soft" asChild>
            <Link href="/gpt-5-4-mini-7/mypage">내 문서 보기</Link>
          </Button>
        </div>
        <MapWorkspace />
      </div>
    </AppShell>
  );
}

