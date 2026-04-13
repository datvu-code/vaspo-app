'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Plus, Lock, Unlock, Edit2, Trash2, Save } from 'lucide-react';
import { MOCK_COURTS, MOCK_TIMESLOTS } from '@/lib/mock-data';
import { formatPrice, getDayFullLabel } from '@/lib/utils';
import type { TimeSlot } from '@/lib/types';

const COURT_NAMES_MAP: Record<string, string[]> = {
  'court-1': ['Sân A', 'Sân B', 'Sân C', 'Sân D', 'Sân E', 'Sân F'],
  'court-2': ['Sân A', 'Sân B', 'Sân C', 'Sân D', 'Sân E', 'Sân F', 'Sân G', 'Sân H'],
  'court-3': ['Sân 1', 'Sân 2', 'Sân 3', 'Sân 4'],
};

const DAYS_OF_WEEK = [0, 1, 2, 3, 4, 5, 6];

const DEFAULT_PRICES: { start: string; end: string; label: string; price: number }[] = [
  { start: '05:00', end: '07:00', label: 'Sáng sớm', price: 80000 },
  { start: '07:00', end: '09:00', label: 'Buổi sáng', price: 100000 },
  { start: '09:00', end: '17:00', label: 'Ban ngày', price: 80000 },
  { start: '17:00', end: '20:00', label: 'Giờ vàng', price: 150000 },
  { start: '20:00', end: '23:00', label: 'Buổi tối', price: 120000 },
];

