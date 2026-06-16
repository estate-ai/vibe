'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ReportGeneratorWidget } from '../_components/widget/ReportGeneratorWidget';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../_components/ui/button';

export default function ReportPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center">
          <Button variant="ghost" size="sm" onClick={() => router.back()} className="mr-4 text-gray-500">
            <ArrowLeft size={20} className="mr-1" /> 목록으로
          </Button>
          <div className="text-sm font-medium text-gray-400">AI Report Workspace</div>
        </div>
      </header>

      <main className="px-4">
        <ReportGeneratorWidget initialQuery="역삼역 오피스 상권" />
      </main>
    </div>
  );
}
