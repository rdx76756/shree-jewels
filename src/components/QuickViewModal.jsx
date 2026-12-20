import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Heart, ShoppingBag, ShieldCheck, ArrowRight, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';

export default function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
    openEnquiryModal,
  } = useStore();
  const [qty, setQty] = useState(1);

  if (!quickViewProduct) return null;

  const wishlisted = isInWishlist(quickViewProduct.id);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 grid w-full max-w-3xl overflow-hidden rounded-2xl border border-[#E8D5A5] bg-[#FFFFFF] shadow-2xl md:grid-cols-2"
        >
          <button
            onClick={() => setQuickViewProduct(null)}
            aria-label="Close quick view"
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#E8D5A5] bg-white/95 text-[#292724] shadow hover:bg-[#FFFCF5] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="aspect-square bg-white">
            <img
              src={quickViewProduct.images[0]}
              alt={quickViewProduct.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D4B56A] font-semibold">
                <span>{quickViewProduct.category}</span>
                <span>&bull;</span>
                <span>{quickViewProduct.style}</span>
              </div>
              <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#292724]">
                {quickViewProduct.name}
              </h3>

              <div className="mt-2 flex items-center gap-2 text-xs text-[#6B6660]">
                <span className="flex items-center gap-1 font-semibold text-[#292724]">
                  <Star className="h-3.5 w-3.5 fill-[#D6AD60] text-[#B08D42]" />
                  {quickViewProduct.rating}
                </span>
                <span>({quickViewProduct.reviewsCount} Reviews)</span>
              </div>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-2xl font-bold text-[#292724]">
                  {formatINR(quickViewProduct.price)}
                </span>
                {quickViewProduct.originalPrice > quickViewProduct.price && (
                  <span className="text-sm text-[#6B6660] line-through">
                    {formatINR(quickViewProduct.originalPrice)}
                  </span>
                )}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#6B6660] line-clamp-3">
                {quickViewProduct.description}
              </p>

              <div className="mt-4 space-y-1.5 rounded-lg bg-[#FFFCF5]/70 p-3 text-xs text-[#292724]">
                <div className="flex justify-between">
                  <span className="text-[#6B6660]">Purity:</span>
                  <span className="font-medium">{quickViewProduct.purity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B6660]">Gross Weight:</span>
                  <span className="font-medium">{quickViewProduct.weight}</span>
                </div>
                <div className="flex items-center gap-1.5 pt-1 text-[#292724] font-medium">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#B08D42]" />
                  <span>{quickViewProduct.certification}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center rounded-lg border border-[#E8D5A5]/50 bg-white shrink-0">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-3.5 py-2 text-sm font-bold hover:text-[#292724] cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-3 text-sm font-semibold">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="px-3.5 py-2 text-sm font-bold hover:text-[#292724] cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => toggleWishlist(quickViewProduct.id, quickViewProduct.name)}
                  aria-label="Toggle wishlist"
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                    wishlisted
                      ? 'border-[#D4B56A] bg-[#E8D5A5]/70 text-white'
                      : 'border-[#E8D5A5]/50 bg-white text-[#292724] hover:border-[#D4B56A]'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    addToCart(quickViewProduct, qty);
                    setQuickViewProduct(null);
                  }}
                  className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#E8D5A5]/70 px-4 text-xs font-semibold uppercase tracking-wider text-[#292724] hover:bg-[#FFFCF5] cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4 shrink-0 text-[#B08D42]" />
                  <span>Add to Bag</span>
                </button>

                <button
                  onClick={() => {
                    const item = { ...quickViewProduct, quantity: qty };
                    setQuickViewProduct(null);
                    openEnquiryModal([item]);
                  }}
                  className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#E8D5A5] px-4 text-xs font-bold uppercase tracking-wider text-[#292724] hover:bg-[#D4B56A]/70 cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Enquire</span>
                </button>
              </div>

              <Link
                to={`/product/${quickViewProduct.id}`}
                onClick={() => setQuickViewProduct(null)}
                className="flex items-center justify-center gap-1.5 pt-1 text-xs font-semibold uppercase tracking-wider text-[#292724] hover:underline"
              >
                <span>View Full Product Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
