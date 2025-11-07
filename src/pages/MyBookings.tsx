import { useBookings } from "../context/BookingContext.jsx";
import { getAuthUser } from "../utils/authLocal.js";
import { motion, AnimatePresence } from 'framer-motion';
import { Package } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BookingCard from '../components/BookingCard';
import { useState, useEffect } from 'react';

export default function MyBookings() {
  const { getBookingsForCustomer } = useBookings();
  const [loading, setLoading] = useState(true);
  
  const auth = getAuthUser() || { userId: "cust_demo" };
  const myBookings = getBookingsForCustomer(auth.userId);
  
  // Simulate loading state
  useEffect(() => {
    // In a real app, this would be handled by the context
    // For now, we'll just simulate a brief loading delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);

  // Transform context bookings to match BookingCard interface
  const transformedBookings = myBookings.map(booking => ({
    id: booking.id,
    service: booking.serviceName,
    date: booking.scheduledAt ? booking.scheduledAt.split('T')[0] : '',
    time: booking.scheduledAt ? booking.scheduledAt.split('T')[1]?.substring(0, 5) : '',
    address: booking.address,
    // Map 'confirmed' status to 'pending' for customer view
    status: booking.status === 'confirmed' ? 'pending' : booking.status,
    image: 'https://images.pexels.com/photos/5591581/pexels-photo-5591581.jpeg?auto=compress&cs=tinysrgb&w=800'
  }));

  // Handle loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-white to-blue-50">
        <Navbar isAuthenticated={true} />
        <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center py-12">
              <div className="bg-white rounded-3xl shadow-xl p-8 max-w-md mx-auto">
                <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="h-8 w-8 text-white animate-spin" />
                </div>
                <h3 className="text-xl font-bold mb-2">Loading Bookings...</h3>
                <p className="text-gray-600">Please wait while we fetch your bookings</p>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-white to-blue-50">
      <Navbar isAuthenticated={true} />

      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-4 rounded-2xl">
                <Package className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">My Bookings</h1>
            <p className="text-xl text-gray-600">Manage all your service bookings in one place</p>
          </motion.div>

          {transformedBookings.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <div className="bg-white rounded-3xl shadow-xl p-12 max-w-md mx-auto">
                <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Package className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3">No Bookings Found</h3>
                <p className="text-gray-600 mb-6">
                  You haven't made any bookings yet
                </p>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="/dashboard"
                  className="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-3 rounded-lg font-semibold"
                >
                  Book a Service
                </motion.a>
              </div>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence>
                {transformedBookings.map((booking, index) => (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <BookingCard booking={booking} onDelete={() => {}} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl p-8 md:p-12 text-white text-center shadow-2xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Need Another Service?</h2>
            <p className="text-lg mb-6 opacity-90">
              Book your next laundry, cleaning, or car wash service today
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/dashboard"
              className="inline-block bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow"
            >
              Book Now
            </motion.a>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}