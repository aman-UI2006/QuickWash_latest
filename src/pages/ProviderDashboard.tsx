import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Search, Filter } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useBookings } from '../context/BookingContext.jsx';
import { getAuthUser } from '../utils/authLocal.ts';

interface Booking {
  id: string;
  customerName: string;
  serviceName: string;
  status: 'pending' | 'confirmed' | 'completed';
  address: string;
  price: number;
  scheduledAt: string;
}

export default function ProviderDashboard() {
  const { bookings: allBookings, updateBooking } = useBookings();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const auth = getAuthUser();

  // Filter bookings for the current provider
  useEffect(() => {
    try {
      if (allBookings && allBookings.length >= 0) {
        const providerId = auth?.userId || "prov_1";
        
        // Filter bookings for this provider
        const providerBookings = allBookings.filter(booking => 
          String(booking.providerId) === String(providerId)
        );
        
        // Apply search filter
        const searchedBookings = providerBookings.filter(booking =>
          booking.customerName.toLowerCase().includes(search.toLowerCase()) ||
          booking.serviceName.toLowerCase().includes(search.toLowerCase())
        );
        
        // Apply status filter
        const finalBookings = statusFilter === 'All' 
          ? searchedBookings
          : searchedBookings.filter(booking => booking.status === statusFilter.toLowerCase());
        
        setFilteredBookings(finalBookings);
        setLoading(false);
      }
    } catch (err) {
      console.error('ProviderDashboard: Error filtering bookings:', err);
      setError('Failed to load bookings. Please try again.');
      setLoading(false);
    }
  }, [allBookings, search, statusFilter, auth]);

  const handleConfirm = async (id: string) => {
    try {
      await updateBooking(id, { status: 'confirmed' });
    } catch (error) {
      console.error('ProviderDashboard: Failed to confirm booking:', error);
      setError('Failed to confirm booking. Please try again.');
    }
  };

  const handleComplete = async (id: string) => {
    try {
      await updateBooking(id, { status: 'completed' });
    } catch (error) {
      console.error('ProviderDashboard: Failed to complete booking:', error);
      setError('Failed to complete booking. Please try again.');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending': return 'Pending';
      case 'confirmed': return 'Confirmed';
      case 'completed': return 'Completed';
      default: return status;
    }
  };

  // Calculate analytics
  const totalBookings = filteredBookings.length;
  const pendingBookings = filteredBookings.filter(b => b.status === 'pending').length;
  const confirmedBookings = filteredBookings.filter(b => b.status === 'confirmed').length;
  const completedBookings = filteredBookings.filter(b => b.status === 'completed').length;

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
                <h3 className="text-xl font-bold mb-2">Loading Dashboard...</h3>
                <p className="text-gray-600">Please wait while we fetch your bookings</p>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-white to-blue-50">
        <Navbar isAuthenticated={true} />
        <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center py-12">
              <div className="bg-white rounded-3xl shadow-xl p-8 max-w-md mx-auto">
                <div className="bg-gradient-to-r from-red-600 to-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Error Loading Dashboard</h3>
                <p className="text-gray-600 mb-4">{error}</p>
                <button 
                  onClick={() => window.location.reload()}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Retry
                </button>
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Service Provider Dashboard</h1>
            <p className="text-xl text-gray-600">Manage your bookings</p>
          </motion.div>

          {/* Analytics Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <div className="text-3xl font-bold text-blue-600">{totalBookings}</div>
              <div className="text-gray-600">Total Bookings</div>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <div className="text-3xl font-bold text-yellow-600">{pendingBookings}</div>
              <div className="text-gray-600">Pending</div>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <div className="text-3xl font-bold text-blue-600">{confirmedBookings}</div>
              <div className="text-gray-600">Confirmed</div>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <div className="text-3xl font-bold text-green-600">{completedBookings}</div>
              <div className="text-gray-600">Completed</div>
            </div>
          </motion.div>

          {/* Search and Filter */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-lg p-6 mb-8"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by customer name..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="pl-12 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                >
                  <option value="All">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Bookings */}
          {filteredBookings.length === 0 ? (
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
                <p className="text-gray-600">
                  You don't have any bookings yet. You'll see them here once customers book your service.
                </p>
              </div>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {filteredBookings.map((booking) => (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-lg">{booking.customerName}</h3>
                        <p className="text-gray-600">{booking.serviceName}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                        {getStatusLabel(booking.status)}
                      </span>
                    </div>
                    
                    <div className="space-y-2 text-sm text-gray-600">
                      <p>{new Date(booking.scheduledAt).toLocaleString()}</p>
                      <p>{booking.address}</p>
                      <p className="font-semibold">₹{booking.price}</p>
                    </div>
                    
                    <div className="mt-4 flex gap-2">
                      {booking.status === "pending" && (
                        <button 
                          onClick={() => handleConfirm(booking.id)}
                          className="flex-1 bg-green-500 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
                        >
                          Confirm
                        </button>
                      )}
                      {booking.status === "confirmed" && (
                        <button 
                          onClick={() => handleComplete(booking.id)}
                          className="flex-1 bg-blue-500 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
                        >
                          Mark Complete
                        </button>
                      )}
                      <button
                        className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors"
                      >
                        View Details
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}