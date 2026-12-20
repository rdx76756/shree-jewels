import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const PURPOSES = [
  'Bridal Trousseau Consultation',
  'Custom Karigar Design',
  'Solitaire & Diamond Viewing',
  'Private Showroom Tour',
  'Live Video Consultation',
];

const TIME_SLOTS = [
  '11:00 AM – 12:00 PM',
  '12:30 PM – 01:30 PM',
  '03:00 PM – 04:00 PM',
  '05:00 PM – 06:00 PM',
  '06:30 PM – 07:30 PM',
];

export default function AppointmentPage() {
  const { bookAppointment } = useStore();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: TIME_SLOTS[0],
    purpose: PURPOSES[0],
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Customer name is required';
    if (!form.phone.trim() || form.phone.trim().length < 8)
      next.phone = 'Valid phone number is required';
    if (!form.email.trim() || !form.email.includes('@'))
      next.email = 'Valid email is required';
    if (!form.date) next.date = 'Please select a preferred date';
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
    const booking = bookAppointment(form);
    setConfirmedBooking(booking);
  };

  return (
    <div className="min-h-screen bg-[#FFFCF5]">
      {/* Banner */}
      <section className="relative overflow-hidden bg-[#FFFCF5] text-[#292724] py-16 border-b border-[#E8D5A5]/40">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold">
            Book an Appointment
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#6B6660]">
            Schedule a showroom visit in Kolkata or a video consultation.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-[#E8D5A5]/40 bg-white p-6 sm:p-10 shadow-sm">
          {confirmedBooking ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-6 text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFFCF5] text-[#292724] mb-4">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#D4B56A]">
                Reference #{confirmedBooking.id} (Demo)
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#292724]">
                Consultation Confirmed
              </h2>
              <p className="mt-2 text-sm text-[#6B6660]">
                We look forward to welcoming you,{' '}
                <span className="font-semibold text-[#292724]">
                  {confirmedBooking.name}
                </span>
                .
              </p>

              <div className="mx-auto mt-6 max-w-md rounded-xl border border-[#E8D5A5]/40 bg-[#FFFCF5] p-5 text-left text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#6B6660]">Purpose:</span>
                  <span className="font-semibold">{confirmedBooking.purpose}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B6660]">Preferred Date:</span>
                  <span className="font-semibold">{confirmedBooking.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B6660]">Time Slot:</span>
                  <span className="font-semibold">{confirmedBooking.time}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setConfirmedBooking(null);
                  setForm({
                    name: '',
                    phone: '',
                    email: '',
                    date: '',
                    time: TIME_SLOTS[0],
                    purpose: PURPOSES[0],
                    message: '',
                  });
                }}
                className="mt-7 rounded-lg bg-[#292724] px-7 py-3 text-xs font-bold uppercase tracking-widest text-[#FFFFFF] cursor-pointer"
              >
                Book Another Session
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="border-b border-[#F6EBDD] pb-4">
                <h2 className="font-serif text-2xl font-bold text-[#292724]">
                  Reserve Your Private Session
                </h2>
                <p className="text-xs text-[#6B6660]">
                  Our senior bridal &amp; diamond stylist will prepare curated pieces
                  prior to your arrival.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#292724] mb-1.5">
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5]/50 px-4 py-2.5 text-sm focus:border-[#D4B56A] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-700">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#292724] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5]/50 px-4 py-2.5 text-sm focus:border-[#D4B56A] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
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
                    Appointment Purpose
                  </label>
                  <select
                    value={form.purpose}
                    onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                    className="w-full rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5]/50 px-4 py-2.5 text-sm focus:border-[#D4B56A] focus:outline-none"
                  >
                    {PURPOSES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#292724] mb-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#292724]" />
                    <span>Preferred Date *</span>
                  </label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5]/50 px-4 py-2.5 text-sm focus:border-[#D4B56A] focus:outline-none"
                  />
                  {errors.date && (
                    <p className="mt-1 text-xs text-red-700">{errors.date}</p>
                  )}
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#292724] mb-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#292724]" />
                    <span>Preferred Time</span>
                  </label>
                  <select
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5]/50 px-4 py-2.5 text-sm focus:border-[#D4B56A] focus:outline-none"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#292724] mb-1.5">
                  Additional Message
                </label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share any preferred styles, gemstones, or wedding dates..."
                  className="w-full rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5]/50 px-4 py-2.5 text-sm focus:border-[#D4B56A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#292724] py-3.5 text-xs font-bold uppercase tracking-widest text-[#FFFFFF] transition-all hover:bg-[#FFFCF5] cursor-pointer"
              >
                Book Appointment
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
