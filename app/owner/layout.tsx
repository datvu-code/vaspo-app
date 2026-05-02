'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { Menu, X, LayoutDashboard, MapPin, Calendar, LogOut, User } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import OwnerSidebar from '@/components/layout/OwnerSidebar';

const NAV_ITEMS = [
  { href: '/owner',          icon: <LayoutDashboard size={18} />, label: 'Tổng quan' },
  { href: '/owner/courts',   icon: <MapPin size={18} />,          label: 'Quản lý sân' },
  { href: '/owner/bookings', icon: <Calendar size={18} />,        label: 'Lịch đặt sân' },
];

export default function OwnerLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!user) router.push('/auth/login?role=owner');
  }, [user, router]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-surface flex">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <OwnerSidebar />
      </div>

      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-border-gray px-4 py-3 flex items-center gap-3">
        <button onClick={() => setMobileOpen(!mobileOpen)} className="text-near-black">
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <Link href="/owner" className="flex items-center gap-2">
          <div className="w-6 h-6 bg-brand rounded flex items-center justify-center">
            <span className="text-white text-xs font-bold">V</span>
          </div>
          <span className="font-bold text-near-black text-sm">vaspo</span>
          <span className="text-secondary text-xs">/ Chủ sân</span>
        </Link>
      </div>

      {/* Mobile nav drawer — slides from left */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setMobileOpen(false)}>
          <div className="absolute left-0 top-0 w-64 bg-white h-full shadow-hover" onClick={(e) => e.stopPropagation()}>
            <div className="px-4 pt-16 pb-4 space-y-1">
              {NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-btn text-sm font-medium text-near-black hover:bg-surface">
                  {item.icon} {item.label}
                </Link>
              ))}
              <hr className="my-2 border-border-gray" />
              <Link href="/player" className="flex items-center gap-3 px-3 py-2.5 rounded-btn text-sm text-secondary hover:bg-surface">
                <User size={18} /> Chuyển sang người chơi
              </Link>
              <button onClick={() => { logout(); router.push('/'); }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-btn text-sm text-secondary hover:bg-surface">
                <LogOut size={18} /> Đăng xuất
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 min-w-0 pt-14 lg:pt-0">
        {children}
      </main>
    </div>
  );
}
