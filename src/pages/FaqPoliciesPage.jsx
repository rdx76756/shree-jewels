import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ShieldCheck, Truck, RefreshCw, CreditCard, Lock, FileText } from 'lucide-react';
import { FAQS } from '../data/jewelleryData';

const POLICIES = [
  {
    id: 'shipping',
    icon: Truck,
    title: 'Shipping Policy',
    body: 'Orders above ₹10,000 receive complimentary insured armoured courier delivery across India within 3–6 business days. Every parcel is tamper-sealed and insured until signature upon delivery.',
  },
  {
    id: 'returns',
    icon: RefreshCw,
    title: 'Return & Exchange Policy',
    body: 'We offer a 15-day return window for unworn jewellery with intact tags and certificates. Additionally, Shree Jewels provides a 100% Lifetime Exchange & Buyback guarantee on all BIS Hallmarked gold and certified diamond creations.',
  },
  {
    id: 'certification',
    icon: ShieldCheck,
    title: 'Jewellery Certification',
    body: 'Every 22K and 18K gold ornament is BIS Hallmarked with a unique 6-digit HUID code. All solitaire and studded diamond pieces include an independent IGI or GIA grading certificate.',
  },
  {
    id: 'payment',
    icon: CreditCard,
    title: 'WhatsApp Enquiry & Demo Notice',
    body: 'This website is a frontend demonstration catalogue. No online payment, UPI, card checkout, or automated order processing occurs here. Customers select pieces and send an enquiry directly on WhatsApp.',
  },
  {
    id: 'privacy',
    icon: Lock,
    title: 'Privacy Policy',
    body: 'Your demo cart, wishlist, and order previews are stored strictly in your browser localStorage for demonstration purposes and are never transmitted to any external server.',
  },
  {
    id: 'terms',
    icon: FileText,
    title: 'Terms & Conditions',
    body: 'All product weights, prices, and stock counts displayed on this demonstration storefront are illustrative. Final retail pricing at our flagship showroom reflects prevailing daily gold and gemstone rates.',
  },
];

export default function FaqPoliciesPage() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="min-h-screen bg-[#FFFCF5]">
      {/* Hero */}
      <section className="bg-[#FFFCF5] text-[#292724] py-14 border-b border-[#E8D5A5]/40">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#B08D42]">
            Client Guidance
          </span>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-bold">
            FAQ &amp; Policies
          </h1>
          <p className="mt-2 text-sm text-[#6B6660]">
            Answers about certification, returns, exchange, and WhatsApp enquiries.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-14">
        {/* Accordion FAQs */}
        <section>
          <h2 className="font-serif text-3xl font-bold text-[#292724] mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-xl border border-[#E8D5A5]/40 bg-white shadow-xs"
                >
                  <button
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left font-serif text-lg font-bold text-[#292724] hover:text-[#292724] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#D4B56A] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[#F6EBDD] px-5 py-4 text-sm leading-relaxed text-[#6B6660]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* Policies Grid */}
        <section>
          <h2 className="font-serif text-3xl font-bold text-[#292724] mb-6">
            Maison Policies &amp; Assurance
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {POLICIES.map((pol) => {
              const Icon = pol.icon;
              return (
                <div
                  key={pol.id}
                  className="rounded-2xl border border-[#E8D5A5]/35 bg-white p-6 shadow-xs"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8D5A5]/70 text-[#B08D42]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#292724]">
                      {pol.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#6B6660]">{pol.body}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
