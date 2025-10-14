import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, X, Edit } from 'lucide-react';
import toast from 'react-hot-toast';
import Rating from './Rating';

interface Booking {
  id: string;
  service: string;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'completed';
  image: string;
}

interface BookingCardProps {
  booking: Booking;
  onDelete: (id: string) => void;
}

export default function BookingCard({ booking, onDelete }: BookingCardProps) {
  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      onDelete(booking.id);
      toast.success('Booking cancelled successfully');
    }
  };

  const handleReschedule = () => {
    toast.success('Rescheduling feature coming soon!');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden"
    >
      <div className="relative h-48">
        <img src={booking.image} alt={booking.service} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute top-4 right-4">
          <span
            className={`px-4 py-2 rounded-full text-sm font-semibold ${
              booking.status === 'pending'
                ? 'bg-yellow-400 text-yellow-900'
                : 'bg-green-400 text-green-900'
            }`}
          >
            {booking.status === 'pending' ? 'Pending' : 'Completed'}
          </span>
        </div>
        <h3 className="absolute bottom-4 left-4 text-2xl font-bold text-white">
          {booking.service}
        </h3>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex items-center space-x-3 text-gray-700">
          <Calendar className="h-5 w-5 text-blue-600" />
          <span>{new Date(booking.date).toLocaleDateString()}</span>
        </div>

        <div className="flex items-center space-x-3 text-gray-700">
          <Clock className="h-5 w-5 text-blue-600" />
          <span>{booking.time}</span>
        </div>

        <div className="flex items-center space-x-3 text-gray-700">
          <MapPin className="h-5 w-5 text-blue-600" />
          <span className="line-clamp-2">{booking.address}</span>
        </div>

        {booking.status === 'pending' ? (
          <div className="flex space-x-3 pt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleReschedule}
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-semibold flex items-center justify-center space-x-2"
            >
              <Edit className="h-4 w-4" />
              <span>Reschedule</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCancel}
              className="flex-1 bg-red-500 text-white py-2 rounded-lg font-semibold flex items-center justify-center space-x-2"
            >
              <X className="h-4 w-4" />
              <span>Cancel</span>
            </motion.button>
          </div>
        ) : (
          <div className="pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-2">Rate your experience:</p>
            <Rating bookingId={booking.id} />
          </div>
        )}
      </div>
    </motion.div>
  );
}
