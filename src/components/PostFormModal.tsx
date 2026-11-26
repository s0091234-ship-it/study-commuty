'use client';

import React, { useState, useEffect } from 'react';
import { usePost } from '@/context/PostContext';
import { useAuth } from '@/context/AuthContext';
import { PostCategory } from '@/types';
import { X, Flag, Users, MessageSquare, Wrench } from 'lucide-react';

export function PostFormModal() {
  const { isWriting, setIsWriting, editingPost, setEditingPost, createPost, updatePost } = usePost();
  const { user } = useAuth();

  const [category, setCategory] = useState<PostCategory>('rounding');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // Rounding specific fields
  const [golfCourse, setGolfCourse] = useState('');
  const [date, setDate] = useState('');
  const [teeTime, setTeeTime] = useState('');
  const [targetHandicap, setTargetHandicap] = useState('80~100타 (명랑)');
  const [maxParticipants, setMaxParticipants] = useState(4);
  const [currentParticipants, setCurrentParticipants] = useState(1);
  const [cost, setCost] = useState('1/N 분담 (그린피 약 20만원선)');

  const isOpen = isWriting || !!editingPost;

  useEffect(() => {
    if (editingPost) {
      setCategory(editingPost.category);
      setTitle(editingPost.title);
      setContent(editingPost.content);
      if (editingPost.roundingMeta) {
        setGolfCourse(editingPost.roundingMeta.golfCourse);
        setDate(editingPost.roundingMeta.date);
        setTeeTime(editingPost.roundingMeta.teeTime);
        setTargetHandicap(editingPost.roundingMeta.targetHandicap);
        setMaxParticipants(editingPost.roundingMeta.maxParticipants);
        setCurrentParticipants(editingPost.roundingMeta.currentParticipants);
        setCost(editingPost.roundingMeta.cost);
      }
    } else {
      // Reset form
      setCategory('rounding');
      setTitle('');
      setContent('');
      setGolfCourse('');
      setDate('');
      setTeeTime('');
      setTargetHandicap('80~100타 (명랑)');
      setMaxParticipants(4);
      setCurrentParticipants(1);
      setCost('1/N 분담');
    }
  }, [editingPost, isWriting]);

  if (!isOpen) return null;

  const handleClose = () => {
    setIsWriting(false);
    setEditingPost(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert('제목과 내용을 모두 입력해 주세요.');
      return;
    }
    if (!user) {
      alert('로그인이 필요한 기능입니다.');
      return;
    }

    const roundingMeta =
      category === 'rounding'
        ? {
            golfCourse: golfCourse || '미정 (협의 가능)',
            date: date || new Date().toISOString().slice(0, 10),
            teeTime: teeTime || '오전 07:30경',
            targetHandicap,
            maxParticipants: Number(maxParticipants) || 4,
            currentParticipants: Number(currentParticipants) || 1,
            cost,
            status: Number(currentParticipants) >= Number(maxParticipants) ? ('closed' as const) : ('recruiting' as const),
          }
        : undefined;

    if (editingPost) {
      updatePost(editingPost.id, {
        category,
        title,
        content,
        roundingMeta,
      });
    } else {
      createPost({
        category,
        title,
        content,
        authorId: user.id,
        authorName: user.name,
        authorRole: user.role,
        isPinned: false,
        roundingMeta,
      });
    }

    handleClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-xs">
      <div className="bg-white rounded-[28px] max-w-xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-[#e5e5ea]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e5e5ea]">
          <h3 className="text-lg font-bold text-[#1d1d1f]">
            {editingPost ? '게시글 수정' : '새 글 작성하기'}
          </h3>
          <button
            onClick={handleClose}
            className="p-1.5 rounded-full text-[#707070] hover:text-[#1d1d1f] hover:bg-[#f5f5f7] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-5 flex-1">
          {/* Category Selector */}
          <div>
            <label className="block text-xs font-semibold text-[#707070] uppercase mb-2">
              카테고리 선택
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'rounding' as PostCategory, label: '라운딩 조인', icon: <Users className="w-3.5 h-3.5 text-[#0071e3]" /> },
                { id: 'free' as PostCategory, label: '자유수다', icon: <MessageSquare className="w-3.5 h-3.5 text-[#707070]" /> },
                { id: 'gear' as PostCategory, label: '장비 & 팁', icon: <Wrench className="w-3.5 h-3.5 text-[#707070]" /> },
                { id: 'notice' as PostCategory, label: '공지사항', icon: <Flag className="w-3.5 h-3.5 text-[#b64400]" /> },
              ].map((c) => (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => setCategory(c.id)}
                  className={`p-2.5 rounded-[14px] text-xs font-semibold flex items-center justify-center gap-1.5 border transition ${
                    category === c.id
                      ? 'bg-[#1d1d1f] text-white border-[#1d1d1f]'
                      : 'bg-[#f5f5f7] text-[#474747] border-transparent hover:border-[#d6d6d6]'
                  }`}
                >
                  {c.icon}
                  <span>{c.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-[#707070] mb-1.5">
              제목
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="제목을 입력하세요 (예: [경기 용인] 이번 주말 07시대 1분 모십니다)"
              className="w-full px-4 py-2.5 rounded-[14px] bg-[#f5f5f7] border border-transparent focus:border-[#0071e3] focus:bg-white text-sm outline-none transition"
              required
            />
          </div>

          {/* Rounding Meta Fields */}
          {category === 'rounding' && (
            <div className="p-4 rounded-[20px] bg-[#f8f9fa] border border-[#e5e5ea] space-y-3">
              <span className="text-xs font-bold text-[#0071e3] flex items-center gap-1">
                ⛳ 라운딩 조인 상세 정보
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-[#707070] mb-1">골프장 (CC)</label>
                  <input
                    type="text"
                    value={golfCourse}
                    onChange={(e) => setGolfCourse(e.target.value)}
                    placeholder="예: 남촌CC, 라비에벨CC"
                    className="w-full px-3 py-2 rounded-[10px] bg-white border border-[#e5e5ea] text-xs outline-none focus:border-[#0071e3]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[#707070] mb-1">라운딩 날짜</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-[10px] bg-white border border-[#e5e5ea] text-xs outline-none focus:border-[#0071e3]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[#707070] mb-1">티타임 시간</label>
                  <input
                    type="text"
                    value={teeTime}
                    onChange={(e) => setTeeTime(e.target.value)}
                    placeholder="예: 07:24"
                    className="w-full px-3 py-2 rounded-[10px] bg-white border border-[#e5e5ea] text-xs outline-none focus:border-[#0071e3]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[#707070] mb-1">희망 타수/핸디</label>
                  <input
                    type="text"
                    value={targetHandicap}
                    onChange={(e) => setTargetHandicap(e.target.value)}
                    placeholder="예: 80~90타 (초보 환영)"
                    className="w-full px-3 py-2 rounded-[10px] bg-white border border-[#e5e5ea] text-xs outline-none focus:border-[#0071e3]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[#707070] mb-1">현재 / 총 모집 인원</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={1}
                      max={4}
                      value={currentParticipants}
                      onChange={(e) => setCurrentParticipants(Number(e.target.value))}
                      className="w-16 px-2 py-2 rounded-[10px] bg-white border border-[#e5e5ea] text-xs outline-none text-center"
                    />
                    <span className="text-xs text-[#707070]">/ 4명</span>
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] text-[#707070] mb-1">비용 안내</label>
                  <input
                    type="text"
                    value={cost}
                    onChange={(e) => setCost(e.target.value)}
                    placeholder="예: 1/N (그린피 약 22만원)"
                    className="w-full px-3 py-2 rounded-[10px] bg-white border border-[#e5e5ea] text-xs outline-none focus:border-[#0071e3]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Content */}
          <div>
            <label className="block text-xs font-semibold text-[#707070] mb-1.5">
              내용
            </label>
            <textarea
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="동반자 분들과 공유할 내용, 모임 장소, 카풀 여부 등을 작성해 주세요."
              className="w-full px-4 py-3 rounded-[16px] bg-[#f5f5f7] border border-transparent focus:border-[#0071e3] focus:bg-white text-sm outline-none transition resize-none leading-relaxed"
              required
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium text-[#707070] hover:bg-[#f5f5f7] transition"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-[#0071e3] text-white text-xs sm:text-sm font-semibold hover:bg-[#0077ed] transition shadow-xs cursor-pointer"
            >
              {editingPost ? '수정 완료' : '게시글 등록'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
