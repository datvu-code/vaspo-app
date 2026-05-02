'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft, Star, MapPin, Phone, Clock, CheckCircle2,
  ChevronLeft, ChevronRight, Shield, X
} from 'lucide-react';
import { MOCK_COURTS, SLOT_INSTANCES } from '@/lib/mock-data';
import { formatPrice, formatDate, getZaloLink } from '@/lib/utils';
import type { SlotInstance } from '@/lib/types';

const DAYS = [
  { date: '2026-04-14', label: 'T3', dayLabel: 'Hôm nay' },
  { date: '2026-04-15', label: 'T4', dayLabel: 'Ngày mai' },
  { date: '2026-04-16', label: 'T5', dayLabel: '16/04' },
  { date: '2026-04-17', label: 'T6', dayLabel: '17/04' },
  { date: '2026-04-18', label: 'T7', dayLabel: '18/04' },
  { date: '2026-04-19', label: 'CN', dayLabel: '19/04' },
  { date: '2026-04-20', label: 'T2', dayLabel: '20/04' },
];

const DEMO_SLOTS: SlotInstance[] = [
  { id: 'si-d1', timeslotId: 'ts-1', facilityId: 'court-1', courtName: 'Sân A', date: '2026-04-15', startTime: '05:00', endTime: '06:00', price: 80000, status: 'available' },
  { id: 'si-d2', timeslotId: 'ts-2', facilityId: 'court-1', courtName: 'Sân A', date: '2026-04-15', startTime: '06:00', endTime: '07:00', price: 100000, status: 'booked' },
  { id: 'si-d3', timeslotId: 'ts-3', facilityId: 'court-1', courtName: 'Sân A', date: '2026-04-15', startTime: '07:00', endTime: '08:00', price: 100000, status: 'available' },
  { id: 'si-d4', timeslotId: 'ts-4', facilityId: 'court-1', courtName: 'Sân A', date: '2026-04-15', startTime: '17:00', endTime: '18:00', price: 120000, status: 'booked' },
  { id: 'si-d5', timeslotId: 'ts-5', facilityId: 'court-1', courtName: 'Sân A', date: '2026-04-15', startTime: '18:00', endTime: '19:00', price: 150000, status: 'available' },
  { id: 'si-d6', timeslotId: 'ts-6', facilityId: 'court-1', courtName: 'Sân A', date: '2026-04-15', startTime: '19:00', endTime: '20:00', price: 150000, status: 'available' },
  { id: 'si-d7', timeslotId: 'ts-7', facilityId: 'court-1', courtName: 'Sân A', date: '2026-04-15', startTime: '20:00', endTime: '21:00', price: 120000, status: 'locked' },
  { id: 'si-d8', timeslotId: 'ts-8', facilityId: 'court-1', courtName: 'Sân B', date: '2026-04-15', startTime: '05:00', endTime: '06:00', price: 80000, status: 'available' },
  { id: 'si-d9', timeslotId: 'ts-9', facilityId: 'court-1', courtName: 'Sân B', date: '2026-04-15', startTime: '06:00', endTime: '07:00', price: 100000, status: 'available' },
  { id: 'si-d10', timeslotId: 'ts-10', facilityId: 'court-1', courtName: 'Sân B', date: '2026-04-15', startTime: '18:00', endTime: '19:00', price: 150000, status: 'booked' },
  { id: 'si-d11', timeslotId: 'ts-11', facilityId: 'court-1', courtName: 'Sân B', date: '2026-04-15', startTime: '19:00', endTime: '20:00', price: 150000, status: 'available' },
  { id: 'si-d12', timeslotId: 'ts-12', facilityId: 'court-1', courtName: 'Sân C', date: '2026-04-15', startTime: '06:00', endTime: '07:00', price: 100000, status: 'available' },
  { id: 'si-d13', timeslotId: 'ts-13', facilityId: 'court-1', courtName: 'Sân C', date: '2026-04-15', startTime: '17:00', endTime: '18:00', price: 120000, status: 'available' },
];

function SlotBadge({ slot, selected, onSelect }: { slot: SlotInstance; selected: boolean; onSelect: () => void }) {
  const isAvailable = slot.status === 'available';
  const isBooked = slot.status === 'booked';
  const isLocked = slot.status === 'locked';

  return (
    <button
      disabled={!isAvailable}
      onClick={onSelect}
      className={`px-3 py-2 rounded-btn text-xs font-medium border transition-all text-left ${
        selected
          ? 'bg-brand border-brand text-white shadow-hover'
          : isAvailable
          ? 'border-border-gray text-near-black hover:border-near-black hover:shadow-card cursor-pointer'
          : isBooked
          ? 'bg-surface border-surface text-secondary cursor-not-allowed line-through'
          : 'bg-surface border-surface text-secondary cursor-not-allowed'
      }`}
    >
      <div>{slot.startTime} – {slot.endTime}</div>
      <div className={`mt-0.5 font-semibold text-[11px] ${selected ? 'text-white/90' : isAvailable ? 'text-near-black' : 'text-secondary'}`}>
        {isLocked ? 'Đã khoá' : isBooked ? 'Đã đặt' : formatPrice(slot.price)}
      </div>
    </button>
  );
}

