import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  INITIAL_PRODUCTS,
  INITIAL_ORDERS,
  INITIAL_CUSTOMERS,
  DEMO_USER,
} from '../data/jewelleryData';
import { CONTACT_CONFIG } from '../config/contactConfig';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  CART: 'shree_jewels_cart_v1',
  WISHLIST: 'shree_jewels_wishlist_v1',
  PRODUCTS: 'shree_jewels_products_v1',
  ORDERS: 'shree_jewels_orders_v1',
  ENQUIRIES: 'shree_jewels_enquiries_v1',
  REVIEWS: 'shree_jewels_reviews_v1',
  SETTINGS: 'shree_jewels_settings_v1',
  USER: 'shree_jewels_user_v1',
  APPOINTMENTS: 'shree_jewels_appointments_v1',
};

const INITIAL_ENQUIRIES = [
  {
    id: 'ENQ-2041',
    customerName: 'Rahul Das',
    phone: '9876543210',
    address: '123 Jewellery Market',
    city: 'Kolkata',
    pincode: '700001',
    items: [
      { id: 'sj-101', name: 'Rajwada Diamond & Ruby Pendant', quantity: 1, price: 45999 },
      { id: 'sj-104', name: 'Swarna Dome Jhumka Earrings', quantity: 2, price: 29999 },
    ],
    estimatedValue: 105997,
    date: '20 Dec 2024',
    status: 'New',
    message: 'Please share availability and showroom viewing slots.',
  },
  {
    id: 'ENQ-2040',
    customerName: 'Ananya Chatterjee',
    phone: '9123456780',
    address: '45 Heritage Lane',
    city: 'Kolkata',
    pincode: '700019',
    items: [
      { id: 'sj-103', name: 'Nizam Kundan & Polki Choker Set', quantity: 1, price: 164999 },
    ],
    estimatedValue: 164999,
    date: '19 Dec 2024',
    status: 'Interested',
    message: 'Looking for bridal choker matching with red lehenga.',
  },
  {
    id: 'ENQ-2039',
    customerName: 'Priyanka Deshmukh',
    phone: '9811223344',
    address: '14 Marine Drive',
    city: 'Mumbai',
    pincode: '400002',
    items: [
      { id: 'sj-108', name: 'Noor Halo Solitaire Diamond Ring', quantity: 1, price: 54999 },
    ],
    estimatedValue: 54999,
    date: '18 Dec 2024',
    status: 'Confirmed',
    message: 'Ring size 12 preferred.',
  },
  {
    id: 'ENQ-2038',
    customerName: 'Meenakshi Iyer',
    phone: '9840011223',
    address: '8 Temple Road',
    city: 'Chennai',
    pincode: '600001',
    items: [
      { id: 'sj-105', name: 'Dakshin Lakshmi Temple Necklace', quantity: 1, price: 94500 },
    ],
    estimatedValue: 94500,
    date: '17 Dec 2024',
    status: 'Contacted',
    message: 'Interested in antique finish details.',
  },
  {
    id: 'ENQ-2037',
    customerName: 'Rohan Malhotra',
    phone: '9910233445',
    address: '21 Royal Enclave',
    city: 'New Delhi',
    pincode: '110001',
    items: [
      { id: 'sj-107', name: 'Kalyani Carved Gold Kada Pair', quantity: 1, price: 112000 },
    ],
    estimatedValue: 112000,
    date: '15 Dec 2024',
    status: 'Closed',
    message: 'Size 2.6 enquiry.',
  },
];

const INITIAL_APPOINTMENTS = [
  {
    id: 'APT-4821',
    name: 'Sneha Das',
    phone: '12345678',
    email: 'sneha.das@shreejewels.example',
    date: '2026-12-26',
    time: '12:30 PM – 01:30 PM',
    purpose: 'Bridal Trousseau Consultation',
    message: 'Family visit for bridal Kundan set.',
    status: 'Scheduled',
  },
  {
    id: 'APT-4820',
    name: 'Ananya Chatterjee',
    phone: '12345678',
    email: 'ananya.c@shreejewels.example',
    date: '2026-12-24',
    time: '03:00 PM – 04:00 PM',
    purpose: 'Solitaire & Diamond Viewing',
    message: 'Looking at solitaire rings.',
    status: 'Confirmed',
  },
];

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    customerName: 'Ritika Sen',
    productName: 'Rajwada Diamond & Ruby Pendant',
    rating: 5,
    comment: 'Clean finish and authentic BIS & IGI certificates enclosed.',
    date: '16 Dec 2024',
    status: 'Published',
  },
  {
    id: 'rev-2',
    customerName: 'Kavita Agarwal',
    productName: 'Nizam Kundan & Polki Choker Set',
    rating: 5,
    comment: 'Booked a viewing via WhatsApp and loved the bridal collection.',
    date: '14 Dec 2024',
    status: 'Published',
  },
  {
    id: 'rev-3',
    customerName: 'Meenakshi Iyer',
    productName: 'Dakshin Lakshmi Temple Necklace',
    rating: 5,
    comment: 'Authentic temple detailing with a comfortable clasp.',
    date: '11 Dec 2024',
    status: 'Published',
  },
];

