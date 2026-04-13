export type UserRole = 'player' | 'owner';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
}

export interface Court {
  id: string;
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  name: string;
  description: string;
  address: string;
  district: string;
  city: string;
  amenities: string[];
  imageUrl: string;
  courtCount: number;
  isLocked: boolean;
  rating: number;
  reviewCount: number;
  priceRange: { min: number; max: number };
}

export type SlotStatus = 'available' | 'booked' | 'locked';

export interface TimeSlot {
  id: string;
  facilityId: string;
  courtName: string;
  courtIndex: number;
  dayOfWeek: number; // 0=Sun, 1=Mon ... 6=Sat
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  price: number;     // VND
  isActive: boolean;
}

export interface SlotInstance {
  id: string;
  timeslotId: string;
  facilityId: string;
  courtName: string;
  date: string;      // YYYY-MM-DD
  startTime: string;
  endTime: string;
  price: number;
  status: SlotStatus;
  bookingId?: string;
}

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';
export type PaymentStatus = 'unpaid' | 'paid' | 'refunded';

export interface Booking {
  id: string;
  playerId: string;
  playerName: string;
  playerPhone: string;
  facilityId: string;
  facilityName: string;
  courtName: string;
  address: string;
  date: string;      // YYYY-MM-DD
  startTime: string;
  endTime: string;
  price: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
  ownerPhone: string;
  notes?: string;
}
