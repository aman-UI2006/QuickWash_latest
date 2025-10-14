import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function FAB() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = () => {
    if (location.pathname === '/bookings') {
      navigate('/dashboard');
    } else {
      navigate('/bookings');
    }
  };

  const isOnBookingsPage = location.pathname === '/bookings';

  return (
    <motion.button
      onClick={handleClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-blue-600 to-cyan-500 text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <motion.div
        animate={{ rotate: isOnBookingsPage ? 0 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <Plus className="h-8 w-8" />
      </motion.div>

      <motion.div
        className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.2, 1] }}
        transition={{ delay: 0.5 }}
      >
        {JSON.parse(localStorage.getItem('quickwash_bookings') || '[]').filter((b: any) => b.status === 'pending').length}
      </motion.div>
    </motion.button>
  );
}
