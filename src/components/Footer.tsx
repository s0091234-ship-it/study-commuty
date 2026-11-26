import React from 'react';

export function Footer() {
  return (
    <footer className="w-full bg-[#f5f5f7] border-t border-[#e5e5ea] py-12 mt-auto text-xs text-[#707070]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-[#e5e5ea]">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm text-[#1d1d1f]">버디클럽 (Birdie Club)</span>
            <span className="text-[#8e8e93]">| 대한민국 골프 매너 & 조인 커뮤니티</span>
          </div>
          <div className="flex items-center gap-6 text-[#474747]">
            <a href="#rules" className="hover:text-[#0071e3] transition">이용약관</a>
            <a href="#privacy" className="hover:text-[#0071e3] transition">개인정보처리방침</a>
            <a href="#manner" className="hover:text-[#0071e3] transition">골프 매너 수칙</a>
            <a href="#help" className="hover:text-[#0071e3] transition">고객지원 / 신고</a>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[#8e8e93]">
          <p>© 2026 Birdie Club Inc. All rights reserved. Apple-inspired clean UI.</p>
          <p>모의(Mock) 프로토타입 단계입니다. 화면과 CRUD 기능을 로컬에서 직접 확인해 보세요.</p>
        </div>
      </div>
    </footer>
  );
}
