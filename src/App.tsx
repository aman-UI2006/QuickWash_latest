import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
// ServiceBooking import removed as it's no longer used
import ServicesPage from './pages/ServicesPage';
import MyBookings from './pages/MyBookings';
import ProfilePage from './pages/ProfilePage';
import ProviderBookings from './pages/ProviderBookings';
import ProviderDashboard from './pages/ProviderDashboard';
import NotFound from './pages/NotFound';
import FAB from './components/FAB';
import RequireRole from './components/RequireRole';
import { BookingProvider } from './context/BookingContext.jsx';
import { seedDemoData } from './api/mockApi.js';

function AnimatedRoutes({ isAuthenticated, setIsAuthenticated }: { isAuthenticated: boolean; setIsAuthenticated: (value: boolean) => void }) {
  const location = useLocation();

  const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    return isAuthenticated ? <>{children}</> : <Navigate to="/auth" />;
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const pageTransition = {
    duration: 0.3,
  };

  return (
    <>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <motion.div
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
                transition={pageTransition}
              >
                <LandingPage />
              </motion.div>
            }
          />
          <Route
            path="/auth"
            element={
              <motion.div
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
                transition={pageTransition}
              >
                <AuthPage setIsAuthenticated={setIsAuthenticated} />
              </motion.div>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <RequireRole role="customer">
                  <motion.div
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <Dashboard />
                  </motion.div>
                </RequireRole>
              </ProtectedRoute>
            }
          />
          <Route
            path="/services/:type"
            element={
              <ProtectedRoute>
                <RequireRole role="customer">
                  <motion.div
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <ServicesPage />
                  </motion.div>
                </RequireRole>
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute>
                <RequireRole role="customer">
                  <motion.div
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <MyBookings />
                  </motion.div>
                </RequireRole>
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <motion.div
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  variants={pageVariants}
                  transition={pageTransition}
                >
                  <ProfilePage setIsAuthenticated={setIsAuthenticated} />
                </motion.div>
              </ProtectedRoute>
            }
          />
          <Route
            path="/provider/bookings"
            element={
              <ProtectedRoute>
                <RequireRole role="provider">
                  <motion.div
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <ProviderBookings />
                  </motion.div>
                </RequireRole>
              </ProtectedRoute>
            }
          />
          <Route
            path="/provider-dashboard"
            element={
              <ProtectedRoute>
                <RequireRole role="provider">
                  <motion.div
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <ProviderDashboard />
                  </motion.div>
                </RequireRole>
              </ProtectedRoute>
            }
          />
          <Route
            path="*"
            element={
              <motion.div
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
                transition={pageTransition}
              >
                <NotFound />
              </motion.div>
            }
          />
        </Routes>
      </AnimatePresence>
      {isAuthenticated && !['/auth', '/'].includes(location.pathname) && <FAB />}
    </>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('quickwash_user');
    setIsAuthenticated(!!user);
    
    // Seed demo data for QA in development mode only
    if (process.env.NODE_ENV === 'development') {
      // Check if bookings already exist
      const existingBookings = localStorage.getItem('quickwash_store_v1');
      if (!existingBookings || JSON.parse(existingBookings).bookings.length === 0) {
        seedDemoData({
          bookings: [
            { 
              id: "B1", 
              customerId: "cust_demo", 
              customerName:"Aman", 
              providerId:"prov_1", 
              providerName:"Sparkle Laundry", 
              serviceName:"Premium Wash", 
              scheduledAt:"2025-11-08T09:30:00Z", 
              price:299, 
              status:"pending", 
              address:"Pimpri" 
            },
            { 
              id: "B2", 
              customerId: "cust_demo2", 
              customerName:"Sneha", 
              providerId:"prov_2", 
              providerName:"WashMate", 
              serviceName:"Steam Wash", 
              scheduledAt:"2025-11-09T14:00:00Z", 
              price:399, 
              status:"confirmed", 
              address:"Nigdi" 
            }
          ]
        });
      }
    }
    
    // Set a default provider user for testing if none exists
    const existingAuthUser = localStorage.getItem('authUser');
    if (!existingAuthUser) {
      const providerUser = {
        userId: "prov_1",
        name: "Sparkle Laundry",
        role: "provider"
      };
      localStorage.setItem('authUser', JSON.stringify(providerUser));
    }
  }, []);

  return (
    <Router>
      <BookingProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#00C49A',
                secondary: '#fff',
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: '#ff4b4b',
                secondary: '#fff',
              },
            },
          }}
        />
        <AnimatedRoutes isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
      </BookingProvider>
    </Router>
  );
}

export default App;