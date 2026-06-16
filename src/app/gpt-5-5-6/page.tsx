import Image from "next/image";
import { ArrowRight, BarChart3, Compass, MapPinned, Sparkles } from "lucide-react";
import mapReference from "../../../docs/assets/image (3).png";
import reportReference from "../../../docs/assets/image (2).png";
import { districts, posts } from "./_components/fixture/data";
import { LinkButton } from "./_components/ui/button";

export default function GptHomePage() {
  const primary = districts[0];

  return (
    <main className="pb-20">
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-10">
          <div>
            <p className="inline-flex items-center gap-2 rounded-md bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700">
              <Sparkles aria-hidden="true" size={16} />
              유저 타워와 상권 타워를 분리한 추천 흐름
            </p>
            <h1 className="mt-6 max-w-2xl text-4xl font-black tracking-normal text-zinc-950 sm:text-6xl">
              Vibe District
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-600">
              가벼운 온보딩, 구체적인 사업 조건, 지도 기반 필터링을 독립된 세 흐름으로 제공하는
              창업 상권 탐색 워크스페이스입니다.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/gpt-5-5-6/onboarding" tone="accent">
                성향 분석 시작
                <ArrowRight aria-hidden="true" size={17} />
              </LinkButton>
              <LinkButton href="/gpt-5-5-6/map" tone="line">
                지도에서 바로 찾기
                <MapPinned aria-hidden="true" size={17} />
              </LinkButton>
            </div>
            <div className="mt-8 grid max-w-2xl grid-cols-3 gap-3">
              {[
                ["추천", `${primary.match}점`],
                ["유동", primary.footTraffic],
                ["생존률", `${primary.survival}%`],
              ].map(([label, value]) => (
                <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3" key={label}>
                  <p className="text-xs font-bold text-zinc-500">{label}</p>
                  <p className="mt-1 text-lg font-black">{value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4">
            <div className="overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100">
              <Image
                alt="지도 기반 상권 찾기 폼 레퍼런스"
                className="h-auto w-full"
                placeholder="blur"
                priority
                src={mapReference}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-zinc-200 bg-white p-4">
                <div className="flex items-center gap-2">
                  <Compass aria-hidden="true" className="text-blue-700" size={20} />
                  <h2 className="font-bold">상권 추천</h2>
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  예산, 업종, 타겟 고객을 지도 위 후보지와 즉시 연결합니다.
                </p>
              </div>
              <div className="rounded-lg border border-zinc-200 bg-white p-4">
                <div className="flex items-center gap-2">
                  <BarChart3 aria-hidden="true" className="text-emerald-700" size={20} />
                  <h2 className="font-bold">업종 분석</h2>
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  생존률, 밀집도, 성장률로 프랜차이즈 적합도를 비교합니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-[1fr_420px]">
          <div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-emerald-700">큐레이션</p>
                <h2 className="mt-1 text-2xl font-black">오늘 볼 만한 창업 인사이트</h2>
              </div>
              <LinkButton href="/gpt-5-5-6/report" tone="line">
                리포트 만들기
              </LinkButton>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {posts.map((post) => (
                <article className="rounded-lg border border-zinc-200 bg-white p-5" key={post.title}>
                  <span className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-bold text-zinc-600">
                    {post.tag} · {post.readTime}
                  </span>
                  <h3 className="mt-4 text-lg font-black leading-6">{post.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">{post.summary}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white">
            <Image
              alt="AI 리포트 페이지 레퍼런스"
              className="h-auto w-full"
              placeholder="blur"
              src={reportReference}
            />
            <div className="p-4">
              <h2 className="font-bold">대화가 리포트에 반영되는 구조</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                에이전트가 사용자의 예산, 운영 선호, 리스크 기준을 문서 섹션으로 정리합니다.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
