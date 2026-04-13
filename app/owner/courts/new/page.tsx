'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, X, CheckCircle2 } from 'lucide-react';

const AMENITY_OPTIONS = [
  'Điều hòa', 'Đèn LED', 'Đèn LED cao cấp', 'Sàn gỗ PVC', 'Sàn tiêu chuẩn BWF',
  'Phòng thay đồ', 'Giữ xe miễn phí', 'Nước giải khát', 'Căng đan racket',
  'Bán phụ kiện', 'HLV chuyên nghiệp', 'Cafe', 'Quạt mát',
];

export default function NewCourtPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [done, setDone] = useState(false);

  const [form, setForm] = useState({
    name: '',
    description: '',
    address: '',
    district: '',
    city: 'TP. Hồ Chí Minh',
    courtCount: 1,
    amenities: [] as string[],
    phone: '',
  });

  const toggleAmenity = (a: string) => {
    setForm((f) => ({
      ...f,
      amenities: f.amenities.includes(a) ? f.amenities.filter((x) => x !== a) : [...f.amenities, a],
    }));
  };

  const handleSubmit = () => {
    setDone(true);
    setTimeout(() => router.push('/owner/courts'), 2000);
  };

  if (done) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={40} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-near-black mb-2">Tạo sân thành công!</h2>
          <p className="text-secondary text-sm">Đang chuyển đến trang quản lý sân...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/owner/courts" className="text-secondary hover:text-near-black transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-near-black">Thêm cơ sở mới</h1>
          <p className="text-secondary text-sm mt-0.5">Bước {step}/3</p>
        </div>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
              s < step ? 'bg-green-500 text-white' :
              s === step ? 'bg-near-black text-white' :
              'bg-surface text-secondary'
            }`}>
              {s < step ? '✓' : s}
            </div>
            <div className="text-xs text-secondary hidden sm:block">
              {s === 1 ? 'Thông tin cơ bản' : s === 2 ? 'Tiện ích & Số sân' : 'Xác nhận'}
            </div>
            {s < 3 && <div className={`flex-1 h-0.5 ${s < step ? 'bg-green-500' : 'bg-surface'}`} />}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-card shadow-card p-6">
        {step === 1 && (
          <div className="space-y-5">
            <h2 className="font-bold text-near-black text-lg mb-1">Thông tin cơ bản</h2>

            <div>
              <label className="block text-near-black text-sm font-medium mb-1.5">Tên cơ sở *</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="VD: Sân Cầu Lông Quận 7"
                className="w-full border border-border-gray rounded-btn px-4 py-3 text-near-black text-sm outline-none focus:border-near-black focus:ring-2 focus:ring-near-black/10"
              />
            </div>

            <div>
              <label className="block text-near-black text-sm font-medium mb-1.5">Mô tả</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Mô tả cơ sở, điểm nổi bật, đối tượng khách hàng phù hợp..."
                rows={3}
                className="w-full border border-border-gray rounded-btn px-4 py-3 text-near-black text-sm outline-none focus:border-near-black focus:ring-2 focus:ring-near-black/10 resize-none"
              />
            </div>

            <div>
              <label className="block text-near-black text-sm font-medium mb-1.5">Địa chỉ *</label>
              <input
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Số nhà, tên đường, phường/xã"
                className="w-full border border-border-gray rounded-btn px-4 py-3 text-near-black text-sm outline-none focus:border-near-black focus:ring-2 focus:ring-near-black/10"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-near-black text-sm font-medium mb-1.5">Quận/Huyện *</label>
                <input
                  value={form.district}
                  onChange={(e) => setForm({ ...form, district: e.target.value })}
                  placeholder="VD: Quận 7"
                  className="w-full border border-border-gray rounded-btn px-4 py-3 text-near-black text-sm outline-none focus:border-near-black focus:ring-2 focus:ring-near-black/10"
                />
              </div>
              <div>
                <label className="block text-near-black text-sm font-medium mb-1.5">Thành phố</label>
                <select
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full border border-border-gray rounded-btn px-4 py-3 text-near-black text-sm outline-none focus:border-near-black"
                >
                  <option>TP. Hồ Chí Minh</option>
                  <option>Hà Nội</option>
                  <option>Đà Nẵng</option>
                  <option>Cần Thơ</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-near-black text-sm font-medium mb-1.5">Số điện thoại liên hệ</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="0901 234 567"
                className="w-full border border-border-gray rounded-btn px-4 py-3 text-near-black text-sm outline-none focus:border-near-black focus:ring-2 focus:ring-near-black/10"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="font-bold text-near-black text-lg mb-1">Tiện ích & Số sân</h2>

            <div>
              <label className="block text-near-black text-sm font-medium mb-1.5">Số sân trong cơ sở *</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setForm({ ...form, courtCount: Math.max(1, form.courtCount - 1) })}
                  className="w-10 h-10 rounded-full border border-border-gray flex items-center justify-center text-near-black hover:shadow-hover transition-all"
                >
                  −
                </button>
                <span className="text-near-black font-bold text-2xl w-10 text-center">{form.courtCount}</span>
                <button
                  onClick={() => setForm({ ...form, courtCount: Math.min(20, form.courtCount + 1) })}
                  className="w-10 h-10 rounded-full border border-border-gray flex items-center justify-center text-near-black hover:shadow-hover transition-all"
                >
                  +
                </button>
                <span className="text-secondary text-sm">sân</span>
              </div>
            </div>

            <div>
              <label className="block text-near-black text-sm font-medium mb-3">Tiện ích có sẵn</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {AMENITY_OPTIONS.map((a) => (
                  <button
                    key={a}
                    onClick={() => toggleAmenity(a)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-badge border text-sm font-medium transition-all text-left ${
                      form.amenities.includes(a)
                        ? 'bg-near-black text-white border-near-black'
                        : 'border-border-gray text-near-black hover:border-near-black'
                    }`}
                  >
                    {form.amenities.includes(a) && <CheckCircle2 size={13} className="flex-shrink-0" />}
                    <span className="truncate">{a}</span>
                  </button>
                ))}
              </div>
              {form.amenities.length > 0 && (
                <p className="text-secondary text-xs mt-2">Đã chọn: {form.amenities.length} tiện ích</p>
              )}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="font-bold text-near-black text-lg mb-1">Xác nhận thông tin</h2>
            <div className="space-y-3 text-sm">
              {[
                { label: 'Tên cơ sở', value: form.name || '(chưa điền)' },
                { label: 'Địa chỉ', value: form.address ? `${form.address}, ${form.district}, ${form.city}` : '(chưa điền)' },
                { label: 'Số sân', value: `${form.courtCount} sân` },
                { label: 'Tiện ích', value: form.amenities.length > 0 ? form.amenities.join(', ') : 'Chưa chọn' },
                { label: 'SĐT liên hệ', value: form.phone || '(chưa điền)' },
              ].map(({ label, value }) => (
                <div key={label} className="flex gap-3">
                  <span className="text-secondary flex-shrink-0 w-28">{label}</span>
                  <span className="text-near-black font-medium">{value}</span>
                </div>
              ))}
            </div>
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-badge text-amber-700 text-sm">
              Sau khi tạo, bạn cần thiết lập timeslot và giá cho từng sân trong mục <strong>Quản lý sân → Lịch sân</strong>.
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-between mt-8 pt-6 border-t border-surface">
          <button
            onClick={() => step > 1 && setStep((s) => (s - 1) as 1 | 2 | 3)}
            className={`px-5 py-2.5 rounded-btn border border-border-gray text-near-black text-sm font-medium hover:shadow-hover transition-all ${step === 1 ? 'invisible' : ''}`}
          >
            Quay lại
          </button>
          {step < 3 ? (
            <button
              onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3)}
              className="px-6 py-2.5 bg-brand text-white font-semibold text-sm rounded-btn hover:bg-brand-dark transition-colors"
            >
              Tiếp theo →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="px-6 py-2.5 bg-near-black text-white font-semibold text-sm rounded-btn hover:bg-brand transition-colors"
            >
              Tạo cơ sở
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
