import Link from "next/link";
import { CalendarDays, ChevronRight, FileText, RotateCcw, ShieldCheck, WalletCards } from "lucide-react";
import { savedReports } from "../_components/fixture/data";
import { LinkButton } from "../_components/ui/button";

const tasks = [
  { title: "창업 캘린더", detail: "계약, 인테리어, 인허가 마일스톤", icon: CalendarDays },
  { title: "대출 한도 조사", detail: "보증재단, 은행권 조건 비교", icon: WalletCards },
  { title: "화재 보험", detail: "면적과 업종별 필수 담보 확인", icon: ShieldCheck },
];

export default function MyPage() {
  return (
    <main className="mx-auto min-h-[calc(100vh-4rem)] w-full max-w-7xl px-4 py-8 pb-24 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold text-emerald-700">마이페이지</p>
          <h1 className="mt-1 text-3xl font-black tracking-normal sm:text-5xl">내 상권 작업함</h1>
          <p className="mt-3 max-w-2xl leading-7 text-zinc-600">
            생성한 리포트, 저장한 필터, 창업 준비 작업을 파일 브라우저처럼 관리합니다.
          </p>
        </div>
        <LinkButton href="/gpt-5-5-6/onboarding" tone="line">
          <RotateCcw aria-hidden="true" size={17} />
          온보딩 다시 하기
        </LinkButton>
      </div>

      <section className="mt-7 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-lg border border-zinc-200 bg-white">
          <div className="border-b border-zinc-200 p-4">
            <h2 className="font-black">생성한 리포트</h2>
          </div>
          <div className="divide-y divide-zinc-200">
            {savedReports.map((report) => (
              <Link
                className="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-zinc-50"
                href="/gpt-5-5-6/report"
                key={report.title}
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-md bg-blue-50 text-blue-700">
                    <FileText aria-hidden="true" size={19} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-bold">{report.title}</span>
                    <span className="mt-1 block text-sm text-zinc-500">
                      {report.date} · {report.status}
                    </span>
                  </span>
                </span>
                <ChevronRight aria-hidden="true" className="shrink-0 text-zinc-400" size={18} />
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          {tasks.map((task) => {
            const Icon = task.icon;
            return (
              <article className="rounded-lg border border-zinc-200 bg-white p-4" key={task.title}>
                <div className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-md bg-emerald-50 text-emerald-700">
                    <Icon aria-hidden="true" size={19} />
                  </span>
                  <div>
                    <h2 className="font-black">{task.title}</h2>
                    <p className="mt-1 text-sm leading-6 text-zinc-600">{task.detail}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
