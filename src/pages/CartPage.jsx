import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, MessageCircle, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';

export default function CartPage() {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
  } = useStore();

  return (
    <div className="min-h-screen bg-[#FFFCF5] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-8 border-b border-[#E8D5A5]/30 pb-5">
          <ShoppingBag className="h-7 w-7 text-[#292724]" />
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#292724]">
              Shopping Cart
            </h1>
            <p className="text-xs text-[#6B6660]">
              Review your selected items and send an enquiry on WhatsApp.
            </p>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-2xl border border-[#E8D5A5]/35 bg-white p-14 text-center shadow-xs">
            <ShoppingBag className="mx-auto h-12 w-12 text-[#B08D42] mb-4" />
            <h2 className="font-serif text-2xl font-bold text-[#292724]">
              Your Enquiry Bag is Empty
            </h2>
            <p className="mt-2 text-sm text-[#6B6660]">
              Discover our curated 22K gold, diamond, and bridal collections.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-block rounded-lg bg-[#292724] px-8 py-3 text-xs font-bold uppercase tracking-widest text-[#FFFFFF] hover:bg-[#FFFCF5]"
            >
              Continue Browsing
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Cart List */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-2xl border border-[#E8D5A5]/35 bg-white p-4 sm:flex-row sm:items-center sm:justify-between shadow-xs"
                >
                  <div className="flex items-center gap-4">
                    <Link
                      to={`/product/${item.id}`}
                      className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[#E8D5A5]/25 bg-[#FFFCF5]"
                    >
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </Link>
                    <div>
                      <Link
                        to={`/product/${item.id}`}
                        className="font-serif text-lg font-bold text-[#292724] hover:text-[#292724]"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-[#6B6660]">
                        {item.material} &bull; {item.weight}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#292724]">
                        {formatINR(item.price)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-5 sm:justify-end">
                    <div className="flex items-center rounded-lg border border-[#E8D5A5]/50 bg-[#FFFCF5]">
                      <button
                        onClick={() => updateCartQuantity(item.id, -1)}
                        aria-label="Decrease quantity"
                        className="p-2 hover:text-[#292724] cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-sm font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, 1)}
                        aria-label="Increase quantity"
                        className="p-2 hover:text-[#292724] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="text-right min-w-[90px]">
                      <p className="font-bold text-[#292724]">
                        {formatINR(item.price * item.quantity)}
                      </p>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remove product"
                      className="rounded-lg p-2 text-[#6B6660] hover:bg-[#FFFCF5] hover:text-[#292724] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}

              <div className="pt-2">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#292724] hover:underline"
                >
                  &larr; Continue Shopping
                </Link>
              </div>
            </div>

            {/* Enquiry Summary */}
            <div className="h-fit rounded-2xl border border-[#E8D5A5]/40 bg-white p-6 shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-[#292724] border-b border-[#F6EBDD] pb-3">
                Enquiry Summary
              </h2>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between text-[#6B6660]">
                  <span>Total Pieces</span>
                  <span className="font-semibold text-[#292724]">
                    {cart.reduce((s, i) => s + i.quantity, 0)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#E8D5A5]/30 pt-3 text-lg font-bold text-[#292724]">
                  <span>Estimated Total</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-lg bg-[#FFFCF5] p-3 text-xs text-[#292724] border border-[#E8D5A5]/30">
                <ShieldCheck className="h-4 w-4 text-[#D4B56A] shrink-0" />
                <span>
                  No online payment required. Send your enquiry on WhatsApp to confirm
                  availability and showroom booking.
                </span>
              </div>

              <Link
                to="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#292724] py-3.5 text-xs font-bold uppercase tracking-widest text-[#FFFFFF] transition-all hover:bg-[#FFFCF5]"
              >
                <MessageCircle className="h-4 w-4 text-[#B08D42]" />
                <span>Enquire on WhatsApp</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
