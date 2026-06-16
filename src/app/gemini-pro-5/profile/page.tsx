'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '../_components/ui/button';
import { Card, CardContent } from '../_components/ui/card';
import { Badge } from '../_components/ui/badge';
import { mockReports } from '../_components/fixture/reports';
import { ArrowLeft, Calendar, FileText, Settings, ShieldCheck, Wallet } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10 px-4 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Link href="/gemini-pro-5" className="text-gray-500 hover:text-gray-900">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-lg font-bold">마이 페이지</h1>
          <Button variant="ghost" size="sm" className="px-2">
            <Settings size={20} className="text-gray-500" />
          </Button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 pt-6 space-y-6">
        {/* User Info */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold">
            예
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">예비 창업가님</h2>
            <Badge variant="secondary">소자본 배달선호 창업가</Badge>
          </div>
        </section>

        {/* Quick Menu */}
        <section className="grid grid-cols-4 gap-3">
          {[
            { icon: Calendar, label: '창업 캘린더', color: 'text-purple-500', bg: 'bg-purple-50' },
            { icon: Wallet, label: '대출 한도', color: 'text-green-500', bg: 'bg-green-50' },
            { icon: ShieldCheck, label: '화재 보험', color: 'text-red-500', bg: 'bg-red-50' },
            { icon: FileText, label: '창업 준비', color: 'text-blue-500', bg: 'bg-blue-50' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2 cursor-pointer group">
              <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105`}>
                <item.icon className={item.color} size={24} />
              </div>
              <span className="text-xs font-medium text-gray-700">{item.label}</span>
            </div>
          ))}
        </section>

        {/* Saved Reports */}
        <section>
          <div className="flex items-center justify-between mb-4 mt-8">
            <h3 className="text-lg font-bold text-gray-900">생성한 상권 리포트</h3>
            <span className="text-sm text-blue-600 font-medium cursor-pointer">전체보기</span>
          </div>
          
          <div className="space-y-4">
            {mockReports.map(report => (
              <Card key={report.id} className="border-gray-100 hover:border-blue-200 transition-colors cursor-pointer group">
                <CardContent className="p-5 flex gap-4">
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-50 transition-colors">
                    <FileText className="text-gray-400 group-hover:text-blue-500" size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-1">{report.date}</div>
                    <h4 className="font-semibold text-gray-900 mb-1">{report.title}</h4>
                    <p className="text-sm text-gray-500 line-clamp-1">{report.summary}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
