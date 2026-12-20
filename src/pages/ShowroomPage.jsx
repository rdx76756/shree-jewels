import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, Calendar } from 'lucide-react';
import { BRAND, SHOWROOM_HIGHLIGHTS } from '../data/jewelleryData';

export default function ShowroomPage() {
  return (
    <div className="min-h-screen bg-[#FFFCF5]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#FFFCF5] text-[#292724]">
        <div className="absolute inset-0">
          <img
            src="/images/hero-showroom.jpg"
            alt="Shree Jewels Flagship Luxury Showroom"
            className="h-full w-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFFCF5] via-[#FFFCF5]/85 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <div className="max-w-xl">
            <h1 className="font-serif text-4xl sm:text-6xl font-bold">
              Visit Our Showroom
            </h1>
            <p className="mt-3 text-base text-[#292724]/85">
              Visit our Kolkata showroom to view our collections in person and speak
              with our jewellery specialists.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#find-us"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D4B56A] bg-[#E8D5A5]/65 px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#292724] hover:bg-[#D4B56A]/65"
              >
                <Navigation className="h-4 w-4" />
                <span>Find Us</span>
              </a>
              <Link
                to="/appointment"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E8D5A5] bg-white px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#292724] hover:bg-[#FFFCF5]"
              >
                <Calendar className="h-4 w-4 text-[#D4B56A]" />
                <span>Book Private Visit</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Showroom Highlights */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="text-center mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4B56A]">
            The Salon Experience
          </span>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#292724]">
            Showroom Highlights
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SHOWROOM_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="rounded-2xl border border-[#E8D5A5]/35 bg-white p-6 shadow-xs"
            >
              <span className="font-serif text-3xl font-bold text-[#B08D42]">
                0{idx + 1}
              </span>
              <h3 className="mt-2 font-serif text-xl font-bold text-[#292724]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B6660]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Store Gallery */}
      <section className="bg-[#FFFCF5]/60 py-14 border-y border-[#E8D5A5]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-serif text-3xl font-bold text-[#292724] text-center mb-8">
            Our Showroom Gallery
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { src: '/images/hero-showroom.jpg', caption: 'Grand Chandelier Salon' },
              { src: '/images/about-craftsmanship.jpg', caption: 'Bespoke Design Studio' },
              { src: '/images/hero-bridal.jpg', caption: 'Private Bridal Suite' },
              { src: '/images/prod-diamond-pendant.jpg', caption: 'Diamond & Heritage Vault' },
            ].map((photo) => (
              <div
                key={photo.caption}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[#E8D5A5]/40 bg-white shadow-sm"
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FFFCF5]/80 via-transparent to-transparent" />
                <p className="absolute bottom-3 left-3 font-serif text-base font-semibold text-[#292724]">
                  {photo.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Address & Find Us */}
      <section id="find-us" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 rounded-2xl border border-[#E8D5A5]/40 bg-white p-8 shadow-sm lg:grid-cols-2 items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4B56A]">
              Visit Us Today
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#292724]">
              Shree Jewels Flagship Salon
            </h2>
            <div className="mt-6 space-y-4 text-sm text-[#292724]">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#292724] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Address</p>
                  <p className="text-[#6B6660]">{BRAND.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#292724] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Showroom Hours</p>
                  <p className="text-[#6B6660]">{BRAND.hours}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-[#292724] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Concierge Desk</p>
                  <p className="text-[#6B6660]">
                    {BRAND.phone} &bull; {BRAND.email}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/appointment"
                className="rounded-lg bg-[#292724] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#FFFFFF] hover:bg-[#FFFCF5]"
              >
                Schedule Private Viewing
              </Link>
              <Link
                to="/contact"
                className="rounded-lg border border-[#D4B56A] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#292724] hover:bg-[#FFFCF5]"
              >
                Contact Concierge
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-[#E8D5A5]/40 bg-[#FFFCF5] p-8 text-[#292724] min-h-[280px] flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#B08D42]">
                Park Street Heritage District
              </p>
              <h3 className="mt-2 font-serif text-2xl font-bold">
                Complimentary Valet &amp; Private Security
              </h3>
              <p className="mt-2 text-sm text-[#6B6660]">
                Located in the heart of Kolkata&rsquo;s luxury corridor with
                dedicated valet parking for all showroom guests.
              </p>
            </div>
            <div className="mt-6 rounded-lg border border-[#E8D5A5]/30 bg-white/95 p-4 text-xs">
              <p className="font-semibold text-[#B08D42]">Demo Location</p>
              <p className="mt-1 text-[#6B6660]">
                {BRAND.address}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
