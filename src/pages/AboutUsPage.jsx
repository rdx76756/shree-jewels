import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Gem, HeartHandshake, ArrowRight } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';

const VALUES = [
  {
    icon: ShieldCheck,
    title: '100% Certified Jewellery',
    desc: 'Every gold ornament carries the government-mandated BIS 916 Hallmark & HUID, and every diamond is IGI or GIA certified.',
  },
  {
    icon: Gem,
    title: 'Exceptional Craftsmanship',
    desc: 'Over 120 master karigars from Kolkata, Jaipur, and Coimbatore hand-sculpt our Jadau, Nakshi, and filigree masterpieces.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer First Approach',
    desc: 'Transparent weight-based pricing, zero hidden making surprises, and lifetime complimentary ultrasonic cleaning.',
  },
  {
    icon: Award,
    title: 'Heirloom Legacy',
    desc: 'For over four decades, families have entrusted Shree Jewels with their most sacred milestones and bridal trousseaus.',
  },
];

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-[#FFFCF5]">
      {/* Hero */}
      <section className="bg-[#FFFCF5] text-[#292724] py-16 border-b border-[#E8D5A5]/40">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#B08D42]">
            Maison Shree Jewels
          </span>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-bold">
            Our Story
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-base italic text-[#6B6660]">
            Tradition. Trust. Timeless Elegance.
          </p>
        </div>
      </section>

      {/* Brand Story Split */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-2xl border border-[#E8D5A5]/40 shadow-lg"
          >
            <img
              src="/images/about-craftsmanship.jpg"
              alt="Master Indian goldsmith crafting 22k gold necklace"
              className="h-full w-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4B56A]">
              Since 1979
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#292724]">
              About Shree Jewels
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#292724]/90">
              Shree Jewels has been a trusted name for pure gold and certified diamond
              jewellery for over four decades. Based in Kolkata, we craft traditional
              Kundan, temple, and modern diamond designs.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#292724]/90">
              Every piece is inspected for purity and finished by experienced artisans
              to ensure lasting quality.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-lg bg-[#292724] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#FFFFFF] hover:bg-[#FFFCF5]"
              >
                <span>Explore Collections</span>
                <ArrowRight className="h-4 w-4 text-[#B08D42]" />
              </Link>
              <Link
                to="/showroom"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D4B56A] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#292724] hover:bg-[#FFFCF5]"
              >
                Visit Flagship Showroom
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Shree Jewels */}
      <section className="bg-[#FFFCF5]/60 py-16 border-y border-[#E8D5A5]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4B56A]">
              Our Pillars
            </span>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#292724]">
              Why Choose Shree Jewels
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="rounded-2xl border border-[#E8D5A5]/35 bg-white p-6 shadow-xs"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8D5A5]/70 text-[#B08D42] mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#292724]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B6660]">
                    {val.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Heritage Numbers */}
      <section className="bg-[#FFFCF5] text-[#292724] py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 text-center md:grid-cols-4">
          <div>
            <p className="font-serif text-4xl font-bold text-[#B08D42]">
              <AnimatedCounter value={45} suffix="+" />
            </p>
            <p className="mt-1 text-xs uppercase tracking-widest text-[#6B6660]">
              Years of Trust
            </p>
          </div>
          <div>
            <p className="font-serif text-4xl font-bold text-[#B08D42]">
              <AnimatedCounter value={100} suffix="%" />
            </p>
            <p className="mt-1 text-xs uppercase tracking-widest text-[#6B6660]">
              BIS 916 Hallmarked
            </p>
          </div>
          <div>
            <p className="font-serif text-4xl font-bold text-[#B08D42]">
              <AnimatedCounter value={500} suffix="+" />
            </p>
            <p className="mt-1 text-xs uppercase tracking-widest text-[#6B6660]">
              Bespoke Bridal Designs
            </p>
          </div>
          <div>
            <p className="font-serif text-4xl font-bold text-[#B08D42]">
              <AnimatedCounter value={100} suffix="%" />
            </p>
            <p className="mt-1 text-xs uppercase tracking-widest text-[#6B6660]">
              Lifetime Exchange Value
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
