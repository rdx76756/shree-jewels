import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, products } = useStore();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.style.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query, products]);

  const handleSelect = (id) => {
    setIsSearchOpen(false);
    setQuery('');
    navigate(`/product/${id}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-[75] flex items-start justify-center pt-20 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E8D5A5] bg-[#FFFFFF] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#E8D5A5]/60 bg-[#FFFCF5] px-5 py-4">
              <Search className="h-5 w-5 text-[#D4B56A]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search gold necklaces, bridal kundan, diamond rings..."
                className="flex-1 bg-transparent text-sm text-[#292724] placeholder-[#6E6262] focus:outline-none"
              />
              <button
                onClick={() => setIsSearchOpen(false)}
                className="rounded-lg p-1 text-[#6B6660] hover:bg-[#FFFCF5] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-4 space-y-2">
              <p className="px-2 text-[11px] font-semibold uppercase tracking-widest text-[#6B6660]">
                {query ? `Matching Creations (${results.length})` : 'Popular Creations'}
              </p>

              {results.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#6B6660]">
                  No jewellery matched &ldquo;{query}&rdquo;. Try &ldquo;Kundan&rdquo;, &ldquo;Diamond&rdquo;, or &ldquo;Jhumka&rdquo;.
                </p>
              ) : (
                results.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item.id)}
                    className="flex w-full items-center gap-4 rounded-xl p-2.5 text-left transition-colors hover:bg-[#FFFCF5] cursor-pointer"
                  >
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="h-14 w-14 rounded-lg object-cover border border-[#E8D5A5]/25"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-base font-semibold text-[#292724] truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs text-[#6B6660]">
                        {item.category} &bull; {item.material}
                      </p>
                    </div>
                    <span className="font-semibold text-sm text-[#292724]">
                      {formatINR(item.price)}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#B08D42]" />
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
