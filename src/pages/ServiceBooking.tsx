import { useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, FileText, Shirt, Home, Car } from 'lucide-react';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AnimatedButton from '../components/AnimatedButton';
import ConfirmationModal from '../components/ConfirmationModal';
// createBooking import removed as it's no longer used
import { getAuthUser } from '../utils/authLocal.ts';

export default function ServiceBooking() {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    notes: '',
    providerId: '',
  });

  const serviceDetails = {
    laundry: {
      title: 'Laundry Services',
      icon: Shirt,
      image: 'https://images.pexels.com/photos/5591581/pexels-photo-5591581.jpeg?auto=compress&cs=tinysrgb&w=1920',
      gradient: 'from-blue-600 to-cyan-500',
      description: 'Professional washing, ironing, and dry cleaning services',
    },
    housekeeping: {
      title: 'Housekeeping',
      icon: Home,
      image: 'https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=1920',
      gradient: 'from-green-500 to-teal-500',
      description: 'Deep cleaning and regular home maintenance',
    },
    carwash: {
      title: 'Car Wash',
      icon: Car,
      image: 'https://images.pexels.com/photos/3843277/pexels-photo-3843277.jpeg?auto=compress&cs=tinysrgb&w=1920',
      gradient: 'from-yellow-400 to-orange-500',
      description: 'Complete exterior and interior car cleaning',
    },
  };

  const service = serviceDetails[type as keyof typeof serviceDetails] || serviceDetails.laundry;
  const ServiceIcon = service.icon;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.date || !formData.time || !formData.address) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!formData.providerId) {
      toast.error('Please select a service provider');
      return;
    }

    setIsModalOpen(true);
  };

  const handleConfirmBooking = async () => {
    try {
      const auth = getAuthUser();
      
      // Map providerId to provider name
      const providerMap: Record<string, string> = {
        "prov_1": "Sparkle Laundry",
        "prov_2": "Express Clean Providers",
        "prov_3": "Eco-Friendly Cleaning Co."
      };
      
      const booking = {
        customer: auth?.userName || "Demo Customer",
        service: service.title,
        location: formData.address,
        date: formData.date,
        time: formData.time,
        price: 299, // Default price, would be calculated based on service in a real app
        status: "Pending" as const,
        provider: providerMap[formData.providerId || "prov_1"] || "Sparkle Laundry"
      };

      // Save to shared bookings data
      const { addBooking } = await import('../api/bookingsData');
      addBooking(booking);
      
      // Also save to existing localStorage for backward compatibility
      const existingBookings = JSON.parse(localStorage.getItem('quickwash_bookings') || '[]');
      const bookingForStorage = {
        id: Date.now(),
        service: service.title,
        date: formData.date,
        time: formData.time,
        address: formData.address,
        notes: formData.notes,
        status: 'pending' as const,
        image: service.image,
      };
      localStorage.setItem('quickwash_bookings', JSON.stringify([...existingBookings, bookingForStorage]));

      setIsModalOpen(false);
      toast.success('Booking confirmed successfully!');
      navigate('/my-bookings');
    } catch (error) {
      toast.error('Failed to confirm booking');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-white">
      <Navbar isAuthenticated={true} />

      <div className="relative h-96 overflow-hidden">
        <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
        <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} opacity-80`}></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-white"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex justify-center mb-4"
            >
              <div className="bg-white/20 backdrop-blur-md p-6 rounded-3xl">
                <ServiceIcon className="h-16 w-16" />
              </div>
            </motion.div>
            <h1 className="text-5xl font-bold mb-4">{service.title}</h1>
            <p className="text-xl opacity-90">{service.description}</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Book Your Service</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Select Date *
                </label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-600 focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Select Time *
                </label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-600 focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Service Address *
              </label>
              <div className="relative">
                <MapPin className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Enter your complete address"
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-600 focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Additional Notes (Optional)
              </label>
              <div className="relative">
                <FileText className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Any special instructions or requirements..."
                  rows={4}
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-600 focus:outline-none transition-colors resize-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Service Provider
              </label>
              <select
                name="providerId"
                value={formData.providerId || ''}
                onChange={handleInputChange}
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-600 focus:outline-none transition-colors"
              >
                <option value="">Select a provider</option>
                <option value="prov_1">QuickWash Premium Services</option>
                <option value="prov_2">Express Clean Providers</option>
                <option value="prov_3">Eco-Friendly Cleaning Co.</option>
              </select>
            </div>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
              <h3 className="font-semibold text-blue-900 mb-2">Booking Summary</h3>
              <ul className="space-y-2 text-sm text-blue-800">
                <li>• Service will be performed at your provided address</li>
                <li>• Our professional team will arrive on time</li>
                <li>• You can reschedule or cancel up to 2 hours before</li>
                <li>• Payment can be made after service completion</li>
              </ul>
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="flex-1 border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <div className="flex-1">
                <AnimatedButton type="submit" className="w-full">
                  Confirm Booking
                </AnimatedButton>
              </div>
            </div>
          </form>
        </motion.div>
      </div>

      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmBooking}
        bookingData={{
          service: service.title,
          date: formData.date,
          time: formData.time,
          address: formData.address,
          notes: formData.notes,
        }}
      />

      <Footer />
    </div>
  );
}
