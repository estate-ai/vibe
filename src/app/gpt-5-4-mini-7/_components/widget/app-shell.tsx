import Link from "next/link";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

const sections = [
  ["Main", "/gpt-5-4-mini-7/main"],
  ["Onboarding", "/gpt-5-4-mini-7/onboarding"],
  ["Map", "/gpt-5-4-mini-7/map"],
  ["Report", "/gpt-5-4-mini-7/report"],
  ["My Page", "/gpt-5-4-mini-7/mypage"],
];

export function AppShell({
  title,
  subtitle,
  eyebrow,
  children,
  actionHref,
  actionLabel,
}: {
  title: string;
  subtitle: string;
  eyebrow: string;
  children: React.ReactNode;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-6 xl:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="space-y-4">
          <Card className="sticky top-6 space-y-4">
            <Badge tone="warm">{eyebrow}</Badge>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
              <p className="mt-2 text-sm leading-6 text-zinc-600">{subtitle}</p>
            </div>
            {actionHref && actionLabel ? (
              <Button className="w-full" asChild>
                <Link href={actionHref}>{actionLabel}</Link>
              </Button>
            ) : null}
          </Card>
          <Card className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Navigator
            </p>
            <div className="flex flex-col gap-2">
              {sections.map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-2xl border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
                >
                  {label}
                </Link>
              ))}
            </div>
          </Card>
        </aside>
        <div>{children}</div>
      </div>
    </main>
  );
}

