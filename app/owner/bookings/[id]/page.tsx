'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft, Phone, MapPin, Calendar, Clock, DollarSign,
  CheckCircle2, XCircle, User, Building2,
} from 'lucide-react';
import { MOCK_BOOKINGS } from '@/lib/mock-data';
import { formatPrice, formatShortDate, getZaloLink } from '@/lib/utils';
import type { BookingStatus, PaymentStatus } from '@/lib/types';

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

export default function BookingDetailPage() {
  const params = useParams();
  const bookingData = MOCK_BOOKINGS.find((b) => b.id === params.id);

  const [booking, setBooking] = useState(bookingData ?? null);

  if (!booking) {
    return (
      <div className="p-6 max-w-2xl mx-auto text-center py-20">
        <p className="text-near-black font-semibold mb-2">Không tìm thấy lượt đặt sân</p>
        <Link href="/owner/bookings" className="text-brand text-sm hover:text-brand-dark">← Quay lại danh sách</Link>
      </div>
    );
  }

  const status = STATUS_CONFIG[booking.status];
  const payment = PAYMENT_CONFIG[booking.paymentStatus];

  const confirmBooking = () => setBooking((b) => b ? { ...b, status: 'confirmed' } : b);
  const cancelBooking  = () => setBooking((b) => b ? { ...b, status: 'cancelled' } : b);
  const confirmPayment = () => setBooking((b) => b ? { ...b, paymentStatus: 'paid' } : b);

  return (
    <div className="p-4 sm:p-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link href="/owner/bookings" className="text-secondary hover:text-near-black transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold text-near-black">Chi tiết đặt sân</h1>
          <p className="text-secondary text-xs mt-0.5">#{booking.id}</p>
        </div>
        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-badge ${status.color}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
          {status.label}
        </span>
      </div>

      <div className="space-y-4">
        {/* Player info */}
        <div className="bg-white rounded-card shadow-card p-5">
          <h2 className="text-sm font-bold text-near-black mb-4 flex items-center gap-2">
            <User size={15} /> Thông tin khách hàng
          </h2>
          <div className="space-y-3">
            <Row label="Họ tên" value={booking.playerName} />
            <Row label="Số điện thoại" value={
              <a href={`tel:${booking.playerPhone}`} className="text-brand font-medium">{booking.playerPhone}</a>
            } />
          </div>
          <div className="mt-4">
            <a
              href={getZaloLink(booking.playerPhone)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-border-gray rounded-btn px-4 py-2 text-sm font-medium text-near-black hover:shadow-hover transition-all"
            >
              <Phone size={14} /> Liên hệ qua Zalo
            </a>
          </div>
        </div>

        {/* Booking info */}
        <div className="bg-white rounded-card shadow-card p-5">
          <h2 className="text-sm font-bold text-near-black mb-4 flex items-center gap-2">
            <Building2 size={15} /> Thông tin sân
          </h2>
          <div className="space-y-3">
            <Row label="Cơ sở" value={booking.facilityName} />
            <Row label="Sân" value={booking.courtName} />
            <Row label="Địa chỉ" value={
              <span className="flex items-center gap-1 text-secondary">
                <MapPin size={12} className="shrink-0" />{booking.address}
              </span>
            } />
          </div>
        </div>

        {/* Time */}
        <div className="bg-white rounded-card shadow-card p-5">
          <h2 className="text-sm font-bold text-near-black mb-4 flex items-center gap-2">
            <Calendar size={15} /> Thời gian
          </h2>
          <div className="space-y-3">
            <Row label="Ngày" value={formatShortDate(booking.date)} />
            <Row label="Giờ" value={
              <span className="flex items-center gap-1">
                <Clock size={12} className="text-secondary" />
                {booking.startTime} – {booking.endTime}
              </span>
            } />
            <Row label="Đặt lúc" value={new Date(booking.createdAt).toLocaleString('vi-VN')} />
          </div>
        </div>

        {/* Payment */}
        <div className="bg-white rounded-card shadow-card p-5">
          <h2 className="text-sm font-bold text-near-black mb-4 flex items-center gap-2">
            <DollarSign size={15} /> Thanh toán
          </h2>
          <div className="space-y-3">
            <Row label="Thành tiền" value={
              <span className="text-near-black font-bold text-base">{formatPrice(booking.price)}</span>
            } />
            <Row label="Trạng thái" value={
              <span className={`font-semibold text-sm ${payment.color}`}>{payment.label}</span>
            } />
          </div>
        </div>

        {/* Notes */}
        {booking.notes && (
          <div className="bg-white rounded-card shadow-card p-5">
            <h2 className="text-sm font-bold text-near-black mb-2">Ghi chú</h2>
            <p className="text-secondary text-sm">{booking.notes}</p>
          </div>
        )}

        {/* Actions */}
        {(booking.status === 'pending' || (booking.status === 'confirmed' && booking.paymentStatus === 'unpaid')) && (
          <div className="bg-white rounded-card shadow-card p-5">
            <h2 className="text-sm font-bold text-near-black mb-4">Hành động</h2>
            <div className="flex flex-wrap gap-2">
              {booking.status === 'pending' && (
                <>
                  <button
                    onClick={confirmBooking}
                    className="flex items-center gap-2 bg-green-600 text-white text-sm font-semibold px-4 py-2 rounded-btn hover:bg-green-700 transition-colors"
                  >
                    <CheckCircle2 size={15} /> Xác nhận đặt sân
                  </button>
                  <button
                    onClick={cancelBooking}
                    className="flex items-center gap-2 border border-border-gray text-near-black text-sm px-4 py-2 rounded-btn hover:shadow-hover transition-all"
                  >
                    <XCircle size={15} /> Huỷ
                  </button>
                </>
              )}
              {booking.status === 'confirmed' && booking.paymentStatus === 'unpaid' && (
                <button
                  onClick={confirmPayment}
                  className="flex items-center gap-2 bg-brand text-white text-sm font-semibold px-4 py-2 rounded-btn hover:bg-brand-dark transition-colors"
                >
                  <CheckCircle2 size={15} /> Xác nhận đã nhận tiền
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 text-sm">
      <span className="text-secondary shrink-0">{label}</span>
      <span className="text-near-black font-medium text-right">{value}</span>
    </div>
  );
}
