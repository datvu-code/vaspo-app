'use client';

import Link from 'next/link';
import { TrendingUp, Calendar, DollarSign, MapPin, AlertCircle, CheckCircle2, Clock, ChevronRight } from 'lucide-react';
import { MOCK_COURTS, MOCK_BOOKINGS } from '@/lib/mock-data';
import { formatPrice, formatShortDate } from '@/lib/utils';
import { useAuth } from '@/lib/auth-context';

export default function OwnerDashboard() {
  const { user } = useAuth();

  const myCourts = MOCK_COURTS.filter((c) => c.ownerId === 'owner-1');
  const myBookings = MOCK_BOOKINGS.filter((b) =>
    myCourts.some((c) => c.id === b.facilityId)
  );

  const pendingBookings = myBookings.filter((b) => b.status === 'pending');
  const todayBookings = myBookings.filter((b) => b.date === '2026-04-15');
  const unpaidBookings = myBookings.filter((b) => b.paymentStatus === 'unpaid' && b.status === 'confirmed');
  const totalRevenue = myBookings.filter((b) => b.paymentStatus === 'paid').reduce((sum, b) => sum + b.price, 0);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-near-black">Xin chào, {user?.name?.split(' ').pop()} 👋</h1>
        <p className="text-secondary text-sm mt-1">Đây là tổng quan hoạt động sân của bạn hôm nay</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Tổng doanh thu', value: formatPrice(totalRevenue), sub: 'Đã thanh toán', icon: <DollarSign size={20} />, color: 'text-green-600 bg-green-50' },
          { label: 'Lượt đặt hôm nay', value: todayBookings.length.toString(), sub: `${todayBookings.filter(b => b.status === 'confirmed').length} xác nhận`, icon: <Calendar size={20} />, color: 'text-brand bg-brand/10' },
          { label: 'Chờ xác nhận', value: pendingBookings.length.toString(), sub: 'Cần xử lý', icon: <AlertCircle size={20} />, color: 'text-amber-600 bg-amber-50' },
          { label: 'Chưa thanh toán', value: unpaidBookings.length.toString(), sub: 'Cần thu tiền', icon: <TrendingUp size={20} />, color: 'text-blue-600 bg-blue-50' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-card p-5 shadow-card">
            <div className={`w-10 h-10 rounded-btn flex items-center justify-center mb-3 ${stat.color}`}>
              {stat.icon}
            </div>
            <p className="text-2xl font-bold text-near-black">{stat.value}</p>
            <p className="text-near-black text-sm font-medium mt-0.5">{stat.label}</p>
            <p className="text-secondary text-xs mt-0.5">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent bookings */}
        <div className="lg:col-span-2 bg-white rounded-card shadow-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-near-black text-base">Đặt sân gần đây</h2>
            <Link href="/owner/bookings" className="text-brand text-sm font-medium flex items-center gap-1 hover:text-brand-dark">
              Xem tất cả <ChevronRight size={14} />
            </Link>
          </div>
          <div className="space-y-3">
            {myBookings.slice(0, 5).map((b) => (
              <div key={b.id} className="flex items-center gap-3 p-3 rounded-badge hover:bg-surface transition-colors">
                <div className="w-9 h-9 bg-near-black rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {b.playerName.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-near-black text-sm font-medium truncate">{b.playerName}</p>
                  <p className="text-secondary text-xs flex items-center gap-1 mt-0.5">
                    <MapPin size={10} />
                    {b.courtName} — {formatShortDate(b.date)}, {b.startTime}–{b.endTime}
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-near-black text-sm font-semibold">{formatPrice(b.price)}</p>
                  <span className={`text-xs font-medium ${
                    b.status === 'confirmed' ? 'text-green-600' :
                    b.status === 'pending' ? 'text-amber-600' :
                    b.status === 'completed' ? 'text-blue-600' : 'text-secondary'
                  }`}>
                    {b.status === 'pending' ? 'Chờ xác nhận' :
                     b.status === 'confirmed' ? 'Xác nhận' :
                     b.status === 'completed' ? 'Hoàn thành' : 'Đã huỷ'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Courts status */}
        <div className="bg-white rounded-card shadow-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-near-black text-base">Sân của bạn</h2>
            <Link href="/owner/courts" className="text-brand text-sm font-medium flex items-center gap-1 hover:text-brand-dark">
              Quản lý <ChevronRight size={14} />
            </Link>
          </div>
          <div className="space-y-3">
            {myCourts.map((court) => (
              <Link key={court.id} href={`/owner/courts/${court.id}`}
                className="flex items-center gap-3 p-3 rounded-badge hover:bg-surface transition-colors group">
                <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${court.isLocked ? 'bg-border-gray' : 'bg-green-500'}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-near-black text-sm font-medium truncate group-hover:text-brand transition-colors">{court.name}</p>
                  <p className="text-secondary text-xs mt-0.5">
                    {court.courtCount} sân — {court.isLocked ? 'Tạm đóng' : 'Đang hoạt động'}
                  </p>
                </div>
                <ChevronRight size={14} className="text-border-gray group-hover:text-brand transition-colors" />
              </Link>
            ))}
            <Link
              href="/owner/courts/new"
              className="flex items-center justify-center gap-2 w-full py-2.5 border-2 border-dashed border-border-gray rounded-badge text-secondary text-sm font-medium hover:border-near-black hover:text-near-black transition-all mt-2"
            >
              + Thêm sân mới
            </Link>
          </div>
        </div>
      </div>

      {/* Pending actions */}
      {(pendingBookings.length > 0 || unpaidBookings.length > 0) && (
        <div className="mt-6 bg-amber-50 border border-amber-200 rounded-card p-5">
          <h3 className="font-semibold text-amber-800 text-sm mb-3 flex items-center gap-2">
            <AlertCircle size={16} /> Cần xử lý
          </h3>
          <div className="space-y-2">
            {pendingBookings.map((b) => (
              <div key={b.id} className="flex items-center justify-between bg-white rounded-badge px-3 py-2.5 gap-3">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <Clock size={13} className="text-amber-600 flex-shrink-0" />
                  <p className="text-near-black text-sm truncate">
                    <strong>{b.playerName}</strong> đặt {b.courtName}, {formatShortDate(b.date)} {b.startTime}
                  </p>
                </div>
                <Link href="/owner/bookings"
                  className="text-brand text-xs font-semibold hover:text-brand-dark flex-shrink-0">
                  Xác nhận →
                </Link>
              </div>
            ))}
            {unpaidBookings.map((b) => (
              <div key={b.id} className="flex items-center justify-between bg-white rounded-badge px-3 py-2.5 gap-3">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <DollarSign size={13} className="text-brand flex-shrink-0" />
                  <p className="text-near-black text-sm truncate">
                    <strong>{b.playerName}</strong> — chưa thanh toán {formatPrice(b.price)}
                  </p>
                </div>
                <Link href="/owner/bookings"
                  className="text-brand text-xs font-semibold hover:text-brand-dark flex-shrink-0">
                  Xác nhận →
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
