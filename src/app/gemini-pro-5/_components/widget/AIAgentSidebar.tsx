'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, User, X } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

export function AIAgentSidebar({
  isOpen,
  onClose,
  initialMessage = '안녕하세요! 상권 분석에 대해 무엇이든 물어보세요.',
}: {
  isOpen: boolean;
  onClose?: () => void;
  initialMessage?: string;
}) {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string }[]>([
    { role: 'ai', content: initialMessage },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages((prev) => [...prev, { role: 'user', content: input }]);
    setInput('');
    
    // Mock AI response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: 'ai', content: '입력하신 조건에 맞는 상권을 찾고 있습니다. 데이터가 충분하지 않아 가상 결과를 제공합니다. 관련 리포트를 생성하시겠어요?' },
      ]);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
          className="fixed right-0 top-0 bottom-0 w-80 bg-white border-l border-gray-200 shadow-xl flex flex-col z-50"
        >
          <div className="flex items-center justify-between p-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <Bot size={18} />
              </div>
              <h3 className="font-semibold text-gray-900">AI 상권 분석가</h3>
            </div>
            {onClose && (
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${msg.role === 'ai' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
                  {msg.role === 'ai' ? <Bot size={16} /> : <User size={16} />}
                </div>
                <Card className={`max-w-[75%] p-3 text-sm shadow-none ${msg.role === 'user' ? 'bg-blue-600 text-white border-blue-600' : 'bg-gray-50 border-gray-100'}`}>
                  {msg.content}
                </Card>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-gray-100">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex gap-2"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="질문을 입력하세요..."
                className="flex-1 rounded-full bg-gray-50"
              />
              <Button type="submit" size="sm" className="rounded-full w-10 h-10 p-0 flex-shrink-0">
                <Send size={16} />
              </Button>
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
