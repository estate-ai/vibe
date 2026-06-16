'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, Users, DollarSign, Store } from 'lucide-react';
import { District } from '../fixture/districts';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

export function DistrictDetailWidget({
  district,
  onClose,
  onChatStart,
}: {
  district: District | null;
  onClose: () => void;
  onChatStart: (msg: string) => void;
}) {
  return (
    <AnimatePresence>
      {district && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-md z-40 px-4"
        >
          <Card className="shadow-2xl border-gray-100 overflow-hidden relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 bg-white/80 rounded-full p-1 z-10"
            >
              <X size={18} />
            </button>

            <CardHeader className="pb-2">
              <div className="flex flex-wrap gap-2 mb-2">
                {district.tags.map(tag => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
              <CardTitle className="text-xl">{district.name}</CardTitle>
              <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                {district.description}
              </p>
            </CardHeader>

            <CardContent>
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="bg-gray-50 rounded-xl p-3 flex flex-col gap-1">
                  <span className="text-xs text-gray-500 flex items-center gap-1"><DollarSign size={12}/> 월 매출</span>
                  <span className="font-semibold">{district.metrics.monthlySales.toLocaleString()}만원</span>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 flex flex-col gap-1">
                  <span className="text-xs text-gray-500 flex items-center gap-1"><Users size={12}/> 유동 인구</span>
                  <span className="font-semibold">{district.metrics.floatingPopulation.toLocaleString()}명</span>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 flex flex-col gap-1">
                  <span className="text-xs text-gray-500 flex items-center gap-1"><TrendingUp size={12}/> 성장률</span>
                  <span className="font-semibold text-blue-600">+{district.metrics.growthRate}%</span>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 flex flex-col gap-1">
                  <span className="text-xs text-gray-500 flex items-center gap-1"><Store size={12}/> 경쟁 강도</span>
                  <span className={`font-semibold ${district.metrics.competition === 'High' ? 'text-red-500' : 'text-orange-500'}`}>
                    {district.metrics.competition === 'High' ? '높음' : district.metrics.competition === 'Medium' ? '보통' : '낮음'}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-xs font-medium text-gray-500 mb-2 block">추천 프랜차이즈</span>
                <div className="flex flex-wrap gap-2">
                  {district.topFranchises.map(franchise => (
                    <Badge key={franchise} variant="outline" className="bg-white">{franchise}</Badge>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex gap-2">
                <Button className="flex-1" onClick={() => onChatStart(`${district.name} 상권에 대한 심층 리포트를 작성해줘`)}>
                  AI 분석 리포트 생성
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
