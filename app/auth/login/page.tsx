'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, ArrowLeft, Chrome } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import type { UserRole } from '@/lib/types';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, loginWithGoogle } = useAuth();

  const defaultRole = (searchParams.get('role') as UserRole) ?? 'player';
  const [role, setRole] = useState<UserRole>(defaultRole);
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    const ok = login(email || 'demo@vaspo.vn', password || '123456', role);
    setLoading(false);
    if (ok) {
      router.push(role === 'owner' ? '/owner' : '/player');
    } else {
      setError('Email hoặc mật khẩu không chính xác.');
    }
  };

  const handleGoogle = () => {
    loginWithGoogle();
    router.push('/player');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Top bar */}
      <div className="border-b border-border-gray px-4 py-4">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-near-black hover:text-brand transition-colors">
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Về trang chủ</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-brand rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">V</span>
            </div>
            <span className="font-bold text-near-black">vaspo</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Role toggle */}
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-near-black mb-2">Chào mừng đến Vaspo</h1>
            <p className="text-secondary text-sm">Bạn là ai?</p>
            <div className="mt-4 inline-flex bg-surface rounded-card p-1 gap-1">
              {(['player', 'owner'] as UserRole[]).map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`px-5 py-2 rounded-badge text-sm font-medium transition-all ${
                    role === r
                      ? 'bg-white text-near-black shadow-card'
                      : 'text-secondary hover:text-near-black'
                  }`}
                >
                  {r === 'player' ? '🏸 Người chơi' : '🏟️ Chủ sân'}
                </button>
              ))}
            </div>
          </div>

          {/* Tab */}
          <div className="flex border-b border-border-gray mb-6">
            {(['login', 'register'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-3 text-sm font-semibold transition-colors border-b-2 -mb-px ${
                  tab === t ? 'border-near-black text-near-black' : 'border-transparent text-secondary'
                }`}
              >
                {t === 'login' ? 'Đăng nhập' : 'Đăng ký'}
              </button>
            ))}
          </div>

          {/* Owner register notice */}
          {tab === 'register' && role === 'owner' && (
            <div className="bg-[#fff8e6] border border-[#f0c040] rounded-card p-4 mb-5 text-sm text-[#7a5c00]">
              <strong>Lưu ý:</strong> Tài khoản chủ sân cần được Vaspo cung cấp. Vui lòng liên hệ{' '}
              <a href="mailto:owner@vaspo.vn" className="underline text-legal">owner@vaspo.vn</a> để đăng ký.
            </div>
          )}

          {/* Google login (player only) */}
          {role === 'player' && (
            <>
              <button
                onClick={handleGoogle}
                className="w-full flex items-center justify-center gap-3 border border-border-gray rounded-btn py-3 text-near-black text-sm font-medium hover:shadow-hover transition-all mb-4"
              >
                <Chrome size={18} />
                Tiếp tục với Google
              </button>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1 h-px bg-border-gray" />
                <span className="text-secondary text-xs">hoặc</span>
                <div className="flex-1 h-px bg-border-gray" />
              </div>
            </>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {tab === 'register' && (
              <>
                <div>
                  <label className="block text-near-black text-sm font-medium mb-1.5">Họ và tên</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className="w-full border border-border-gray rounded-btn px-4 py-3 text-near-black text-sm outline-none focus:border-near-black focus:ring-2 focus:ring-near-black/10 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-near-black text-sm font-medium mb-1.5">Số điện thoại</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0901 234 567"
                    className="w-full border border-border-gray rounded-btn px-4 py-3 text-near-black text-sm outline-none focus:border-near-black focus:ring-2 focus:ring-near-black/10 transition-all"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-near-black text-sm font-medium mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={role === 'owner' ? 'binh@vaspo.vn' : 'an@example.com'}
                className="w-full border border-border-gray rounded-btn px-4 py-3 text-near-black text-sm outline-none focus:border-near-black focus:ring-2 focus:ring-near-black/10 transition-all"
              />
            </div>

            <div>
              <label className="block text-near-black text-sm font-medium mb-1.5">Mật khẩu</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-border-gray rounded-btn px-4 py-3 pr-11 text-near-black text-sm outline-none focus:border-near-black focus:ring-2 focus:ring-near-black/10 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-near-black"
                >
                  {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {error && <p className="text-brand text-sm font-medium">{error}</p>}

            {tab === 'login' && (
              <div className="text-right">
                <button type="button" className="text-legal text-sm hover:underline">Quên mật khẩu?</button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-near-black text-white font-semibold text-sm py-3.5 rounded-btn hover:bg-brand transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Đang xử lý...' : tab === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'}
            </button>
          </form>

          <p className="text-center text-secondary text-sm mt-6">
            {tab === 'login' ? 'Chưa có tài khoản?' : 'Đã có tài khoản?'}{' '}
            <button onClick={() => setTab(tab === 'login' ? 'register' : 'login')} className="text-near-black font-semibold hover:text-brand underline">
              {tab === 'login' ? 'Đăng ký ngay' : 'Đăng nhập'}
            </button>
          </p>

          {/* Demo hint */}
          <div className="mt-6 p-3 bg-surface rounded-badge text-xs text-secondary text-center">
            Demo: nhập bất kỳ email/mật khẩu để đăng nhập thử
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-brand border-t-transparent rounded-full animate-spin" /></div>}>
      <LoginForm />
    </Suspense>
  );
}
