import { useBookings } from "../context/BookingContext.jsx";
import { getAuthUser } from "../utils/authLocal.js";
import { motion } from 'framer-motion';
import { Package } from 'lucide-react';
import BookingDetailsModal from '../components/BookingDetailsModal.jsx';
import { useState, useEffect } from 'react';

// Define the booking interface
interface Booking {
  id: string;
  customerName: string;
  serviceName: string;
  scheduledAt: string;
  address: string;
  status: 'pending' | 'confirmed' | 'completed';
  price: number;
  customerPhone?: string;
  notes?: string;
}

export default function ProviderBookings() {
  const { getBookingsForProvider, updateBooking } = useBookings();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Set default provider user for testing
  const auth = getAuthUser() || { userId: "prov_1", userName: "Sparkle Laundry", role: "provider" };
  
  const myBookings = getBookingsForProvider(auth.userId);
  
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Simulate loading state
  useEffect(() => {
    // In a real app, this would be handled by the context
    // For now, we'll just simulate a brief loading delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);

  function handleStatus(id: string, next: string) {
    try {
      // Type guard to ensure next is a valid status
      if (next === 'pending' || next === 'confirmed' || next === 'completed') {
        updateBooking(id, { status: next });
      } else {
        console.warn('Invalid status value:', next);
      }
    } catch (err) {
      console.error('ProviderBookings: Failed to update booking status:', err);
      setError('Failed to update booking status. Please try again.');
    }
  }

  const handleViewDetails = (booking: Booking) => {
    setSelectedBooking(booking);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedBooking(null);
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

  // Handle loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-white to-blue-50">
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
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-white to-blue-50">
        <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center py-12">
              <div className="bg-white rounded-3xl shadow-xl p-8 max-w-md mx-auto">
                <div className="bg-gradient-to-r from-red-600 to-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Error Loading Bookings</h3>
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
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-white to-blue-50">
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Provider Bookings</h1>
            <p className="text-xl text-gray-600">Manage your service bookings</p>
          </motion.div>

          {myBookings.length === 0 ? (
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
              {myBookings.map(b => (
                <div key={b.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-lg">{b.customerName}</h3>
                      <p className="text-gray-600">{b.serviceName}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(b.status)}`}>
                      {getStatusLabel(b.status)}
                    </span>
                  </div>
                  
                  <div className="space-y-2 text-sm text-gray-600">
                    <p>{new Date(b.scheduledAt).toLocaleString()}</p>
                    <p>{b.address}</p>
                    <p className="font-semibold">₹{b.price}</p>
                  </div>
                  
                  <div className="mt-4 flex gap-2">
                    {b.status === "pending" && (
                      <button 
                        onClick={() => handleStatus(b.id, "confirmed")}
                        className="flex-1 bg-green-500 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
                      >
                        Confirm
                      </button>
                    )}
                    {b.status === "confirmed" && (
                      <button 
                        onClick={() => handleStatus(b.id, "completed")}
                        className="flex-1 bg-blue-500 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
                      >
                        Mark Complete
                      </button>
                    )}
                    <button
                      onClick={() => handleViewDetails(b)}
                      className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <BookingDetailsModal
        isOpen={isModalOpen}
        onClose={closeModal}
        booking={selectedBooking}
        onUpdateStatus={handleStatus}
      />
    </div>
  );
}