import { notFound } from "next/navigation";
import { AppShell } from "../../_components/widget/app-shell";
import { DistrictDetail } from "../../_components/widget/district-detail";
import { districts } from "../../_components/fixture/data";

export default async function DistrictPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = params;
  const district = districts.find((item) => item.id === id);

  if (!district) {
    notFound();
  }

  return (
    <AppShell
      eyebrow="District"
      title="상권 상세"
      subtitle="지도에서 클릭한 상권의 수치와 업종 구성을 자세히 확인합니다."
      actionHref="/gpt-5-4-mini-7/report"
      actionLabel="이 상권 리포트 만들기"
    >
      <DistrictDetail district={district} />
    </AppShell>
  );
}
