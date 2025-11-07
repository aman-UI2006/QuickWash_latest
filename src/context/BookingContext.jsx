import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import * as mockApi from "../api/mockApi";

const BookingContext = createContext();

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    // load once from persistent store
    const all = mockApi.getAllBookings();
    setBookings(all || []);
  }, []);

  // create booking and update context + persistence
  const createBooking = useCallback((booking) => {
    const saved = mockApi.persistBooking(booking);
    setBookings(prev => [saved, ...prev]);
    return saved;
  }, []);

  // update booking atomically and immutably
  const updateBooking = useCallback((bookingId, patch) => {
    const updated = mockApi.updateBooking(bookingId, patch);
    setBookings(prev => prev.map(b => b.id === bookingId ? updated : b));
    return updated;
  }, []);

  const getBookingsForProvider = useCallback((providerId) => {
    // normalize id to string for safe comparison
    const pid = String(providerId);
    return bookings.filter(b => String(b.providerId) === pid);
  }, [bookings]);

  const getBookingsForCustomer = useCallback((customerId) => {
    const cid = String(customerId);
    return bookings.filter(b => String(b.customerId) === cid);
  }, [bookings]);

  return (
    <BookingContext.Provider value={{
      bookings,
      createBooking,
      updateBooking,
      getBookingsForProvider,
      getBookingsForCustomer
    }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  return useContext(BookingContext);
}