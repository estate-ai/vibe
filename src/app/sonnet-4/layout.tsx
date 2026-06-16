import type { Metadata } from "next";
import Navbar from "./_components/ui/Navbar";

export const metadata: Metadata = {
  title: "상권나침반 | AI 상권 분석 서비스",
  description:
    "AI가 당신의 창업 성향을 분석하고, 최적의 상권을 추천합니다. 임대료 추이, 경쟁 밀도, 생존율 데이터를 기반으로 합리적인 창업 결정을 지원합니다.",
};

export default function Sonnet4Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
    </div>
  );
}
