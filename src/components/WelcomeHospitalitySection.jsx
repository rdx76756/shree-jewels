import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MessageCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const SHOWROOM_TEAM = [
  {
    id: 'host',
    name: 'Ananya Sen',
    role: 'Showroom Host',
    gesture: 'Warmly welcomes guests at the reception counter',
    greeting: '“Namaste & welcome to Shree Jewels. May we assist you today?”',
    image: '/images/hero-home.jpg',
    hasWaveMotion: true,
  },
  {
    id: 'specialist',
    name: 'Meera Chatterjee',
    role: 'Jewellery Sales Executive',
    gesture: 'Presents 22K gold & certified diamond collections',
    greeting: '“Allow me to showcase our newest hallmarked necklaces.”',
    image: '/images/hero-necklaces.jpg',
    hasWaveMotion: false,
  },
  {
    id: 'representative',
    name: 'Priya Kapoor',
    role: 'Client Representative',
    gesture: 'Polite bridal & trousseau consultation at the counter',
    greeting: '“We are delighted to curate pieces for your special occasion.”',
    image: '/images/hero-bridal.jpg',
    hasWaveMotion: false,
  },
  {
    id: 'artisan',
    name: 'Master Karigar',
    role: 'Heritage Atelier',
    gesture: 'Handcrafting fine filigree & stone settings',
    greeting: '“Every heirloom is finished by hand with BIS 916 purity.”',
    image: '/images/about-craftsmanship.jpg',
    hasWaveMotion: false,
  },
];

export default function WelcomeHospitalitySection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.welcome-header-anim', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.welcome-staff-card', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.welcome-staff-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.to('.welcome-counter-parallax', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FFFCF5] py-20 border-b border-[#E8D5A5]/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="welcome-header-anim font-serif text-3xl sm:text-5xl font-bold text-[#34312D]">
            Meet Our Showroom Team
          </h2>
          <p className="welcome-header-anim mt-3 text-sm sm:text-base leading-relaxed text-[#706A62]">
            Our hosts and jewellery specialists are ready to help you find the right piece.
          </p>
        </div>

        {/* Bright Showroom Counter Editorial Backdrop */}
        <div className="relative mb-10 overflow-hidden rounded-2xl border border-[#E8D5A5] bg-white shadow-[0_8px_30px_rgba(52,49,45,0.06)]">
          <div className="grid items-center lg:grid-cols-12">
            <div className="lg:col-span-7 relative h-64 sm:h-80 overflow-hidden">
              <img
                src="/images/hero-showroom.jpg"
                alt="Shree Jewels showroom counter"
                className="welcome-counter-parallax h-[112%] w-full object-cover brightness-110 contrast-95"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#FFFFFF]/90 hidden lg:block" />
            </div>
            <div className="lg:col-span-5 p-7 sm:p-10 bg-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4B56A]">
                In-Store &amp; WhatsApp Support
              </p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#34312D]">
                Personal Guidance for Every Visit
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#706A62]">
                Visit our Kolkata showroom or send a WhatsApp enquiry for pricing, availability, and custom sizing.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/appointment"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D4B56A] bg-[#FFFCF5] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-[#34312D] hover:bg-[#E8D5A5]/45 transition-colors"
                >
                  <span>Book Private Visit</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#D4B56A]" />
                </Link>
                <Link
                  to="/checkout"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E8D5A5] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#34312D] hover:bg-[#FFFCF5] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#D4B56A]" />
                  <span>Enquire on WhatsApp</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Realistic Human Staff Welcome Cards */}
        <div className="welcome-staff-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SHOWROOM_TEAM.map((member, idx) => (
            <div
              key={member.id}
              className="welcome-staff-card group overflow-hidden rounded-2xl border border-[#E8D5A5] bg-white shadow-[0_6px_24px_rgba(52,49,45,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4B56A]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#FFFCF5]">
                <motion.img
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  animate={
                    member.hasWaveMotion
                      ? { scale: [1.02, 1.05, 1.02], y: [0, -3, 0] }
                      : { scale: [1, 1.025, 1] }
                  }
                  transition={{
                    duration: member.hasWaveMotion ? 5 : 6.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.4,
                  }}
                  className="h-full w-full object-cover brightness-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF] via-transparent to-transparent opacity-80" />
                <span className="absolute left-3 top-3 rounded-full border border-[#E8D5A5] bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#34312D] shadow-xs">
                  {member.role}
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-serif text-xl font-bold text-[#34312D]">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#D4B56A]">
                  {member.gesture}
                </p>
                <p className="mt-3 rounded-xl border border-[#E8D5A5]/60 bg-[#FFFCF5] p-3 text-xs italic leading-relaxed text-[#34312D]/85">
                  {member.greeting}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
