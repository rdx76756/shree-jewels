import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ShieldCheck,
  MessageCircle,
  ExternalLink,
  Copy,
} from 'lucide-react';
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

export default function CheckoutPage() {
  const { cart, cartSubtotal, user, showToast, addEnquiry } = useStore();
  const defaultAddr = user.addresses[0] || {};

  const [customer, setCustomer] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    preferredTime: CONTACT_TIMES[0],
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [whatsappResult, setWhatsappResult] = useState(null);

  const previewMessage = useMemo(() => {
    if (cart.length === 0) return '';
    return generateWhatsAppEnquiryMessage({
      customer: {
        fullName: customer.fullName || '[Your Name]',
        phone: customer.phone || '[Your Phone]',
        address: customer.address || '[Your Address]',
        city: customer.city || '[City]',
        pincode: customer.pincode || '[PIN Code]',
        preferredTime: customer.preferredTime,
        message: customer.message,
      },
      items: cart,
      total: cartSubtotal,
    });
  }, [customer, cart, cartSubtotal]);

  const validate = () => {
    const next = {};
    if (!customer.fullName.trim()) next.fullName = 'Full Name is required';
    if (!customer.phone.trim() || customer.phone.trim().length < 7)
      next.phone = 'Valid WhatsApp / Contact Number is required';
    if (!customer.address.trim()) next.address = 'Complete Address is required';
    if (!customer.city.trim()) next.city = 'City is required';
    if (!customer.pincode.trim() || customer.pincode.trim().length < 5)
      next.pincode = 'Valid PIN Code is required';
    return next;
  };

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length > 0) {
      setErrors(v);
      return;
    }
    setErrors({});
    const msg = generateWhatsAppEnquiryMessage({
      customer,
      items: cart,
      total: cartSubtotal,
    });
    const url = buildWhatsAppUrl(msg);
    addEnquiry({ customer, items: cart, total: cartSubtotal });
    setWhatsappResult({ url, message: msg });
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your jewellery enquiry');
  };

  const handleCopy = async () => {
    if (!whatsappResult) return;
    try {
      await navigator.clipboard.writeText(whatsappResult.message);
      showToast('Enquiry message copied to clipboard');
    } catch {
      showToast('Unable to copy automatically');
    }
  };

  if (whatsappResult) {
    return (
      <div className="min-h-screen bg-[#FFFCF5] py-14 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mx-auto max-w-2xl rounded-2xl border border-[#E8D5A5]/40 bg-white p-8 sm:p-10 text-center shadow-md"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFFCF5] text-[#292724] mb-4">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4B56A]">
            WhatsApp Click-to-Chat Prepared
          </span>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#292724]">
            Your Enquiry Is Ready in WhatsApp
          </h1>
          <p className="mt-2 text-sm text-[#6B6660]">
            We have opened WhatsApp with your pre-filled jewellery enquiry. Please
            press <strong>Send</strong> inside WhatsApp to share it with our showroom
            concierge.
          </p>

          <pre className="mt-6 max-h-64 overflow-y-auto whitespace-pre-wrap rounded-xl border border-[#E8D5A5]/35 bg-[#FFFCF5] p-5 text-left text-xs text-[#292724] font-sans">
            {whatsappResult.message}
          </pre>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappResult.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#292724] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#FFFFFF] hover:bg-[#FFFCF5]"
            >
              <ExternalLink className="h-4 w-4 text-[#B08D42]" />
              Open WhatsApp Again
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D4B56A] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#292724] hover:bg-[#FFFCF5] cursor-pointer"
            >
              <Copy className="h-4 w-4" />
              Copy Message
            </button>
            <Link
              to="/shop"
              className="rounded-lg border border-[#E8D5A5] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#292724] hover:bg-[#FFFCF5]"
            >
              Continue Browsing
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFCF5] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#292724]">
            Enquire on WhatsApp
          </h1>
          <p className="mt-1 text-xs uppercase tracking-widest text-[#6B6660]">
            Enter your details to send your selected jewellery enquiry on WhatsApp
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-2xl border border-[#E8D5A5]/35 bg-white p-12 text-center">
            <h2 className="font-serif text-2xl font-bold text-[#292724]">
              Your Enquiry Bag is Empty
            </h2>
            <p className="mt-2 text-sm text-[#6B6660]">
              Select one or more jewellery pieces to send a WhatsApp enquiry.
            </p>
            <Link
              to="/shop"
              className="mt-5 inline-block rounded-lg bg-[#292724] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#FFFFFF]"
            >
              Browse Jewellery
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSendWhatsApp} noValidate className="grid gap-8 lg:grid-cols-3">
            {/* Customer Information Form */}
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-2xl border border-[#E8D5A5]/35 bg-white p-6 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <h2 className="font-serif text-2xl font-bold text-[#292724]">
                    Customer Information
                  </h2>
                  {defaultAddr.address && (
                    <button
                      type="button"
                      onClick={() =>
                        setCustomer((c) => ({
                          ...c,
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

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={customer.fullName}
                      onChange={(e) =>
                        setCustomer({ ...customer, fullName: e.target.value })
                      }
                      placeholder="Enter full name"
                      className="w-full rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5]/40 px-3.5 py-2.5 text-sm focus:border-[#D4B56A] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                      WhatsApp / Contact Number *
                    </label>
                    <input
                      type="tel"
                      value={customer.phone}
                      onChange={(e) =>
                        setCustomer({ ...customer, phone: e.target.value })
                      }
                      placeholder="Enter phone number"
                      className="w-full rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5]/40 px-3.5 py-2.5 text-sm focus:border-[#D4B56A] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                      Complete Address *
                    </label>
                    <input
                      type="text"
                      value={customer.address}
                      onChange={(e) =>
                        setCustomer({ ...customer, address: e.target.value })
                      }
                      placeholder="Enter complete address (House / Street / Locality)"
                      className="w-full rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5]/40 px-3.5 py-2.5 text-sm focus:border-[#D4B56A] focus:outline-none"
                    />
                    {errors.address && (
                      <p className="mt-1 text-xs text-red-700">{errors.address}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      value={customer.city}
                      onChange={(e) =>
                        setCustomer({ ...customer, city: e.target.value })
                      }
                      placeholder="Enter city"
                      className="w-full rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5]/40 px-3.5 py-2.5 text-sm focus:border-[#D4B56A] focus:outline-none"
                    />
                    {errors.city && (
                      <p className="mt-1 text-xs text-red-700">{errors.city}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                      PIN Code *
                    </label>
                    <input
                      type="text"
                      value={customer.pincode}
                      onChange={(e) =>
                        setCustomer({ ...customer, pincode: e.target.value })
                      }
                      placeholder="Enter PIN code"
                      className="w-full rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5]/40 px-3.5 py-2.5 text-sm focus:border-[#D4B56A] focus:outline-none"
                    />
                    {errors.pincode && (
                      <p className="mt-1 text-xs text-red-700">{errors.pincode}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                      Preferred Contact Time (Optional)
                    </label>
                    <select
                      value={customer.preferredTime}
                      onChange={(e) =>
                        setCustomer({ ...customer, preferredTime: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5]/40 px-3.5 py-2.5 text-sm focus:border-[#D4B56A] focus:outline-none"
                    >
                      {CONTACT_TIMES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                      Additional Message (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={customer.message}
                      onChange={(e) =>
                        setCustomer({ ...customer, message: e.target.value })
                      }
                      placeholder="Enter any additional message, availability, or custom sizing notes..."
                      className="w-full rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5]/40 px-3.5 py-2.5 text-sm focus:border-[#D4B56A] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Live Message Preview */}
              <div className="rounded-2xl border border-[#E8D5A5]/35 bg-white p-6 shadow-xs">
                <h3 className="font-serif text-xl font-bold text-[#292724] mb-2">
                  Generated WhatsApp Message Preview
                </h3>
                <pre className="max-h-56 overflow-y-auto whitespace-pre-wrap rounded-xl border border-[#E8D5A5]/30 bg-[#FFFCF5] p-4 text-xs text-[#292724] font-sans">
                  {previewMessage}
                </pre>
              </div>
            </div>

            {/* Enquiry Summary */}
            <div className="h-fit rounded-2xl border border-[#E8D5A5]/40 bg-white p-6 shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-[#292724] border-b border-[#F6EBDD] pb-3">
                Selected Jewellery
              </h2>

              <div className="mt-4 space-y-3 max-h-64 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="h-14 w-14 rounded-lg object-cover border border-[#E8D5A5]/25"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-sm font-bold text-[#292724] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#6B6660]">
                        Qty: {item.quantity} &times; {formatINR(item.price)}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-[#292724]">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-2 border-t border-[#F6EBDD] pt-4 text-sm">
                <div className="flex justify-between border-t border-[#E8D5A5]/30 pt-3 text-lg font-bold text-[#292724]">
                  <span>Estimated Total</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#292724] py-3.5 text-xs font-bold uppercase tracking-widest text-[#FFFFFF] hover:bg-[#FFFCF5] cursor-pointer"
              >
                <MessageCircle className="h-4 w-4 text-[#B08D42]" />
                <span>Send Enquiry on WhatsApp</span>
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#6B6660] text-center">
                <ShieldCheck className="h-3.5 w-3.5 text-[#D4B56A] shrink-0" />
                Opens WhatsApp with your pre-filled message. No online payment is processed.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
