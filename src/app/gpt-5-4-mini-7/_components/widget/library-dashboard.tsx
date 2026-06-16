import Link from "next/link";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardDescription, CardTitle } from "../ui/card";
import { prepChecklist } from "../fixture/data";

const libraryItems = [
  {
    title: "홍대 뒷골목 리포트",
    meta: "생성됨 · 2026.06.12",
    status: "완료",
  },
  {
    title: "신대방 남측 온보딩 스냅샷",
    meta: "저장됨 · 2026.06.10",
    status: "검토",
  },
  {
    title: "역삼 오피스권 폼",
    meta: "초안 · 2026.06.08",
    status: "진행중",
  },
];

export function LibraryDashboard() {
  return (
    <div className="space-y-6">
      <Card className="bg-white">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div>
            <Badge tone="warm">My Page</Badge>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">
              리포트와 폼을 파일 브라우징처럼 관리하는 개인 공간
            </h2>
            <p className="mt-3 text-sm leading-7 text-zinc-600">
              생성한 리포트, 온보딩 결과, 그리고 창업 준비 체크리스트를 한 화면에서
              이어서 확인할 수 있게 구성했습니다.
            </p>
          </div>
          <Button asChild>
            <Link href="/gpt-5-4-mini-7/onboarding">온보딩 새로 시작</Link>
          </Button>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <Card className="space-y-4">
          <CardTitle>저장된 문서</CardTitle>
          <div className="space-y-3">
            {libraryItems.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200 p-4"
              >
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-zinc-600">{item.meta}</p>
                </div>
                <Badge tone={item.status === "완료" ? "green" : "outline"}>{item.status}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <CardTitle>창업 준비</CardTitle>
          <CardDescription>
            상권 선택 이후 바로 챙겨야 하는 다음 단계입니다.
          </CardDescription>
          <div className="space-y-3">
            {prepChecklist.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-zinc-200 bg-[#fbf7f0] px-4 py-3 text-sm text-zinc-700"
              >
                {item}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

