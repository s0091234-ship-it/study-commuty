'use client';

import React from 'react';
import { usePost } from '@/context/PostContext';
import { PostCard } from './PostCard';
import { Search, PlusCircle, AlertCircle } from 'lucide-react';

export function PostList() {
  const {
    posts,
    activeCategory,
    searchQuery,
    setSearchQuery,
    setSelectedPost,
    setIsWriting,
  } = usePost();

  // Filter by category and search query
  const filteredPosts = posts
    .filter((post) => {
      if (activeCategory !== 'all' && post.category !== activeCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = post.title.toLowerCase().includes(query);
        const matchesContent = post.content.toLowerCase().includes(query);
        const matchesCourse = post.roundingMeta?.golfCourse.toLowerCase().includes(query);
        return matchesTitle || matchesContent || matchesCourse;
      }
      return true;
    })
    .sort((a, b) => {
      // Pinned posts first, then newest
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 w-full">
      {/* Controls Bar: Search & Write CTA */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#707070] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="제목, 내용, 골프장 이름으로 검색..."
            className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[#f5f5f7] border border-transparent focus:border-[#d6d6d6] focus:bg-white text-sm outline-none transition text-[#1d1d1f] placeholder:text-[#8e8e93]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#707070] hover:text-[#1d1d1f]"
            >
              지우기
            </button>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          <span className="text-xs text-[#707070]">
            총 <strong className="text-[#1d1d1f]">{filteredPosts.length}</strong>개의 글
          </span>
          <button
            onClick={() => setIsWriting(true)}
            className="px-5 py-2.5 rounded-full bg-[#0071e3] text-white font-medium text-sm hover:bg-[#0077ed] transition flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <PlusCircle className="w-4 h-4" />
            <span>새 글 작성</span>
          </button>
        </div>
      </div>

      {/* Grid of Posts */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onClick={() => setSelectedPost(post)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-[#f5f5f7] rounded-[28px] p-8">
          <AlertCircle className="w-10 h-10 text-[#707070] mx-auto mb-3 opacity-60" />
          <h4 className="text-lg font-semibold text-[#1d1d1f] mb-1">
            등록된 게시글이 없습니다.
          </h4>
          <p className="text-sm text-[#707070] mb-6">
            첫 번째 이야기 또는 라운딩 조인을 등록해 보세요!
          </p>
          <button
            onClick={() => setIsWriting(true)}
            className="px-6 py-2.5 rounded-full bg-[#0071e3] text-white font-medium text-sm hover:bg-[#0077ed] transition"
          >
            새 글 작성하기
          </button>
        </div>
      )}
    </section>
  );
}
