import Header from "./_components/widget/Header";

export default function Gemini9Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50/50 text-zinc-900 font-sans">
      <Header />
      <main className="flex-1 flex flex-col">{children}</main>
    </div>
  );
}
