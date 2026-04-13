'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, MapPin, Star, SlidersHorizontal, X } from 'lucide-react';
import { MOCK_COURTS } from '@/lib/mock-data';
import { formatPrice } from '@/lib/utils';

const DISTRICTS = ['Tất cả', 'Quận 1', 'Quận 7', 'Quận Tân Bình', 'Quận Bình Thạnh', 'Quận Gò Vấp', 'TP. Thủ Đức'];
const PRICE_RANGES = ['Tất cả', 'Dưới 80k', '80k - 150k', 'Trên 150k'];
const AMENITIES = ['Điều hòa', 'Đèn LED', 'Phòng thay đồ', 'Giữ xe miễn phí', 'Sàn gỗ PVC', 'Café'];

export default function PlayerDiscoveryPage() {
  const [search, setSearch] = useState('');
  const [district, setDistrict] = useState('Tất cả');
  const [priceRange, setPriceRange] = useState('Tất cả');
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [showFilter, setShowFilter] = useState(false);

  const toggleAmenity = (a: string) =>
    setSelectedAmenities((prev) => prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]);

  const filtered = MOCK_COURTS.filter((c) => {
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.address.toLowerCase().includes(search.toLowerCase());
    const matchDistrict = district === 'Tất cả' || c.district === district;
    const matchPrice =
      priceRange === 'Tất cả' ||
      (priceRange === 'Dưới 80k' && c.priceRange.min < 80000) ||
      (priceRange === '80k - 150k' && c.priceRange.min >= 80000 && c.priceRange.min <= 150000) ||
      (priceRange === 'Trên 150k' && c.priceRange.min > 150000);
    const matchAmenities = selectedAmenities.length === 0 || selectedAmenities.every((a) => c.amenities.includes(a));
    return matchSearch && matchDistrict && matchPrice && matchAmenities;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search + Filter bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex items-center gap-3 flex-1 bg-white border border-border-gray rounded-btn px-4 py-3 focus-within:border-near-black focus-within:ring-2 focus-within:ring-near-black/10 transition-all">
          <Search size={17} className="text-secondary flex-shrink-0" />
          <input
            type="text"
            placeholder="Tìm tên sân hoặc địa chỉ..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 text-near-black text-sm outline-none placeholder:text-secondary"
          />
          {search && (
            <button onClick={() => setSearch('')} className="text-secondary hover:text-near-black">
              <X size={15} />
            </button>
          )}
        </div>
        <div className="flex gap-2">
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="border border-border-gray rounded-btn px-3 py-3 text-near-black text-sm outline-none focus:border-near-black hover:shadow-hover transition-all cursor-pointer"
          >
            {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
          </select>
          <button
            onClick={() => setShowFilter(!showFilter)}
            className={`flex items-center gap-2 border rounded-btn px-4 py-3 text-sm font-medium transition-all ${
              showFilter || selectedAmenities.length > 0 || priceRange !== 'Tất cả'
                ? 'border-near-black bg-near-black text-white'
                : 'border-border-gray text-near-black hover:shadow-hover'
            }`}
          >
            <SlidersHorizontal size={15} />
            Lọc
            {(selectedAmenities.length > 0 || priceRange !== 'Tất cả') && (
              <span className="bg-brand text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {selectedAmenities.length + (priceRange !== 'Tất cả' ? 1 : 0)}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Filter panel */}
      {showFilter && (
        <div className="bg-white border border-border-gray rounded-card p-5 mb-6 shadow-card">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="text-near-black font-semibold text-sm mb-3">Mức giá</h4>
              <div className="flex flex-wrap gap-2">
                {PRICE_RANGES.map((p) => (
                  <button
                    key={p}
                    onClick={() => setPriceRange(p)}
                    className={`px-3 py-1.5 rounded-badge text-sm font-medium border transition-all ${
                      priceRange === p ? 'bg-near-black text-white border-near-black' : 'border-border-gray text-near-black hover:border-near-black'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-near-black font-semibold text-sm mb-3">Tiện ích</h4>
              <div className="flex flex-wrap gap-2">
                {AMENITIES.map((a) => (
                  <button
                    key={a}
                    onClick={() => toggleAmenity(a)}
                    className={`px-3 py-1.5 rounded-badge text-sm font-medium border transition-all ${
                      selectedAmenities.includes(a) ? 'bg-near-black text-white border-near-black' : 'border-border-gray text-near-black hover:border-near-black'
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
          </div>
          {(selectedAmenities.length > 0 || priceRange !== 'Tất cả') && (
            <button
              onClick={() => { setSelectedAmenities([]); setPriceRange('Tất cả'); }}
              className="mt-4 text-brand text-sm font-medium hover:underline"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>
      )}

      {/* Results */}
      <div className="flex items-center justify-between mb-5">
        <p className="text-secondary text-sm">
          <span className="text-near-black font-semibold">{filtered.length}</span> sân được tìm thấy
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🏸</div>
          <p className="text-near-black font-semibold text-lg mb-2">Không tìm thấy sân</p>
          <p className="text-secondary text-sm">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((court) => (
            <Link key={court.id} href={`/player/courts/${court.id}`} className="group block">
              <div className="rounded-card overflow-hidden shadow-card hover:shadow-hover transition-all">
                <div className="relative aspect-[16/10] bg-surface overflow-hidden">
                  <Image
                    src={court.imageUrl}
                    alt={court.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute top-3 left-3">
                    {court.isLocked ? (
                      <span className="bg-near-black/80 text-white text-xs font-semibold px-2 py-1 rounded-badge backdrop-blur-sm">
                        Tạm đóng
                      </span>
                    ) : (
                      <span className="bg-white/90 text-near-black text-xs font-semibold px-2 py-1 rounded-badge backdrop-blur-sm">
                        {court.courtCount} sân
                      </span>
                    )}
                  </div>
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 px-2 py-1 rounded-badge backdrop-blur-sm">
                    <Star size={11} className="fill-near-black text-near-black" />
                    <span className="text-near-black text-xs font-semibold">{court.rating}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-near-black text-[14px] leading-snug line-clamp-1 group-hover:text-brand transition-colors">
                    {court.name}
                  </h3>
                  <p className="text-secondary text-[12px] mt-1 flex items-center gap-1">
                    <MapPin size={11} className="flex-shrink-0" />
                    <span className="truncate">{court.district}</span>
                  </p>
                  <div className="mt-3 pt-3 border-t border-surface flex items-center justify-between">
                    <div>
                      <span className="text-secondary text-xs">Từ </span>
                      <span className="text-near-black font-bold text-sm">{formatPrice(court.priceRange.min)}</span>
                      <span className="text-secondary text-xs">/h</span>
                    </div>
                    <span className="text-secondary text-[11px]">{court.reviewCount} đánh giá</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
