// API client that can switch between mock and real backend
const USE_MOCK = true; // Set to false when backend is ready

// simple mock API persisted in localStorage
// src/api/mockApi.js
const KEY = "quickwash_store_v1";

function readStore() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{"bookings": []}');
  } catch (e) {
    return { bookings: [] };
  }
}
function writeStore(store) {
  localStorage.setItem(KEY, JSON.stringify(store));
}

export function getAllBookings() {
  return (readStore().bookings || []);
}

export function persistBooking(booking) {
  const store = readStore();
  const newBooking = { ...booking, id: booking.id || `B${Date.now()}` };
  store.bookings.unshift(newBooking);
  writeStore(store);
  return newBooking;
}

export function updateBooking(bookingId, patch) {
  const store = readStore();
  store.bookings = store.bookings.map(b => b.id === bookingId ? { ...b, ...patch } : b);
  writeStore(store);
  return store.bookings.find(b => b.id === bookingId);
}

export function seedBookings(arr) {
  writeStore({ bookings: arr });
}

// Mock implementations (when USE_MOCK = true)
async function mockFetchProviderBookings(providerId){ 
  const store = readStore();
  return store.bookings.filter(b => b.providerId === providerId);
}

async function mockFetchCustomerBookings(customerId) {
  const store = readStore();
  return store.bookings.filter(b => b.customerId === customerId);
}

async function mockCreateBooking(booking) {
  const store = readStore();
  const entry = { ...booking, id: "B"+Date.now() };
  store.bookings.unshift(entry);
  writeStore(store);
  return entry;
}

async function mockUpdateBookingStatus(bookingId, status) {
  const store = readStore();
  store.bookings = store.bookings.map(b => b.id === bookingId ? {...b, status } : b);
  writeStore(store);
  return store.bookings.find(b => b.id === bookingId);
}

// Real API implementations (when USE_MOCK = false)
async function apiFetchProviderBookings(providerId) {
  // GET /api/providers/:id/bookings
  const response = await fetch(`/api/providers/${providerId}/bookings`);
  if (!response.ok) throw new Error('Failed to fetch provider bookings');
  return await response.json();
}

async function apiFetchCustomerBookings(customerId) {
  // GET /api/customers/:id/bookings
  const response = await fetch(`/api/customers/${customerId}/bookings`);
  if (!response.ok) throw new Error('Failed to fetch customer bookings');
  return await response.json();
}

async function apiCreateBooking(booking) {
  // POST /api/bookings
  const response = await fetch('/api/bookings', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(booking),
  });
  if (!response.ok) throw new Error('Failed to create booking');
  return await response.json();
}

async function apiUpdateBookingStatus(bookingId, status) {
  // PATCH /api/bookings/:id
  const response = await fetch(`/api/bookings/${bookingId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ status }),
  });
  if (!response.ok) throw new Error('Failed to update booking status');
  return await response.json();
}

// Export functions that switch between mock and real API
export async function fetchProviderBookings(providerId) {
  if (USE_MOCK) {
    return mockFetchProviderBookings(providerId);
  } else {
    return apiFetchProviderBookings(providerId);
  }
}

export async function fetchCustomerBookings(customerId) {
  if (USE_MOCK) {
    return mockFetchCustomerBookings(customerId);
  } else {
    return apiFetchCustomerBookings(customerId);
  }
}

export async function createBooking(booking) {
  if (USE_MOCK) {
    return mockCreateBooking(booking);
  } else {
    return apiCreateBooking(booking);
  }
}

export async function updateBookingStatus(bookingId, status) {
  if (USE_MOCK) {
    return mockUpdateBookingStatus(bookingId, status);
  } else {
    return apiUpdateBookingStatus(bookingId, status);
  }
}

// For initial demo data
export function seedDemoData(data) { 
  writeStore(data);
}