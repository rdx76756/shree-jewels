import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import PremiumSlider from '../components/PremiumSlider';

const BRIDAL_SLIDES = [
  {
    badge: 'Bridal Collection',
    title: 'Bridal Collection',
    sub: 'For Your Special Day',
    desc: 'Kundan, Polki, and 22K gold bridal sets crafted for Indian weddings.',
    image: '/images/hero-bridal.jpg',
  },
  {
    badge: 'Bridal Sets',
    title: 'Wedding Jewellery',
    sub: 'Certified Craftsmanship',
    desc: 'Explore bridal chokers and necklaces. Enquire on WhatsApp for pricing and availability.',
    image: '/images/hero-home.jpg',
  },
];

const BRIDAL_TABS = ['All Bridal', 'Bridal Sets', 'Necklaces', 'Earrings', 'Bangles', 'Anklets'];

export default function BridalCollectionPage() {
  const { products } = useStore();
  const [selectedTab, setSelectedTab] = useState('All Bridal');

  const bridalProducts = useMemo(() => {
    const base = products.filter((p) => p.bridal);
    if (selectedTab === 'All Bridal') return base;
    return base.filter((p) => p.category === selectedTab);
  }, [products, selectedTab]);

  return (
    <div className="min-h-screen bg-[#FFFCF5]">
      {/* Full-Width Bridal Hero Slider */}
      <section className="relative bg-[#FFFCF5] text-[#292724]">
        <PremiumSlider
          slides={BRIDAL_SLIDES}
          autoPlay
          interval={4800}
          aspectClass="min-h-[460px]"
          renderSlide={(slide) => (
            <div className="relative min-h-[460px] w-full">
              <div className="absolute inset-0">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="h-full w-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#FFFCF5] via-[#FFFCF5]/85 to-transparent" />
              </div>

              <div className="relative mx-auto flex min-h-[460px] max-w-7xl items-center px-12 py-20 sm:px-16">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55 }}
                  className="max-w-xl"
                >
                  <h1 className="font-serif text-4xl sm:text-6xl font-bold leading-tight">
                    {slide.title}
                    <span className="block text-2xl sm:text-3xl font-normal italic text-[#B08D42] mt-1">
                      {slide.sub}
                    </span>
                  </h1>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#292724]/85">
                    {slide.desc}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href="#bridal-vault"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#E8D5A5] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#292724] hover:bg-[#292724]"
                    >
                      <span>Explore Collection</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    <Link
                      to="/appointment"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#E8D5A5]/60 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#292724] hover:bg-[#E8D5A5]/70"
                    >
                      <Calendar className="h-4 w-4 text-[#B08D42]" />
                      <span>Book Trousseau Styling</span>
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          )}
        />
      </section>

      {/* Editorial Lookbook Strip */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { src: '/images/hero-bridal.jpg', title: 'Sangeet & Mehendi Polki' },
            { src: '/images/hero-home.jpg', title: 'Royal Muhurat 22K Gold' },
            { src: '/images/hero-necklaces.jpg', title: 'Reception Ruby & Diamond' },
            { src: '/images/prod-kundan-choker.jpg', title: 'Jadau Choker Heritage' },
          ].map((item) => (
            <div
              key={item.title}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[#E8D5A5]/35 shadow-sm"
            >
              <img
                src={item.src}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#FFFCF5]/85 via-transparent to-transparent" />
              <p className="absolute bottom-3 left-3 right-3 font-serif text-base font-semibold text-[#292724]">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bridal Vault Grid */}
      <section id="bridal-vault" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="flex flex-col items-center text-center mb-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#292724]">
            Our Bridal Jewellery
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#6B6660]">
            Filter by bridal category and add pieces to enquire on WhatsApp.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {BRIDAL_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedTab === tab
                    ? 'bg-[#292724] text-[#FFFFFF] shadow'
                    : 'border border-[#E8D5A5]/50 bg-white text-[#292724] hover:border-[#D4B56A]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bridalProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </section>

      {/* Promotional Bridal Lounge Banner */}
      <section className="bg-[#292724] py-14 text-[#FFFFFF] border-t border-[#E8D5A5]/40">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#B08D42]">
              Bespoke Bridal Service
            </p>
            <h3 className="mt-1 font-serif text-3xl font-bold">
              Customise Your Wedding Set With Master Karigars
            </h3>
            <p className="mt-2 text-sm text-[#6B6660]">
              Reserve our Private Bridal Lounge in Kolkata or enquire directly on WhatsApp.
            </p>
          </div>
          <Link
            to="/appointment"
            className="shrink-0 rounded-lg bg-[#E8D5A5] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-[#292724] hover:bg-[#292724]"
          >
            Book Appointment
          </Link>
        </div>
      </section>
    </div>
  );
}
