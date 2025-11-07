export interface Booking {
  id: number;
  customer: string;
  service: string;
  status: 'Pending' | 'Confirmed' | 'Completed';
  location: string;
  price: number;
  date: string;
  time: string;
  provider: string;
}

export function getBookings(): Booking[];
export function saveBookings(bookings: Booking[]): void;
export function addBooking(booking: Omit<Booking, 'id'>): Booking;
export function updateBookingStatus(id: number, status: 'Pending' | 'Confirmed' | 'Completed'): Booking;
export function getProviderBookings(providerName: string): Booking[];
export function getCustomerBookings(customerName: string): Booking[];