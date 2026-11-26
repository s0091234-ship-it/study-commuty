'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Shield, User as UserIcon, LogOut, Sparkles, PlusCircle } from 'lucide-react';
import { usePost } from '@/context/PostContext';

interface NavbarProps {
  onOpenAuth: () => void;
  onOpenAdmin: () => void;
}

export function Navbar({ onOpenAuth, onOpenAdmin }: NavbarProps) {
  const { user, logout, switchDemoUser, isAdmin } = useAuth();
  const { setIsWriting } = usePost();
  const [showDemoMenu, setShowDemoMenu] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/80 border-b border-[#e5e5ea] transition-all">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-[52px] flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#1d1d1f] flex items-center justify-center text-white font-bold text-sm">
            ⛳
          </div>
          <div className="flex flex-col">
            <span className="text-[17px] font-semibold text-[#1d1d1f] tracking-tight leading-tight">
              버디클럽
            </span>
            <span className="text-[10px] text-[#707070] -mt-0.5 font-medium tracking-wide">
              BIRDIE CLUB
            </span>
          </div>
        </div>

        {/* Demo Switcher Pill (Quick Tester Helper) */}
        <div className="hidden md:flex items-center gap-1.5 bg-[#f5f5f7] p-1 rounded-full text-xs">
          <span className="px-2.5 py-0.5 text-[#707070] font-medium flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#0071e3]" />
            빠른 계정 전환:
          </span>
          <button
            onClick={() => switchDemoUser('user')}
            className={`px-3 py-1 rounded-full font-medium transition-all ${
              user?.role === 'user'
                ? 'bg-white text-[#1d1d1f] shadow-xs'
                : 'text-[#707070] hover:text-[#1d1d1f]'
            }`}
          >
            🏌️ 일반회원 (김버디)
          </button>
          <button
            onClick={() => switchDemoUser('admin')}
            className={`px-3 py-1 rounded-full font-medium transition-all ${
              user?.role === 'admin'
                ? 'bg-[#1d1d1f] text-white shadow-xs'
                : 'text-[#707070] hover:text-[#1d1d1f]'
            }`}
          >
            🛡️ 관리자 (박프로)
          </button>
        </div>

        {/* Actions & User menu */}
        <div className="flex items-center gap-2.5">
          {user ? (
            <>
              {isAdmin && (
                <button
                  onClick={onOpenAdmin}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#1d1d1f] text-white hover:bg-[#333336] transition flex items-center gap-1.5"
                >
                  <Shield className="w-3.5 h-3.5 text-[#dddc8c]" />
                  <span>관리자 대시보드</span>
                </button>
              )}

              <button
                onClick={() => setIsWriting(true)}
                className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-[#0071e3] text-white hover:bg-[#0077ed] transition flex items-center gap-1.5 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>글쓰기</span>
              </button>

              <div className="flex items-center gap-2 pl-2 border-l border-[#e5e5ea]">
                <div className="flex items-center gap-1.5">
                  {user.avatar?.startsWith('http') ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-7 h-7 rounded-full object-cover border border-[#e5e5ea]"
                    />
                  ) : (
                    <span className="text-base">{user.avatar || '🏌️'}</span>
                  )}
                  <div className="hidden sm:flex flex-col text-left max-w-[100px]">
                    <span className="text-xs font-semibold text-[#1d1d1f] leading-none truncate">
                      {user.name}
                    </span>
                    <span className="text-[10px] text-[#707070] leading-none mt-1 truncate">
                      {user.role === 'admin' ? '운영자' : `핸디 ${user.handicap || 90}`}
                    </span>
                  </div>
                </div>

                <button
                  onClick={logout}
                  title="로그아웃"
                  className="p-1.5 rounded-full text-[#707070] hover:text-[#1d1d1f] hover:bg-[#f5f5f7] transition"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenAuth}
                className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-[#0071e3] text-white hover:bg-[#0077ed] transition"
              >
                로그인 / 가입
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
