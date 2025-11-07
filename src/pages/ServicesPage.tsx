import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Star, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BookingForm from '../components/BookingForm.jsx';

interface Provider {
  id: number;
  name: string;
  rating: number;
  priceRange: string;
  location: string;
  distance: string;
  features: string[];
}

export default function ServicesPage() {
  const { type } = useParams<{ type: string }>();
  const [providers, setProviders] = useState<Provider[]>([]);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Service type mapping
  const serviceTypes = {
    laundry: 'Laundry Services',
    housekeeping: 'Housekeeping',
    carwash: 'Vehicle Wash'
  };

  // Mock provider data
  const mockProviders: Record<string, Provider[]> = {
    laundry: [
      { 
        id: 1, 
        name: "Sparkle Laundry", 
        rating: 4.5, 
        priceRange: "₹150–₹300", 
        location: "Pimpri", 
        distance: "1.5km", 
        features: ["Doorstep Pickup", "Express Delivery"] 
      },
      { 
        id: 2, 
        name: "WashMate", 
        rating: 4.2, 
        priceRange: "₹100–₹250", 
        location: "Nigdi", 
        distance: "3.1km", 
        features: ["Eco Wash", "24hr Support"] 
      },
      { 
        id: 3, 
        name: "CleanPro", 
        rating: 4.8, 
        priceRange: "₹200–₹400", 
        location: "Akurdi", 
        distance: "2.3km", 
        features: ["Premium Detergent", "Same Day Delivery"] 
      }
    ],
    housekeeping: [
      { 
        id: 4, 
        name: "HomeSparkle", 
        rating: 4.6, 
        priceRange: "₹500–₹1500", 
        location: "Pimpri", 
        distance: "1.2km", 
        features: ["Deep Cleaning", "Weekly Plans"] 
      },
      { 
        id: 5, 
        name: "CleanHome", 
        rating: 4.3, 
        priceRange: "₹400–₹1200", 
        location: "Nigdi", 
        distance: "2.8km", 
        features: ["Eco Products", "Flexible Scheduling"] 
      }
    ],
    carwash: [
      { 
        id: 6, 
        name: "AutoShine", 
        rating: 4.7, 
        priceRange: "₹299–₹899", 
        location: "Chinchwad", 
        distance: "4.1km", 
        features: ["Interior Detailing", "Wax Coating"] 
      },
      { 
        id: 7, 
        name: "CarCare", 
        rating: 4.4, 
        priceRange: "₹199–₹699", 
        location: "Pimpri", 
        distance: "1.8km", 
        features: ["Waterless Wash", "Mobile Service"] 
      }
    ]
  };

  useEffect(() => {
    // Set providers based on service type
    if (type && mockProviders[type]) {
      setProviders(mockProviders[type]);
    } else {
      // Default to laundry if type is invalid
      setProviders(mockProviders.laundry);
    }
  }, [type]);

  const handleBookService = (provider: Provider) => {
    setSelectedProvider(provider);
    setIsModalOpen(true);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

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
            <div className="flex items-center justify-center mb-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              >
                <Sparkles className="h-12 w-12 text-yellow-400" />
              </motion.div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {serviceTypes[type as keyof typeof serviceTypes] || serviceTypes.laundry}
            </h1>
            <p className="text-xl text-gray-600">Choose a service provider</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {providers.map((provider, index) => (
              <motion.div
                key={provider.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{provider.name}</h3>
                      <div className="flex items-center mt-1">
                        <div className="flex">
                          {renderStars(provider.rating)}
                        </div>
                        <span className="ml-2 text-sm text-gray-600">{provider.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span className="text-sm">{provider.location} • {provider.distance}</span>
                    </div>
                    
                    <div className="text-lg font-semibold text-blue-600">
                      {provider.priceRange}
                    </div>
                    
                    <div className="pt-2">
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Features:</h4>
                      <div className="flex flex-wrap gap-2">
                        {provider.features.map((feature, idx) => (
                          <span 
                            key={idx} 
                            className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleBookService(provider)}
                    className="w-full mt-6 bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow"
                  >
                    Book Service
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {providers.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="bg-white rounded-3xl shadow-xl p-8 max-w-md mx-auto">
                <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">No Providers Available</h3>
                <p className="text-gray-600">
                  No service providers available for this category at the moment.
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Booking Modal */}
      {isModalOpen && selectedProvider && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-6 w-full max-w-md"
          >
            <h2 className="text-2xl font-bold mb-4">Book Service</h2>
            <p className="text-gray-600 mb-6">
              Book {serviceTypes[type as keyof typeof serviceTypes] || serviceTypes.laundry} with {selectedProvider.name}
            </p>
            
            <BookingForm 
              provider={{
                id: String(selectedProvider.id),
                name: selectedProvider.name,
                serviceType: serviceTypes[type as keyof typeof serviceTypes] || serviceTypes.laundry,
                priceSample: 299,
                location: selectedProvider.location
              }}
              onClose={() => setIsModalOpen(false)}
            />

          </motion.div>
        </div>
      )}

      <Footer />
    </div>
  );
}