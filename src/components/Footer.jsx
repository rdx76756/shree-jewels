import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ShieldCheck, Award, ArrowRight } from 'lucide-react';
import { BRAND } from '../data/jewelleryData';
import { LotusCrest } from './LoadingScreen';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast('Welcome to the Shree Jewels Inner Circle');
  };

  return (
    <footer className="bg-[#FFFCF5] text-[#292724] border-t border-[#E8D5A5]">
      {/* Newsletter Strip */}
      <div className="border-b border-[#E8D5A5]/60 bg-[#FFFFFF]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row">
          <div className="text-center lg:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4B56A]">
              Newsletter
            </p>
            <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#292724]">
              Get Updates on New Jewellery Collections
            </h3>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={
                subscribed ? 'Subscribed to Shree Jewels' : 'Enter your email address'
              }
              aria-label="Email for newsletter"
              className="flex-1 rounded-lg border border-[#E8D5A5] bg-[#FFFCF5] px-4 py-3 text-sm text-[#292724] placeholder-[#6B6660] focus:border-[#D4B56A] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D4B56A] bg-[#FFFCF5] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#292724] transition-all hover:bg-[#E8D5A5]/45 cursor-pointer"
            >
              <span>{subscribed ? 'Joined' : 'Subscribe'}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#D4B56A]" />
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {/* Brand Bio */}
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <LotusCrest className="h-9 w-11" />
            <div>
              <span className="block font-serif text-xl font-bold tracking-[0.16em] text-[#292724]">
                SHREE JEWELS
              </span>
              <span className="block text-[9px] uppercase tracking-[0.3em] text-[#D4B56A]">
                Timeless Elegance
              </span>
            </div>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-[#6B6660]">
            Certified 22K gold, Kundan, Polki, and diamond jewellery crafted for weddings and everyday wear.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E8D5A5] bg-white px-2.5 py-1 text-[11px] text-[#292724]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#D4B56A]" /> BIS 916 Hallmark
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E8D5A5] bg-white px-2.5 py-1 text-[11px] text-[#292724]">
              <Award className="h-3.5 w-3.5 text-[#D4B56A]" /> IGI Certified
            </span>
          </div>
        </div>

        {/* Collections */}
        <div>
          <h4 className="font-serif text-lg font-semibold text-[#292724] tracking-wide">
            Collections
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-[#6B6660]">
            <li>
              <Link to="/shop" className="hover:text-[#292724] transition-colors">
                Shop All Jewellery
              </Link>
            </li>
            <li>
              <Link to="/necklaces" className="hover:text-[#292724] transition-colors">
                Necklace Collection
              </Link>
            </li>
            <li>
              <Link to="/bridal" className="hover:text-[#292724] transition-colors">
                Royal Bridal Trousseau
              </Link>
            </li>
            <li>
              <Link to="/shop?category=Earrings" className="hover:text-[#292724] transition-colors">
                Heritage Jhumkas &amp; Earrings
              </Link>
            </li>
            <li>
              <Link to="/shop?category=Bangles" className="hover:text-[#292724] transition-colors">
                22K Gold Kadas &amp; Bangles
              </Link>
            </li>
          </ul>
        </div>

        {/* Client Care */}
        <div>
          <h4 className="font-serif text-lg font-semibold text-[#292724] tracking-wide">
            Maison &amp; Client Care
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-[#6B6660]">
            <li>
              <Link to="/about" className="hover:text-[#292724] transition-colors">
                Our Heritage &amp; Craftsmanship
              </Link>
            </li>
            <li>
              <Link to="/showroom" className="hover:text-[#292724] transition-colors">
                Flagship Showroom
              </Link>
            </li>
            <li>
              <Link to="/appointment" className="hover:text-[#292724] transition-colors">
                Book Private Consultation
              </Link>
            </li>
            <li>
              <Link to="/account" className="hover:text-[#292724] transition-colors">
                Customer Account &amp; Wishlist
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-[#292724] transition-colors">
                FAQ, Policies &amp; Certification
              </Link>
            </li>
            <li>
              <Link to="/admin" className="font-medium text-[#B08D42] hover:underline">
                Retail Admin Dashboard (Demo)
              </Link>
            </li>
          </ul>
        </div>

        {/* Showroom Contact */}
        <div>
          <h4 className="font-serif text-lg font-semibold text-[#292724] tracking-wide">
            Flagship Atelier
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-[#6B6660]">
            <li className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-[#D4B56A] shrink-0 mt-0.5" />
              <span>{BRAND.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-[#D4B56A] shrink-0" />
              <span>{BRAND.phone} (Demo)</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-[#D4B56A] shrink-0" />
              <span>{BRAND.email}</span>
            </li>
          </ul>
          <Link
            to="/contact"
            className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#D4B56A] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#292724] transition-colors hover:bg-[#E8D5A5]/40"
          >
            Contact Concierge
          </Link>
        </div>
      </div>

      {/* Bottom Legal & Demo Notice */}
      <div className="border-t border-[#E8D5A5]/60 bg-[#FFFFFF] py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#6B6660] sm:flex-row sm:px-6">
          <p>&copy; {new Date().getFullYear()} Shree Jewels. All rights reserved.</p>
          <p className="text-center">
            Interactive Frontend Demo &bull; WhatsApp Enquiry Catalogue Only — No online payments or real orders are processed.
          </p>
        </div>
      </div>
    </footer>
  );
}
