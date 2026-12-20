import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Calendar,
  LayoutDashboard,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { LotusCrest } from './LoadingScreen';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop All' },
  { to: '/necklaces', label: 'Necklaces' },
  { to: '/bridal', label: 'Bridal' },
  { to: '/showroom', label: 'Showroom' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { cartCount, wishlist, setIsCartDrawerOpen, setIsSearchOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Announcement Bar */}
      <div className="bg-[#FFFCF5] text-[#292724] border-b border-[#E8D5A5]/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-[11px] sm:px-6">
          <p className="flex items-center gap-1.5 tracking-wide truncate">
            <Sparkles className="h-3 w-3 text-[#D4B56A] shrink-0" />
            <span>
              100% BIS Hallmarked Gold &bull; Enquire Directly on WhatsApp
            </span>
          </p>
          <div className="hidden md:flex items-center gap-5 shrink-0">
            <Link
              to="/appointment"
              className="flex items-center gap-1 text-[#292724] hover:text-[#B08D42] transition-colors"
            >
              <Calendar className="h-3 w-3 text-[#D4B56A]" />
              <span>Book Appointment</span>
            </Link>
            <Link
              to="/faq"
              className="hover:text-[#B08D42] transition-colors"
            >
              FAQ &amp; Policies
            </Link>
            <Link
              to="/admin"
              className="flex items-center gap-1 rounded border border-[#D4B56A]/70 bg-white px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#292724] hover:bg-[#FFFCF5] hover:border-[#D4B56A] transition-colors"
            >
              <LayoutDashboard className="h-3 w-3 text-[#D4B56A]" />
              <span>Admin Demo</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="border-b border-[#E8D5A5]/60 bg-[#FFFFFF]/95 backdrop-blur-md shadow-[0_2px_16px_rgba(52,49,45,0.04)]">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6">
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg text-[#292724] hover:bg-[#FFFCF5]"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <LotusCrest className="h-9 w-11 transition-transform duration-300 group-hover:scale-105" />
            <div className="leading-none">
              <span className="block font-serif text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#292724]">
                SHREE JEWELS
              </span>
              <span className="block text-[9px] uppercase tracking-[0.34em] text-[#D4B56A] mt-0.5">
                Timeless Elegance
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `luxury-link text-[13px] font-medium uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? 'active text-[#292724] font-semibold'
                      : 'text-[#292724]/80 hover:text-[#292724]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search jewellery"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#292724] transition-colors hover:bg-[#FFFCF5] cursor-pointer"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <button
              onClick={() => navigate('/account')}
              aria-label="Customer account"
              className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full text-[#292724] transition-colors hover:bg-[#FFFCF5] cursor-pointer"
            >
              <User className="h-[18px] w-[18px]" />
            </button>

            <button
              onClick={() => navigate('/account?tab=wishlist')}
              aria-label="Wishlist"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#292724] transition-colors hover:bg-[#FFFCF5] cursor-pointer"
            >
              <Heart className="h-[18px] w-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E8D5A5] px-1 text-[10px] font-bold text-[#292724]">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsCartDrawerOpen(true)}
              aria-label="Shopping cart"
              className="relative flex h-10 items-center gap-2 rounded-full bg-[#292724] px-3 sm:px-4 text-[#FFFFFF] transition-all hover:bg-[#292724] cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-[#E8D5A5]" />
              <span className="hidden sm:inline text-xs font-semibold tracking-wider uppercase">
                Bag
              </span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#E8D5A5] px-1 text-[11px] font-bold text-[#292724]">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/25 backdrop-blur-xs lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fixed inset-y-0 left-0 z-50 flex w-80 max-w-[85vw] flex-col bg-[#FFFFFF] shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-[#E8D5A5]/60 bg-[#FFFCF5] px-5 py-4 text-[#292724]">
                <div className="flex items-center gap-2">
                  <LotusCrest className="h-7 w-9" />
                  <span className="font-serif text-lg font-semibold tracking-widest text-[#292724]">
                    SHREE JEWELS
                  </span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg p-1.5 hover:bg-[#E8D5A5]/30"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6 space-y-1">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-lg px-4 py-3 text-sm font-medium uppercase tracking-wider transition-colors ${
                        isActive
                          ? 'bg-[#FFFCF5] border border-[#D4B56A] text-[#292724] font-semibold'
                          : 'text-[#292724] hover:bg-[#FFFCF5]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}

                <div className="my-4 border-t border-[#E8D5A5]/60 pt-4 space-y-1">
                  <Link
                    to="/appointment"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-4 py-3 text-sm font-medium text-[#292724] hover:bg-[#FFFCF5]"
                  >
                    <Calendar className="h-4 w-4 text-[#D4B56A]" />
                    Book Private Appointment
                  </Link>
                  <Link
                    to="/account"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-4 py-3 text-sm font-medium text-[#292724] hover:bg-[#FFFCF5]"
                  >
                    <User className="h-4 w-4 text-[#D4B56A]" />
                    My Account
                  </Link>
                  <Link
                    to="/faq"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-4 py-3 text-sm font-medium text-[#292724] hover:bg-[#FFFCF5]"
                  >
                    <Sparkles className="h-4 w-4 text-[#D4B56A]" />
                    FAQ &amp; Policies
                  </Link>
                  <Link
                    to="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg border border-[#E8D5A5] bg-[#FFFCF5] px-4 py-3 text-sm font-semibold text-[#292724]"
                  >
                    <LayoutDashboard className="h-4 w-4 text-[#D4B56A]" />
                    Admin Dashboard (Demo)
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
