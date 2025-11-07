import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Droplets, User, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAuthUser } from '../utils/authLocal';

interface NavbarProps {
  isAuthenticated?: boolean;
}

export default function Navbar({ isAuthenticated }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userName, setUserName] = useState('Guest');
  const [userImage, setUserImage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const user = getAuthUser();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      const user = localStorage.getItem('quickwash_user');
      if (user) {
        const userData = JSON.parse(user);
        setUserName(userData.name || 'Guest');
        setUserImage(userData.profileImage || '');
      }
    }
  }, [isAuthenticated, location]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`bg-white shadow-md fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2' : 'py-0'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center transition-all duration-300 ${
          scrolled ? 'h-14' : 'h-16'
        }`}>
          <NavLink
            to={isAuthenticated ? '/dashboard' : '/'}
            className="flex items-center space-x-2"
          >
            <motion.div
              animate={{ scale: scrolled ? 0.9 : 1 }}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 p-2 rounded-lg"
            >
              <Droplets className={`transition-all duration-300 ${scrolled ? 'h-5 w-5' : 'h-6 w-6'} text-white`} />
            </motion.div>
            <motion.span
              animate={{ fontSize: scrolled ? '1.25rem' : '1.5rem' }}
              className="font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent"
            >
              QuickWash
            </motion.span>
          </NavLink>

          <div className="hidden md:flex items-center space-x-8">
            {isAuthenticated ? (
              <>
                {user?.role === 'customer' && (
                  <>
                    <NavLink
                      to="/dashboard"
                      className={({ isActive }) =>
                        `text-gray-700 hover:text-blue-600 transition-colors relative ${
                          isActive ? 'text-blue-600 font-semibold' : ''
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          Services
                          {isActive && (
                            <motion.div
                              layoutId="navbar-indicator"
                              className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-cyan-500"
                            />
                          )}
                        </>
                      )}
                    </NavLink>
                    <NavLink
                      to="/my-bookings"
                      className={({ isActive }) =>
                        `text-gray-700 hover:text-blue-600 transition-colors relative ${
                          isActive ? 'text-blue-600 font-semibold' : ''
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          My Bookings
                          {isActive && (
                            <motion.div
                              layoutId="navbar-indicator"
                              className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-cyan-500"
                            />
                          )}
                        </>
                      )}
                    </NavLink>
                  </>
                )}
                {user?.role === 'provider' && (
                  <NavLink
                    to="/provider/bookings"
                    className={({ isActive }) =>
                      `text-gray-700 hover:text-blue-600 transition-colors relative ${
                        isActive ? 'text-blue-600 font-semibold' : ''
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        Provider Bookings
                        {isActive && (
                          <motion.div
                            layoutId="navbar-indicator"
                            className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-cyan-500"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                )}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/profile')}
                  className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all"
                >
                  {userImage ? (
                    <img src={userImage} alt={userName} className="w-6 h-6 rounded-full" />
                  ) : (
                    <User className="h-5 w-5" />
                  )}
                  <span>{userName.split(' ')[0]}</span>
                </motion.button>
              </>
            ) : (
              <NavLink
                to="/auth"
                className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all"
              >
                Get Started
              </NavLink>
            )}
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-3">
              {isAuthenticated ? (
                <>
                  {user?.role === 'customer' && (
                    <>
                      <NavLink
                        to="/dashboard"
                        className={({ isActive }) =>
                          `block text-gray-700 hover:text-blue-600 ${isActive ? 'text-blue-600 font-semibold' : ''}`
                        }
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Services
                      </NavLink>
                      <NavLink
                        to="/my-bookings"
                        className={({ isActive }) =>
                          `block text-gray-700 hover:text-blue-600 ${isActive ? 'text-blue-600 font-semibold' : ''}`
                        }
                        onClick={() => setIsMenuOpen(false)}
                      >
                        My Bookings
                      </NavLink>
                    </>
                  )}
                  {user?.role === 'provider' && (
                    <NavLink
                      to="/provider/bookings"
                      className={({ isActive }) =>
                        `block text-gray-700 hover:text-blue-600 ${isActive ? 'text-blue-600 font-semibold' : ''}`
                      }
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Provider Bookings
                    </NavLink>
                  )}
                  <NavLink
                    to="/profile"
                    className={({ isActive }) =>
                      `block text-gray-700 hover:text-blue-600 ${isActive ? 'text-blue-600 font-semibold' : ''}`
                    }
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Profile
                  </NavLink>
                </>
              ) : (
                <NavLink
                  to="/auth"
                  className="block bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2 rounded-lg text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Get Started
                </NavLink>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
