'use client';

import React from 'react';
import { Post } from '@/types';
import { Calendar, MapPin, Users, Clock, MessageSquare, Pin } from 'lucide-react';

interface PostCardProps {
  post: Post;
  onClick: () => void;
}

export function PostCard({ post, onClick }: PostCardProps) {
  const getCategoryBadge = () => {
    switch (post.category) {
      case 'notice':
        return <span className="text-[#b64400] font-semibold text-xs">공지사항</span>;
      case 'rounding':
        return <span className="text-[#0071e3] font-semibold text-xs">라운딩 조인</span>;
      case 'gear':
        return <span className="text-[#596680] font-semibold text-xs">장비 & 골프팁</span>;
      case 'free':
        return <span className="text-[#707070] font-semibold text-xs">자유수다</span>;
    }
  };

  const isRounding = post.category === 'rounding' && post.roundingMeta;
  const meta = post.roundingMeta;

  return (
    <div
      onClick={onClick}
      className={`rounded-[28px] p-6 sm:p-7 transition-all duration-200 cursor-pointer border border-transparent ${
        post.isPinned
          ? 'bg-[#fdfaf5] border-[#f0e4d3] hover:border-[#dddc8c]'
          : 'bg-white hover:bg-[#fbfbfd] border-[#e5e5ea] hover:border-[#d1d1d6]'
      }`}
    >
      {/* Top Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {post.isPinned && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#b64400]/10 text-[#b64400] text-[11px] font-bold">
              <Pin className="w-3 h-3 fill-current" /> 고정공지
            </span>
          )}
          {getCategoryBadge()}
        </div>
        <span className="text-xs text-[#707070]">{post.createdAt}</span>
      </div>

      {/* Title */}
      <h3 className="text-lg sm:text-xl font-bold text-[#1d1d1f] tracking-tight mb-2.5 line-clamp-2 leading-snug">
        {post.title}
      </h3>

      {/* Content Preview */}
      <p className="text-sm text-[#707070] leading-relaxed line-clamp-2 mb-4 font-normal">
        {post.content}
      </p>

      {/* Rounding Specific Card Box */}
      {isRounding && meta && (
        <div className="bg-[#f5f5f7] rounded-[18px] p-4 mb-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <div className="text-[#707070] mb-0.5 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#0071e3]" /> 골프장
            </div>
            <div className="font-semibold text-[#1d1d1f] truncate">{meta.golfCourse}</div>
          </div>
          <div>
            <div className="text-[#707070] mb-0.5 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#0071e3]" /> 날짜/티타임
            </div>
            <div className="font-semibold text-[#1d1d1f] truncate">
              {meta.date} {meta.teeTime}
            </div>
          </div>
          <div>
            <div className="text-[#707070] mb-0.5 flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-[#0071e3]" /> 모집 인원
            </div>
            <div className="font-semibold text-[#1d1d1f]">
              <span className="text-[#0071e3] font-bold">{meta.currentParticipants}</span> / {meta.maxParticipants}명
              {meta.status === 'closed' ? (
                <span className="ml-1 text-[10px] text-red-500 font-bold">(마감)</span>
              ) : (
                <span className="ml-1 text-[10px] text-emerald-600 font-bold">(모집중)</span>
              )}
            </div>
          </div>
          <div>
            <div className="text-[#707070] mb-0.5 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#0071e3]" /> 희망 핸디
            </div>
            <div className="font-semibold text-[#1d1d1f] truncate">{meta.targetHandicap}</div>
          </div>
        </div>
      )}

      {/* Footer Info */}
      <div className="flex items-center justify-between pt-3 border-t border-[#f0f0f2] text-xs text-[#707070]">
        <div className="flex items-center gap-2">
          <span className="font-medium text-[#1d1d1f]">{post.authorName}</span>
          {post.authorRole === 'admin' && (
            <span className="px-1.5 py-0.5 rounded-full bg-[#1d1d1f] text-white text-[10px] font-semibold">
              매니저
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span>조회 {post.viewCount}</span>
          <span className="flex items-center gap-1 text-[#0071e3] font-medium">
            <MessageSquare className="w-3.5 h-3.5" />
            {post.comments?.length || 0}
          </span>
        </div>
      </div>
    </div>
  );
}
