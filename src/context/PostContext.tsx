'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Post, PostCategory, Comment } from '@/types';
import { useAuth } from './AuthContext';

interface PostContextType {
  posts: Post[];
  activeCategory: PostCategory | 'all';
  setActiveCategory: (cat: PostCategory | 'all') => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedPost: Post | null;
  setSelectedPost: (post: Post | null) => void;
  isWriting: boolean;
  setIsWriting: (open: boolean) => void;
  editingPost: Post | null;
  setEditingPost: (post: Post | null) => void;
  createPost: (data: Omit<Post, 'id' | 'createdAt' | 'viewCount' | 'likeCount' | 'comments'>) => Promise<void>;
  updatePost: (id: string, data: Partial<Post>) => Promise<void>;
  deletePost: (id: string) => Promise<void>;
  togglePinPost: (id: string) => Promise<void>;
  toggleLikePost: (id: string) => Promise<void>;
  addComment: (postId: string, content: string) => Promise<void>;
  deleteComment: (postId: string, commentId: string) => Promise<void>;
  joinRounding: (postId: string) => Promise<void>;
  refreshPosts: () => Promise<void>;
}

const PostContext = createContext<PostContextType | undefined>(undefined);

export function PostProvider({ children }: { children: React.ReactNode }) {
  const { user, isAdmin } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [activeCategory, setActiveCategory] = useState<PostCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isWriting, setIsWriting] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/posts');
      if (res.ok) {
        const data = await res.json();
        setPosts(data);
        if (selectedPost) {
          const refreshed = data.find((p: Post) => p.id === selectedPost.id) || null;
          setSelectedPost(refreshed);
        }
      }
    } catch (err) {
      console.error('Failed to fetch posts from database', err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const createPost = async (
    data: Omit<Post, 'id' | 'createdAt' | 'viewCount' | 'likeCount' | 'comments'>
  ) => {
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        await fetchPosts();
        setIsWriting(false);
      } else {
        const err = await res.json();
        alert(err.error || '게시글 작성에 실패했습니다.');
      }
    } catch (err: any) {
      alert('오류 발생: ' + err.message);
    }
  };

  const updatePost = async (id: string, data: Partial<Post>) => {
    try {
      const res = await fetch(`/api/posts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        await fetchPosts();
        setEditingPost(null);
      } else {
        const err = await res.json();
        alert(err.error || '게시글 수정에 실패했습니다.');
      }
    } catch (err: any) {
      alert('오류 발생: ' + err.message);
    }
  };

  const deletePost = async (id: string) => {
    const target = posts.find((p) => p.id === id);
    if (!target) return;
    if (user?.id !== target.authorId && !isAdmin) {
      alert('삭제 권한이 없습니다.');
      return;
    }
    if (!confirm('정말 이 게시글을 삭제하시겠습니까?')) return;

    try {
      const res = await fetch(`/api/posts/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        await fetchPosts();
        if (selectedPost?.id === id) {
          setSelectedPost(null);
        }
      } else {
        const err = await res.json();
        alert(err.error || '삭제에 실패했습니다.');
      }
    } catch (err: any) {
      alert('오류 발생: ' + err.message);
    }
  };

  const togglePinPost = async (id: string) => {
    if (!isAdmin) {
      alert('관리자만 공지 고정을 설정할 수 있습니다.');
      return;
    }
    try {
      const res = await fetch(`/api/posts/${id}/pin`, {
        method: 'PATCH',
      });
      if (res.ok) {
        await fetchPosts();
      }
    } catch (err) {
      console.error('Failed to toggle pin', err);
    }
  };

  const toggleLikePost = async (id: string) => {
    try {
      const res = await fetch(`/api/posts/${id}/like`, {
        method: 'PATCH',
      });
      if (res.ok) {
        await fetchPosts();
      }
    } catch (err) {
      console.error('Failed to like post', err);
    }
  };

  const addComment = async (postId: string, content: string) => {
    if (!user) {
      alert('로그인이 필요한 기능입니다.');
      return;
    }
    try {
      const res = await fetch(`/api/posts/${postId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ authorId: user.id, content }),
      });
      if (res.ok) {
        await fetchPosts();
      } else {
        const err = await res.json();
        alert(err.error || '댓글 등록에 실패했습니다.');
      }
    } catch (err: any) {
      alert('오류 발생: ' + err.message);
    }
  };

  const deleteComment = async (postId: string, commentId: string) => {
    try {
      const res = await fetch(`/api/posts/${postId}/comments?commentId=${commentId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        await fetchPosts();
      } else {
        const err = await res.json();
        alert(err.error || '댓글 삭제에 실패했습니다.');
      }
    } catch (err: any) {
      alert('오류 발생: ' + err.message);
    }
  };

  const joinRounding = async (postId: string) => {
    if (!user) {
      alert('로그인이 필요합니다.');
      return;
    }
    try {
      const res = await fetch(`/api/posts/${postId}/join`, {
        method: 'POST',
      });
      if (res.ok) {
        await fetchPosts();
        alert('🎉 라운딩 조인 신청이 완료되었습니다! (로컬 DB에 즉시 반영)');
      } else {
        const err = await res.json();
        alert(err.error || '조인 신청에 실패했습니다.');
      }
    } catch (err: any) {
      alert('오류 발생: ' + err.message);
    }
  };

  return (
    <PostContext.Provider
      value={{
        posts,
        activeCategory,
        setActiveCategory,
        searchQuery,
        setSearchQuery,
        selectedPost,
        setSelectedPost,
        isWriting,
        setIsWriting,
        editingPost,
        setEditingPost,
        createPost,
        updatePost,
        deletePost,
        togglePinPost,
        toggleLikePost,
        addComment,
        deleteComment,
        joinRounding,
        refreshPosts: fetchPosts,
      }}
    >
      {children}
    </PostContext.Provider>
  );
}

export function usePost() {
  const context = useContext(PostContext);
  if (!context) {
    throw new Error('usePost must be used within a PostProvider');
  }
  return context;
}
