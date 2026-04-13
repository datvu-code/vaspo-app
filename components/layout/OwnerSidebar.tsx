'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, MapPin, Calendar, LogOut, User, ChevronRight } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

const NAV_ITEMS = [
  { href: '/owner',          icon: <LayoutDashboard size={18} />, label: 'Tổng quan' },
  { href: '/owner/courts',   icon: <MapPin size={18} />,          label: 'Quản lý sân' },
  { href: '/owner/bookings', icon: <Calendar size={18} />,        label: 'Lịch đặt sân' },
];

export default function OwnerSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const isActive = (href: string) =>
    href === '/owner' ? pathname === '/owner' : pathname.startsWith(href);

  return (
    <aside className="w-64 flex-shrink-0 bg-white border-r border-border-gray min-h-screen flex flex-col">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-border-gray">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 bg-brand rounded-lg flex items-center justify-center">
            <span className="text-white text-xs font-bold">V</span>
          </div>
          <div>
            <span className="font-bold text-near-black">vaspo</span>
            <span className="text-secondary text-xs block -mt-0.5">Chủ sân</span>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-btn text-sm font-medium transition-all ${
                active
                  ? 'bg-near-black text-white'
                  : 'text-secondary hover:text-near-black hover:bg-surface'
              }`}
            >
              {item.icon}
              {item.label}
              {active && <ChevronRight size={14} className="ml-auto" />}
            </Link>
          );
        })}
      </nav>

      {/* User + actions */}
      <div className="border-t border-border-gray px-3 py-4 space-y-1">
        <Link
          href="/player"
          className="flex items-center gap-3 px-3 py-2.5 rounded-btn text-sm font-medium text-secondary hover:text-near-black hover:bg-surface transition-all"
        >
          <User size={18} /> Chuyển sang người chơi
        </Link>
        <button
          onClick={() => { logout(); router.push('/'); }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-btn text-sm font-medium text-secondary hover:text-near-black hover:bg-surface transition-all"
        >
          <LogOut size={18} /> Đăng xuất
        </button>
        <div className="px-3 pt-3 mt-2 border-t border-border-gray">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-near-black rounded-full flex items-center justify-center text-white text-xs font-bold">
              {user?.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="text-near-black text-sm font-semibold truncate">{user?.name}</p>
              <p className="text-secondary text-xs truncate">{user?.email}</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
