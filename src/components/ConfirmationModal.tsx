import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, MapPin, CheckCircle } from 'lucide-react';
import AnimatedButton from './AnimatedButton';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  bookingData: {
    service: string;
    date: string;
    time: string;
    address: string;
    notes: string;
  };
}

export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  bookingData,
}: ConfirmationModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white relative">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 hover:bg-white/20 rounded-full p-2 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="flex items-center justify-center mb-4">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                    className="bg-white/20 backdrop-blur-sm p-4 rounded-full"
                  >
                    <CheckCircle className="h-12 w-12" />
                  </motion.div>
                </div>
                <h2 className="text-2xl font-bold text-center">Confirm Your Booking</h2>
              </div>

              <div className="p-6 space-y-4">
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4">
                  <h3 className="font-bold text-lg mb-3 text-gray-800">Booking Details</h3>

                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <div className="text-sm text-gray-600">Service</div>
                        <div className="font-semibold text-gray-900">{bookingData.service}</div>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Calendar className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <div className="text-sm text-gray-600">Date</div>
                        <div className="font-semibold text-gray-900">
                          {new Date(bookingData.date).toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <div className="text-sm text-gray-600">Time</div>
                        <div className="font-semibold text-gray-900">{bookingData.time}</div>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <MapPin className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <div className="text-sm text-gray-600">Address</div>
                        <div className="font-semibold text-gray-900">{bookingData.address}</div>
                      </div>
                    </div>

                    {bookingData.notes && (
                      <div className="pt-2 border-t border-blue-200">
                        <div className="text-sm text-gray-600 mb-1">Notes</div>
                        <div className="text-gray-900">{bookingData.notes}</div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={onClose}
                    className="flex-1 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <div className="flex-1">
                    <AnimatedButton onClick={onConfirm} className="w-full py-3">
                      Confirm
                    </AnimatedButton>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
