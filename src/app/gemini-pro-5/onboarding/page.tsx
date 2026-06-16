'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../_components/ui/button';
import { onboardingQuestions } from '../_components/fixture/questions';
import { Card } from '../_components/ui/card';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const router = useRouter();

  const handleSelect = (questionId: string, value: string) => {
    setAnswers({ ...answers, [questionId]: value });
    if (step < onboardingQuestions.length - 1) {
      setTimeout(() => setStep(step + 1), 300);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      // Navigate to map with persona context (mocking query param)
      router.push('/gemini-pro-5/map?persona=delivery_low_budget');
    }, 2500);
  };

  if (isAnalyzing) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="space-y-6"
        >
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 relative">
            <div className="absolute inset-0 border-4 border-blue-500 rounded-full border-t-transparent animate-spin" />
            <CheckCircle2 className="text-blue-600" size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">창업 성향 분석 중...</h2>
          <p className="text-gray-500 max-w-sm">
            입력해주신 답변을 바탕으로 2,300개의 상권 데이터를 필터링하고 있습니다.
          </p>
        </motion.div>
      </div>
    );
  }

  const currentQ = onboardingQuestions[step];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto pt-12 px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" size="sm" onClick={() => step > 0 ? setStep(step - 1) : router.back()}>
            <ArrowLeft size={20} className="mr-2" /> 이전
          </Button>
          <div className="text-sm font-medium text-gray-400">
            {step + 1} / {onboardingQuestions.length}
          </div>
          <div className="w-20" /> {/* Spacer */}
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-gray-100 rounded-full mb-12 overflow-hidden">
          <motion.div 
            className="h-full bg-blue-600"
            initial={{ width: 0 }}
            animate={{ width: `${((step) / onboardingQuestions.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Question Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="text-3xl font-bold text-gray-900 mb-8 leading-tight">
              {currentQ.question}
            </h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentQ.options.map((opt) => {
                const isSelected = answers[currentQ.id] === opt.value;
                return (
                  <Card 
                    key={opt.label}
                    className={`cursor-pointer transition-all duration-200 ${
                      isSelected ? 'border-blue-500 bg-blue-50/50 shadow-md ring-1 ring-blue-500' : 'hover:border-blue-300 hover:bg-gray-50'
                    }`}
                    onClick={() => handleSelect(currentQ.id, opt.value)}
                  >
                    <div className="p-6 flex flex-col items-center text-center space-y-4">
                      <div className="text-4xl">{opt.icon}</div>
                      <div className={`font-medium ${isSelected ? 'text-blue-700' : 'text-gray-700'}`}>
                        {opt.label}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
