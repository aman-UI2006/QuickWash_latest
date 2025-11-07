// Shared mock data file for bookings
const BOOKINGS_KEY = 'quickwash_bookings';

// Initialize with sample data
const initialBookings = [
  {
    id: 1,
    customer: "Aman Pokale",
    service: "Premium Car Wash",
    status: "Pending",
    location: "Pimpri, Pune",
    price: 299,
    date: "2025-11-08",
    time: "09:30",
    provider: "Sparkle Laundry"
  },
  {
    id: 2,
    customer: "Rajat Pokale",
    service: "Steam Wash",
    status: "Confirmed",
    location: "Nigdi, Pune",
    price: 399,
    date: "2025-11-08",
    time: "11:00",
    provider: "Sparkle Laundry"
  }
];

// Get bookings from localStorage or initialize with sample data
export function getBookings() {
  const stored = localStorage.getItem(BOOKINGS_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(initialBookings));
  return initialBookings;
}

// Save bookings to localStorage
export function saveBookings(bookings) {
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
}

// Add a new booking
export function addBooking(booking) {
  const bookings = getBookings();
  const newBooking = {
    ...booking,
    id: Date.now(), // Simple ID generation
  };
  const updatedBookings = [...bookings, newBooking];
  saveBookings(updatedBookings);
  return newBooking;
}

// Update booking status
export function updateBookingStatus(id, status) {
  const bookings = getBookings();
  const updatedBookings = bookings.map(booking => 
    booking.id === id ? { ...booking, status } : booking
  );
  saveBookings(updatedBookings);
  return updatedBookings.find(booking => booking.id === id);
}

// Get bookings for a specific provider
export function getProviderBookings(providerName) {
  const bookings = getBookings();
  return bookings.filter(booking => booking.provider === providerName);
}

// Get bookings for a specific customer
export function getCustomerBookings(customerName) {
  const bookings = getBookings();
  return bookings.filter(booking => booking.customer === customerName);
}