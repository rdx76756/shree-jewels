import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  Globe,
  Share2,
  MessageCircle,
  Send,
} from 'lucide-react';
import { BRAND } from '../data/jewelleryData';
import { useStore } from '../context/StoreContext';

export default function ContactUsPage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your full name';
    if (!form.email.trim() || !form.email.includes('@'))
      next.email = 'Please enter a valid email address';
    if (!form.message.trim() || form.message.trim().length < 10)
      next.message = 'Please enter a message (at least 10 characters)';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length > 0) {
      setErrors(v);
      return;
    }
    setErrors({});
    setSubmitted(true);
    showToast('Your message has been received by our concierge');
  };

  return (
    <div className="min-h-screen bg-[#FFFCF5]">
      {/* Hero */}
      <section className="bg-[#FFFCF5] text-[#292724] py-14 border-b border-[#E8D5A5]/40">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#B08D42]">
            Client Concierge
          </span>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-bold">
            Contact Us
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#6B6660]">
            Reach out for product availability, custom sizing, or showroom visits.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Contact Info */}
          <div className="lg:col-span-2 rounded-2xl border border-[#E8D5A5]/40 bg-[#FFFCF5] p-8 text-[#292724] flex flex-col justify-between">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#B08D42]">
                Flagship Concierge
              </h2>
              <p className="mt-2 text-sm text-[#6B6660]">
                Connect with our jewellery specialists in Kolkata or reach us
                digitally.
              </p>

              <div className="mt-8 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 text-[#B08D42] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#292724]">Our Address</p>
                    <p className="text-[#6B6660]">{BRAND.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="h-5 w-5 text-[#B08D42] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#292724]">Phone</p>
                    <p className="text-[#6B6660]">{BRAND.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="h-5 w-5 text-[#B08D42] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#292724]">Email</p>
                    <p className="text-[#6B6660]">{BRAND.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="h-5 w-5 text-[#B08D42] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#292724]">Showroom Hours</p>
                    <p className="text-[#6B6660]">{BRAND.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E8D5A5]/25">
              <p className="text-xs uppercase tracking-widest text-[#B08D42] mb-3">
                Follow Maison Shree
              </p>
              <div className="flex gap-3">
                {[
                  { Icon: Globe, label: 'Instagram' },
                  { Icon: Share2, label: 'Facebook' },
                  { Icon: MessageCircle, label: 'WhatsApp Concierge' },
                ].map(({ Icon, label }) => (
                  <a
                    key={label}
                    href="#social"
                    onClick={(e) => {
                      e.preventDefault();
                      showToast(`Opening Shree Jewels ${label} (Demo)`);
                    }}
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8D5A5]/40 text-[#B08D42] transition-colors hover:bg-[#E8D5A5] hover:text-[#292724]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 rounded-2xl border border-[#E8D5A5]/35 bg-white p-8 shadow-sm">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full flex-col items-center justify-center py-10 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFFCF5] text-[#292724] mb-4">
                  <CheckCircle2 className="h-8 w-8 text-[#292724]" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-[#292724]">
                  Message Sent Successfully
                </h3>
                <p className="mt-2 max-w-md text-sm text-[#6B6660]">
                  Thank you, <span className="font-semibold text-[#292724]">{form.name}</span>.
                  Our concierge team will respond to <span className="font-semibold">{form.email}</span>{' '}
                  shortly. (Demo confirmation)
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', phone: '', message: '' });
                  }}
                  className="mt-6 rounded-lg bg-[#292724] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#FFFFFF] cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#292724]">
                    Send a Message
                  </h2>
                  <p className="text-xs text-[#6B6660]">
                    All fields marked with * are required.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#292724] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5]/50 px-4 py-2.5 text-sm focus:border-[#D4B56A] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-700">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#292724] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5]/50 px-4 py-2.5 text-sm focus:border-[#D4B56A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#292724] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5]/50 px-4 py-2.5 text-sm focus:border-[#D4B56A] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#292724] mb-1.5">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about the piece or occasion you are shopping for..."
                    className="w-full rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5]/50 px-4 py-2.5 text-sm focus:border-[#D4B56A] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-700">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#292724] px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#FFFFFF] transition-all hover:bg-[#FFFCF5] cursor-pointer"
                >
                  <Send className="h-4 w-4 text-[#B08D42]" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
