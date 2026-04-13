'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Search, MapPin, Star, Shield, Clock, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import { MOCK_COURTS } from '@/lib/mock-data';
import { formatPrice } from '@/lib/utils';

const DISTRICTS = ['Tất cả', 'Quận 1', 'Quận 7', 'Quận Tân Bình', 'Quận Bình Thạnh', 'Quận Gò Vấp', 'TP. Thủ Đức'];

export default function LandingPage() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [district, setDistrict] = useState('Tất cả');

  const filtered = MOCK_COURTS.filter((c) => {
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.address.toLowerCase().includes(search.toLowerCase());
    const matchDistrict = district === 'Tất cả' || c.district === district;
    return matchSearch && matchDistrict && !c.isLocked;
  });

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-br from-near-black to-[#1a1a2e] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-medium px-4 py-2 rounded-large mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 bg-brand rounded-full animate-pulse" />
            Marketplace đặt sân cầu lông #1 Việt Nam
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight mb-6">
            Đặt sân cầu lông{' '}
            <span className="text-brand">dễ dàng</span>
            <br />như gọi một ly cà phê
          </h1>
          <p className="text-white/70 text-lg sm:text-xl mb-10 max-w-2xl mx-auto">
            Tìm kiếm, đặt sân và thanh toán trong vài giây. Kết nối trực tiếp với chủ sân qua Zalo.
          </p>

          {/* Search bar */}
          <div className="bg-white rounded-large shadow-card p-2 flex flex-col sm:flex-row gap-2 max-w-2xl mx-auto">
            <div className="flex items-center gap-3 flex-1 px-3 py-2">
              <Search size={18} className="text-secondary flex-shrink-0" />
              <input
                type="text"
                placeholder="Tên sân hoặc khu vực..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 text-near-black text-sm outline-none placeholder:text-secondary bg-transparent"
              />
            </div>
            <div className="flex items-center gap-3 px-3 py-2 border-t sm:border-t-0 sm:border-l border-border-gray">
              <MapPin size={18} className="text-secondary flex-shrink-0" />
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="text-near-black text-sm outline-none bg-transparent cursor-pointer"
              >
                {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            <button
              onClick={() => router.push('/player')}
              className="bg-brand text-white font-semibold text-sm px-6 py-3 rounded-card hover:bg-brand-dark transition-colors flex-shrink-0"
            >
              Tìm sân
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-3 gap-8 text-center">
            {[
              { value: '200+', label: 'Sân đã đăng ký' },
              { value: '5,000+', label: 'Lượt đặt mỗi tháng' },
              { value: '50+', label: 'Quận/huyện' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-bold text-near-black">{stat.value}</div>
                <div className="text-secondary text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured courts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-near-black">Sân nổi bật</h2>
            <p className="text-secondary text-sm mt-1">Các sân được đánh giá cao nhất</p>
          </div>
          <Link href="/player" className="flex items-center gap-1 text-brand font-medium text-sm hover:text-brand-dark">
            Xem tất cả <ChevronRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.slice(0, 6).map((court) => (
            <Link key={court.id} href={`/player/courts/${court.id}`} className="group block">
              <div className="rounded-card overflow-hidden shadow-card hover:shadow-hover transition-shadow">
                <div className="relative aspect-[16/10] bg-surface overflow-hidden">
                  <Image
                    src={court.imageUrl}
                    alt={court.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 right-3">
                    {court.isLocked ? (
                      <span className="bg-near-black/80 text-white text-xs font-semibold px-2.5 py-1 rounded-badge backdrop-blur-sm">
                        Tạm đóng
                      </span>
                    ) : (
                      <span className="bg-white/90 text-near-black text-xs font-semibold px-2.5 py-1 rounded-badge backdrop-blur-sm">
                        {court.courtCount} sân
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-near-black text-[15px] leading-snug group-hover:text-brand transition-colors line-clamp-1">
                      {court.name}
                    </h3>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <Star size={13} className="fill-near-black text-near-black" />
                      <span className="text-near-black text-sm font-medium">{court.rating}</span>
                    </div>
                  </div>
                  <p className="text-secondary text-[13px] mt-1 flex items-center gap-1">
                    <MapPin size={12} className="flex-shrink-0" />
                    <span className="truncate">{court.district}, {court.city}</span>
                  </p>
                  <div className="mt-3 pt-3 border-t border-surface flex items-center justify-between">
                    <div>
                      <span className="text-secondary text-xs">Từ </span>
                      <span className="text-near-black font-semibold text-sm">{formatPrice(court.priceRange.min)}</span>
                      <span className="text-secondary text-xs">/giờ</span>
                    </div>
                    <span className="text-secondary text-xs">{court.reviewCount} đánh giá</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-surface py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-near-black text-center mb-3">Cách hoạt động</h2>
          <p className="text-secondary text-center mb-12">Đặt sân chỉ trong 3 bước đơn giản</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', icon: <Search size={28} />, title: 'Tìm sân', desc: 'Tìm kiếm sân cầu lông gần bạn theo khu vực, giá cả và tiện ích.' },
              { step: '02', icon: <Clock size={28} />, title: 'Chọn khung giờ', desc: 'Xem lịch trống và chọn khung giờ phù hợp với lịch của bạn.' },
              { step: '03', icon: <Shield size={28} />, title: 'Đặt & Thanh toán', desc: 'Xác nhận đặt sân và thanh toán an toàn. Nhận xác nhận ngay lập tức.' },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-card p-6 shadow-card text-center">
                <div className="w-14 h-14 bg-brand/10 text-brand rounded-card flex items-center justify-center mx-auto mb-4">
                  {item.icon}
                </div>
                <div className="text-brand text-xs font-bold mb-2 tracking-wider">BƯỚC {item.step}</div>
                <h3 className="font-bold text-near-black text-lg mb-2">{item.title}</h3>
                <p className="text-secondary text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA for owners */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-near-black rounded-large p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-white max-w-lg">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">Bạn là chủ sân?</h2>
            <p className="text-white/70 text-sm sm:text-base leading-relaxed">
              Đăng ký để quản lý sân, thiết lập lịch và giá cả, nhận đặt sân tự động. Tiếp cận hàng nghìn người chơi mỗi ngày.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <Link
              href="/auth/login?role=owner"
              className="bg-brand text-white font-semibold text-sm px-8 py-3.5 rounded-btn hover:bg-brand-dark transition-colors text-center"
            >
              Đăng ký ngay
            </Link>
            <Link
              href="/auth/login"
              className="bg-white/10 text-white font-semibold text-sm px-8 py-3.5 rounded-btn hover:bg-white/20 transition-colors text-center border border-white/20"
            >
              Tìm hiểu thêm
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border-gray py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            {[
              { title: 'Vaspo', links: ['Về chúng tôi', 'Tin tức', 'Liên hệ'] },
              { title: 'Người chơi', links: ['Tìm sân', 'Lịch đặt sân', 'Hỗ trợ'] },
              { title: 'Chủ sân', links: ['Đăng ký sân', 'Quản lý đặt sân', 'Chính sách'] },
              { title: 'Liên kết', links: ['Điều khoản sử dụng', 'Chính sách bảo mật', 'Cookie'] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-semibold text-near-black text-sm mb-3">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-secondary text-sm hover:text-near-black transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-border-gray pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-brand rounded flex items-center justify-center">
                <span className="text-white text-xs font-bold">V</span>
              </div>
              <span className="font-bold text-near-black">vaspo</span>
            </div>
            <p className="text-secondary text-xs">© 2026 Vaspo. Bảo lưu mọi quyền.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
