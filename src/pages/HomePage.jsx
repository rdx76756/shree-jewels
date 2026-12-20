import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  RefreshCw,
  Award,
  MessageCircle,
  ArrowRight,
  Star,
  Quote,
  MapPin,
  Calendar,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, TESTIMONIALS } from '../data/jewelleryData';
import ProductCard from '../components/ProductCard';
import AnimatedCounter from '../components/AnimatedCounter';
import PremiumSlider from '../components/PremiumSlider';

const HERO_SLIDES = [
  {
    id: 'h1',
    alt: 'Shree Jewels — Timeless Jewellery Collection',
    image: '/images/hero-home.jpg',
    to: '/shop',
  },
  {
    id: 'h2',
    alt: 'Shree Jewels — Bridal Jewellery Collection',
    image: '/images/hero-bridal.jpg',
    to: '/bridal',
  },
  {
    id: 'h3',
    alt: 'Shree Jewels — Diamond & Gold Necklaces',
    image: '/images/hero-necklaces.jpg',
    to: '/necklaces',
  },
  {
    id: 'h4',
    alt: 'Shree Jewels — Flagship Showroom',
    image: '/images/hero-showroom.jpg',
    to: '/showroom',
  },
];

const FEATURED_COLLECTIONS = [
  {
    title: 'Bridal Trousseau',
    subtitle: 'Kundan, Polki & 22K Gold Haars',
    image: '/images/hero-bridal.jpg',
    to: '/bridal',
  },
  {
    title: 'Heritage Necklaces',
    subtitle: 'Temple, Antique & Ruby Designs',
    image: '/images/hero-necklaces.jpg',
    to: '/necklaces',
  },
  {
    title: 'Everyday Diamonds',
    subtitle: 'IGI Certified Solitaires & Mangalsutras',
    image: '/images/prod-diamond-pendant.jpg',
    to: '/shop?category=Pendants',
  },
];

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'BIS 916 Hallmarked',
    desc: 'Certified gold purity on every ornament',
  },
  {
    icon: Award,
    title: 'IGI & GIA Certified',
    desc: 'Verified natural diamonds with grading reports',
  },
  {
    icon: RefreshCw,
    title: '100% Gold Exchange',
    desc: 'Transparent lifetime exchange value',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp Concierge',
    desc: 'Direct showroom assistance & enquiries',
  },
];

