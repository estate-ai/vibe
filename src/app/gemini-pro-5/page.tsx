import React from 'react';
import Link from 'next/link';
import { Button } from './_components/ui/button';
import { Card, CardContent } from './_components/ui/card';
import { mockCurations } from './_components/fixture/curation';
import { Map, MapPin, Search } from 'lucide-react';

export default function GeminiPro5MainPage() {
  return (
    <div className="min-h-screen bg-gray-50/50 pb-20">
      {/* Hero Section */}
      <section className="bg-white border-b border-gray-100 pt-20 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Badge className="bg-blue-50 text-blue-600 mb-4 px-4 py-1.5 rounded-full text-sm font-medium border border-blue-100">AI 기반 상권 분석의 새로운 기준</Badge>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            당신에게 딱 맞는 상권,<br className="hidden md:block" /> AI가 찾아드립니다.
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            막연한 상권 분석은 그만. 나만의 창업 성향을 분석하고 데이터에 기반한 최적의 입지를 추천받으세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/gemini-pro-5/onboarding">
              <Button size="lg" className="w-full sm:w-auto px-8 py-4 text-lg shadow-lg shadow-blue-200">
                내 창업 성향 알아보기 (온보딩)
              </Button>
            </Link>
            <Link href="/gemini-pro-5/map">
              <Button variant="outline" size="lg" className="w-full sm:w-auto px-8 py-4 text-lg bg-white">
                바로 지도에서 상권 찾기
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Curation Section */}
      <section className="max-w-5xl mx-auto px-4 mt-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">요즘 뜨는 상권 트렌드</h2>
          <Button variant="ghost">전체보기</Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockCurations.map((article) => (
            <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-gray-100 cursor-pointer group">
              <div className="h-40 overflow-hidden relative">
                <img 
                  src={article.imageUrl} 
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-white/90 backdrop-blur text-xs font-semibold px-2 py-1 rounded-md text-gray-800">
                    {article.category}
                  </span>
                </div>
              </div>
              <CardContent className="p-5">
                <h3 className="font-bold text-lg mb-2 text-gray-900 line-clamp-2">{article.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-2">{article.summary}</p>
                <div className="mt-4 flex items-center text-xs text-gray-400">
                  <span>읽는 시간 {article.readTime}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Bottom Nav Mock (If mobile view) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around p-3 md:hidden z-50 pb-safe">
        <Link href="/gemini-pro-5" className="flex flex-col items-center text-blue-600">
          <Search size={24} />
          <span className="text-[10px] mt-1 font-medium">탐색</span>
        </Link>
        <Link href="/gemini-pro-5/map" className="flex flex-col items-center text-gray-400">
          <Map size={24} />
          <span className="text-[10px] mt-1 font-medium">지도</span>
        </Link>
        <Link href="/gemini-pro-5/profile" className="flex flex-col items-center text-gray-400">
          <MapPin size={24} />
          <span className="text-[10px] mt-1 font-medium">마이</span>
        </Link>
      </div>
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
  return <span className={className}>{children}</span>
}
