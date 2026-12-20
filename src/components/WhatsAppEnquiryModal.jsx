import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, ExternalLink, Copy, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';
import {
  buildWhatsAppUrl,
  generateWhatsAppEnquiryMessage,
} from '../config/contactConfig';

const CONTACT_TIMES = [
  'Anytime (10:30 AM – 8:30 PM)',
  'Morning (10:30 AM – 1:00 PM)',
  'Afternoon (1:00 PM – 5:00 PM)',
  'Evening (5:00 PM – 8:30 PM)',
];

export default function WhatsAppEnquiryModal() {
  const { enquiryModalItems, closeEnquiryModal, user, showToast, addEnquiry } = useStore();
  const defaultAddr = user.addresses?.[0] || {};

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    preferredTime: CONTACT_TIMES[0],
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [generatedUrl, setGeneratedUrl] = useState(null);
  const [generatedMessage, setGeneratedMessage] = useState('');

  const items = enquiryModalItems || [];
  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  if (!enquiryModalItems) return null;

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full Name is required';
    if (!form.phone.trim() || form.phone.trim().length < 7)
      next.phone = 'Valid WhatsApp / Contact Number is required';
    if (!form.address.trim()) next.address = 'Complete Address is required';
    if (!form.city.trim()) next.city = 'City is required';
    if (!form.pincode.trim() || form.pincode.trim().length < 5)
      next.pincode = 'Valid PIN Code is required';
    return next;
  };

  const handleSend = (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length > 0) {
      setErrors(v);
      return;
    }
    setErrors({});
    const msg = generateWhatsAppEnquiryMessage({
      customer: form,
      items,
      total,
    });
    const url = buildWhatsAppUrl(msg);
    addEnquiry({ customer: form, items, total });
    setGeneratedMessage(msg);
    setGeneratedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your pre-filled enquiry');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedMessage);
      showToast('Enquiry message copied to clipboard');
    } catch {
      showToast('Please select and copy the message manually');
    }
  };

  const handleClose = () => {
    setGeneratedUrl(null);
    setErrors({});
    closeEnquiryModal();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#E8D5A5] bg-[#FFFFFF] shadow-2xl"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E8D5A5]/70 bg-[#FFFCF5] px-6 py-4 text-[#292724]">
            <div className="flex items-center gap-2.5">
              <MessageCircle className="h-5 w-5 text-[#D4B56A]" />
              <div>
                <h2 className="font-serif text-xl font-bold text-[#292724]">
                  Enquire on WhatsApp
                </h2>
                <p className="text-[11px] text-[#6B6660]">
                  Send your selected jewellery details directly to our showroom concierge
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              aria-label="Close enquiry modal"
              className="rounded-lg p-1.5 hover:bg-[#E8D5A5]/30 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-6 space-y-5">
            {/* Selected Products Preview */}
            <div className="rounded-xl border border-[#E8D5A5]/35 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#292724] mb-2.5">
                Selected Jewellery ({items.length})
              </p>
              <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="h-10 w-10 rounded-md object-cover border border-[#E8D5A5]/30"
                      />
                      <div className="min-w-0">
                        <p className="font-serif font-bold text-[#292724] truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#6B6660]">
                          Qty: {item.quantity} &times; {formatINR(item.price)}
                        </p>
                      </div>
                    </div>
                    <span className="font-bold text-[#292724] shrink-0">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex justify-between border-t border-[#F6EBDD] pt-2.5 text-sm font-bold text-[#292724]">
                <span>Estimated Total Value</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

            {generatedUrl ? (
              <div className="rounded-xl border border-[#E8D5A5]/40 bg-white p-6 text-center space-y-4">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#292724]" />
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#292724]">
                    WhatsApp Enquiry Ready
                  </h3>
                  <p className="mt-1 text-xs text-[#6B6660]">
                    WhatsApp has been opened with your pre-filled enquiry message.
                    Please press <strong>Send</strong> inside WhatsApp to deliver your
                    enquiry to Shree Jewels.
                  </p>
                </div>

                <pre className="max-h-48 overflow-y-auto whitespace-pre-wrap rounded-lg bg-[#FFFCF5] p-3.5 text-left text-xs text-[#292724] border border-[#E8D5A5]/30 font-sans">
                  {generatedMessage}
                </pre>

                <div className="flex flex-wrap justify-center gap-3">
                  <a
                    href={generatedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#E8D5A5]/70 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#292724] hover:bg-[#FFFCF5]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#B08D42]" />
                    Open WhatsApp Again
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#D4B56A] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#292724] hover:bg-[#FFFCF5] cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSend} noValidate className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#292724]">
                    Your Contact Information
                  </p>
                  {defaultAddr.address && (
                    <button
                      type="button"
                      onClick={() =>
                        setForm((f) => ({
                          ...f,
                          fullName: user.name || '',
                          phone: user.phone || '',
                          address: defaultAddr.address || '',
                          city: defaultAddr.city || '',
                          pincode: defaultAddr.pincode || '',
                        }))
                      }
                      className="text-xs font-semibold text-[#D4B56A] hover:underline cursor-pointer"
                    >
                      Fill Demo Profile
                    </button>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="e.g. Rahul Das"
                      className="w-full rounded-lg border border-[#E8D5A5]/50 bg-white px-3.5 py-2 text-sm focus:border-[#D4B56A] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      WhatsApp / Contact Number *
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="e.g. 9876543210"
                      className="w-full rounded-lg border border-[#E8D5A5]/50 bg-white px-3.5 py-2 text-sm focus:border-[#D4B56A] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Complete Address *
                  </label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="House / Street / Locality"
                    className="w-full rounded-lg border border-[#E8D5A5]/50 bg-white px-3.5 py-2 text-sm focus:border-[#D4B56A] focus:outline-none"
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs text-red-700">{errors.address}</p>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1">City *</label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="Kolkata"
                      className="w-full rounded-lg border border-[#E8D5A5]/50 bg-white px-3.5 py-2 text-sm focus:border-[#D4B56A] focus:outline-none"
                    />
                    {errors.city && (
                      <p className="mt-1 text-xs text-red-700">{errors.city}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      PIN Code *
                    </label>
                    <input
                      type="text"
                      value={form.pincode}
                      onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                      placeholder="700001"
                      className="w-full rounded-lg border border-[#E8D5A5]/50 bg-white px-3.5 py-2 text-sm focus:border-[#D4B56A] focus:outline-none"
                    />
                    {errors.pincode && (
                      <p className="mt-1 text-xs text-red-700">{errors.pincode}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Preferred Time (Optional)
                    </label>
                    <select
                      value={form.preferredTime}
                      onChange={(e) =>
                        setForm({ ...form, preferredTime: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#E8D5A5]/50 bg-white px-3 py-2 text-sm focus:border-[#D4B56A] focus:outline-none"
                    >
                      {CONTACT_TIMES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Additional Message (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Ask about availability, customisation, or showroom viewing..."
                    className="w-full rounded-lg border border-[#E8D5A5]/50 bg-white px-3.5 py-2 text-sm focus:border-[#D4B56A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#292724] py-3.5 text-xs font-bold uppercase tracking-widest text-[#FFFFFF] hover:bg-[#292724] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4 text-[#E8D5A5]" />
                  <span>Send Enquiry on WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
