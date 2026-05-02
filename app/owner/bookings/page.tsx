'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  CheckCircle2, XCircle, AlertCircle, DollarSign,
  Phone, Search, Filter, ChevronDown
} from 'lucide-react';
import { MOCK_BOOKINGS, MOCK_COURTS } from '@/lib/mock-data';
import { formatPrice, formatShortDate, getZaloLink } from '@/lib/utils';
import type { Booking, BookingStatus, PaymentStatus } from '@/lib/types';

const STATUS_CONFIG: Record<BookingStatus, { label: string; color: string; dot: string }> = {
  pending:   { label: 'Chờ xác nhận', color: 'bg-amber-100 text-amber-700',  dot: 'bg-amber-500' },
  confirmed: { label: 'Đã xác nhận',  color: 'bg-green-100 text-green-700',  dot: 'bg-green-500' },
  completed: { label: 'Hoàn thành',   color: 'bg-blue-100 text-blue-700',    dot: 'bg-blue-500' },
  cancelled: { label: 'Đã huỷ',       color: 'bg-gray-100 text-gray-500',    dot: 'bg-gray-400' },
};

const PAYMENT_CONFIG: Record<PaymentStatus, { label: string; color: string }> = {
  unpaid:   { label: 'Chưa thanh toán', color: 'text-brand' },
  paid:     { label: 'Đã thanh toán',   color: 'text-green-600' },
  refunded: { label: 'Đã hoàn tiền',    color: 'text-blue-600' },
};

