import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Star,
  Heart,
  ShoppingBag,
  ShieldCheck,
  Award,
  Truck,
  Gift,
  Check,
  MessageCircle,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';
import ProductCard from '../components/ProductCard';
import PremiumSlider from '../components/PremiumSlider';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { products, addToCart, toggleWishlist, isInWishlist, openEnquiryModal } =
    useStore();

  const product = products.find((p) => p.id === id) || products[0];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedIdx(0);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const wishlisted = isInWishlist(product.id);
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  const handleEnquireNow = () => {
    openEnquiryModal([{ ...product, quantity }]);
  };

  return (
    <div className="min-h-screen bg-[#FFFCF5] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-xs text-[#6B6660]">
          <Link to="/" className="hover:text-[#292724]">
            Home
          </Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#292724]">
            {product.category}
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#292724] truncate">{product.name}</span>
        </nav>

        {/* Product Primary Section */}
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Image Gallery with Slider */}
          <div>
            <div className="relative overflow-hidden rounded-2xl border border-[#E8D5A5]/40 bg-white shadow-md">
              <PremiumSlider
                key={`${product.id}-${selectedIdx}`}
                slides={product.images}
                autoPlay={false}
                darkControls={false}
                aspectClass="aspect-square"
                renderSlide={(img, i) => (
                  <div className="group relative h-full w-full bg-white">
                    <img
                      src={
                        i === 0 && selectedIdx > 0
                          ? product.images[selectedIdx]
                          : img
                      }
                      alt={`${product.name} view ${i + 1}`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                  </div>
                )}
              />
              {product.discountPercent > 0 && (
                <span className="pointer-events-none absolute left-4 top-4 z-20 rounded-full bg-[#E8D5A5]/70 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B08D42]">
                  {product.discountPercent}% OFF
                </span>
              )}
            </div>

            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  onClick={() => setSelectedIdx(i)}
                  className={`aspect-square overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                    selectedIdx === i
                      ? 'border-[#D4B56A] shadow-sm'
                      : 'border-[#E8D5A5]/30 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} thumbnail ${i + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4B56A]">
                {product.category} &bull; {product.style}
              </span>
              <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#292724]">
                {product.name}
              </h1>

              <div className="mt-3 flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#D6AD60] text-[#B08D42]"
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-[#292724]">
                  {product.rating}
                </span>
                <span className="text-xs text-[#6B6660]">
                  ({product.reviewsCount} Verified Reviews)
                </span>
              </div>

              {/* Price */}
              <div className="mt-5 flex items-baseline gap-3 border-y border-[#E8D5A5]/30 py-4">
                <span className="text-3xl font-bold text-[#292724]">
                  {formatINR(product.price)}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-base text-[#6B6660] line-through">
                    {formatINR(product.originalPrice)}
                  </span>
                )}
                {product.discountPercent > 0 && (
                  <span className="rounded-md bg-[#292724] px-2.5 py-0.5 text-xs font-bold text-[#FFFFFF]">
                    Save {product.discountPercent}%
                  </span>
                )}
              </div>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#292724]/90">
                {product.description}
              </p>

              {/* Benefits */}
              <div className="mt-5 space-y-2 text-sm text-[#292724]">
                <p className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#292724]" />
                  <span>{product.certification}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#292724]" />
                  <span>100% Lifetime Exchange &amp; Buyback Guarantee</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#292724]" />
                  <span>Complimentary Royal Velvet Gift Box Included</span>
                </p>
              </div>

              {/* Quantity & Actions */}
              <div className="mt-7 space-y-3">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#6B6660]">
                    Quantity:
                  </span>
                  <div className="flex items-center rounded-lg border border-[#E8D5A5]/60 bg-white">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3.5 py-2 text-sm font-bold hover:text-[#292724] cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-4 text-sm font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="px-3.5 py-2 text-sm font-bold hover:text-[#292724] cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-xs text-[#6B6660]">
                    {product.stockCount} pieces in vault
                  </span>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={() => addToCart(product, quantity)}
                    className="flex-1 inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#292724] px-6 text-xs font-bold uppercase tracking-widest text-[#FFFFFF] transition-all hover:bg-[#FFFCF5] cursor-pointer"
                  >
                    <ShoppingBag className="h-4 w-4 shrink-0 text-[#B08D42]" />
                    <span>Add to Bag</span>
                  </button>
                  <button
                    onClick={handleEnquireNow}
                    className="flex-1 inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#E8D5A5] px-6 text-xs font-bold uppercase tracking-widest text-[#292724] transition-all hover:bg-[#292724] cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>Enquire on WhatsApp</span>
                  </button>
                  <button
                    onClick={() => toggleWishlist(product.id, product.name)}
                    aria-label="Toggle wishlist"
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                      wishlisted
                        ? 'border-[#D4B56A] bg-[#292724] text-white'
                        : 'border-[#E8D5A5]/60 bg-white text-[#FFFFFF] hover:border-[#D4B56A]'
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${wishlisted ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Specifications & Delivery */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E8D5A5]/30 bg-white p-4">
                  <h3 className="font-serif text-base font-bold text-[#292724] mb-2">
                    Jewellery Specifications
                  </h3>
                  <dl className="space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <dt className="text-[#6B6660]">Material:</dt>
                      <dd className="font-semibold">{product.material}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#6B6660]">Purity:</dt>
                      <dd className="font-semibold text-right">{product.purity}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#6B6660]">Gross Weight:</dt>
                      <dd className="font-semibold">{product.weight}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#6B6660]">Dimensions:</dt>
                      <dd className="font-semibold text-right">{product.dimensions}</dd>
                    </div>
                  </dl>
                </div>

                <div className="rounded-xl border border-[#E8D5A5]/30 bg-white p-4 space-y-2.5 text-xs">
                  <h3 className="font-serif text-base font-bold text-[#292724]">
                    Showroom &amp; Assurance
                  </h3>
                  <div className="flex items-center gap-2 text-[#292724]">
                    <Truck className="h-4 w-4 text-[#D4B56A] shrink-0" />
                    <span>Insured delivery details via WhatsApp</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#292724]">
                    <ShieldCheck className="h-4 w-4 text-[#D4B56A] shrink-0" />
                    <span>Tamper-proof sealed luxury packaging</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#292724]">
                    <Gift className="h-4 w-4 text-[#D4B56A] shrink-0" />
                    <span>Complimentary gift message card</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#292724]">
                    <Award className="h-4 w-4 text-[#D4B56A] shrink-0" />
                    <span>BIS &amp; IGI certificates enclosed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <section className="mt-16 rounded-2xl border border-[#E8D5A5]/30 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F6EBDD] pb-5">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#292724]">
                Customer Reviews
              </h2>
              <p className="text-xs text-[#6B6660]">
                {product.rating} out of 5 based on {product.reviewsCount} verified patrons
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFCF5] border border-[#E8D5A5] px-4 py-1.5 text-xs font-semibold text-[#292724]">
              99% Recommend
            </span>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl bg-[#FFFCF5] p-5 border border-[#E8D5A5]/25">
              <div className="flex items-center justify-between">
                <span className="font-serif text-lg font-bold text-[#292724]">
                  Ritika Sen
                </span>
                <span className="text-xs text-[#6B6660]">Verified Patron</span>
              </div>
              <p className="mt-2 text-sm text-[#292724]/85">
                &ldquo;The finishing and lustre in person are breathtaking. Arrived in a
                plush burgundy velvet box with full BIS and IGI certificates.&rdquo;
              </p>
            </div>
            <div className="rounded-xl bg-[#FFFCF5] p-5 border border-[#E8D5A5]/25">
              <div className="flex items-center justify-between">
                <span className="font-serif text-lg font-bold text-[#292724]">
                  Kavita Agarwal
                </span>
                <span className="text-xs text-[#6B6660]">Verified Patron</span>
              </div>
              <p className="mt-2 text-sm text-[#292724]/85">
                &ldquo;Enquired on WhatsApp and booked a private viewing for my
                sister&rsquo;s reception. Truly timeless Indian elegance.&rdquo;
              </p>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="mt-16">
          <h2 className="font-serif text-3xl font-bold text-[#292724] mb-8">
            You May Also Adore
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, idx) => (
              <ProductCard key={p.id} product={p} index={idx} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
