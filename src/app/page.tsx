import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            To get started, edit the page.tsx file.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className="flex md:flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full bg-blue-600 px-5 text-white transition-colors hover:bg-blue-700 md:w-[180px] font-bold"
            href="/gemini-1"
          >
            Gemini-1 바로가기 →
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full bg-indigo-600 px-5 text-white transition-colors hover:bg-indigo-700 md:w-[180px] font-bold"
            href="/opus-3"
          >
            Opus-3 바로가기 →
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full bg-purple-600 px-5 text-white transition-colors hover:bg-purple-700 md:w-[180px] font-bold"
            href="/sonnet-4"
          >
            Sonnet-4 바로가기 →
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full bg-zinc-950 px-5 text-white transition-colors hover:bg-zinc-800 md:w-[180px] font-bold dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            href="/gemini-2"
          >
            Gemini-2 바로가기 →
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full bg-cyan-600 px-5 text-white transition-colors hover:bg-cyan-700 md:w-[180px] font-bold"
            href="/gemini-pro-5"
          >
            Gemini-Pro-5 바로가기 →
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full bg-stone-700 px-5 text-white transition-colors hover:bg-stone-800 md:w-[200px] font-bold"
            href="/gpt-5-4-mini-7"
          >
            GPT-5-4-Mini-7 바로가기 →
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full bg-emerald-600 px-5 text-white transition-colors hover:bg-emerald-700 md:w-[190px] font-bold"
            href="/gpt-5-5-6"
          >
            GPT-5-5-6 바로가기 →
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full bg-rose-600 px-5 text-white transition-colors hover:bg-rose-700 md:w-[190px] font-bold"
            href="/gemini-9"
          >
            Gemini-9 바로가기 →
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full bg-rose-600 px-5 text-white transition-colors hover:bg-rose-700 md:w-[180px] font-bold"
            href="/gemini-8"
          >
            Gemini-8 바로가기 →
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full bg-blue-600 px-5 text-white transition-colors hover:bg-blue-700 md:w-[180px] font-bold"
            href="/gemini-10"
          >
            Gemini-10 바로가기 →
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full bg-indigo-600 px-5 text-white transition-colors hover:bg-indigo-700 md:w-[180px] font-bold"
            href="/gemini-11"
          >
            Gemini-11 바로가기 →
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-none bg-blue-600 px-5 text-white transition-colors hover:bg-blue-700 md:w-[180px] font-bold"
            href="/gemini-12"
          >
            Gemini-12 바로가기 →
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-md bg-indigo-600 px-5 text-white transition-colors hover:bg-indigo-700 md:w-[180px] font-bold"
            href="/gemini-13"
          >
            Gemini-13 바로가기 →
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-none bg-indigo-600 px-5 text-white transition-colors hover:bg-indigo-700 md:w-[180px] font-bold"
            href="/gemini-14"
          >
            Gemini-14 바로가기 →
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-lg bg-blue-600 px-5 text-white transition-colors hover:bg-blue-700 md:w-[180px] font-bold"
            href="/gemini-15"
          >
            Gemini-15 바로가기 →
          </a>
        </div>
      </main>
    </div>
  );
}
