import { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { formatINR } from '../utils/formatters';

const CATEGORY_OPTIONS = [
  'All',
  'Necklaces',
  'Earrings',
  'Bangles',
  'Rings',
  'Pendants',
  'Mangalsutra',
  'Anklets',
  'Bridal Sets',
];

const MATERIAL_OPTIONS = [
  'All',
  '22K Gold',
  '18K Gold & Diamond',
  'Kundan & Polki',
  'Antique Gold',
];

const STYLE_OPTIONS = ['All', 'Traditional', 'Modern', 'Temple', 'Diamond', 'Gold'];

export default function ShopAllPage() {
  const { products } = useStore();
  const [searchParams] = useSearchParams();

  const initialCat = searchParams.get('category') || 'All';
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedMaterial, setSelectedMaterial] = useState('All');
  const [selectedStyle, setSelectedStyle] = useState('All');
  const [maxPrice, setMaxPrice] = useState(200000);
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(8);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedMaterial !== 'All' && p.material !== selectedMaterial) return false;
      if (selectedStyle !== 'All' && p.style !== selectedStyle) return false;
      if (p.price > maxPrice) return false;
      return true;
    });

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === 'newest') list = [...list].sort((a, b) => (b.newArrival ? 1 : -1));
    return list;
  }, [products, selectedCategory, selectedMaterial, selectedStyle, maxPrice, sortBy]);

  const displayed = filtered.slice(0, visibleCount);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedMaterial('All');
    setSelectedStyle('All');
    setMaxPrice(200000);
    setSortBy('featured');
  };

  const FilterPanel = () => (
    <div className="space-y-7">
      <div>
        <h3 className="font-serif text-lg font-bold text-[#292724] mb-3">
          Shop By Category
        </h3>
        <div className="space-y-1.5">
          {CATEGORY_OPTIONS.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setVisibleCount(8);
              }}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#292724] font-semibold text-[#FFFFFF]'
                  : 'text-[#292724] hover:bg-[#FFFCF5]'
              }`}
            >
              <span>{cat}</span>
              <ChevronRight className="h-3.5 w-3.5 opacity-60" />
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-[#E8D5A5]/30 pt-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-serif text-lg font-bold text-[#292724]">Price Range</h3>
          <span className="text-xs font-semibold text-[#292724]">
            Up to {formatINR(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={20000}
          max={200000}
          step={5000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#D4B56A] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-[#6B6660] mt-1">
          <span>₹20,000</span>
          <span>₹2,00,000+</span>
        </div>
      </div>

      <div className="border-t border-[#E8D5A5]/30 pt-5">
        <h3 className="font-serif text-lg font-bold text-[#292724] mb-3">
          Jewellery Style
        </h3>
        <div className="flex flex-wrap gap-2">
          {STYLE_OPTIONS.map((style) => (
            <button
              key={style}
              onClick={() => setSelectedStyle(style)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                selectedStyle === style
                  ? 'border-[#D4B56A] bg-[#292724] text-[#FFFFFF]'
                  : 'border-[#E8D5A5]/50 bg-white text-[#292724] hover:border-[#D4B56A]'
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-[#E8D5A5]/30 pt-5">
        <h3 className="font-serif text-lg font-bold text-[#292724] mb-3">Material</h3>
        <div className="space-y-1.5">
          {MATERIAL_OPTIONS.map((mat) => (
            <button
              key={mat}
              onClick={() => setSelectedMaterial(mat)}
              className={`block w-full rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                selectedMaterial === mat
                  ? 'bg-[#E8D5A5]/25 font-semibold text-[#292724] border border-[#E8D5A5]'
                  : 'text-[#292724] hover:bg-[#FFFCF5]'
              }`}
            >
              {mat}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={resetFilters}
        className="w-full rounded-lg border border-[#D4B56A]/40 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#292724] hover:bg-[#FFFCF5] cursor-pointer"
      >
        Reset All Filters
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FFFCF5]">
      {/* Header Banner */}
      <section className="bg-[#FFFCF5] text-[#292724] py-12 border-b border-[#E8D5A5]/40">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#B08D42]">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span>Shop All Jewellery</span>
          </div>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-bold">
            Shop All Jewellery
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#6B6660]">
            Browse certified 22K gold, Kundan, temple, and diamond jewellery.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-68 shrink-0">
            <div className="sticky top-28 rounded-2xl border border-[#E8D5A5]/35 bg-white p-6 shadow-xs">
              <FilterPanel />
            </div>
          </aside>

          {/* Main Grid Area */}
          <div className="flex-1">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E8D5A5]/30 bg-white px-4 py-3 shadow-xs">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="inline-flex lg:hidden items-center gap-2 rounded-lg border border-[#D4B56A] px-3 py-1.5 text-xs font-semibold text-[#292724]"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Filters
                </button>
                <p className="text-sm text-[#6B6660]">
                  Showing <span className="font-bold text-[#292724]">{displayed.length}</span>{' '}
                  of <span className="font-bold text-[#292724]">{filtered.length}</span>{' '}
                  creations
                </p>
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="shop-sort" className="text-xs font-medium text-[#6B6660]">
                  Sort by:
                </label>
                <select
                  id="shop-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5] px-3 py-1.5 text-xs font-semibold text-[#292724] focus:border-[#D4B56A] focus:outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="rating">Popularity &amp; Rating</option>
                  <option value="newest">Newest Arrivals</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {displayed.length === 0 ? (
              <div className="rounded-2xl border border-[#E8D5A5]/30 bg-white p-12 text-center">
                <h3 className="font-serif text-2xl font-bold text-[#292724]">
                  No Jewellery Matches Your Filters
                </h3>
                <p className="mt-2 text-sm text-[#6B6660]">
                  Try expanding your price range or resetting the category filter.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-5 rounded-lg bg-[#292724] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#FFFFFF] cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {displayed.map((product, idx) => (
                    <ProductCard key={product.id} product={product} index={idx} />
                  ))}
                </div>

                {visibleCount < filtered.length && (
                  <div className="mt-10 text-center">
                    <button
                      onClick={() => setVisibleCount((c) => c + 6)}
                      className="rounded-lg border border-[#D4B56A] bg-white px-8 py-3 text-xs font-bold uppercase tracking-widest text-[#292724] transition-colors hover:bg-[#292724] hover:text-[#FFFFFF] cursor-pointer"
                    >
                      Load More Creations ({filtered.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-black/50"
          />
          <div className="relative z-10 h-full w-80 max-w-[85vw] overflow-y-auto bg-[#FFFCF5] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E8D5A5]/30 pb-4 mb-5">
              <h2 className="font-serif text-xl font-bold text-[#292724]">Filters</h2>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="rounded-lg p-1 text-[#292724]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <FilterPanel />
          </div>
        </div>
      )}
    </div>
  );
}
