import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  User,
  Package,
  Heart,
  MapPin,
  Settings,
  LogOut,
  ShoppingBag,
  Plus,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';

const TABS = [
  { id: 'overview', label: 'Dashboard', icon: User },
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
  { id: 'settings', label: 'Account Settings', icon: Settings },
];

export default function CustomerAccountPage() {
  const [searchParams] = useSearchParams();
  const {
    user,
    orders,
    products,
    wishlist,
    toggleWishlist,
    addToCart,
    updateUserProfile,
    addAddress,
    showToast,
  } = useStore();

  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'overview');
  const [loggedOut, setLoggedOut] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
  });
  const [newAddress, setNewAddress] = useState({
    label: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [showAddrForm, setShowAddrForm] = useState(false);

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab) setActiveTab(tab);
  }, [searchParams]);

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  if (loggedOut) {
    return (
      <div className="min-h-screen bg-[#FFFCF5] flex items-center justify-center px-4 py-20">
        <div className="max-w-md w-full rounded-2xl border border-[#E8D5A5]/40 bg-white p-8 text-center shadow-sm">
          <h1 className="font-serif text-3xl font-bold text-[#292724]">
            Signed Out
          </h1>
          <p className="mt-2 text-sm text-[#6B6660]">
            You have signed out of the demonstration customer portal.
          </p>
          <button
            onClick={() => {
              setLoggedOut(false);
              showToast('Signed back in as Sneha Das (Demo)');
            }}
            className="mt-6 w-full rounded-lg bg-[#292724] py-3 text-xs font-bold uppercase tracking-widest text-[#FFFFFF] cursor-pointer"
          >
            Sign Back In as {user.name}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFCF5]">
      {/* Header */}
      <section className="bg-[#FFFCF5] text-[#292724] py-12 border-b border-[#E8D5A5]/40">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B08D42]">
              {user.tier} &bull; Since {user.memberSince}
            </span>
            <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-bold">
              My Account
            </h1>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-[#E8D5A5]/30 bg-white/90 px-4 py-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8D5A5] font-serif text-lg font-bold text-[#292724]">
              {user.name.charAt(0)}
            </div>
            <div className="text-sm">
              <p className="font-semibold">{user.name}</p>
              <p className="text-xs text-[#6B6660]">{user.email}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Sidebar */}
          <aside className="rounded-2xl border border-[#E8D5A5]/35 bg-white p-4 shadow-xs h-fit">
            <nav className="space-y-1">
              {TABS.map((t) => {
                const Icon = t.icon;
                const active = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#292724] text-[#FFFFFF]'
                        : 'text-[#292724] hover:bg-[#FFFCF5]'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${active ? 'text-[#B08D42]' : 'text-[#292724]'}`} />
                    <span>{t.label}</span>
                  </button>
                );
              })}
              <button
                onClick={() => setLoggedOut(true)}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-700 hover:bg-red-50 cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </nav>
          </aside>

          {/* Content */}
          <div className="lg:col-span-3 space-y-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-[#E8D5A5]/35 bg-white p-6 shadow-xs">
                  <h2 className="font-serif text-2xl font-bold text-[#292724]">
                    Welcome back, {user.name}
                  </h2>
                  <p className="mt-1 text-sm text-[#6B6660]">
                    Manage your orders, saved heirloom wishlist, and delivery addresses.
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-xl bg-[#FFFCF5] p-4 border border-[#E8D5A5]/30">
                      <p className="text-xs uppercase tracking-wider text-[#6B6660]">
                        Total Orders
                      </p>
                      <p className="mt-1 font-serif text-3xl font-bold text-[#292724]">
                        {orders.length}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#FFFCF5] p-4 border border-[#E8D5A5]/30">
                      <p className="text-xs uppercase tracking-wider text-[#6B6660]">
                        Saved Wishlist
                      </p>
                      <p className="mt-1 font-serif text-3xl font-bold text-[#292724]">
                        {wishlistedProducts.length}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#FFFCF5] p-4 border border-[#E8D5A5]/30">
                      <p className="text-xs uppercase tracking-wider text-[#6B6660]">
                        Saved Addresses
                      </p>
                      <p className="mt-1 font-serif text-3xl font-bold text-[#292724]">
                        {user.addresses.length}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Recent Order */}
                {orders[0] && (
                  <div className="rounded-2xl border border-[#E8D5A5]/35 bg-white p-6 shadow-xs">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-serif text-xl font-bold text-[#292724]">
                        Latest Order
                      </h3>
                      <button
                        onClick={() => setActiveTab('orders')}
                        className="text-xs font-semibold text-[#292724] hover:underline cursor-pointer"
                      >
                        View All &rarr;
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#FFFCF5] p-4 border border-[#E8D5A5]/25">
                      <div>
                        <p className="font-bold text-sm text-[#292724]">
                          Order #{orders[0].id}
                        </p>
                        <p className="text-xs text-[#6B6660]">
                          {orders[0].date} &bull; {orders[0].status}
                        </p>
                      </div>
                      <span className="font-bold text-[#292724]">
                        {formatINR(orders[0].total)}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="rounded-2xl border border-[#E8D5A5]/35 bg-white p-6 shadow-xs space-y-4">
                <h2 className="font-serif text-2xl font-bold text-[#292724]">
                  Order History
                </h2>
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-xl border border-[#E8D5A5]/30 bg-[#FFFCF5]/60 p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8D5A5]/20 pb-3">
                      <div>
                        <span className="font-bold text-[#292724]">#{order.id}</span>
                        <span className="ml-3 text-xs text-[#6B6660]">
                          Placed on {order.date}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="rounded-full bg-[#292724] px-3 py-1 text-[11px] font-semibold text-[#FFFFFF]">
                          {order.status}
                        </span>
                        <span className="font-bold text-[#292724]">
                          {formatINR(order.total)}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex items-center gap-3 text-xs">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-12 w-12 rounded-lg object-cover border border-[#E8D5A5]/30"
                          />
                          <div>
                            <p className="font-semibold text-[#292724]">{item.name}</p>
                            <p className="text-[#6B6660]">
                              Qty: {item.quantity} &bull; {formatINR(item.price)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div className="rounded-2xl border border-[#E8D5A5]/35 bg-white p-6 shadow-xs">
                <h2 className="font-serif text-2xl font-bold text-[#292724] mb-4">
                  Your Saved Wishlist ({wishlistedProducts.length})
                </h2>
                {wishlistedProducts.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="text-sm text-[#6B6660]">
                      Your wishlist is empty. Save your favourite pieces as you browse.
                    </p>
                    <Link
                      to="/shop"
                      className="mt-4 inline-block rounded-lg bg-[#292724] px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-[#FFFFFF]"
                    >
                      Explore Jewellery
                    </Link>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {wishlistedProducts.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-4 rounded-xl border border-[#E8D5A5]/30 p-3.5"
                      >
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="h-20 w-20 rounded-lg object-cover"
                        />
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <Link
                              to={`/product/${item.id}`}
                              className="font-serif text-base font-bold text-[#292724] hover:text-[#292724]"
                            >
                              {item.name}
                            </Link>
                            <p className="text-sm font-bold text-[#292724]">
                              {formatINR(item.price)}
                            </p>
                          </div>
                          <div className="flex gap-2 mt-2">
                            <button
                              onClick={() => addToCart(item, 1)}
                              className="inline-flex items-center gap-1 rounded-md bg-[#292724] px-3 py-1.5 text-[11px] font-semibold text-[#FFFFFF] cursor-pointer"
                            >
                              <ShoppingBag className="h-3 w-3" /> Add to Bag
                            </button>
                            <button
                              onClick={() => toggleWishlist(item.id, item.name)}
                              className="rounded-md border border-[#E8D5A5]/50 px-3 py-1.5 text-[11px] font-semibold text-[#6B6660] hover:text-[#292724] cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="rounded-2xl border border-[#E8D5A5]/35 bg-white p-6 shadow-xs space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-2xl font-bold text-[#292724]">
                    Saved Addresses
                  </h2>
                  <button
                    onClick={() => setShowAddrForm((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#292724] px-4 py-2 text-xs font-semibold text-[#FFFFFF] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Address
                  </button>
                </div>

                {showAddrForm && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newAddress.address.trim()) return;
                      addAddress({
                        ...newAddress,
                        fullName: user.name,
                        phone: user.phone,
                        label: newAddress.label || 'Additional Address',
                      });
                      setNewAddress({
                        label: '',
                        address: '',
                        city: '',
                        state: '',
                        pincode: '',
                      });
                      setShowAddrForm(false);
                    }}
                    className="grid gap-3 rounded-xl border border-[#E8D5A5]/40 bg-[#FFFCF5] p-4 sm:grid-cols-2"
                  >
                    <input
                      type="text"
                      placeholder="Label (e.g., Office)"
                      value={newAddress.label}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, label: e.target.value })
                      }
                      className="rounded-lg border border-[#E8D5A5]/50 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Street Address *"
                      value={newAddress.address}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, address: e.target.value })
                      }
                      className="rounded-lg border border-[#E8D5A5]/50 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="City"
                      value={newAddress.city}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, city: e.target.value })
                      }
                      className="rounded-lg border border-[#E8D5A5]/50 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="PIN Code"
                      value={newAddress.pincode}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, pincode: e.target.value })
                      }
                      className="rounded-lg border border-[#E8D5A5]/50 bg-white px-3 py-2 text-sm"
                    />
                    <button
                      type="submit"
                      className="sm:col-span-2 rounded-lg bg-[#292724] py-2 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] cursor-pointer"
                    >
                      Save Address
                    </button>
                  </form>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  {user.addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="rounded-xl border border-[#E8D5A5]/35 bg-[#FFFCF5]/60 p-4 text-sm"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-[#292724]">{addr.label}</span>
                        {addr.isDefault && (
                          <span className="rounded bg-[#E8D5A5]/30 px-2 py-0.5 text-[10px] font-bold uppercase">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="font-medium">{addr.fullName}</p>
                      <p className="text-[#6B6660]">{addr.address}</p>
                      <p className="text-[#6B6660]">
                        {addr.city}
                        {addr.state ? `, ${addr.state}` : ''} - {addr.pincode}
                      </p>
                      <p className="mt-1 text-xs text-[#6B6660]">{addr.phone}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  updateUserProfile(profileForm);
                }}
                className="rounded-2xl border border-[#E8D5A5]/35 bg-white p-6 shadow-xs space-y-4"
              >
                <h2 className="font-serif text-2xl font-bold text-[#292724]">
                  Account Settings
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profileForm.name}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, name: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#E8D5A5]/50 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={profileForm.phone}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, phone: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#E8D5A5]/50 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={profileForm.email}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, email: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#E8D5A5]/50 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="rounded-lg bg-[#292724] px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-[#FFFFFF] cursor-pointer"
                >
                  Save Changes
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