function TimeslotRow({ ts, onToggle, onDelete }: { ts: TimeSlot; onToggle: () => void; onDelete: () => void }) {
  return (
    <div className={`flex items-center gap-3 p-3 rounded-badge border transition-all ${
      ts.isActive ? 'border-border-gray bg-white' : 'border-surface bg-surface opacity-60'
    }`}>
      <div className="flex-1 grid grid-cols-3 gap-3 text-sm">
        <span className="text-near-black font-medium">{ts.courtName}</span>
        <span className="text-secondary">{ts.startTime} – {ts.endTime}</span>
        <span className="text-near-black font-semibold">{formatPrice(ts.price)}</span>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          onClick={onToggle}
          title={ts.isActive ? 'Khoá khung giờ này' : 'Mở khung giờ'}
          className={`p-1.5 rounded-badge transition-colors ${ts.isActive ? 'text-secondary hover:text-near-black' : 'text-green-600 hover:text-green-700'}`}
        >
          {ts.isActive ? <Lock size={14} /> : <Unlock size={14} />}
        </button>
        <button onClick={onDelete} className="p-1.5 rounded-badge text-secondary hover:text-brand transition-colors">
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}

export default function TimeslotsPage() {
  const params = useParams();
  const court = MOCK_COURTS.find((c) => c.id === params.id) ?? MOCK_COURTS[0];
  const courtNames = COURT_NAMES_MAP[court.id] ?? ['Sân A', 'Sân B'];

  const [slots, setSlots] = useState<TimeSlot[]>(
    MOCK_TIMESLOTS.filter((t) => t.facilityId === court.id)
  );
  const [activeDay, setActiveDay] = useState<number>(1);
  const [activeCourt, setActiveCourt] = useState<string>(courtNames[0]);

  // New slot form
  const [showForm, setShowForm] = useState(false);
  const [newSlot, setNewSlot] = useState({ courtName: courtNames[0], startTime: '06:00', endTime: '07:00', price: 100000 });

  const [bulkMode, setBulkMode] = useState(false);
  const [saved, setSaved] = useState(false);

  const daySlots = slots.filter((s) => s.dayOfWeek === activeDay && s.courtName === activeCourt);

  const toggleSlot = (id: string) => {
    setSlots((prev) => prev.map((s) => s.id === id ? { ...s, isActive: !s.isActive } : s));
  };

  const deleteSlot = (id: string) => {
    setSlots((prev) => prev.filter((s) => s.id !== id));
  };

  const addSlot = () => {
    const id = `ts-new-${Date.now()}`;
    setSlots((prev) => [...prev, {
      id,
      facilityId: court.id,
      courtName: newSlot.courtName,
      courtIndex: courtNames.indexOf(newSlot.courtName),
      dayOfWeek: activeDay,
      startTime: newSlot.startTime,
      endTime: newSlot.endTime,
      price: newSlot.price,
      isActive: true,
    }]);
    setShowForm(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const applyBulkPreset = () => {
    const bulkSlots: TimeSlot[] = [];
    courtNames.forEach((cn, ci) => {
      DAYS_OF_WEEK.forEach((day) => {
        DEFAULT_PRICES.forEach(({ start, end, price }, idx) => {
          bulkSlots.push({
            id: `ts-bulk-${cn}-${day}-${idx}`,
            facilityId: court.id,
            courtName: cn,
            courtIndex: ci,
            dayOfWeek: day,
            startTime: start,
            endTime: end,
            price,
            isActive: true,
          });
        });
      });
    });
    setSlots(bulkSlots);
    setBulkMode(false);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <Link href={`/owner/courts/${court.id}`} className="text-secondary hover:text-near-black transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-near-black">Lịch & Giá sân</h1>
          <p className="text-secondary text-sm mt-0.5">{court.name}</p>
        </div>
      </div>

      {/* Bulk setup prompt */}
      {slots.length === 0 && !bulkMode && (
        <div className="mt-6 bg-brand/5 border border-brand/20 rounded-card p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-near-black font-semibold text-sm">Chưa có lịch sân nào</p>
            <p className="text-secondary text-xs mt-1">Thiết lập nhanh lịch cho toàn bộ sân theo mẫu mặc định</p>
          </div>
          <button
            onClick={() => setBulkMode(true)}
            className="flex-shrink-0 bg-brand text-white text-sm font-semibold px-4 py-2 rounded-btn hover:bg-brand-dark transition-colors"
          >
            Thiết lập nhanh
          </button>
        </div>
      )}

      {bulkMode && (
        <div className="mt-6 bg-white border border-border-gray rounded-card p-5 shadow-card">
          <h3 className="font-bold text-near-black mb-3">Thiết lập nhanh — Áp dụng cho tất cả sân, tất cả ngày</h3>
          <div className="space-y-2 mb-4">
            {DEFAULT_PRICES.map((p) => (
              <div key={p.label} className="flex items-center justify-between bg-surface rounded-badge px-3 py-2 text-sm">
                <span className="text-near-black font-medium">{p.label}</span>
                <span className="text-secondary">{p.start} – {p.end}</span>
                <span className="text-near-black font-bold">{formatPrice(p.price)}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <button onClick={applyBulkPreset}
              className="flex-1 bg-brand text-white font-semibold text-sm py-2.5 rounded-btn hover:bg-brand-dark transition-colors">
              Áp dụng
            </button>
            <button onClick={() => setBulkMode(false)}
              className="px-5 py-2.5 border border-border-gray rounded-btn text-near-black text-sm font-medium hover:shadow-hover transition-all">
              Huỷ
            </button>
          </div>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Day + Court selector */}
        <div className="lg:col-span-1 space-y-4">
          <div>
            <h3 className="text-near-black text-sm font-semibold mb-2">Ngày trong tuần</h3>
            <div className="space-y-1">
              {DAYS_OF_WEEK.map((day) => {
                const count = slots.filter((s) => s.dayOfWeek === day).length;
                return (
                  <button
                    key={day}
                    onClick={() => setActiveDay(day)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-btn text-sm font-medium transition-all ${
                      activeDay === day ? 'bg-near-black text-white' : 'text-near-black hover:bg-surface'
                    }`}
                  >
                    <span>{getDayFullLabel(day)}</span>
                    {count > 0 && (
                      <span className={`text-xs ${activeDay === day ? 'text-white/70' : 'text-secondary'}`}>{count}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-near-black text-sm font-semibold mb-2">Sân</h3>
            <div className="space-y-1">
              {courtNames.map((name) => (
                <button
                  key={name}
                  onClick={() => setActiveCourt(name)}
                  className={`w-full text-left px-3 py-2 rounded-btn text-sm font-medium transition-all ${
                    activeCourt === name ? 'bg-brand text-white' : 'text-near-black hover:bg-surface'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Slot list */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-near-black text-sm">
              {getDayFullLabel(activeDay)} — {activeCourt}
              <span className="text-secondary font-normal ml-2">({daySlots.length} khung giờ)</span>
            </h3>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-1.5 bg-near-black text-white text-xs font-semibold px-3 py-2 rounded-btn hover:bg-brand transition-colors"
            >
              <Plus size={13} /> Thêm khung giờ
            </button>
          </div>

          {/* Column headers */}
          <div className="grid grid-cols-3 gap-3 px-3 mb-2 text-xs text-secondary font-semibold uppercase tracking-wide">
            <span>Sân</span>
            <span>Thời gian</span>
            <span>Giá/giờ</span>
          </div>

          {daySlots.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed border-border-gray rounded-card">
              <p className="text-secondary text-sm">Chưa có khung giờ nào</p>
              <button onClick={() => setShowForm(true)} className="mt-2 text-brand text-sm font-medium hover:underline">
                + Thêm khung giờ
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {daySlots
                .sort((a, b) => a.startTime.localeCompare(b.startTime))
                .map((ts) => (
                  <TimeslotRow key={ts.id} ts={ts} onToggle={() => toggleSlot(ts.id)} onDelete={() => deleteSlot(ts.id)} />
                ))}
            </div>
          )}

          {/* Add slot form */}
          {showForm && (
            <div className="mt-4 p-4 border border-brand/30 rounded-card bg-brand/5">
              <h4 className="font-semibold text-near-black text-sm mb-3">Thêm khung giờ mới</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
                <div>
                  <label className="text-xs text-secondary font-medium block mb-1">Sân</label>
                  <select
                    value={newSlot.courtName}
                    onChange={(e) => setNewSlot({ ...newSlot, courtName: e.target.value })}
                    className="w-full border border-border-gray rounded-btn px-2 py-2 text-near-black text-sm outline-none"
                  >
                    {courtNames.map((n) => <option key={n}>{n}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-secondary font-medium block mb-1">Giờ bắt đầu</label>
                  <input
                    type="time"
                    value={newSlot.startTime}
                    onChange={(e) => setNewSlot({ ...newSlot, startTime: e.target.value })}
                    className="w-full border border-border-gray rounded-btn px-2 py-2 text-near-black text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-secondary font-medium block mb-1">Giờ kết thúc</label>
                  <input
                    type="time"
                    value={newSlot.endTime}
                    onChange={(e) => setNewSlot({ ...newSlot, endTime: e.target.value })}
                    className="w-full border border-border-gray rounded-btn px-2 py-2 text-near-black text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-secondary font-medium block mb-1">Giá (VND)</label>
                  <input
                    type="number"
                    value={newSlot.price}
                    onChange={(e) => setNewSlot({ ...newSlot, price: Number(e.target.value) })}
                    className="w-full border border-border-gray rounded-btn px-2 py-2 text-near-black text-sm outline-none"
                    step={10000}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={addSlot} className="bg-brand text-white text-sm font-semibold px-4 py-2 rounded-btn hover:bg-brand-dark transition-colors">
                  Thêm
                </button>
                <button onClick={() => setShowForm(false)} className="px-4 py-2 border border-border-gray rounded-btn text-near-black text-sm hover:shadow-hover transition-all">
                  Huỷ
                </button>
              </div>
            </div>
          )}

          {/* Save button */}
          {slots.length > 0 && (
            <button
              onClick={handleSave}
              className={`mt-6 flex items-center gap-2 px-5 py-2.5 rounded-btn text-sm font-semibold transition-all ${
                saved ? 'bg-green-600 text-white' : 'bg-near-black text-white hover:bg-brand'
              }`}
            >
              <Save size={15} />
              {saved ? 'Đã lưu!' : 'Lưu thay đổi'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
