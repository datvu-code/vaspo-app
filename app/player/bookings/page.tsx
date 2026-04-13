'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MapPin, Clock, Phone, CheckCircle2, AlertCircle, XCircle, RotateCcw } from 'lucide-react';
import { MOCK_BOOKINGS } from '@/lib/mock-data';
import { formatPrice, formatShortDate, getZaloLink } from '@/lib/utils';
import type { Booking, BookingStatus } from '@/lib/types';
import { useAuth } from '@/lib/auth-context';

const STATUS_CONFIG: Record<BookingStatus, { label: string; color: string; icon: React.ReactNode }> = {
  pending:   { label: 'Chờ xác nhận', color: 'bg-amber-100 text-amber-700 border-amber-200', icon: <AlertCircle size={13} /> },
  confirmed: { label: 'Đã xác nhận',  color: 'bg-green-100 text-green-700 border-green-200', icon: <CheckCircle2 size={13} /> },
  completed: { label: 'Hoàn thành',   color: 'bg-blue-100 text-blue-700 border-blue-200',    icon: <CheckCircle2 size={13} /> },
  cancelled: { label: 'Đã huỷ',       color: 'bg-red-100 text-red-700 border-red-200',       icon: <XCircle size={13} /> },
};

const PAYMENT_CONFIG = {
  unpaid:   { label: 'Chưa thanh toán', color: 'text-brand' },
  paid:     { label: 'Đã thanh toán',   color: 'text-green-600' },
  refunded: { label: 'Đã hoàn tiền',    color: 'text-blue-600' },
};

const TAB_FILTERS: { label: string; value: string }[] = [
  { label: 'Tất cả',        value: 'all' },
  { label: 'Sắp tới',       value: 'upcoming' },
  { label: 'Hoàn thành',    value: 'completed' },
  { label: 'Chờ xác nhận',  value: 'pending' },
];

function BookingCard({ booking }: { booking: Booking }) {
  const status = STATUS_CONFIG[booking.status];
  const payment = PAYMENT_CONFIG[booking.paymentStatus];
  const isUpcoming = booking.status === 'confirmed' || booking.status === 'pending';

  return (
    <div className="bg-white border border-border-gray rounded-card p-5 shadow-card hover:shadow-hover transition-shadow">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-near-black text-[15px] truncate">{booking.facilityName}</h3>
          <p className="text-secondary text-xs mt-0.5 flex items-center gap-1">
            <MapPin size={11} className="flex-shrink-0" />
            <span className="truncate">{booking.address}</span>
          </p>
        </div>
        <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-badge border flex-shrink-0 ${status.color}`}>
          {status.icon} {status.label}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        <div className="bg-surface rounded-badge p-3">
          <p className="text-secondary text-[10px] uppercase font-semibold tracking-wider mb-1">Sân</p>
          <p className="text-near-black text-sm font-semibold">{booking.courtName}</p>
        </div>
        <div className="bg-surface rounded-badge p-3">
          <p className="text-secondary text-[10px] uppercase font-semibold tracking-wider mb-1">Ngày</p>
          <p className="text-near-black text-sm font-semibold">{formatShortDate(booking.date)}</p>
        </div>
        <div className="bg-surface rounded-badge p-3">
          <p className="text-secondary text-[10px] uppercase font-semibold tracking-wider mb-1">Giờ</p>
          <p className="text-near-black text-sm font-semibold flex items-center gap-1">
            <Clock size={11} /> {booking.startTime}–{booking.endTime}
          </p>
        </div>
        <div className="bg-surface rounded-badge p-3">
          <p className="text-secondary text-[10px] uppercase font-semibold tracking-wider mb-1">Tiền</p>
          <p className={`text-sm font-bold ${payment.color}`}>{formatPrice(booking.price)}</p>
        </div>
      </div>

      <div className="flex items-center justify-between flex-wrap gap-3 pt-4 border-t border-surface">
        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium ${payment.color}`}>{payment.label}</span>
          <span className="text-border-gray text-xs">•</span>
          <span className="text-secondary text-xs">#{booking.id}</span>
        </div>
        <div className="flex items-center gap-2">
          {isUpcoming && (
            <>
              <a
                href={getZaloLink(booking.ownerPhone)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 bg-[#0068ff] text-white text-xs font-semibold px-3 py-2 rounded-btn hover:bg-[#0057d9] transition-colors"
              >
                <Phone size={12} /> Zalo chủ sân
              </a>
              <button className="flex items-center gap-1.5 border border-border-gray text-near-black text-xs font-medium px-3 py-2 rounded-btn hover:shadow-hover transition-all">
                <XCircle size={12} /> Huỷ
              </button>
            </>
          )}
          {booking.status === 'completed' && (
            <button className="flex items-center gap-1.5 border border-border-gray text-near-black text-xs font-medium px-3 py-2 rounded-btn hover:shadow-hover transition-all">
              <RotateCcw size={12} /> Đặt lại
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PlayerBookingsPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('all');

  const myBookings = MOCK_BOOKINGS.filter((b) => b.playerId === 'player-1');

  const filtered = myBookings.filter((b) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'upcoming') return b.status === 'confirmed' || b.status === 'pending';
    if (activeTab === 'completed') return b.status === 'completed';
    return b.status === activeTab;
  });

  const upcoming = myBookings.filter((b) => b.status === 'confirmed' || b.status === 'pending');
  const totalSpent = myBookings.filter((b) => b.paymentStatus === 'paid').reduce((sum, b) => sum + b.price, 0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-near-black">Lịch đặt sân</h1>
        <p className="text-secondary text-sm mt-1">Theo dõi tất cả lượt đặt sân của bạn</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-border-gray rounded-card p-4 shadow-card text-center">
          <p className="text-2xl font-bold text-near-black">{myBookings.length}</p>
          <p className="text-secondary text-xs mt-1">Tổng lượt đặt</p>
        </div>
        <div className="bg-white border border-border-gray rounded-card p-4 shadow-card text-center">
          <p className="text-2xl font-bold text-green-600">{upcoming.length}</p>
          <p className="text-secondary text-xs mt-1">Sắp tới</p>
        </div>
        <div className="bg-white border border-border-gray rounded-card p-4 shadow-card text-center">
          <p className="text-xl font-bold text-near-black">{(totalSpent / 1000).toFixed(0)}k</p>
          <p className="text-secondary text-xs mt-1">Đã chi (VND)</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-border-gray mb-6 overflow-x-auto">
        {TAB_FILTERS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 -mb-px transition-colors ${
              activeTab === tab.value
                ? 'border-near-black text-near-black'
                : 'border-transparent text-secondary hover:text-near-black'
            }`}
          >
            {tab.label}
            {tab.value === 'pending' && myBookings.filter((b) => b.status === 'pending').length > 0 && (
              <span className="ml-1.5 bg-brand text-white text-[10px] font-bold w-4 h-4 rounded-full inline-flex items-center justify-center">
                {myBookings.filter((b) => b.status === 'pending').length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Booking list */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🏸</div>
          <p className="text-near-black font-semibold text-lg mb-2">Chưa có lịch đặt sân</p>
          <p className="text-secondary text-sm mb-6">Hãy tìm và đặt sân ngay!</p>
          <Link
            href="/player"
            className="inline-flex items-center gap-2 bg-brand text-white font-semibold text-sm px-6 py-3 rounded-btn hover:bg-brand-dark transition-colors"
          >
            Tìm sân ngay
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </div>
      )}
    </div>
  );
}