export default function OwnerBookingsPage() {
  const router = useRouter();
  const myCourts = MOCK_COURTS.filter((c) => c.ownerId === 'owner-1');
  const allBookings = MOCK_BOOKINGS.filter((b) => myCourts.some((c) => c.id === b.facilityId));

  const [bookings, setBookings] = useState<Booking[]>(allBookings);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<BookingStatus | 'all'>('all');
  const [paymentFilter, setPaymentFilter] = useState<PaymentStatus | 'all'>('all');

  const filtered = bookings.filter((b) => {
    const matchSearch = !search || b.playerName.toLowerCase().includes(search.toLowerCase()) ||
      b.courtName.toLowerCase().includes(search.toLowerCase()) || b.playerPhone.includes(search);
    const matchStatus = statusFilter === 'all' || b.status === statusFilter;
    const matchPayment = paymentFilter === 'all' || b.paymentStatus === paymentFilter;
    return matchSearch && matchStatus && matchPayment;
  });

  const confirmBooking = (id: string) => {
    setBookings((prev) => prev.map((b) => b.id === id ? { ...b, status: 'confirmed' as BookingStatus } : b));
  };

  const cancelBooking = (id: string) => {
    setBookings((prev) => prev.map((b) => b.id === id ? { ...b, status: 'cancelled' as BookingStatus } : b));
  };

  const confirmPayment = (id: string) => {
    setBookings((prev) => prev.map((b) => b.id === id ? { ...b, paymentStatus: 'paid' as PaymentStatus } : b));
  };

  // Summary stats
  const pending = bookings.filter((b) => b.status === 'pending').length;
  const todayRevenue = bookings.filter((b) => b.paymentStatus === 'paid' && b.date === '2026-04-15')
    .reduce((s, b) => s + b.price, 0);
  const unpaid = bookings.filter((b) => b.paymentStatus === 'unpaid' && b.status === 'confirmed').length;

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-near-black">Quản lý đặt sân</h1>
        <p className="text-secondary text-sm mt-1">Xác nhận, theo dõi và quản lý thanh toán</p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
        <div className="bg-amber-50 border border-amber-200 rounded-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-100 rounded-btn flex items-center justify-center">
            <AlertCircle size={18} className="text-amber-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-near-black">{pending}</p>
            <p className="text-secondary text-xs">Chờ xác nhận</p>
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-btn flex items-center justify-center">
            <DollarSign size={18} className="text-green-600" />
          </div>
          <div>
            <p className="text-xl font-bold text-near-black">{formatPrice(todayRevenue)}</p>
            <p className="text-secondary text-xs">Doanh thu hôm nay</p>
          </div>
        </div>
        <div className="bg-brand/5 border border-brand/20 rounded-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-brand/10 rounded-btn flex items-center justify-center">
            <DollarSign size={18} className="text-brand" />
          </div>
          <div>
            <p className="text-2xl font-bold text-near-black">{unpaid}</p>
            <p className="text-secondary text-xs">Chưa thu tiền</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="flex items-center gap-2 flex-1 border border-border-gray rounded-btn px-3 py-2.5 focus-within:border-near-black">
          <Search size={15} className="text-secondary" />
          <input
            type="text"
            placeholder="Tìm theo tên, số điện thoại, sân..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 text-near-black text-sm outline-none placeholder:text-secondary"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as BookingStatus | 'all')}
          className="border border-border-gray rounded-btn px-3 py-2.5 text-near-black text-sm outline-none focus:border-near-black cursor-pointer"
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="pending">Chờ xác nhận</option>
          <option value="confirmed">Đã xác nhận</option>
          <option value="completed">Hoàn thành</option>
          <option value="cancelled">Đã huỷ</option>
        </select>
        <select
          value={paymentFilter}
          onChange={(e) => setPaymentFilter(e.target.value as PaymentStatus | 'all')}
          className="border border-border-gray rounded-btn px-3 py-2.5 text-near-black text-sm outline-none focus:border-near-black cursor-pointer"
        >
          <option value="all">Tất cả thanh toán</option>
          <option value="unpaid">Chưa thanh toán</option>
          <option value="paid">Đã thanh toán</option>
          <option value="refunded">Đã hoàn tiền</option>
        </select>
      </div>

      {/* Bookings list */}
      <div className="bg-white rounded-card shadow-card overflow-hidden">
        {/* Desktop table header */}
        <div className="hidden md:grid md:grid-cols-12 gap-3 px-5 py-3 bg-surface border-b border-border-gray text-xs text-secondary font-semibold uppercase tracking-wide">
          <span className="col-span-3">Khách hàng</span>
          <span className="col-span-3">Sân & Thời gian</span>
          <span className="col-span-2">Giá</span>
          <span className="col-span-2">Trạng thái</span>
          <span className="col-span-2">Hành động</span>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-4xl mb-3">📋</div>
            <p className="text-near-black font-semibold">Không tìm thấy đặt sân nào</p>
            <p className="text-secondary text-sm mt-1">Thử thay đổi bộ lọc</p>
          </div>
        ) : (
          <div className="divide-y divide-surface">
            {filtered.map((booking) => {
              const status = STATUS_CONFIG[booking.status];
              const payment = PAYMENT_CONFIG[booking.paymentStatus];
              return (
                <div key={booking.id} className="px-5 py-4 hover:bg-surface/50 transition-colors cursor-pointer" onClick={() => router.push(`/owner/bookings/${booking.id}`)}>
                  {/* Mobile layout */}
                  <div className="md:hidden space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-near-black font-semibold text-sm">{booking.playerName}</p>
                        <p className="text-secondary text-xs mt-0.5">{booking.playerPhone}</p>
                      </div>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-badge flex-shrink-0 ${status.color}`}>
                        {status.label}
                      </span>
                    </div>
                    <div className="text-sm text-secondary">
                      <p><span className="text-near-black font-medium">{booking.facilityName}</span> — {booking.courtName}</p>
                      <p>{formatShortDate(booking.date)} {booking.startTime}–{booking.endTime}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-near-black font-bold">{formatPrice(booking.price)}</span>
                        <span className={`ml-2 text-xs font-medium ${payment.color}`}>{payment.label}</span>
                      </div>
                      <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                        {booking.status === 'pending' && (
                          <>
                            <button onClick={() => confirmBooking(booking.id)}
                              className="bg-green-600 text-white text-xs font-semibold px-3 py-1.5 rounded-btn hover:bg-green-700 transition-colors">
                              Xác nhận
                            </button>
                            <button onClick={() => cancelBooking(booking.id)}
                              className="border border-border-gray text-near-black text-xs px-3 py-1.5 rounded-btn hover:shadow-hover transition-all">
                              Huỷ
                            </button>
                          </>
                        )}
                        {booking.status === 'confirmed' && booking.paymentStatus === 'unpaid' && (
                          <button onClick={() => confirmPayment(booking.id)}
                            className="bg-brand text-white text-xs font-semibold px-3 py-1.5 rounded-btn hover:bg-brand-dark transition-colors">
                            Xác nhận TT
                          </button>
                        )}
                        <a href={getZaloLink(booking.playerPhone)} target="_blank" rel="noopener noreferrer"
                          className="border border-border-gray text-near-black text-xs px-3 py-1.5 rounded-btn hover:shadow-hover transition-all flex items-center gap-1">
                          <Phone size={11} /> Zalo
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Desktop row */}
                  <div className="hidden md:grid md:grid-cols-12 gap-3 items-center">
                    <div className="col-span-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-near-black rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          {booking.playerName.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-near-black text-sm font-medium truncate">{booking.playerName}</p>
                          <p className="text-secondary text-xs">{booking.playerPhone}</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-span-3">
                      <p className="text-near-black text-sm font-medium">{booking.courtName}</p>
                      <p className="text-secondary text-xs">{formatShortDate(booking.date)} {booking.startTime}–{booking.endTime}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-near-black text-sm font-bold">{formatPrice(booking.price)}</p>
                      <p className={`text-xs font-medium ${payment.color}`}>{payment.label}</p>
                    </div>
                    <div className="col-span-2">
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-badge ${status.color}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                        {status.label}
                      </span>
                    </div>
                    <div className="col-span-2 flex items-center gap-1.5 flex-wrap" onClick={(e) => e.stopPropagation()}>
                      {booking.status === 'pending' && (
                        <>
                          <button onClick={() => confirmBooking(booking.id)}
                            className="bg-green-600 text-white text-xs font-semibold px-2.5 py-1.5 rounded-btn hover:bg-green-700 transition-colors">
                            Xác nhận
                          </button>
                          <button onClick={() => cancelBooking(booking.id)}
                            className="border border-border-gray text-near-black text-xs px-2 py-1.5 rounded-btn hover:shadow-hover transition-all">
                            Huỷ
                          </button>
                        </>
                      )}
                      {booking.status === 'confirmed' && booking.paymentStatus === 'unpaid' && (
                        <button onClick={() => confirmPayment(booking.id)}
                          className="bg-brand text-white text-xs font-semibold px-2.5 py-1.5 rounded-btn hover:bg-brand-dark transition-colors">
                          Đã nhận tiền
                        </button>
                      )}
                      <a href={getZaloLink(booking.playerPhone)} target="_blank" rel="noopener noreferrer"
                        className="border border-border-gray text-near-black text-xs px-2 py-1.5 rounded-btn hover:shadow-hover transition-all flex items-center gap-1">
                        <Phone size={11} /> Zalo
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <p className="text-secondary text-xs text-center mt-4">{filtered.length} trong số {bookings.length} lượt đặt sân</p>
    </div>
  );
}
