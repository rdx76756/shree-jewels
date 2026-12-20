import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import { NECKLACE_STYLES } from '../data/jewelleryData';
import ProductCard from '../components/ProductCard';
import PremiumSlider from '../components/PremiumSlider';

const NECKLACE_SLIDES = [
  {
    title: 'Necklaces Collection',
    desc: 'Browse 22K gold bridal haars, temple necklaces, and certified diamond pendants.',
    image: '/images/hero-necklaces.jpg',
  },
  {
    title: 'Temple & Kundan Necklaces',
    desc: 'Crafted in 22K BIS hallmarked gold and uncut Polki.',
    image: '/images/hero-home.jpg',
  },
];

export default function NecklaceCollectionPage() {
  const { products } = useStore();
  const [selectedStyle, setSelectedStyle] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  const necklaces = useMemo(() => {
    let list = products.filter(
      (p) =>
        p.category === 'Necklaces' ||
        p.category === 'Bridal Sets' ||
        p.category === 'Pendants'
    );

    if (selectedStyle !== 'All') {
      list = list.filter((p) => p.style === selectedStyle);
    }

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, selectedStyle, sortBy]);

  return (
    <div className="min-h-screen bg-[#FFFCF5]">
      {/* Hero Banner Slider */}
      <section className="relative bg-[#FFFCF5] text-[#292724]">
        <PremiumSlider
          slides={NECKLACE_SLIDES}
          autoPlay
          interval={4800}
          aspectClass="min-h-[340px]"
          renderSlide={(slide) => (
            <div className="relative min-h-[340px] w-full">
              <div className="absolute inset-0">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="h-full w-full object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#FFFCF5] via-[#FFFCF5]/85 to-transparent" />
              </div>

              <div className="relative mx-auto flex min-h-[340px] max-w-7xl items-center px-12 py-16 sm:px-16">
                <div className="max-w-xl">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B08D42]">
                    <Link to="/" className="hover:underline">
                      Home
                    </Link>
                    <span>/</span>
                    <span>Necklaces Collection</span>
                  </div>
                  <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-bold">
                    {slide.title}
                  </h1>
                  <p className="mt-3 text-base text-[#292724]/85">{slide.desc}</p>
                </div>
              </div>
            </div>
          )}
        />
      </section>

      {/* Shop by Style */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center text-center mb-8">
          <h2 className="font-serif text-3xl font-bold text-[#292724]">
            Shop by Style
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {NECKLACE_STYLES.map((style) => {
            const active = selectedStyle === style.id;
            return (
              <motion.button
                key={style.id}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedStyle(style.id)}
                className={`group flex flex-col items-center rounded-2xl border p-3 transition-all cursor-pointer ${
                  active
                    ? 'border-[#D4B56A] bg-[#292724] text-[#FFFFFF] shadow-md'
                    : 'border-[#E8D5A5]/35 bg-white text-[#292724] hover:border-[#D4B56A]'
                }`}
              >
                <div className="h-20 w-20 overflow-hidden rounded-full border-2 border-[#E8D5A5]/50 bg-[#FFFCF5]">
                  <img
                    src={style.image}
                    alt={style.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <span className="mt-2.5 text-xs font-semibold uppercase tracking-wider">
                  {style.name}
                </span>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Necklaces Grid */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#E8D5A5]/30 pb-4">
          <h2 className="font-serif text-2xl font-bold text-[#292724]">
            {selectedStyle === 'All' ? 'Our Necklaces' : `${selectedStyle} Necklaces`} (
            {necklaces.length})
          </h2>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort necklaces"
            className="rounded-lg border border-[#E8D5A5]/50 bg-white px-3.5 py-2 text-xs font-semibold text-[#292724] focus:border-[#D4B56A] focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="rating">Sort: Highest Rated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {necklaces.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </section>
    </div>
  );
}
