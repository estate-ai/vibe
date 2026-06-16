import type { ReactNode } from "react";
import { AppShell } from "./_components/ui/shell";

export default function GptLayout({ children }: { children: ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