export default function HomePage() {
  const { products } = useStore();
  const [activeTab, setActiveTab] = useState('bestsellers');

  const featuredGroup1 = products.filter((p) => p.featured).slice(0, 4);
  const featuredGroup2 = products.slice(4, 8);
  const featuredSlides = [featuredGroup1, featuredGroup2].filter(
    (g) => g.length > 0
  );

  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.newArrival).slice(0, 4);
  const showcaseList = activeTab === 'bestsellers' ? bestSellers : newArrivals;

  return (
    <div className="bg-[#FFFFFF] text-[#292724]">
      {/* 1. FULL-WIDTH IMAGE-ONLY CAMPAIGN SLIDER */}
      <section className="relative w-full bg-[#FFFCF5] border-b border-[#E8D5A5]/60">
        <PremiumSlider
          slides={HERO_SLIDES}
          autoPlay
          interval={4000}
          pauseOnHover={false}
          showProgress
          darkControls={false}
          aspectClass="h-[360px] sm:h-[480px] lg:h-[600px]"
          renderSlide={(slide) => (
            <Link
              to={slide.to}
              className="block h-[360px] sm:h-[480px] lg:h-[600px] w-full overflow-hidden"
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className="h-full w-full object-cover object-center"
              />
            </Link>
          )}
        />
      </section>

      {/* 2. TRUST & PURITY STRIP */}
      <section className="border-b border-[#E8D5A5]/50 bg-[#FFFFFF]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-7 sm:grid-cols-2 lg:grid-cols-4 sm:px-6">
          {TRUST_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E8D5A5] bg-[#FFFCF5] text-[#D4B56A]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-[#292724]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#6B6660]">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-center text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4B56A]">
            Categories
          </p>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#292724]">
            Shop by Category
          </h2>
          <div className="mt-3 h-0.5 w-16 bg-[#E8D5A5]" />
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.03 }}
            >
              <Link
                to={
                  cat.id === 'necklaces'
                    ? '/necklaces'
                    : cat.id === 'bridal'
                    ? '/bridal'
                    : `/shop?category=${encodeURIComponent(cat.name)}`
                }
                className="group flex flex-col items-center text-center"
              >
                <div className="relative h-24 w-24 overflow-hidden rounded-full border border-[#E8D5A5] bg-[#F5F5F3] p-1 transition-all duration-300 group-hover:border-[#D4B56A] group-hover:shadow-md">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full rounded-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <span className="mt-2.5 text-xs font-semibold tracking-wide text-[#292724] group-hover:text-[#B08D42]">
                  {cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. FEATURED COLLECTIONS (EDITORIAL 3-CARD) */}
      <section className="bg-[#F5F5F3] py-16 border-y border-[#E8D5A5]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-center text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4B56A]">
              Curated Edits
            </p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#292724]">
              Featured Collections
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {FEATURED_COLLECTIONS.map((col) => (
              <Link
                key={col.title}
                to={col.to}
                className="group overflow-hidden rounded-2xl border border-[#E8D5A5]/80 bg-[#FFFFFF] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#D4B56A]"
              >
                <div className="aspect-[16/11] overflow-hidden bg-[#FFFCF5]">
                  <img
                    src={col.image}
                    alt={col.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between p-5">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#292724]">
                      {col.title}
                    </h3>
                    <p className="text-xs text-[#6B6660] mt-0.5">{col.subtitle}</p>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8D5A5] bg-[#FFFCF5] text-[#292724] group-hover:bg-[#292724] group-hover:text-white transition-colors">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED JEWELLERY SLIDER */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4B56A]">
              Signature Pieces
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#292724]">
              Featured Jewellery
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#292724] hover:text-[#B08D42]"
          >
            <span>Shop All</span>
            <ArrowRight className="h-4 w-4 text-[#D4B56A]" />
          </Link>
        </div>

        <PremiumSlider
          slides={featuredSlides}
          autoPlay
          interval={5000}
          darkControls={false}
          aspectClass="pb-10"
          renderSlide={(group) => (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 px-1">
              {group.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          )}
        />
      </section>

      {/* 6. BRIDAL JEWELLERY SPLIT CAMPAIGN */}
      <section className="bg-[#FFFCF5] py-16 border-y border-[#E8D5A5]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid overflow-hidden rounded-2xl border border-[#E8D5A5] bg-white lg:grid-cols-2 items-center shadow-xs">
            <div className="p-8 sm:p-12 lg:p-14">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4B56A]">
                Wedding Jewellery
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-bold leading-tight text-[#292724]">
                Bridal Jewellery{' '}
                <span className="italic text-[#B08D42] font-normal">
                  For Your Special Day
                </span>
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#6B6660]">
                Explore handcrafted Kundan chokers, Polki sets, and 22K gold
                bridal haars designed for Indian weddings.
              </p>
              <div className="mt-7 flex flex-wrap gap-3.5">
                <Link
                  to="/bridal"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#292724] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#FFFFFF] hover:bg-[#3d3a36]"
                >
                  <span>View Collection</span>
                  <ArrowRight className="h-4 w-4 text-[#E8D5A5]" />
                </Link>
                <Link
                  to="/appointment"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E8D5A5] bg-[#FFFCF5] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#292724] hover:bg-[#E8D5A5]/35"
                >
                  Book Consultation
                </Link>
              </div>
            </div>

            <div className="relative h-72 sm:h-96 lg:h-full min-h-[360px] bg-[#F5F5F3]">
              <img
                src="/images/hero-bridal.jpg"
                alt="Bridal Jewellery Collection"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. BEST SELLERS & NEW ARRIVALS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-center text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4B56A]">
            Customer Favourites
          </p>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#292724]">
            Best Sellers &amp; New Arrivals
          </h2>

          <div className="mt-6 inline-flex rounded-full border border-[#E8D5A5] bg-[#FFFCF5] p-1">
            <button
              onClick={() => setActiveTab('bestsellers')}
              className={`rounded-full px-6 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'bestsellers'
                  ? 'bg-[#292724] text-[#FFFFFF]'
                  : 'text-[#6B6660] hover:text-[#292724]'
              }`}
            >
              Best Sellers
            </button>
            <button
              onClick={() => setActiveTab('newarrivals')}
              className={`rounded-full px-6 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'newarrivals'
                  ? 'bg-[#292724] text-[#FFFFFF]'
                  : 'text-[#6B6660] hover:text-[#292724]'
              }`}
            >
              New Arrivals
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {showcaseList.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </section>

      {/* 8. BRAND STORY & STORE EXPERIENCE */}
      <section className="bg-[#F5F5F3] py-16 border-y border-[#E8D5A5]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid gap-8 lg:grid-cols-2">
          {/* Brand Story Card */}
          <div className="overflow-hidden rounded-2xl border border-[#E8D5A5] bg-white shadow-xs">
            <div className="aspect-[16/9] overflow-hidden bg-[#FFFCF5]">
              <img
                src="/images/about-craftsmanship.jpg"
                alt="Shree Jewels Craftsmanship"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4B56A]">
                Brand Story
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#292724]">
                Four Decades of Trusted Craft
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B6660]">
                Every gold and diamond piece is hallmarked for purity and finished by
                skilled artisans in Kolkata.
              </p>
              <Link
                to="/about"
                className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#292724] hover:text-[#B08D42]"
              >
                <span>Read Our Story</span>
                <ArrowRight className="h-4 w-4 text-[#D4B56A]" />
              </Link>
            </div>
          </div>

          {/* Store Experience Card */}
          <div className="overflow-hidden rounded-2xl border border-[#E8D5A5] bg-white shadow-xs">
            <div className="aspect-[16/9] overflow-hidden bg-[#FFFCF5]">
              <img
                src="/images/hero-showroom.jpg"
                alt="Shree Jewels Kolkata Showroom"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4B56A]">
                Showroom Experience
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#292724]">
                Visit Our Kolkata Showroom
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B6660]">
                View our bridal and diamond collections in person at 123 Jewellery Market,
                Kolkata.
              </p>
              <div className="mt-5 flex flex-wrap gap-4">
                <Link
                  to="/showroom"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#292724] hover:text-[#B08D42]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#D4B56A]" />
                  <span>Explore Showroom</span>
                </Link>
                <Link
                  to="/appointment"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#292724] hover:text-[#B08D42]"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#D4B56A]" />
                  <span>Book Appointment</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. HERITAGE NUMBERS */}
      <section className="bg-[#FFFCF5] py-12 border-b border-[#E8D5A5]/60">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 text-center md:grid-cols-4 sm:px-6">
          <div>
            <p className="font-serif text-3xl sm:text-4xl font-bold text-[#292724]">
              <AnimatedCounter value={45} suffix="+" />
            </p>
            <p className="mt-1 text-xs uppercase tracking-widest text-[#6B6660]">
              Years of Trust
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl sm:text-4xl font-bold text-[#292724]">
              <AnimatedCounter value={25000} suffix="+" />
            </p>
            <p className="mt-1 text-xs uppercase tracking-widest text-[#6B6660]">
              Happy Customers
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl sm:text-4xl font-bold text-[#292724]">
              <AnimatedCounter value={100} suffix="%" />
            </p>
            <p className="mt-1 text-xs uppercase tracking-widest text-[#6B6660]">
              BIS Hallmarked Gold
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl sm:text-4xl font-bold text-[#292724]">
              <AnimatedCounter value={120} suffix="+" />
            </p>
            <p className="mt-1 text-xs uppercase tracking-widest text-[#6B6660]">
              Skilled Artisans
            </p>
          </div>
        </div>
      </section>

      {/* 10. TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-center text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4B56A]">
            Customer Reviews
          </p>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#292724]">
            What Our Customers Say
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E8D5A5] bg-[#FFFCF5] p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Quote className="h-6 w-6 text-[#D4B56A]" />
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-[#D4B56A] text-[#D4B56A]"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-[#292724] italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 border-t border-[#E8D5A5]/50 pt-4">
                <p className="font-serif text-lg font-bold text-[#292724]">{t.name}</p>
                <p className="text-xs text-[#6B6660]">
                  {t.location} &bull; {t.piece}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
