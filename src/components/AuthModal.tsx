'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { X, Sparkles, CheckCircle2 } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const { login, googleLogin, signup, users, switchDemoUser } = useAuth();
  const [tab, setTab] = useState<'login' | 'signup'>('login');

  // Form states
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [handicap, setHandicap] = useState(90);

  if (!isOpen) return null;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    const ok = await login(email.trim());
    if (ok) onClose();
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    await signup(name.trim(), email.trim(), Number(handicap) || 90);
    onClose();
  };

  const handleGoogle = async () => {
    await googleLogin();
    onClose();
  };

  const handleDemoSelect = (role: 'user' | 'admin') => {
    switchDemoUser(role);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-xs">
      <div className="bg-white rounded-[28px] max-w-md w-full shadow-2xl overflow-hidden border border-[#e5e5ea]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e5e5ea]">
          <div className="flex items-center gap-2">
            <span className="text-xl">⛳</span>
            <h3 className="text-base font-bold text-[#1d1d1f]">버디클럽 입장하기</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#707070] hover:text-[#1d1d1f] hover:bg-[#f5f5f7] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Demo Pick Box */}
        <div className="p-5 bg-[#f5f5f7] border-b border-[#e5e5ea]">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1d1d1f] mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-[#0071e3]" />
            <span>원클릭 빠른 체험 (테스트용)</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleDemoSelect('user')}
              className="p-3 rounded-[16px] bg-white border border-[#e5e5ea] hover:border-[#0071e3] transition text-left cursor-pointer group"
            >
              <div className="text-xs font-bold text-[#1d1d1f] flex items-center justify-between">
                <span>🏌️ 일반회원</span>
                <span className="text-[10px] text-[#0071e3]">선택</span>
              </div>
              <div className="text-[11px] text-[#707070] mt-0.5">김버디 (핸디 88)</div>
            </button>
            <button
              onClick={() => handleDemoSelect('admin')}
              className="p-3 rounded-[16px] bg-white border border-[#e5e5ea] hover:border-[#1d1d1f] transition text-left cursor-pointer group"
            >
              <div className="text-xs font-bold text-[#1d1d1f] flex items-center justify-between">
                <span>🛡️ 관리자</span>
                <span className="text-[10px] text-[#1d1d1f]">선택</span>
              </div>
              <div className="text-[11px] text-[#707070] mt-0.5">박프로 (운영 매니저)</div>
            </button>
          </div>
        </div>

        {/* Tab switch */}
        <div className="flex border-b border-[#e5e5ea] text-xs font-semibold">
          <button
            onClick={() => setTab('login')}
            className={`flex-1 py-3 text-center transition ${
              tab === 'login'
                ? 'text-[#0071e3] border-b-2 border-[#0071e3]'
                : 'text-[#707070] hover:text-[#1d1d1f]'
            }`}
          >
            이메일 로그인
          </button>
          <button
            onClick={() => setTab('signup')}
            className={`flex-1 py-3 text-center transition ${
              tab === 'signup'
                ? 'text-[#0071e3] border-b-2 border-[#0071e3]'
                : 'text-[#707070] hover:text-[#1d1d1f]'
            }`}
          >
            새 회원가입
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Google Login Simulation */}
          <button
            onClick={handleGoogle}
            className="w-full py-2.5 px-4 rounded-full border border-[#d6d6d6] hover:bg-[#f5f5f7] text-[#1d1d1f] text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Google 계정으로 계속하기</span>
          </button>

          <div className="flex items-center gap-2 text-[11px] text-[#8e8e93]">
            <div className="flex-1 h-px bg-[#e5e5ea]" />
            <span>또는 이메일로 진행</span>
            <div className="flex-1 h-px bg-[#e5e5ea]" />
          </div>

          {tab === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#707070] mb-1">
                  이메일 주소
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="예: kim@birdieclub.com"
                  className="w-full px-4 py-2.5 rounded-[14px] bg-[#f5f5f7] border border-transparent focus:border-[#0071e3] focus:bg-white text-xs sm:text-sm outline-none transition"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-[#0071e3] text-white text-xs sm:text-sm font-semibold hover:bg-[#0077ed] transition cursor-pointer"
              >
                로그인
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignupSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#707070] mb-1">
                  이름 (닉네임)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="예: 나이스샷"
                  className="w-full px-4 py-2.5 rounded-[14px] bg-[#f5f5f7] border border-transparent focus:border-[#0071e3] focus:bg-white text-xs sm:text-sm outline-none transition"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#707070] mb-1">
                  이메일 주소
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="예: golfer@example.com"
                  className="w-full px-4 py-2.5 rounded-[14px] bg-[#f5f5f7] border border-transparent focus:border-[#0071e3] focus:bg-white text-xs sm:text-sm outline-none transition"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#707070] mb-1">
                  평균 핸디캡 / 타수
                </label>
                <input
                  type="number"
                  value={handicap}
                  onChange={(e) => setHandicap(Number(e.target.value))}
                  placeholder="예: 90"
                  className="w-full px-4 py-2.5 rounded-[14px] bg-[#f5f5f7] border border-transparent focus:border-[#0071e3] focus:bg-white text-xs sm:text-sm outline-none transition"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-[#0071e3] text-white text-xs sm:text-sm font-semibold hover:bg-[#0077ed] transition cursor-pointer"
              >
                회원가입 완료
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