export default function CourtDetailPage() {
  const params = useParams();
  const router = useRouter();
  const court = MOCK_COURTS.find((c) => c.id === params.id) ?? MOCK_COURTS[0];

  const [selectedDay, setSelectedDay] = useState(DAYS[1].date);
  const [selectedSlot, setSelectedSlot] = useState<SlotInstance | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [booked, setBooked] = useState(false);
  const [dayOffset, setDayOffset] = useState(0);

  const slots = DEMO_SLOTS.filter((s) => s.date === selectedDay || s.facilityId === court.id);
  const courtNames = Array.from(new Set(slots.map((s) => s.courtName)));

  const handleBook = () => {
    setBooked(true);
    setTimeout(() => {
      setShowModal(false);
      setBooked(false);
      setSelectedSlot(null);
      router.push('/player/bookings');
    }, 1800);
  };

  const visibleDays = DAYS.slice(dayOffset, dayOffset + 5);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Back */}
      <Link href="/player" className="inline-flex items-center gap-2 text-secondary text-sm hover:text-near-black mb-5">
        <ArrowLeft size={16} /> Quay lại
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Image */}
          <div className="relative aspect-[16/9] rounded-card overflow-hidden bg-surface shadow-card">
            <Image
              src={court.imageUrl}
              alt={court.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
            {court.isLocked && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="text-white font-bold text-xl">Sân tạm đóng</span>
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-near-black leading-tight">{court.name}</h1>
                <div className="flex items-center gap-1 mt-1 text-secondary text-sm">
                  <MapPin size={14} />
                  <span>{court.address}, {court.district}, {court.city}</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0 bg-surface px-3 py-1.5 rounded-badge">
                <Star size={14} className="fill-near-black text-near-black" />
                <span className="font-bold text-near-black text-sm">{court.rating}</span>
                <span className="text-secondary text-xs">({court.reviewCount})</span>
              </div>
            </div>

            <p className="text-secondary text-sm leading-relaxed mt-4">{court.description}</p>

            {/* Amenities */}
            <div className="mt-5">
              <h3 className="font-semibold text-near-black text-sm mb-3">Tiện ích</h3>
              <div className="flex flex-wrap gap-2">
                {court.amenities.map((a) => (
                  <span key={a} className="flex items-center gap-1.5 bg-surface text-near-black text-xs font-medium px-3 py-1.5 rounded-badge">
                    <CheckCircle2 size={12} className="text-brand" />
                    {a}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact owner */}
            <div className="mt-6 p-4 border border-border-gray rounded-card flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-near-black rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {court.ownerName.charAt(0)}
                </div>
                <div>
                  <p className="text-near-black font-semibold text-sm">{court.ownerName}</p>
                  <p className="text-secondary text-xs flex items-center gap-1 mt-0.5">
                    <Phone size={11} /> {court.ownerPhone}
                  </p>
                </div>
              </div>
              <a
                href={getZaloLink(court.ownerPhone)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#0068ff] text-white text-sm font-semibold px-4 py-2 rounded-btn hover:bg-[#0057d9] transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2C6.48 2 2 6.02 2 11c0 2.76 1.24 5.25 3.2 6.97-.1.36-.42 1.34-1.2 3.03 0 0 2.75-1.35 3.96-2.02C9.26 19.63 10.59 20 12 20c5.52 0 10-4.02 10-9S17.52 2 12 2z"/>
                </svg>
                Nhắn tin Zalo
              </a>
            </div>
          </div>
        </div>

        {/* Right: timeslot picker */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-border-gray rounded-card p-5 shadow-card sticky top-24">
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-bold text-near-black text-base">Chọn khung giờ</h3>
            </div>
            <p className="text-secondary text-xs mb-4 flex items-center gap-1">
              <Clock size={12} /> {court.courtCount} sân — {formatPrice(court.priceRange.min)}–{formatPrice(court.priceRange.max)}/giờ
            </p>

            {/* Day picker */}
            <div className="flex items-center gap-1 mb-4">
              <button
                onClick={() => setDayOffset(Math.max(0, dayOffset - 1))}
                disabled={dayOffset === 0}
                className="w-7 h-7 rounded-full bg-surface flex items-center justify-center text-near-black hover:shadow-hover disabled:opacity-30 transition-all flex-shrink-0"
              >
                <ChevronLeft size={14} />
              </button>
              <div className="flex gap-1 flex-1 overflow-hidden">
                {visibleDays.map((d) => (
                  <button
                    key={d.date}
                    onClick={() => setSelectedDay(d.date)}
                    className={`flex-1 py-2 rounded-btn text-center transition-all ${
                      selectedDay === d.date
                        ? 'bg-near-black text-white'
                        : 'bg-surface text-near-black hover:bg-border-gray'
                    }`}
                  >
                    <div className="text-[10px] font-medium">{d.label}</div>
                    <div className="text-[11px] font-bold mt-0.5">{d.dayLabel}</div>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setDayOffset(Math.min(DAYS.length - 5, dayOffset + 1))}
                disabled={dayOffset >= DAYS.length - 5}
                className="w-7 h-7 rounded-full bg-surface flex items-center justify-center text-near-black hover:shadow-hover disabled:opacity-30 transition-all flex-shrink-0"
              >
                <ChevronRight size={14} />
              </button>
            </div>

            {/* Slots by court */}
            <div className="space-y-4 max-h-[360px] overflow-y-auto pr-1">
              {courtNames.map((courtName) => (
                <div key={courtName}>
                  <p className="text-near-black text-xs font-semibold mb-2 sticky top-0 bg-white py-1">{courtName}</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {slots
                      .filter((s) => s.courtName === courtName)
                      .sort((a, b) => a.startTime.localeCompare(b.startTime))
                      .map((slot) => (
                        <SlotBadge
                          key={slot.id}
                          slot={slot}
                          selected={selectedSlot?.id === slot.id}
                          onSelect={() => setSelectedSlot(slot)}
                        />
                      ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-3 mt-3 pt-3 border-t border-surface">
              {[
                { color: 'bg-white border-border-gray', label: 'Trống' },
                { color: 'bg-brand border-brand', label: 'Đang chọn' },
                { color: 'bg-surface border-surface', label: 'Đã đặt/Khoá' },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-1">
                  <div className={`w-3 h-3 rounded border ${l.color}`} />
                  <span className="text-[10px] text-secondary">{l.label}</span>
                </div>
              ))}
            </div>

            {/* Book button */}
            <button
              disabled={!selectedSlot || court.isLocked}
              onClick={() => setShowModal(true)}
              className="w-full mt-4 bg-brand text-white font-semibold text-sm py-3.5 rounded-btn hover:bg-brand-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {selectedSlot ? `Đặt sân — ${formatPrice(selectedSlot.price)}` : 'Chọn khung giờ để đặt'}
            </button>
          </div>
        </div>
      </div>

      {/* Booking modal */}
      {showModal && selectedSlot && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-large w-full max-w-md shadow-card p-6">
            {booked ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={32} className="text-green-600" />
                </div>
                <h3 className="text-near-black font-bold text-xl mb-2">Đặt sân thành công!</h3>
                <p className="text-secondary text-sm">Đang chuyển đến trang lịch sân của bạn...</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-near-black font-bold text-lg">Xác nhận đặt sân</h3>
                  <button onClick={() => setShowModal(false)} className="text-secondary hover:text-near-black">
                    <X size={20} />
                  </button>
                </div>

                {/* Summary */}
                <div className="bg-surface rounded-card p-4 mb-5 space-y-2.5">
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary">Sân</span>
                    <span className="text-near-black font-medium">{court.name} — {selectedSlot.courtName}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary">Ngày</span>
                    <span className="text-near-black font-medium">{formatDate(selectedDay)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary">Giờ</span>
                    <span className="text-near-black font-medium">{selectedSlot.startTime} – {selectedSlot.endTime}</span>
                  </div>
                  <div className="border-t border-border-gray pt-2.5 flex justify-between text-sm">
                    <span className="text-secondary">Tổng tiền</span>
                    <span className="text-near-black font-bold text-base">{formatPrice(selectedSlot.price)}</span>
                  </div>
                </div>

                {/* Phone */}
                <div className="mb-4">
                  <label className="block text-near-black text-sm font-medium mb-1.5">Số điện thoại liên hệ</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0901 234 567"
                    className="w-full border border-border-gray rounded-btn px-4 py-3 text-near-black text-sm outline-none focus:border-near-black transition-all"
                  />
                </div>

                <div className="mb-5">
                  <label className="block text-near-black text-sm font-medium mb-1.5">Ghi chú (tuỳ chọn)</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Yêu cầu đặc biệt..."
                    rows={2}
                    className="w-full border border-border-gray rounded-btn px-4 py-3 text-near-black text-sm outline-none focus:border-near-black transition-all resize-none"
                  />
                </div>

                {/* Payment note */}
                <div className="flex items-start gap-2 bg-[#fff8e6] border border-[#f0c040] rounded-badge px-3 py-2.5 mb-5">
                  <Shield size={14} className="text-[#7a5c00] flex-shrink-0 mt-0.5" />
                  <p className="text-[#7a5c00] text-xs">
                    Thanh toán chuyển khoản hoặc tiền mặt tại sân. Chủ sân sẽ xác nhận qua Zalo trong vòng 30 phút.
                  </p>
                </div>

                <button
                  onClick={handleBook}
                  className="w-full bg-brand text-white font-semibold text-sm py-3.5 rounded-btn hover:bg-brand-dark transition-colors"
                >
                  Xác nhận đặt sân
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
