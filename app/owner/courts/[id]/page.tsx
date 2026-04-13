'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { ArrowLeft, Lock, Unlock, Calendar, Star, MapPin, Phone, Edit2, Save, CheckCircle2 } from 'lucide-react';
import { MOCK_COURTS, MOCK_BOOKINGS } from '@/lib/mock-data';
import { formatPrice, formatShortDate } from '@/lib/utils';

const AMENITY_OPTIONS = [
  'Điều hòa', 'Đèn LED', 'Đèn LED cao cấp', 'Sàn gỗ PVC', 'Sàn tiêu chuẩn BWF',
  'Phòng thay đồ', 'Giữ xe miễn phí', 'Nước giải khát', 'Căng đan racket',
  'HLV chuyên nghiệp', 'Cafe', 'Quạt mát',
];

export default function OwnerCourtDetailPage() {
  const params = useParams();
  const courtData = MOCK_COURTS.find((c) => c.id === params.id) ?? MOCK_COURTS[0];
  const [court, setCourt] = useState(courtData);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: court.name, description: court.description, address: court.address });
  const [saved, setSaved] = useState(false);

  const courtBookings = MOCK_BOOKINGS.filter((b) => b.facilityId === court.id);
  const recentBookings = courtBookings.slice(0, 5);

  const toggleLock = () => setCourt((c) => ({ ...c, isLocked: !c.isLocked }));
  const toggleAmenity = (a: string) => {
    setCourt((c) => ({
      ...c,
      amenities: c.amenities.includes(a) ? c.amenities.filter((x) => x !== a) : [...c.amenities, a],
    }));
  };

  const handleSave = () => {
    setCourt((c) => ({ ...c, ...editForm }));
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/owner/courts" className="text-secondary hover:text-near-black transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold text-near-black truncate">{court.name}</h1>
          <p className="text-secondary text-sm flex items-center gap-1 mt-0.5">
            <MapPin size={12} /> {court.district}, {court.city}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {saved && (
            <span className="flex items-center gap-1 text-green-600 text-sm font-medium">
              <CheckCircle2 size={14} /> Đã lưu
            </span>
          )}
          <button
            onClick={toggleLock}
            className={`flex items-center gap-2 border rounded-btn px-4 py-2 text-sm font-medium transition-all ${
              court.isLocked
                ? 'border-green-300 text-green-700 bg-green-50 hover:bg-green-100'
                : 'border-border-gray text-near-black hover:shadow-hover'
            }`}
          >
            {court.isLocked ? <><Unlock size={14} /> Mở sân</> : <><Lock size={14} /> Khoá sân</>}
          </button>
          <Link
            href={`/owner/courts/${court.id}/timeslots`}
            className="flex items-center gap-2 bg-brand text-white font-semibold text-sm px-4 py-2 rounded-btn hover:bg-brand-dark transition-colors"
          >
            <Calendar size={14} /> Quản lý lịch
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Court info */}
        <div className="lg:col-span-2 space-y-5">
          {/* Image */}
          <div className="relative aspect-[16/7] rounded-card overflow-hidden shadow-card">
            <Image src={court.imageUrl} alt={court.name} fill className="object-cover" sizes="800px" />
            {court.isLocked && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <div className="text-center text-white">
                  <Lock size={32} className="mx-auto mb-2 opacity-80" />
                  <p className="font-bold text-lg">Sân đang tạm đóng</p>
                </div>
              </div>
            )}
          </div>

          {/* Editable info */}
          <div className="bg-white rounded-card shadow-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-near-black">Thông tin cơ sở</h3>
              {!editing ? (
                <button onClick={() => setEditing(true)}
                  className="flex items-center gap-1.5 text-secondary text-sm hover:text-near-black transition-colors">
                  <Edit2 size={14} /> Chỉnh sửa
                </button>
              ) : (
                <button onClick={handleSave}
                  className="flex items-center gap-1.5 bg-brand text-white text-sm font-semibold px-3 py-1.5 rounded-btn hover:bg-brand-dark transition-colors">
                  <Save size={14} /> Lưu
                </button>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-secondary text-xs font-medium block mb-1">Tên cơ sở</label>
                {editing ? (
                  <input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full border border-border-gray rounded-btn px-3 py-2 text-near-black text-sm outline-none focus:border-near-black" />
                ) : (
                  <p className="text-near-black text-sm font-medium">{court.name}</p>
                )}
              </div>
              <div>
                <label className="text-secondary text-xs font-medium block mb-1">Địa chỉ</label>
                {editing ? (
                  <input value={editForm.address} onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                    className="w-full border border-border-gray rounded-btn px-3 py-2 text-near-black text-sm outline-none focus:border-near-black" />
                ) : (
                  <p className="text-near-black text-sm">{court.address}, {court.district}, {court.city}</p>
                )}
              </div>
              <div>
                <label className="text-secondary text-xs font-medium block mb-1">Mô tả</label>
                {editing ? (
                  <textarea value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                    rows={3} className="w-full border border-border-gray rounded-btn px-3 py-2 text-near-black text-sm outline-none focus:border-near-black resize-none" />
                ) : (
                  <p className="text-secondary text-sm leading-relaxed">{court.description}</p>
                )}
              </div>
            </div>
          </div>

          {/* Amenities */}
          <div className="bg-white rounded-card shadow-card p-5">
            <h3 className="font-bold text-near-black mb-4">Tiện ích</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {AMENITY_OPTIONS.map((a) => (
                <button
                  key={a}
                  onClick={() => toggleAmenity(a)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-badge border text-xs font-medium transition-all text-left ${
                    court.amenities.includes(a)
                      ? 'bg-near-black text-white border-near-black'
                      : 'border-border-gray text-near-black hover:border-near-black'
                  }`}
                >
                  {court.amenities.includes(a) && <CheckCircle2 size={11} className="flex-shrink-0" />}
                  <span className="truncate">{a}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Stats + Recent bookings */}
        <div className="space-y-5">
          {/* Stats */}
          <div className="bg-white rounded-card shadow-card p-5">
            <h3 className="font-bold text-near-black mb-4">Thống kê</h3>
            <div className="space-y-3">
              {[
                { label: 'Số sân', value: `${court.courtCount} sân` },
                { label: 'Đánh giá', value: <span className="flex items-center gap-1"><Star size={13} className="fill-near-black" />{court.rating} ({court.reviewCount})</span> },
                { label: 'Giá từ', value: `${formatPrice(court.priceRange.min)}/h` },
                { label: 'Giá cao nhất', value: `${formatPrice(court.priceRange.max)}/h` },
                { label: 'Tổng đặt sân', value: courtBookings.length },
                { label: 'Đã hoàn thành', value: courtBookings.filter((b) => b.status === 'completed').length },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between text-sm">
                  <span className="text-secondary">{label}</span>
                  <span className="text-near-black font-semibold">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent bookings */}
          <div className="bg-white rounded-card shadow-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-near-black text-sm">Đặt sân gần đây</h3>
              <Link href="/owner/bookings" className="text-brand text-xs font-medium hover:text-brand-dark">Tất cả →</Link>
            </div>
            <div className="space-y-3">
              {recentBookings.map((b) => (
                <div key={b.id} className="text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-near-black font-medium truncate">{b.playerName}</span>
                    <span className="text-near-black font-semibold flex-shrink-0 ml-2">{formatPrice(b.price)}</span>
                  </div>
                  <p className="text-secondary text-xs mt-0.5">{b.courtName} — {formatShortDate(b.date)} {b.startTime}</p>
                </div>
              ))}
              {courtBookings.length === 0 && (
                <p className="text-secondary text-sm text-center py-3">Chưa có đặt sân nào</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
