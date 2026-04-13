'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogOut, ChevronDown, User, Settings } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';

export default function Header() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/');
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
              </svg>
            </div>
            <span className="text-near-black font-bold text-xl tracking-tight">vaspo</span>
          </Link>

          {/* Nav links */}
          {user && (
            <nav className="hidden md:flex items-center gap-6">
              {user.role === 'player' ? (
                <>
                  <Link href="/player" className="text-near-black font-medium text-sm hover:text-brand transition-colors">Tìm sân</Link>
                  <Link href="/player/bookings" className="text-near-black font-medium text-sm hover:text-brand transition-colors">Lịch đặt sân</Link>
                </>
              ) : (
                <>
                  <Link href="/owner" className="text-near-black font-medium text-sm hover:text-brand transition-colors">Tổng quan</Link>
                  <Link href="/owner/courts" className="text-near-black font-medium text-sm hover:text-brand transition-colors">Quản lý sân</Link>
                  <Link href="/owner/bookings" className="text-near-black font-medium text-sm hover:text-brand transition-colors">Đặt sân</Link>
                </>
              )}
            </nav>
          )}

          {/* Right side */}
          <div className="flex items-center gap-3">
            {!user ? (
              <>
                <Link
                  href="/auth/login"
                  className="text-near-black font-medium text-sm hover:text-brand transition-colors hidden sm:block"
                >
                  Đăng nhập
                </Link>
                <Link
                  href="/auth/login"
                  className="bg-brand text-white font-medium text-sm px-4 py-2 rounded-btn hover:bg-brand-dark transition-colors"
                >
                  Bắt đầu
                </Link>
              </>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="flex items-center gap-2 border border-border-gray rounded-large px-3 py-2 hover:shadow-hover transition-all"
                >
                  <div className="w-7 h-7 bg-near-black rounded-full flex items-center justify-center text-white text-xs font-semibold">
                    {user.name.charAt(0)}
                  </div>
                  <span className="text-near-black text-sm font-medium hidden sm:block max-w-[120px] truncate">{user.name}</span>
                  <ChevronDown size={14} className="text-secondary" />
                </button>

                {menuOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-card shadow-card z-50 py-2 border border-border-gray">
                      <div className="px-4 py-2 border-b border-border-gray mb-1">
                        <p className="text-near-black font-semibold text-sm truncate">{user.name}</p>
                        <p className="text-secondary text-xs mt-0.5">{user.role === 'player' ? 'Người chơi' : 'Chủ sân'}</p>
                      </div>
                      {user.role === 'player' ? (
                        <Link href="/owner" onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-2 text-sm text-near-black hover:bg-surface transition-colors">
                          <Settings size={15} /> Chuyển sang chủ sân
                        </Link>
                      ) : (
                        <Link href="/player" onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-2 text-sm text-near-black hover:bg-surface transition-colors">
                          <User size={15} /> Chuyển sang người chơi
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm text-near-black hover:bg-surface transition-colors"
                      >
                        <LogOut size={15} /> Đăng xuất
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
