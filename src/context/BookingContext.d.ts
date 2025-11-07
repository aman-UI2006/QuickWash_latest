import React from 'react';

interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  providerId: string;
  providerName: string;
  serviceName: string;
  scheduledAt: string;
  address: string;
  price: number;
  status: 'pending' | 'confirmed' | 'completed';
}

interface BookingContextType {
  bookings: Booking[];
  createBooking: (bookingData: Omit<Booking, 'id'>) => Booking;
  updateBooking: (bookingId: string, patch: Partial<Booking>) => Booking;
  getBookingsForProvider: (providerId: string) => Booking[];
  getBookingsForCustomer: (customerId: string) => Booking[];
}

export function BookingProvider({ children }: { children: React.ReactNode }): JSX.Element;
export function useBookings(): BookingContextType;