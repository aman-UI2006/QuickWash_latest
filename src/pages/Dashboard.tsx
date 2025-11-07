import { motion } from 'framer-motion';
import { Shirt, Home, Car, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';

export default function Dashboard() {
  const [userName, setUserName] = useState('Guest');

  useEffect(() => {
    const user = localStorage.getItem('quickwash_user');
    if (user) {
      const userData = JSON.parse(user);
      setUserName(userData.name);
    }
  }, []);

  const services = [
    {
      title: 'Laundry Services',
      description: 'Professional washing, ironing, and dry cleaning at your doorstep',
      icon: Shirt,
      bgColor: 'bg-gradient-to-br from-blue-600 to-cyan-500',
      link: '/services/laundry',
      image: 'https://images.pexels.com/photos/5591581/pexels-photo-5591581.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Housekeeping',
      description: 'Deep cleaning and regular home maintenance services',
      icon: Home,
      bgColor: 'bg-gradient-to-br from-green-500 to-teal-500',
      link: '/services/housekeeping',
      image: 'https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Car Wash',
      description: 'Complete exterior and interior car cleaning services',
      icon: Car,
      bgColor: 'bg-gradient-to-br from-yellow-400 to-orange-500',
      link: '/services/carwash',
      image: 'https://images.pexels.com/photos/3843277/pexels-photo-3843277.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  const bubbles = Array.from({ length: 10 }, (_, i) => ({
    id: i,
    size: Math.random() * 60 + 20,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 10,
    left: Math.random() * 100,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-white to-blue-50">
      <Navbar isAuthenticated={true} />

      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {bubbles.map((bubble) => (
          <motion.div
            key={bubble.id}
            className="absolute rounded-full bg-gradient-to-br from-blue-400/20 to-cyan-400/20"
            style={{
              width: bubble.size,
              height: bubble.size,
              left: `${bubble.left}%`,
              bottom: -100,
            }}
            animate={{
              y: [-100, -window.innerHeight - 100],
              x: [0, Math.random() * 100 - 50],
            }}
            transition={{
              duration: bubble.duration,
              delay: bubble.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      <div className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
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
              Hi{' '}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                {userName}
              </span>
              , how can we help you today?
            </h1>
            <p className="text-xl text-gray-600">Choose a service to get started</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-6 mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Service Provider?</h2>
            <p className="text-gray-600 mb-4">
              Manage your bookings and services as a provider
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/provider/bookings"
                className="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-shadow"
              >
                View Provider Dashboard
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl p-8 md:p-12 text-white text-center shadow-2xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Need Help?</h2>
            <p className="text-lg mb-6 opacity-90">
              Our customer support team is available 24/7 to assist you
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow"
            >
              Contact Support
            </motion.button>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}