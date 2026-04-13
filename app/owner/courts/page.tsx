'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Star, MapPin, Lock, Unlock, Settings, ChevronRight, Eye } from 'lucide-react';
import { MOCK_COURTS } from '@/lib/mock-data';
import { formatPrice } from '@/lib/utils';
import type { Court } from '@/lib/types';

export default function OwnerCourtsPage() {
  const [courts, setCourts] = useState<Court[]>(MOCK_COURTS.filter((c) => c.ownerId === 'owner-1'));

  const toggleLock = (id: string) => {
    setCourts((prev) => prev.map((c) => c.id === id ? { ...c, isLocked: !c.isLocked } : c));
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-near-black">Quản lý sân</h1>
          <p className="text-secondary text-sm mt-1">{courts.length} cơ sở đang quản lý</p>
        </div>
        <Link
          href="/owner/courts/new"
          className="flex items-center gap-2 bg-brand text-white font-semibold text-sm px-4 py-2.5 rounded-btn hover:bg-brand-dark transition-colors"
        >
          <Plus size={16} /> Thêm sân mới
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {courts.map((court) => (
          <div key={court.id} className="bg-white rounded-card shadow-card overflow-hidden">
            <div className="relative aspect-[16/7]">
              <Image
                src={court.imageUrl}
                alt={court.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              {/* Status badge */}
              <div className="absolute top-3 left-3">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-badge ${
                  court.isLocked ? 'bg-near-black/80 text-white' : 'bg-green-500/90 text-white'
                }`}>
                  {court.isLocked ? 'Tạm đóng' : 'Đang hoạt động'}
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="text-white font-bold text-base leading-snug">{court.name}</h3>
                <p className="text-white/80 text-xs flex items-center gap-1 mt-0.5">
                  <MapPin size={10} /> {court.district}, {court.city}
                </p>
              </div>
            </div>

            <div className="p-4">
              <div className="grid grid-cols-3 gap-3 mb-4 text-center">
                <div className="bg-surface rounded-badge p-2.5">
                  <p className="text-near-black font-bold text-lg">{court.courtCount}</p>
                  <p className="text-secondary text-[11px]">Số sân</p>
                </div>
                <div className="bg-surface rounded-badge p-2.5">
                  <p className="text-near-black font-bold text-lg flex items-center justify-center gap-0.5">
                    <Star size={13} className="fill-near-black" />{court.rating}
                  </p>
                  <p className="text-secondary text-[11px]">Đánh giá</p>
                </div>
                <div className="bg-surface rounded-badge p-2.5">
                  <p className="text-near-black font-bold text-sm">{(court.priceRange.min / 1000).toFixed(0)}–{(court.priceRange.max / 1000).toFixed(0)}k</p>
                  <p className="text-secondary text-[11px]">Giá/giờ</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/owner/courts/${court.id}`}
                  className="flex-1 flex items-center justify-center gap-1.5 border border-border-gray rounded-btn py-2 text-near-black text-sm font-medium hover:shadow-hover transition-all"
                >
                  <Settings size={14} /> Quản lý
                </Link>
                <Link
                  href={`/owner/courts/${court.id}/timeslots`}
                  className="flex-1 flex items-center justify-center gap-1.5 border border-border-gray rounded-btn py-2 text-near-black text-sm font-medium hover:shadow-hover transition-all"
                >
                  <Eye size={14} /> Lịch sân
                </Link>
                <button
                  onClick={() => toggleLock(court.id)}
                  className={`flex items-center justify-center gap-1.5 border rounded-btn py-2 px-3 text-sm font-medium transition-all ${
                    court.isLocked
                      ? 'border-green-300 text-green-700 hover:bg-green-50'
                      : 'border-border-gray text-secondary hover:shadow-hover'
                  }`}
                >
                  {court.isLocked ? <Unlock size={14} /> : <Lock size={14} />}
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Add new court card */}
        <Link
          href="/owner/courts/new"
          className="border-2 border-dashed border-border-gray rounded-card flex flex-col items-center justify-center p-8 text-center hover:border-near-black hover:shadow-card transition-all group min-h-[280px]"
        >
          <div className="w-14 h-14 bg-surface rounded-card flex items-center justify-center mb-4 group-hover:bg-near-black transition-colors">
            <Plus size={24} className="text-secondary group-hover:text-white transition-colors" />
          </div>
          <p className="text-near-black font-semibold text-sm">Thêm cơ sở mới</p>
          <p className="text-secondary text-xs mt-1">Đăng ký sân và bắt đầu nhận đặt sân</p>
        </Link>
      </div>
    </div>
  );
}
