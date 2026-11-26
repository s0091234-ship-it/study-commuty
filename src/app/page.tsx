'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { PostList } from '@/components/PostList';
import { Footer } from '@/components/Footer';
import { PostDetailModal } from '@/components/PostDetailModal';
import { PostFormModal } from '@/components/PostFormModal';
import { AuthModal } from '@/components/AuthModal';
import { AdminDashboardModal } from '@/components/AdminDashboardModal';

export default function Home() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Apple-style sticky top nav */}
      <Navbar
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Hero presentation with category tabs */}
      <main className="flex-1 flex flex-col">
        <Hero />
        <PostList />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Overlays */}
      <PostDetailModal />
      <PostFormModal />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      <AdminDashboardModal isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />
    </div>
  );
}
