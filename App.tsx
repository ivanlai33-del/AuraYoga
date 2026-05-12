
import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/microsite/Home';
import About from './pages/microsite/About';
import Classes from './pages/microsite/Classes';
import Booking from './pages/microsite/Booking';
import Shop from './pages/microsite/Shop';
import ProductDetail from './pages/microsite/ProductDetail';
import Cart from './pages/microsite/Cart';
import Checkout from './pages/microsite/Checkout';
import Contact from './pages/microsite/Contact';
import MembershipPurchase from './pages/microsite/MembershipPurchase';
import Login from './pages/Login';
import Profile from './pages/Profile';
import TopUp from './pages/microsite/TopUp';
import TeacherPageDemo from './pages/microsite/TeacherPageDemo';
import AdminDashboard from './pages/AdminDashboard';
import AuthCallback from './pages/AuthCallback';
import PortalHome from './pages/portal/PortalHome';
import PortalBuilder from './pages/portal/PortalBuilder';
import AuraLauncher from './pages/portal/AuraLauncher';
import { CartProvider } from './CartContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { AuthProvider } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import Footer from './components/Footer';
import SilkBackground from './components/SilkBackground';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageProvider } from './contexts/LanguageContext';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Handle LINE OAuth callback from query string
const LineCallbackHandler = () => {
  const navigate = useNavigate();

  React.useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const code = searchParams.get('code');
    const state = searchParams.get('state');

    // If LINE callback parameters exist, redirect to auth/callback route
    if (code && state) {
      // Clear the query string and redirect to the callback route with hash params
      const newUrl = `${window.location.origin}${window.location.pathname}#/auth/callback?code=${code}&state=${state}`;
      window.location.replace(newUrl);
    }
  }, [navigate]);

  return null;
};

const AppContent: React.FC = () => {
  const location = useLocation();
  const isPortal = location.pathname.startsWith('/portal');
  const isTeacherPage = location.pathname.startsWith('/teacher');

  React.useEffect(() => {
    const params = new URLSearchParams(location.search);
    const refId = params.get('ref');
    if (refId) {
      localStorage.setItem('aura_ref_id', refId);
      console.log('Referral ID captured:', refId);
    }
  }, [location.search]);

  return (
    <>
      <ScrollToTop />
      <LineCallbackHandler />
      
      {/* Global Dynamic Visual Layer (Silk Sanctuary) */}
      <SilkBackground />

      <div className="relative z-10 flex flex-col min-h-screen font-sans text-primary-900">
        {!isPortal && !isTeacherPage && <Navigation />}
        <main className="flex-grow overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Routes location={location}>
                <Route path="/" element={<AuraLauncher />} />
                <Route path="/login" element={<Login />} />
                <Route path="/auth/callback" element={<AuthCallback />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/admin" element={<AdminDashboard />} />

                {/* Microsite (Teacher Template) Routes */}
                <Route path="/microsite" element={<Home />} />
                <Route path="/microsite/about" element={<About />} />
                <Route path="/microsite/classes" element={<Classes />} />
                <Route path="/microsite/booking/:sessionId" element={<Booking />} />
                <Route path="/microsite/membership/:planId" element={<MembershipPurchase />} />
                <Route path="/microsite/shop" element={<Shop />} />
                <Route path="/microsite/shop/:productId" element={<ProductDetail />} />
                <Route path="/microsite/cart" element={<Cart />} />
                <Route path="/microsite/checkout" element={<Checkout />} />
                <Route path="/microsite/topup" element={<TopUp />} />
                <Route path="/microsite/contact" element={<Contact />} />

                <Route path="/teacher/demo" element={<TeacherPageDemo />} />

                {/* Portal / Mother Site Routes */}
                <Route path="/portal" element={<PortalHome />} />
                <Route path="/portal/builder" element={<PortalBuilder />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>
        {!isPortal && !isTeacherPage && <Footer />}
      </div>
    </>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <NotificationProvider>
        <DataProvider>
          <AuthProvider>
            <CartProvider>
              <Router>
                <AppContent />
              </Router>
            </CartProvider>
          </AuthProvider>
        </DataProvider>
      </NotificationProvider>
    </LanguageProvider>
  );
};

export default App;
