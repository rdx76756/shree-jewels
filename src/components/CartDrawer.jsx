import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';

export default function CartDrawer() {
  const {
    cart,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
  } = useStore();
  const navigate = useNavigate();

  const goTo = (path) => {
    setIsCartDrawerOpen(false);
    navigate(path);
  };

  return (
    <AnimatePresence>
      {isCartDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-black/25 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-[#FFFFFF] shadow-2xl border-l border-[#E8D5A5]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E8D5A5]/60 bg-[#FFFCF5] px-6 py-4 text-[#292724]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#D4B56A]" />
                <h2 className="font-serif text-xl font-semibold tracking-wide">
                  Your Jewellery Bag
                </h2>
              </div>
              <button
                onClick={() => setIsCartDrawerOpen(false)}
                aria-label="Close cart drawer"
                className="rounded-lg p-1.5 hover:bg-[#E8D5A5]/30 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Enquiry Banner */}
            <div className="bg-[#FFFCF5] px-6 py-2.5 text-xs text-[#292724] border-b border-[#E8D5A5]/50 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#D4B56A] shrink-0" />
              <span>
                Select your favourite pieces and send a direct WhatsApp enquiry for availability &amp; pricing.
              </span>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFFCF5] border border-[#E8D5A5] text-[#D4B56A] mb-4">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#292724]">
                    Your Bag is Empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#6B6660]">
                    Explore our handcrafted 22K gold, diamond, and bridal collections.
                  </p>
                  <button
                    onClick={() => goTo('/shop')}
                    className="mt-6 rounded-lg border border-[#D4B56A] bg-[#FFFCF5] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#292724] hover:bg-[#E8D5A5]/45 cursor-pointer"
                  >
                    Explore Collection
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 rounded-xl border border-[#E8D5A5]/70 bg-[#FFFCF5]/60 p-3.5 shadow-xs"
                  >
                    <Link
                      to={`/product/${item.id}`}
                      onClick={() => setIsCartDrawerOpen(false)}
                      className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-white border border-[#E8D5A5]/50"
                    >
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-serif text-base font-semibold text-[#292724] leading-snug line-clamp-1">
                            {item.name}
                          </h4>
                          <p className="text-xs text-[#6B6660]">{item.material}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          aria-label="Remove item"
                          className="text-[#6B6660] hover:text-[#292724] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center rounded-lg border border-[#E8D5A5] bg-white">
                          <button
                            onClick={() => updateCartQuantity(item.id, -1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-[#292724] hover:text-[#B08D42] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.id, 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-[#292724] hover:text-[#B08D42] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="font-semibold text-sm text-[#292724]">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Totals */}
            {cart.length > 0 && (
              <div className="border-t border-[#E8D5A5]/60 bg-[#FFFCF5] px-6 py-5 space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#6B6660]">
                    <span>Selected Items</span>
                    <span className="font-medium text-[#292724]">
                      {cart.reduce((s, i) => s + i.quantity, 0)} pcs
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#E8D5A5]/50 pt-2 text-base font-bold text-[#292724]">
                    <span>Estimated Value</span>
                    <span>{formatINR(cartSubtotal)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    onClick={() => goTo('/cart')}
                    className="rounded-lg border border-[#E8D5A5] bg-white px-3 py-3 text-xs font-semibold uppercase tracking-wider text-[#292724] hover:bg-[#E8D5A5]/30 cursor-pointer"
                  >
                    View Bag
                  </button>
                  <button
                    onClick={() => goTo('/checkout')}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#292724] px-3 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#292724] cursor-pointer"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#E8D5A5]" />
                    <span>Enquire</span>
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
