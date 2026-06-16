import { Suspense } from "react";
import ReportWidget from "../_components/widget/ReportWidget";

export default function ReportPage() {
  return (
    <div className="flex-1 flex flex-col bg-zinc-50/10">
      <Suspense fallback={
        <div className="flex-1 flex items-center justify-center font-mono text-xs text-zinc-500">
          GENERATING REPORT DATABASE...
        </div>
      }>
        <ReportWidget />
      </Suspense>
    </div>
  );
}
