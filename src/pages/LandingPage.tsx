import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Shirt, Home, Car, CheckCircle, Clock, Shield } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { setAuthUser } from '../utils/authLocal.ts';

export default function LandingPage() {
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  const services = [
    {
      icon: Shirt,
      title: 'Laundry Services',
      description: 'Professional washing, ironing, and dry cleaning',
      color: 'from-blue-600 to-cyan-500',
    },
    {
      icon: Home,
      title: 'Housekeeping',
      description: 'Deep cleaning and regular maintenance',
      color: 'from-green-500 to-teal-500',
    },
    {
      icon: Car,
      title: 'Car Wash',
      description: 'Complete exterior and interior cleaning',
      color: 'from-yellow-400 to-orange-500',
    },
  ];

  const features = [
    {
      icon: CheckCircle,
      title: 'Quality Service',
      description: 'Professional and trained staff',
    },
    {
      icon: Clock,
      title: 'On-Time Delivery',
      description: 'Always on schedule, every time',
    },
    {
      icon: Shield,
      title: 'Safe & Secure',
      description: 'Your trust is our priority',
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar isAuthenticated={false} />

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <motion.div style={{ y }} className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/5591581/pexels-photo-5591581.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/20 via-white/10 to-yellow-50/20"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/85 to-cyan-900/85"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="mb-8"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Clean Clothes. Clean Home.
              <br />
              <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Clean Ride
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-200 mb-12"
          >
            Professional laundry, cleaning, and car wash services delivered right to your doorstep
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-4 mt-8"
          >
            <button
              onClick={() => {
                setAuthUser({ role: "customer" });
                navigate('/dashboard');
              }}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              Continue as Customer
            </button>
            <button
              onClick={() => {
                setAuthUser({ role: "provider" });
                navigate('/provider-dashboard');
              }}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              Continue as Service Provider
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 hover:bg-white/20 transition-all"
              >
                <div className={`bg-gradient-to-r ${service.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-gray-300">{service.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="text-white text-4xl">↓</div>
        </motion.div>
      </section>

      <section className="py-24 bg-gradient-to-b from-white to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose QuickWash?</h2>
            <p className="text-xl text-gray-600">Excellence in every service we provide</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-2xl p-8 shadow-xl text-center"
              >
                <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of satisfied customers enjoying hassle-free services
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
              <button
                onClick={() => {
                  setAuthUser({ role: "customer" });
                  navigate('/dashboard');
                }}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                Continue as Customer
              </button>
              <button
                onClick={() => {
                  setAuthUser({ role: "provider" });
                  navigate('/provider-dashboard');
                }}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                Continue as Service Provider
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
