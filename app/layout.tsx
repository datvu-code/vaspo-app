import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/auth-context';

export const metadata: Metadata = {
  title: 'Vaspo — Đặt sân cầu lông dễ dàng',
  description: 'Tìm và đặt sân cầu lông nhanh chóng, tiện lợi. Kết nối chủ sân và người chơi.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