const INITIAL_SETTINGS = {
  businessName: CONTACT_CONFIG.brandName,
  whatsappNumber: CONTACT_CONFIG.whatsappBusinessNumber,
  phone: CONTACT_CONFIG.phone,
  email: CONTACT_CONFIG.email,
  address: CONTACT_CONFIG.address,
  currency: 'INR (₹)',
  notifyNewEnquiry: true,
  notifyLowStock: true,
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() =>
    readStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS)
  );
  const [cart, setCart] = useState(() =>
    readStorage(STORAGE_KEYS.CART, [
      { ...INITIAL_PRODUCTS[0], quantity: 1 },
      { ...INITIAL_PRODUCTS[3], quantity: 1 },
    ])
  );
  const [wishlist, setWishlist] = useState(() =>
    readStorage(STORAGE_KEYS.WISHLIST, [INITIAL_PRODUCTS[1].id, INITIAL_PRODUCTS[2].id])
  );
  const [orders, setOrders] = useState(() =>
    readStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS)
  );
  const [enquiries, setEnquiries] = useState(() =>
    readStorage(STORAGE_KEYS.ENQUIRIES, INITIAL_ENQUIRIES)
  );
  const [reviews, setReviews] = useState(() =>
    readStorage(STORAGE_KEYS.REVIEWS, INITIAL_REVIEWS)
  );
  const [storeSettings, setStoreSettings] = useState(() =>
    readStorage(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS)
  );
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.USER, DEMO_USER));
  const [appointments, setAppointments] = useState(() =>
    readStorage(STORAGE_KEYS.APPOINTMENTS, INITIAL_APPOINTMENTS)
  );

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [enquiryModalItems, setEnquiryModalItems] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch {
      // ignore
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ENQUIRIES, JSON.stringify(enquiries));
    } catch {
      // ignore
    }
  }, [enquiries]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
    } catch {
      // ignore
    }
  }, [reviews]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(storeSettings));
    } catch {
      // ignore
    }
  }, [storeSettings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch {
      // ignore
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appointments));
    } catch {
      // ignore
    }
  }, [appointments]);

  const showToast = useCallback((message, type = 'gold') => {
    const id = Date.now();
    setToast({ id, message, type });
    setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 3200);
  }, []);

  const addToCart = useCallback(
    (product, quantity = 1, openDrawer = true) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [...prev, { ...product, quantity }];
      });
      showToast(`${product.name} added to your bag`);
      if (openDrawer) setIsCartDrawerOpen(true);
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (productId) => {
      setCart((prev) => prev.filter((item) => item.id !== productId));
      showToast('Item removed from your bag');
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId, productName) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(
            productName ? `${productName} removed from wishlist` : 'Removed from wishlist'
          );
          return prev.filter((id) => id !== productId);
        }
        showToast(
          productName ? `${productName} saved to wishlist` : 'Saved to wishlist'
        );
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productId) => wishlist.includes(productId),
    [wishlist]
  );

  const addEnquiry = useCallback(({ customer, items, total }) => {
    const newEnq = {
      id: `ENQ-${Math.floor(2045 + Math.random() * 7900)}`,
      customerName: customer.fullName.trim(),
      phone: customer.phone.trim(),
      address: customer.address.trim(),
      city: customer.city.trim(),
      pincode: customer.pincode.trim(),
      items: items.map((i) => ({
        id: i.id,
        name: i.name,
        quantity: i.quantity,
        price: i.price,
      })),
      estimatedValue: total,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      status: 'New',
      message: customer.message?.trim() || 'Requested details via WhatsApp.',
    };
    setEnquiries((prev) => [newEnq, ...prev]);
    return newEnq;
  }, []);

  const updateEnquiryStatus = useCallback(
    (enquiryId, status) => {
      setEnquiries((prev) =>
        prev.map((e) => (e.id === enquiryId ? { ...e, status } : e))
      );
      showToast(`Enquiry ${enquiryId} marked as ${status}`);
    },
    [showToast]
  );

  const placeOrder = useCallback(
    (shippingDetails, paymentMethod) => {
      const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const newOrder = {
        id: `SJ${Math.floor(1240 + Math.random() * 8700)}`,
        customerName: shippingDetails.fullName,
        customerEmail: shippingDetails.email,
        customerPhone: shippingDetails.phone,
        address: `${shippingDetails.address}, ${shippingDetails.city} - ${shippingDetails.pincode}`,
        date: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        items: cart.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.images[0],
        })),
        subtotal,
        shipping: 0,
        total: subtotal,
        paymentMethod,
        status: 'Confirmed',
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      return newOrder;
    },
    [cart]
  );

  // Admin Operations
  const addProduct = useCallback(
    (newProd) => {
      const product = {
        ...newProd,
        id: `sj-${Date.now()}`,
        slug: newProd.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        rating: 4.9,
        reviewsCount: 1,
        images: newProd.images?.length
          ? newProd.images
          : ['/images/prod-gold-necklace.jpg'],
      };
      setProducts((prev) => [product, ...prev]);
      showToast(`${product.name} added to catalog`);
      return product;
    },
    [showToast]
  );

  const updateProduct = useCallback(
    (updated) => {
      setProducts((prev) =>
        prev.map((p) => (p.id === updated.id ? { ...p, ...updated } : p))
      );
      showToast(`${updated.name} updated`);
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (productId) => {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      showToast('Product removed from catalog');
    },
    [showToast]
  );

  const updateOrderStatus = useCallback(
    (orderId, status) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status } : o))
      );
      showToast(`Record #${orderId} marked as ${status}`);
    },
    [showToast]
  );

  const updateAppointmentStatus = useCallback(
    (aptId, status) => {
      setAppointments((prev) =>
        prev.map((a) => (a.id === aptId ? { ...a, status } : a))
      );
      showToast(`Appointment ${aptId} updated to ${status}`);
    },
    [showToast]
  );

  const updateReviewStatus = useCallback(
    (revId, status) => {
      setReviews((prev) =>
        prev.map((r) => (r.id === revId ? { ...r, status } : r))
      );
      showToast(`Review status updated to ${status}`);
    },
    [showToast]
  );

  const updateStoreSettings = useCallback(
    (nextSettings) => {
      setStoreSettings((prev) => ({ ...prev, ...nextSettings }));
      showToast('Store settings saved');
    },
    [showToast]
  );

  const bookAppointment = useCallback(
    (booking) => {
      const record = {
        ...booking,
        id: `APT-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString(),
        status: 'Scheduled',
      };
      setAppointments((prev) => [record, ...prev]);
      showToast('Appointment scheduled');
      return record;
    },
    [showToast]
  );

  const updateUserProfile = useCallback(
    (updates) => {
      setUser((prev) => ({ ...prev, ...updates }));
      showToast('Account profile updated');
    },
    [showToast]
  );

  const addAddress = useCallback(
    (address) => {
      setUser((prev) => ({
        ...prev,
        addresses: [
          ...prev.addresses,
          { ...address, id: `addr-${Date.now()}` },
        ],
      }));
      showToast('New address saved');
    },
    [showToast]
  );

  const openEnquiryModal = useCallback((items) => {
    setEnquiryModalItems(items);
  }, []);

  const closeEnquiryModal = useCallback(() => {
    setEnquiryModalItems(null);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = 0;
  const cartTotal = cartSubtotal;

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        wishlist,
        orders,
        enquiries,
        reviews,
        storeSettings,
        customers,
        user,
        appointments,
        cartCount,
        cartSubtotal,
        shippingCost,
        cartTotal,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        isSearchOpen,
        setIsSearchOpen,
        quickViewProduct,
        setQuickViewProduct,
        enquiryModalItems,
        openEnquiryModal,
        closeEnquiryModal,
        toast,
        showToast,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        addEnquiry,
        updateEnquiryStatus,
        placeOrder,
        addProduct,
        updateProduct,
        deleteProduct,
        updateOrderStatus,
        updateAppointmentStatus,
        updateReviewStatus,
        updateStoreSettings,
        bookAppointment,
        updateUserProfile,
        addAddress,
        setUser,
        setCustomers,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within a StoreProvider');
  return ctx;
}
