import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, isInWishlist, setQuickViewProduct } = useStore();
  const wishlisted = isInWishlist(product.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-24px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-[#E8D5A5]/65 bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4B56A] hover:shadow-[0_14px_32px_-12px_rgba(41,39,36,0.12)]"
    >
      {/* Image Stage */}
      <div className="relative aspect-[4/4] overflow-hidden bg-[#F5F5F3]">
        <Link to={`/product/${product.id}`} className="block h-full w-full">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
          />
        </Link>

        {/* Minimal Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className="rounded-md bg-[#FFFFFF]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#292724] border border-[#E8D5A5]/80">
              {product.badge}
            </span>
          )}
          {product.discountPercent > 0 && (
            <span className="w-fit rounded-md bg-[#E8D5A5] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#292724]">
              {product.discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Floating Wishlist & Quick View */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => toggleWishlist(product.id, product.name)}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer ${
              wishlisted
                ? 'border-[#292724] bg-[#292724] text-[#FFFFFF]'
                : 'border-[#E8D5A5] bg-white/95 text-[#292724] hover:border-[#292724]'
            }`}
          >
            <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
          </motion.button>

          <button
            onClick={() => setQuickViewProduct(product)}
            aria-label="Quick view"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8D5A5] bg-white/95 text-[#292724] transition-all md:opacity-0 md:group-hover:opacity-100 hover:border-[#292724] cursor-pointer"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="mb-1.5 flex items-center justify-between text-[11px] uppercase tracking-wider text-[#6B6660]">
            <span>{product.category}</span>
            <span className="flex items-center gap-1 font-medium text-[#292724]">
              <Star className="h-3.5 w-3.5 fill-[#D4B56A] text-[#D4B56A]" />
              {product.rating}
            </span>
          </div>

          <Link to={`/product/${product.id}`}>
            <h3 className="font-serif text-lg font-semibold leading-snug text-[#292724] transition-colors group-hover:text-[#B08D42] line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <p className="mt-0.5 text-xs text-[#6B6660] line-clamp-1">{product.material}</p>
        </div>

        <div className="mt-3.5 pt-3 border-t border-[#F5F5F3]">
          <div className="mb-3 flex items-baseline gap-2">
            <span className="text-lg font-bold text-[#292724]">
              {formatINR(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-[#6B6660] line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => addToCart(product, 1)}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#292724] px-4 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#FFFFFF] transition-colors hover:bg-[#3d3a36] cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#E8D5A5]" />
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
