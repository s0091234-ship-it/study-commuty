'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { usePost } from '@/context/PostContext';
import {
  X,
  Shield,
  Users,
  FileText,
  Calendar,
  MessageSquare,
  Pin,
  Trash2,
  UserCheck,
  UserX,
  Sparkles,
} from 'lucide-react';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminDashboardModal({ isOpen, onClose }: AdminDashboardModalProps) {
  const { user, users, updateUserStatus, updateUserRole, isAdmin } = useAuth();
  const { posts, deletePost, togglePinPost } = usePost();
  const [adminTab, setAdminTab] = useState<'posts' | 'users'>('posts');
  const [filterQuery, setFilterQuery] = useState('');

  if (!isOpen || !isAdmin) return null;

  // Stats calculation
  const totalUsers = users.length;
  const totalPosts = posts.length;
  const activeRoundings = posts.filter(
    (p) => p.category === 'rounding' && p.roundingMeta?.status === 'recruiting'
  ).length;
  const totalComments = posts.reduce((acc, p) => acc + (p.comments?.length || 0), 0);

  // Filter posts
  const filteredPosts = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(filterQuery.toLowerCase()) ||
      p.authorName.toLowerCase().includes(filterQuery.toLowerCase())
  );

  // Filter users
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-xs">
      <div className="bg-white rounded-[28px] max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-[#e5e5ea]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e5e5ea] bg-[#1d1d1f] text-white">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#dddc8c]" />
            <div>
              <h3 className="text-base font-bold">버디클럽 관리자 대시보드</h3>
              <p className="text-[11px] text-[#a1a1a6]">
                운영자: {user?.name} ({user?.email})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#a1a1a6] hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-6 bg-[#f5f5f7] border-b border-[#e5e5ea]">
          <div className="bg-white p-4 rounded-[18px] border border-[#e5e5ea]">
            <div className="flex items-center justify-between text-xs text-[#707070] mb-1">
              <span>총 회원 수</span>
              <Users className="w-4 h-4 text-[#0071e3]" />
            </div>
            <div className="text-2xl font-bold text-[#1d1d1f]">{totalUsers}명</div>
          </div>
          <div className="bg-white p-4 rounded-[18px] border border-[#e5e5ea]">
            <div className="flex items-center justify-between text-xs text-[#707070] mb-1">
              <span>전체 게시글</span>
              <FileText className="w-4 h-4 text-[#0071e3]" />
            </div>
            <div className="text-2xl font-bold text-[#1d1d1f]">{totalPosts}건</div>
          </div>
          <div className="bg-white p-4 rounded-[18px] border border-[#e5e5ea]">
            <div className="flex items-center justify-between text-xs text-[#707070] mb-1">
              <span>모집중 라운딩</span>
              <Calendar className="w-4 h-4 text-[#0071e3]" />
            </div>
            <div className="text-2xl font-bold text-emerald-600">{activeRoundings}건</div>
          </div>
          <div className="bg-white p-4 rounded-[18px] border border-[#e5e5ea]">
            <div className="flex items-center justify-between text-xs text-[#707070] mb-1">
              <span>누적 댓글</span>
              <MessageSquare className="w-4 h-4 text-[#0071e3]" />
            </div>
            <div className="text-2xl font-bold text-[#1d1d1f]">{totalComments}개</div>
          </div>
        </div>

        {/* Tabs & Search */}
        <div className="px-6 py-3 border-b border-[#e5e5ea] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex gap-2">
            <button
              onClick={() => setAdminTab('posts')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
                adminTab === 'posts'
                  ? 'bg-[#1d1d1f] text-white'
                  : 'bg-[#f5f5f7] text-[#707070] hover:text-[#1d1d1f]'
              }`}
            >
              게시글 관리 ({filteredPosts.length})
            </button>
            <button
              onClick={() => setAdminTab('users')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
                adminTab === 'users'
                  ? 'bg-[#1d1d1f] text-white'
                  : 'bg-[#f5f5f7] text-[#707070] hover:text-[#1d1d1f]'
              }`}
            >
              회원 목록 및 상태 ({filteredUsers.length})
            </button>
          </div>

          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder={adminTab === 'posts' ? '제목/작성자 검색...' : '이름/이메일 검색...'}
            className="w-full sm:w-60 px-3.5 py-1.5 rounded-full bg-[#f5f5f7] text-xs outline-none focus:bg-white focus:border focus:border-[#d6d6d6]"
          />
        </div>

        {/* Tab Content */}
        <div className="overflow-y-auto p-6 flex-1">
          {adminTab === 'posts' ? (
            <div className="space-y-2.5">
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  className="flex items-center justify-between p-3.5 rounded-[16px] bg-[#f8f9fa] border border-[#e5e5ea] hover:bg-white transition text-xs"
                >
                  <div className="flex-1 min-w-0 pr-4">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-[#0071e3] shrink-0">
                        [{post.category.toUpperCase()}]
                      </span>
                      {post.isPinned && (
                        <span className="px-1.5 py-0.2 rounded-full bg-[#b64400]/10 text-[#b64400] font-bold text-[10px]">
                          고정공지
                        </span>
                      )}
                      <span className="font-bold text-[#1d1d1f] truncate">{post.title}</span>
                    </div>
                    <div className="text-[11px] text-[#707070] flex items-center gap-3">
                      <span>작성자: {post.authorName}</span>
                      <span>등록일: {post.createdAt}</span>
                      <span>조회 {post.viewCount}</span>
                      <span>댓글 {post.comments?.length || 0}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => togglePinPost(post.id)}
                      className={`px-3 py-1.5 rounded-full font-medium transition flex items-center gap-1 ${
                        post.isPinned
                          ? 'bg-[#b64400] text-white'
                          : 'bg-white border border-[#d6d6d6] text-[#707070] hover:text-[#1d1d1f]'
                      }`}
                    >
                      <Pin className="w-3 h-3" />
                      <span>{post.isPinned ? '고정해제' : '공지고정'}</span>
                    </button>
                    <button
                      onClick={() => deletePost(post.id)}
                      className="px-3 py-1.5 rounded-full font-medium bg-red-50 text-red-600 hover:bg-red-100 transition flex items-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>강제삭제</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredUsers.map((u) => (
                <div
                  key={u.id}
                  className="flex items-center justify-between p-3.5 rounded-[16px] bg-[#f8f9fa] border border-[#e5e5ea] hover:bg-white transition text-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#e8e8ed] flex items-center justify-center text-base overflow-hidden">
                      {u.avatar?.startsWith('http') ? (
                        <img
                          src={u.avatar}
                          alt={u.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        u.avatar || '🏌️'
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#1d1d1f]">{u.name}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            u.role === 'admin'
                              ? 'bg-[#1d1d1f] text-[#dddc8c]'
                              : 'bg-[#e8e8ed] text-[#474747]'
                          }`}
                        >
                          {u.role === 'admin' ? '관리자' : '일반회원'}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            u.status === 'active'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-red-100 text-red-600'
                          }`}
                        >
                          {u.status === 'active' ? '정상 활동' : '이용 정지'}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#707070] mt-0.5">
                        {u.email} • 평균 타수 {u.handicap || 90}타 • 가입일 {u.createdAt}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        updateUserStatus(
                          u.id,
                          u.status === 'active' ? 'suspended' : 'active'
                        )
                      }
                      className={`px-3 py-1.5 rounded-full font-medium transition flex items-center gap-1 ${
                        u.status === 'active'
                          ? 'bg-red-50 text-red-600 hover:bg-red-100'
                          : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      }`}
                    >
                      {u.status === 'active' ? (
                        <>
                          <UserX className="w-3 h-3" />
                          <span>정지하기</span>
                        </>
                      ) : (
                        <>
                          <UserCheck className="w-3 h-3" />
                          <span>정지해제</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() =>
                        updateUserRole(u.id, u.role === 'admin' ? 'user' : 'admin')
                      }
                      className="px-3 py-1.5 rounded-full font-medium bg-white border border-[#d6d6d6] text-[#474747] hover:text-[#1d1d1f] transition"
                    >
                      {u.role === 'admin' ? '일반회원 전환' : '관리자 지정'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
