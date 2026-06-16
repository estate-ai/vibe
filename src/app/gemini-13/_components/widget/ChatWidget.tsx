'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, Bot } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { getAIResponse } from '../fixture/mockData';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

interface ChatWidgetProps {
  onSuggestDistrict?: (districtName: string) => void;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({ onSuggestDistrict }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'assistant',
      text: `안녕하세요! 창업 준비를 돕는 AI 에이전트입니다. 무엇이든 물어보세요!
예: "성수동의 월 평균 매출은 얼마인가요?", "예산 1억 원으로 창업하기 좋은 상권은?", "신림동의 타겟층은 누구인가요?"`,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: `u-${crypto.randomUUID()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Dynamic response delay
    setTimeout(() => {
      const responseText = getAIResponse(textToSend);
      const assistantMsg: Message = {
        id: `a-${crypto.randomUUID()}`,
        sender: 'assistant',
        text: responseText,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);

      // Trigger map update if user asks about a specific district
      if (onSuggestDistrict) {
        if (textToSend.includes('성수')) onSuggestDistrict('성수동');
        else if (textToSend.includes('한남')) onSuggestDistrict('한남동');
        else if (textToSend.includes('신림')) onSuggestDistrict('신림동');
        else if (textToSend.includes('여의도')) onSuggestDistrict('여의도동');
        else if (textToSend.includes('홍대') || textToSend.includes('서교')) onSuggestDistrict('홍대/서교동');
        else if (textToSend.includes('대치')) onSuggestDistrict('대치동');
      }
    }, 600);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage(inputValue);
    }
  };

  const suggestionPills = [
    '성수동 상권 분석해줘',
    '예산 1억 창업 상권',
    '신림동 매출 정보',
    '여의도 특징',
  ];

  return (
    <div className="flex flex-col h-full bg-white border border-zinc-200/80 rounded-xl overflow-hidden">
      {/* Header Info */}
      <div className="bg-zinc-50 border-b border-zinc-200/60 p-4 flex items-center gap-2">
        <div className="w-6 h-6 bg-indigo-50 text-indigo-600 rounded flex items-center justify-center">
          <Sparkles className="w-3.5 h-3.5" />
        </div>
        <div>
          <h3 className="text-xs font-bold text-zinc-950">AI 창업 에이전트</h3>
          <p className="text-[10px] text-zinc-400 font-medium">상권 & 업종 RAG 컨설턴트</p>
        </div>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 min-h-[200px]">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 ${
                  isUser ? 'bg-indigo-600 text-white' : 'bg-zinc-100 text-zinc-600 border border-zinc-200'
                }`}
              >
                {isUser ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>
              <div
                className={`p-3 rounded-lg text-xs leading-relaxed whitespace-pre-line ${
                  isUser
                    ? 'bg-indigo-600 text-white'
                    : 'bg-zinc-50 border border-zinc-200 text-zinc-800'
                }`}
              >
                {msg.text}
              </div>
            </div>
          );
        })}
        {isTyping && (
          <div className="flex gap-3 max-w-[85%] mr-auto items-center">
            <div className="w-7 h-7 rounded-full bg-zinc-100 text-zinc-600 border border-zinc-200 flex items-center justify-center">
              <Bot className="w-3.5 h-3.5" />
            </div>
            <div className="p-3 bg-zinc-50 border border-zinc-200 text-zinc-500 rounded-lg text-xs flex gap-1 items-center">
              <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Pills */}
      <div className="px-4 py-2 border-t border-zinc-100 flex flex-wrap gap-1.5 bg-zinc-50/50">
        {suggestionPills.map((pill, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(pill)}
            className="text-[10px] bg-white border border-zinc-200 text-zinc-600 hover:text-indigo-600 hover:border-indigo-300 px-2 py-1 rounded transition-colors cursor-pointer"
          >
            {pill}
          </button>
        ))}
      </div>

      {/* Text Input Footer */}
      <div className="p-3 border-t border-zinc-200/60 bg-white flex gap-2">
        <Input
          placeholder="상권이나 창업 예산에 대해 질문해보세요..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyPress}
          className="h-9 py-1 px-3 text-xs"
        />
        <Button
          size="sm"
          onClick={() => handleSendMessage(inputValue)}
          disabled={!inputValue.trim()}
          className="h-9 px-3 shrink-0"
        >
          <Send className="w-3.5 h-3.5" />
        </Button>
      </div>
    </div>
  );
};
