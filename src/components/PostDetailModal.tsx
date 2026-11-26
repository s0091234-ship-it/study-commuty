'use client';

import React, { useState } from 'react';
import { usePost } from '@/context/PostContext';
import { useAuth } from '@/context/AuthContext';
import {
  X,
  MapPin,
  Calendar,
  Users,
  Clock,
  DollarSign,
  Pin,
  Edit2,
  Trash2,
  Send,
  Heart,
  Share2,
} from 'lucide-react';

export function PostDetailModal() {
  const {
    selectedPost,
    setSelectedPost,
    deletePost,
    togglePinPost,
    toggleLikePost,
    setEditingPost,
    addComment,
    deleteComment,
    joinRounding,
  } = usePost();
  const { user, isAdmin } = useAuth();
  const [commentInput, setCommentInput] = useState('');

  if (!selectedPost) return null;

  const isAuthor = user?.id === selectedPost.authorId;
  const canManage = isAuthor || isAdmin;
  const isRounding = selectedPost.category === 'rounding' && selectedPost.roundingMeta;
  const meta = selectedPost.roundingMeta;

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    addComment(selectedPost.id, commentInput.trim());
    setCommentInput('');
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard?.writeText(window.location.href);
      alert('게시글 링크가 클립보드에 복사되었습니다.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-xs transition-opacity animate-fade-in">
      <div className="bg-white rounded-[28px] max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-[#e5e5ea]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e5e5ea] bg-white sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#f5f5f7] text-[#1d1d1f]">
              {selectedPost.category === 'notice' && '📢 공지사항'}
              {selectedPost.category === 'rounding' && '⛳ 라운딩 조인'}
              {selectedPost.category === 'gear' && '🏌️ 장비 & 골프팁'}
              {selectedPost.category === 'free' && '💬 자유수다'}
            </span>
            {selectedPost.isPinned && (
              <span className="text-xs text-[#b64400] font-bold flex items-center gap-1">
                <Pin className="w-3 h-3 fill-current" /> 고정공지
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {isAdmin && (
              <button
                onClick={() => togglePinPost(selectedPost.id)}
                title="공지 고정 토글"
                className={`p-2 rounded-full text-xs font-medium transition ${
                  selectedPost.isPinned
                    ? 'bg-[#b64400]/10 text-[#b64400]'
                    : 'text-[#707070] hover:bg-[#f5f5f7]'
                }`}
              >
                <Pin className="w-4 h-4" />
              </button>
            )}

            {canManage && (
              <>
                <button
                  onClick={() => {
                    setEditingPost(selectedPost);
                    setSelectedPost(null);
                  }}
                  title="수정"
                  className="p-2 rounded-full text-[#707070] hover:text-[#0071e3] hover:bg-[#f5f5f7] transition"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deletePost(selectedPost.id)}
                  title="삭제"
                  className="p-2 rounded-full text-[#707070] hover:text-red-500 hover:bg-[#f5f5f7] transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </>
            )}

            <button
              onClick={() => setSelectedPost(null)}
              className="p-2 rounded-full text-[#707070] hover:text-[#1d1d1f] hover:bg-[#f5f5f7] transition ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          {/* Post Header */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight leading-snug mb-3">
              {selectedPost.title}
            </h2>

            <div className="flex items-center justify-between text-xs text-[#707070] border-b border-[#f0f0f2] pb-4">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[#1d1d1f]">{selectedPost.authorName}</span>
                {selectedPost.authorRole === 'admin' && (
                  <span className="px-2 py-0.5 rounded-full bg-[#1d1d1f] text-white text-[10px] font-semibold">
                    운영자
                  </span>
                )}
                <span>•</span>
                <span>{selectedPost.createdAt}</span>
              </div>
              <div className="flex items-center gap-3">
                <span>조회 {selectedPost.viewCount}</span>
                <span>좋아요 {selectedPost.likeCount}</span>
              </div>
            </div>
          </div>

          {/* Rounding Join Highlights Box */}
          {isRounding && meta && (
            <div className="bg-[#f5f5f7] rounded-[24px] p-5 sm:p-6 border border-[#e5e5ea] space-y-4">
              <div className="flex items-center justify-between">
                <div className="font-bold text-base text-[#1d1d1f] flex items-center gap-2">
                  <span>⛳ 라운딩 일정 및 조인 정보</span>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    meta.status === 'closed'
                      ? 'bg-red-100 text-red-600'
                      : 'bg-emerald-100 text-emerald-700'
                  }`}
                >
                  {meta.status === 'closed' ? '조인 마감' : '모집 진행중'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#0071e3] shrink-0" />
                  <span className="text-[#707070]">골프장:</span>
                  <span className="font-semibold text-[#1d1d1f]">{meta.golfCourse}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#0071e3] shrink-0" />
                  <span className="text-[#707070]">일시 및 티타임:</span>
                  <span className="font-semibold text-[#1d1d1f]">
                    {meta.date} {meta.teeTime}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#0071e3] shrink-0" />
                  <span className="text-[#707070]">참여 현황:</span>
                  <span className="font-semibold text-[#1d1d1f]">
                    <span className="text-[#0071e3] font-bold">{meta.currentParticipants}</span> / {meta.maxParticipants}명
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#0071e3] shrink-0" />
                  <span className="text-[#707070]">권장 타수:</span>
                  <span className="font-semibold text-[#1d1d1f]">{meta.targetHandicap}</span>
                </div>
                <div className="flex items-center gap-2 col-span-1 sm:col-span-2">
                  <DollarSign className="w-4 h-4 text-[#0071e3] shrink-0" />
                  <span className="text-[#707070]">예상 비용:</span>
                  <span className="font-semibold text-[#1d1d1f]">{meta.cost}</span>
                </div>
              </div>

              {meta.status !== 'closed' && (
                <button
                  onClick={() => joinRounding(selectedPost.id)}
                  className="w-full py-3 rounded-full bg-[#0071e3] text-white font-semibold text-sm hover:bg-[#0077ed] transition shadow-xs cursor-pointer"
                >
                  🏌️‍♂️ 라운딩 조인 참여 신청하기 ({meta.currentParticipants}/{meta.maxParticipants})
                </button>
              )}
            </div>
          )}

          {/* Main Content */}
          <div className="text-[#1d1d1f] text-base leading-relaxed whitespace-pre-line font-normal">
            {selectedPost.content}
          </div>

          {/* Interaction Bar */}
          <div className="flex items-center justify-between pt-4 border-t border-[#f0f0f2]">
            <button
              onClick={() => toggleLikePost(selectedPost.id)}
              className="px-4 py-2 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-xs font-semibold text-[#1d1d1f] flex items-center gap-1.5 transition cursor-pointer"
            >
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              <span>좋아요 {selectedPost.likeCount}</span>
            </button>

            <button
              onClick={handleShare}
              className="px-4 py-2 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-xs font-semibold text-[#1d1d1f] flex items-center gap-1.5 transition cursor-pointer"
            >
              <Share2 className="w-4 h-4 text-[#707070]" />
              <span>공유하기</span>
            </button>
          </div>

          {/* Comments Section */}
          <div className="pt-6 border-t border-[#f0f0f2]">
            <h4 className="text-sm font-bold text-[#1d1d1f] mb-4">
              댓글 {selectedPost.comments?.length || 0}개
            </h4>

            {/* Comments List */}
            <div className="space-y-3 mb-6">
              {selectedPost.comments && selectedPost.comments.length > 0 ? (
                selectedPost.comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="bg-[#f5f5f7] rounded-[18px] p-4 text-xs sm:text-sm group flex justify-between items-start gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-[#1d1d1f]">{comment.authorName}</span>
                        {comment.authorRole === 'admin' && (
                          <span className="px-1.5 py-0.2 rounded-full bg-[#1d1d1f] text-white text-[9px] font-semibold">
                            운영자
                          </span>
                        )}
                        <span className="text-[11px] text-[#8e8e93]">{comment.createdAt}</span>
                      </div>
                      <p className="text-[#333336] leading-relaxed whitespace-pre-wrap">
                        {comment.content}
                      </p>
                    </div>

                    {(user?.id === comment.authorId || isAdmin) && (
                      <button
                        onClick={() => deleteComment(selectedPost.id, comment.id)}
                        title="댓글 삭제"
                        className="text-[#8e8e93] hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-xs text-[#707070] text-center py-4">
                  아직 등록된 댓글이 없습니다. 첫 댓글을 남겨보세요!
                </p>
              )}
            </div>

            {/* Comment Form */}
            <form onSubmit={handleCommentSubmit} className="flex gap-2">
              <input
                type="text"
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder={user ? "댓글을 입력하세요..." : "로그인 후 댓글을 남길 수 있습니다."}
                disabled={!user}
                className="flex-1 px-4 py-2.5 rounded-full bg-[#f5f5f7] border border-transparent focus:border-[#d6d6d6] focus:bg-white text-xs sm:text-sm outline-none transition disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!user || !commentInput.trim()}
                className="px-5 py-2.5 rounded-full bg-[#0071e3] text-white text-xs sm:text-sm font-semibold hover:bg-[#0077ed] transition disabled:opacity-40 flex items-center gap-1 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>등록</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
