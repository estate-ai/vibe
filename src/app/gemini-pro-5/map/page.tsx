'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapWidget } from '../_components/widget/MapWidget';
import { DistrictDetailWidget } from '../_components/widget/DistrictDetailWidget';
import { AIAgentSidebar } from '../_components/widget/AIAgentSidebar';
import { District } from '../_components/fixture/districts';
import { Button } from '../_components/ui/button';
import { Search, Filter, Bot, ArrowLeft } from 'lucide-react';

export default function MapPage() {
  const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [initialAiMessage, setInitialAiMessage] = useState('지도에서 원하는 상권을 선택하거나, 찾고 있는 상권의 조건을 말씀해주세요.');
  const router = useRouter();

  const handleChatStart = (msg: string) => {
    setInitialAiMessage(msg);
    setIsAIOpen(true);
    // In a real app, we might navigate to report page if it's explicitly asking for report
    if (msg.includes('리포트')) {
       router.push('/gemini-pro-5/report');
    }
  };

  return (
    <div className="h-screen w-full flex flex-col overflow-hidden bg-gray-100 relative">
      {/* Header/Search Area */}
      <div className="absolute top-4 left-4 right-4 md:left-24 md:right-auto md:w-96 z-10 space-y-3">
        <div className="flex gap-2 items-center">
          <Button variant="secondary" size="sm" className="bg-white shadow-sm h-12 w-12 rounded-2xl p-0 shrink-0" onClick={() => router.push('/gemini-pro-5')}>
            <ArrowLeft size={20} />
          </Button>
          <div className="relative flex-1">
            <input 
              type="text" 
              placeholder="예: 예산 5천만원 배달 상권"
              className="w-full h-12 rounded-2xl pl-12 pr-4 bg-white shadow-md border-0 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          </div>
          <Button variant="secondary" size="sm" className="bg-white shadow-sm h-12 w-12 rounded-2xl p-0 shrink-0 md:hidden">
            <Filter size={18} />
          </Button>
        </div>
        
        {/* Filter tags */}
        <div className="hidden md:flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['1인가구 밀집', '월매출 5천 이상', '배달 수요', '소자본'].map(tag => (
            <span key={tag} className="px-3 py-1.5 bg-white shadow-sm rounded-full text-xs font-medium text-gray-600 whitespace-nowrap cursor-pointer hover:bg-gray-50">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Main Map Content */}
      <div className="flex-1 relative w-full h-full p-2">
        <MapWidget onDistrictClick={(d) => setSelectedDistrict(d)} />
      </div>

      {/* Widgets */}
      <DistrictDetailWidget 
        district={selectedDistrict} 
        onClose={() => setSelectedDistrict(null)}
        onChatStart={handleChatStart}
      />
      
      <AIAgentSidebar 
        isOpen={isAIOpen} 
        onClose={() => setIsAIOpen(false)}
        initialMessage={initialAiMessage}
      />

      {/* AI Floating Button (if sidebar closed) */}
      {!isAIOpen && (
        <button 
          onClick={() => setIsAIOpen(true)}
          className="absolute bottom-6 right-6 w-14 h-14 bg-blue-600 rounded-full shadow-lg shadow-blue-300 flex items-center justify-center text-white hover:bg-blue-700 transition-colors z-30"
        >
          <Bot size={28} />
        </button>
      )}
    </div>
  );
}
