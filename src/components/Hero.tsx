'use client';

import React from 'react';
import { usePost } from '@/context/PostContext';
import { PostCategory } from '@/types';
import { Flag, Users, MessageSquare, Wrench } from 'lucide-react';

export function Hero() {
  const { activeCategory, setActiveCategory, setIsWriting } = usePost();

  const categories: { id: PostCategory | 'all'; label: string; icon: React.ReactNode; desc: string }[] = [
    { id: 'all', label: '전체 피드', icon: <span className="text-sm">⛳</span>, desc: '모든 이야기' },
    { id: 'notice', label: '공지사항', icon: <Flag className="w-3.5 h-3.5 text-[#b64400]" />, desc: '클럽 일정 및 규칙' },
    { id: 'rounding', label: '라운딩 조인', icon: <Users className="w-3.5 h-3.5 text-[#0071e3]" />, desc: '동반자 모집 / 번개' },
    { id: 'free', label: '자유수다', icon: <MessageSquare className="w-3.5 h-3.5 text-[#707070]" />, desc: '라베 달성 & 일상' },
    { id: 'gear', label: '장비 & 골프팁', icon: <Wrench className="w-3.5 h-3.5 text-[#707070]" />, desc: '클럽 리뷰 및 레슨' },
  ];

  return (
    <section className="w-full bg-[#f5f5f7] pt-14 pb-12 sm:pt-20 sm:pb-16 border-b border-[#e5e5ea]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#b64400] text-xs font-semibold tracking-wide uppercase mb-4 shadow-xs">
          <span>●</span> 2026 프리미엄 골프 커뮤니티
        </div>

        {/* Oversized Apple-style headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#1d1d1f] tracking-tight leading-[1.1] mb-5">
          그린 위의 여유, <br className="hidden sm:inline" />
          함께하는 즐거운 라운딩.
        </h1>

        {/* Subtitle */}
        <p className="max-w-xl mx-auto text-[#707070] text-sm sm:text-lg font-normal leading-relaxed mb-8">
          버디클럽에서 검증된 골퍼들과 필드 조인, 장비 실타 리뷰,
          스코어 노하우를 가장 깔끔하게 나눠보세요.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <button
            onClick={() => setIsWriting(true)}
            className="px-6 py-3 rounded-full bg-[#0071e3] text-white font-medium text-sm sm:text-base hover:bg-[#0077ed] transition active:scale-[0.98] cursor-pointer"
          >
            새 글 작성하기
          </button>
          <button
            onClick={() => setActiveCategory('rounding')}
            className="px-6 py-3 rounded-full bg-white text-[#1d1d1f] border border-[#d6d6d6] font-medium text-sm sm:text-base hover:bg-[#fafafc] transition active:scale-[0.98] cursor-pointer"
          >
            라운딩 조인 보기 ›
          </button>
        </div>

        {/* Category Pill Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? 'bg-[#1d1d1f] text-white shadow-xs'
                    : 'bg-white text-[#474747] hover:bg-[#e8e8ed] hover:text-[#1d1d1f]'
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
