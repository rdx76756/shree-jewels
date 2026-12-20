import { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import QuickViewModal from './components/QuickViewModal';
import SearchModal from './components/SearchModal';
import WhatsAppEnquiryModal from './components/WhatsAppEnquiryModal';
import Toast from './components/Toast';

import HomePage from './pages/HomePage';
import ShopAllPage from './pages/ShopAllPage';
import NecklaceCollectionPage from './pages/NecklaceCollectionPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import BridalCollectionPage from './pages/BridalCollectionPage';
import AboutUsPage from './pages/AboutUsPage';
import ShowroomPage from './pages/ShowroomPage';
import ContactUsPage from './pages/ContactUsPage';
import AppointmentPage from './pages/AppointmentPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import CustomerAccountPage from './pages/CustomerAccountPage';
import FaqPoliciesPage from './pages/FaqPoliciesPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function AppShell() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      {!isAdmin && <Navbar />}

      <div className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <HomePage />
                </PageTransition>
              }
            />
            <Route
              path="/shop"
              element={
                <PageTransition>
                  <ShopAllPage />
                </PageTransition>
              }
            />
            <Route
              path="/necklaces"
              element={
                <PageTransition>
                  <NecklaceCollectionPage />
                </PageTransition>
              }
            />
            <Route
              path="/product/:id"
              element={
                <PageTransition>
                  <ProductDetailsPage />
                </PageTransition>
              }
            />
            <Route
              path="/bridal"
              element={
                <PageTransition>
                  <BridalCollectionPage />
                </PageTransition>
              }
            />
            <Route
              path="/about"
              element={
                <PageTransition>
                  <AboutUsPage />
                </PageTransition>
              }
            />
            <Route
              path="/showroom"
              element={
                <PageTransition>
                  <ShowroomPage />
                </PageTransition>
              }
            />
            <Route
              path="/contact"
              element={
                <PageTransition>
                  <ContactUsPage />
                </PageTransition>
              }
            />
            <Route
              path="/appointment"
              element={
                <PageTransition>
                  <AppointmentPage />
                </PageTransition>
              }
            />
            <Route
              path="/cart"
              element={
                <PageTransition>
                  <CartPage />
                </PageTransition>
              }
            />
            <Route
              path="/checkout"
              element={
                <PageTransition>
                  <CheckoutPage />
                </PageTransition>
              }
            />
            <Route
              path="/account"
              element={
                <PageTransition>
                  <CustomerAccountPage />
                </PageTransition>
              }
            />
            <Route
              path="/faq"
              element={
                <PageTransition>
                  <FaqPoliciesPage />
                </PageTransition>
              }
            />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route
              path="*"
              element={
                <PageTransition>
                  <HomePage />
                </PageTransition>
              }
            />
          </Routes>
        </AnimatePresence>
      </div>

      {!isAdmin && <Footer />}
      <CartDrawer />
      <QuickViewModal />
      <SearchModal />
      <WhatsAppEnquiryModal />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <BrowserRouter>
          <LoadingScreen />
          <AppShell />
        </BrowserRouter>
      </StoreProvider>
    </MotionConfig>
  );
}
