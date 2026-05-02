'use client';

import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Plus, Star, MapPin, Lock, Unlock, Settings, Eye,
  ChevronDown, Loader2, CheckCircle2, X, ChevronLeft, ChevronRight,
} from 'lucide-react';
import { MOCK_COURTS } from '@/lib/mock-data';
import type { Court } from '@/lib/types';

const PAGE_SIZE = 5;

// ---------- Toast ----------
function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-near-black text-white text-sm font-medium px-4 py-3 rounded-card shadow-lg animate-slide-up">
      <CheckCircle2 size={16} className="text-green-400 shrink-0" />
      {message}
      <button onClick={onClose} className="ml-1 opacity-60 hover:opacity-100 transition-opacity">
        <X size={14} />
      </button>
    </div>
  );
}

// ---------- Confirm Lock Modal ----------
function ConfirmLockModal({
  courtName,
  isLocked,
  onConfirm,
  onCancel,
}: {
  courtName: string;
  isLocked: boolean;
  onConfirm: (skipNext: boolean) => void;
  onCancel: () => void;
}) {
  const [skip, setSkip] = useState(false);
  const action = isLocked ? 'Mở khóa' : 'Khóa sân';

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onCancel} />
      <div className="relative bg-white rounded-card shadow-xl w-full max-w-sm mx-4 p-6">
        <h2 className="text-base font-bold text-near-black mb-1">{action}</h2>
        <p className="text-secondary text-sm mb-5">
          {isLocked
            ? `Mở khóa sẽ cho phép người dùng đặt sân tại "${courtName}".`
            : `Khóa sân sẽ tạm dừng tất cả lịch đặt mới tại "${courtName}".`}
        </p>

        <label className="flex items-center gap-2 text-sm text-secondary cursor-pointer mb-6">
          <input
            type="checkbox"
            checked={skip}
            onChange={(e) => setSkip(e.target.checked)}
            className="rounded"
          />
          Không hiển thị nữa
        </label>

        <div className="flex gap-2 justify-end">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-btn border border-border-gray text-sm font-medium text-near-black hover:shadow-hover transition-all"
          >
            Huỷ
          </button>
          <button
            onClick={() => onConfirm(skip)}
            className={`px-4 py-2 rounded-btn text-sm font-medium text-white transition-all ${
              isLocked ? 'bg-green-600 hover:bg-green-700' : 'bg-near-black hover:bg-black'
            }`}
          >
            {action}
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- Action Dropdown (portal-based) ----------
function ActionDropdown({
  court,
  onLockRequest,
  lockingId,
}: {
  court: Court;
  onLockRequest: (id: string) => void;
  lockingId: string | null;
}) {
  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties>({});
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const isLocking = lockingId === court.id;

  const openMenu = () => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    setMenuStyle({
      position: 'fixed',
      top: rect.bottom + 4,
      left: rect.left,
      width: 144,
      zIndex: 9999,
    });
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      const insideBtn  = btnRef.current?.contains(target);
      const insideMenu = menuRef.current?.contains(target);
      if (!insideBtn && !insideMenu) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const items = [
    {
      label: 'Quản lý',
      icon: <Settings size={13} />,
      action: () => { setOpen(false); router.push(`/owner/courts/${court.id}`); },
    },
    {
      label: 'Lịch sân',
      icon: <Eye size={13} />,
      action: () => { setOpen(false); router.push(`/owner/courts/${court.id}/timeslots`); },
    },
    {
      label: court.isLocked ? 'Mở khóa' : 'Khoá sân',
      icon: isLocking
        ? <Loader2 size={13} className="animate-spin" />
        : court.isLocked
          ? <Unlock size={13} />
          : <Lock size={13} />,
      action: () => { setOpen(false); onLockRequest(court.id); },
      className: court.isLocked ? 'text-green-700' : 'text-near-black',
      disabled: isLocking,
    },
  ];

  const menu = open ? (
    <div
      ref={menuRef}
      style={menuStyle}
      className="bg-white border border-border-gray rounded-card shadow-lg py-1 overflow-hidden"
    >
      {items.map((item) => (
        <button
          key={item.label}
          onClick={item.action}
          disabled={item.disabled}
          className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-surface transition-colors disabled:opacity-50 ${item.className ?? 'text-near-black'}`}
        >
          {item.icon}
          {item.label}
        </button>
      ))}
    </div>
  ) : null;

  return (
    <>
      <button
        ref={btnRef}
        onClick={openMenu}
        disabled={isLocking}
        className="flex items-center gap-1.5 border border-border-gray rounded-btn px-3 py-1.5 text-sm font-medium text-secondary hover:shadow-hover transition-all disabled:opacity-60"
      >
        {isLocking ? <Loader2 size={13} className="animate-spin" /> : null}
        Chọn
        <ChevronDown size={13} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {typeof window !== 'undefined' && menu ? createPortal(menu, document.body) : null}
    </>
  );
}

// ---------- Pagination ----------
function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (p: number) => void;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-between mt-4">
      <p className="text-secondary text-sm">
        Trang {page} / {totalPages}
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onChange(page - 1)}
          disabled={page === 1}
          className="flex items-center justify-center w-8 h-8 rounded-btn border border-border-gray text-secondary hover:shadow-hover transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={14} />
        </button>

        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={`flex items-center justify-center w-8 h-8 rounded-btn text-sm font-medium transition-all ${
              p === page
                ? 'bg-near-black text-white'
                : 'border border-border-gray text-near-black hover:shadow-hover'
            }`}
          >
            {p}
          </button>
        ))}

        <button
          onClick={() => onChange(page + 1)}
          disabled={page === totalPages}
          className="flex items-center justify-center w-8 h-8 rounded-btn border border-border-gray text-secondary hover:shadow-hover transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}

// ---------- Page ----------
export default function OwnerCourtsPage() {
  const [courts, setCourts] = useState<Court[]>(MOCK_COURTS.filter((c) => c.ownerId === 'owner-1'));
  const [confirmTarget, setConfirmTarget] = useState<string | null>(null);
  const [lockingId, setLockingId] = useState<string | null>(null);
  const [skipConfirm, setSkipConfirm] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(courts.length / PAGE_SIZE);
  const paginated = courts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleLockRequest = (id: string) => {
    if (skipConfirm) {
      executeLock(id);
    } else {
      setConfirmTarget(id);
    }
  };

  const executeLock = (id: string) => {
    setLockingId(id);
    setTimeout(() => {
      setCourts((prev) =>
        prev.map((c) => {
          if (c.id !== id) return c;
          setToast(c.isLocked ? `Đã mở khóa "${c.name}"` : `Đã khóa sân "${c.name}"`);
          return { ...c, isLocked: !c.isLocked };
        })
      );
      setLockingId(null);
    }, 1000);
  };

  const handleConfirm = (skip: boolean) => {
    if (skip) setSkipConfirm(true);
    const id = confirmTarget;
    setConfirmTarget(null);
    if (id) executeLock(id);
  };

  const confirmCourt = courts.find((c) => c.id === confirmTarget);

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">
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

      <div className="bg-white rounded-card shadow-card overflow-x-auto">
        <table className="w-full text-sm min-w-[700px]">
          <thead>
            <tr className="border-b border-border-gray bg-surface">
              <th className="text-left text-secondary font-medium px-4 py-3">Tên cơ sở</th>
              <th className="text-left text-secondary font-medium px-4 py-3">Địa điểm</th>
              <th className="text-center text-secondary font-medium px-4 py-3">Trạng thái</th>
              <th className="text-center text-secondary font-medium px-4 py-3">Số sân</th>
              <th className="text-center text-secondary font-medium px-4 py-3">Đánh giá</th>
              <th className="text-center text-secondary font-medium px-4 py-3">Giá/giờ</th>
              <th className="text-center text-secondary font-medium px-4 py-3">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((court, idx) => (
              <tr
                key={court.id}
                className={`border-b border-border-gray last:border-0 hover:bg-surface/60 transition-colors ${idx % 2 === 0 ? '' : 'bg-surface/30'}`}
              >
                <td className="px-4 py-3 font-semibold text-near-black">{court.name}</td>
                <td className="px-4 py-3 text-secondary">
                  <span className="flex items-center gap-1">
                    <MapPin size={12} className="shrink-0" />
                    {court.district}, {court.city}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-badge ${
                    court.isLocked ? 'bg-near-black/10 text-near-black' : 'bg-green-100 text-green-700'
                  }`}>
                    {court.isLocked ? 'Tạm đóng' : 'Đang hoạt động'}
                  </span>
                </td>
                <td className="px-4 py-3 text-center font-medium text-near-black">{court.courtCount}</td>
                <td className="px-4 py-3 text-center">
                  <span className="inline-flex items-center gap-0.5 font-medium text-near-black">
                    <Star size={12} className="fill-near-black" />{court.rating}
                  </span>
                </td>
                <td className="px-4 py-3 text-center font-medium text-near-black">
                  {(court.priceRange.min / 1000).toFixed(0)}–{(court.priceRange.max / 1000).toFixed(0)}k
                </td>
                <td className="px-4 py-3 text-center">
                  <ActionDropdown
                    court={court}
                    onLockRequest={handleLockRequest}
                    lockingId={lockingId}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {courts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-secondary text-sm">Chưa có cơ sở nào. Thêm sân mới để bắt đầu.</p>
          </div>
        )}
      </div>

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />

      {confirmCourt && (
        <ConfirmLockModal
          courtName={confirmCourt.name}
          isLocked={confirmCourt.isLocked}
          onConfirm={handleConfirm}
          onCancel={() => setConfirmTarget(null)}
        />
      )}

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
