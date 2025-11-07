export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  providerId: string;
  serviceId: string;
  serviceName: string;
  scheduledAt: string;
  status: 'pending' | 'confirmed' | 'completed';
  price: number;
  address: string;
  notes?: string;
}

export function getAllBookings(): Booking[];
export function persistBooking(booking: Omit<Booking, 'id'>): Booking;
export function updateBooking(bookingId: string, patch: Partial<Booking>): Booking;
export function seedBookings(arr: Booking[]): void;
export function seedDemoData(data: any): void;