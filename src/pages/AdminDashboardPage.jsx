import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  BarChart3,
  Gem,
  FolderKanban,
  ClipboardList,
  Users,
  Boxes,
  MessageCircle,
  Calendar,
  Star,
  FileSpreadsheet,
  Settings,
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  Search,
  ChevronLeft,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  Eye,
  ExternalLink,
  IndianRupee,
  Clock,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';
import { buildWhatsAppUrl } from '../config/contactConfig';
import AdminCharts from '../components/admin/AdminCharts';
import AdminReportsTab from '../components/admin/AdminReportsTab';

const SIDEBAR_ITEMS = [
  { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'products', label: 'Products', icon: Gem },
  { id: 'categories', label: 'Categories', icon: FolderKanban },
  { id: 'orders', label: 'Orders', icon: ClipboardList },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'inventory', label: 'Inventory', icon: Boxes },
  { id: 'enquiries', label: 'WhatsApp Enquiries', icon: MessageCircle },
  { id: 'appointments', label: 'Appointments', icon: Calendar },
  { id: 'reviews', label: 'Reviews', icon: Star },
  { id: 'reports', label: 'Reports & Exports', icon: FileSpreadsheet },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const ENQUIRY_STATUSES = ['New', 'Contacted', 'Interested', 'Confirmed', 'Closed'];
const ORDER_STATUSES = ['Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
const TIMEFRAMES = ['Today', 'Last 7 Days', 'Last 30 Days', 'Last 3 Months', 'This Year'];

const STATUS_BADGE = {
  New: 'bg-[#DBEAFE] text-[#2563EB]',
  Contacted: 'bg-amber-100 text-amber-800',
  Interested: 'bg-purple-100 text-purple-700',
  Confirmed: 'bg-[#DCFCE7] text-[#16A36A]',
  Closed: 'bg-slate-100 text-slate-600',
  Delivered: 'bg-[#DCFCE7] text-[#16A36A]',
  Shipped: 'bg-[#DBEAFE] text-[#2563EB]',
  Processing: 'bg-amber-100 text-amber-800',
  Cancelled: 'bg-red-100 text-red-700',
  Scheduled: 'bg-[#DBEAFE] text-[#2563EB]',
  Completed: 'bg-[#DCFCE7] text-[#16A36A]',
  Published: 'bg-[#DCFCE7] text-[#16A36A]',
  Hidden: 'bg-slate-100 text-slate-600',
};

export default function AdminDashboardPage() {
  const {
    products,
    orders,
    enquiries,
    customers,
    appointments,
    reviews,
    storeSettings,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    updateEnquiryStatus,
    updateAppointmentStatus,
    updateReviewStatus,
    updateStoreSettings,
    showToast,
  } = useStore();

  const [tab, setTab] = useState('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [timeframe, setTimeframe] = useState('This Year');

  // Products state
  const [prodSearch, setProdSearch] = useState('');
  const [prodCategory, setProdCategory] = useState('All');
  const [prodSort, setProdSort] = useState('name');
  const [prodPage, setProdPage] = useState(1);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [prodForm, setProdForm] = useState({
    name: '',
    category: 'Necklaces',
    style: 'Traditional',
    material: '22K Gold',
    price: 45000,
    originalPrice: 52000,
    weight: '15.0 g',
    purity: '22K (916) BIS Hallmarked Gold',
    stockCount: 10,
  });

  // Enquiries state
  const [enqSearch, setEnqSearch] = useState('');
  const [enqStatusFilter, setEnqStatusFilter] = useState('All');
  const [viewingEnquiry, setViewingEnquiry] = useState(null);

  // Customers state
  const [custSearch, setCustSearch] = useState('');
  const [viewingCustomer, setViewingCustomer] = useState(null);

  // Inventory state
  const [invSearch, setInvSearch] = useState('');
  const [invFilter, setInvFilter] = useState('All');

  // Settings local form
  const [settingsForm, setSettingsForm] = useState(storeSettings);

  // Computed KPIs (Demo)
  const estimatedEnquiryTotal = enquiries.reduce((s, e) => s + e.estimatedValue, 0);
  const pendingEnquiriesCount = enquiries.filter(
    (e) => e.status === 'New' || e.status === 'Contacted' || e.status === 'Interested'
  ).length;
  const confirmedEnquiriesCount = enquiries.filter(
    (e) => e.status === 'Confirmed'
  ).length;

  // Filtered Products
  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      const q = prodSearch.trim().toLowerCase();
      if (q && !p.name.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q))
        return false;
      if (prodCategory !== 'All' && p.category !== prodCategory) return false;
      return true;
    });
    if (prodSort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (prodSort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (prodSort === 'stock-asc') list = [...list].sort((a, b) => a.stockCount - b.stockCount);
    if (prodSort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, prodSearch, prodCategory, prodSort]);

  const PAGE_SIZE = 6;
  const totalProdPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const pagedProducts = filteredProducts.slice(
    (prodPage - 1) * PAGE_SIZE,
    prodPage * PAGE_SIZE
  );

  // Filtered Enquiries
  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((e) => {
      const q = enqSearch.trim().toLowerCase();
      if (
        q &&
        !e.customerName.toLowerCase().includes(q) &&
        !e.id.toLowerCase().includes(q) &&
        !e.phone.includes(q)
      )
        return false;
      if (enqStatusFilter !== 'All' && e.status !== enqStatusFilter) return false;
      return true;
    });
  }, [enquiries, enqSearch, enqStatusFilter]);

  // Filtered Customers
  const filteredCustomers = useMemo(() => {
    const q = custSearch.trim().toLowerCase();
    return customers.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q)
    );
  }, [customers, custSearch]);

  // Filtered Inventory
  const filteredInventory = useMemo(() => {
    return products.filter((p) => {
      const q = invSearch.trim().toLowerCase();
      if (q && !p.name.toLowerCase().includes(q)) return false;
      if (invFilter === 'Low Stock' && !(p.stockCount > 0 && p.stockCount <= 6))
        return false;
      if (invFilter === 'Out of Stock' && p.stockCount !== 0) return false;
      if (invFilter === 'In Stock' && p.stockCount <= 6) return false;
      return true;
    });
  }, [products, invSearch, invFilter]);

  // Category Breakdown
  const categoriesSummary = useMemo(() => {
    const map = {};
    products.forEach((p) => {
      if (!map[p.category]) {
        map[p.category] = { name: p.category, count: 0, totalStock: 0, value: 0 };
      }
      map[p.category].count += 1;
      map[p.category].totalStock += p.stockCount;
      map[p.category].value += p.price;
    });
    return Object.values(map);
  }, [products]);

  const openAddProduct = () => {
    setEditingProduct(null);
    setProdForm({
      name: '',
      category: 'Necklaces',
      style: 'Traditional',
      material: '22K Gold',
      price: 45000,
      originalPrice: 52000,
      weight: '15.0 g',
      purity: '22K (916) BIS Hallmarked Gold',
      stockCount: 10,
    });
    setShowProductModal(true);
  };

  const openEditProduct = (prod) => {
    setEditingProduct(prod);
    setProdForm({
      name: prod.name,
      category: prod.category,
      style: prod.style,
      material: prod.material,
      price: prod.price,
      originalPrice: prod.originalPrice,
      weight: prod.weight,
      purity: prod.purity,
      stockCount: prod.stockCount,
    });
    setShowProductModal(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!prodForm.name.trim()) return;
    const priceNum = Number(prodForm.price);
    const origNum = Number(prodForm.originalPrice);
    const discountPercent =
      origNum > priceNum ? Math.round(((origNum - priceNum) / origNum) * 100) : 0;

    if (editingProduct) {
      updateProduct({
        ...editingProduct,
        ...prodForm,
        price: priceNum,
        originalPrice: origNum,
        stockCount: Number(prodForm.stockCount),
        discountPercent,
      });
    } else {
      addProduct({
        ...prodForm,
        price: priceNum,
        originalPrice: origNum,
        stockCount: Number(prodForm.stockCount),
        discountPercent,
        certification: 'BIS 916 Hallmark',
        dimensions: 'Standard Fit',
        description: 'Certified luxury jewellery piece from Shree Jewels.',
        inStock: Number(prodForm.stockCount) > 0,
        badge: 'New Arrival',
        featured: true,
        newArrival: true,
        images: ['/images/prod-gold-necklace.jpg', '/images/prod-diamond-pendant.jpg'],
      });
    }
    setShowProductModal(false);
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    updateStoreSettings(settingsForm);
  };

  const activeTitle = SIDEBAR_ITEMS.find((i) => i.id === tab)?.label || 'Dashboard';

  return (
    <div className="flex min-h-screen bg-[#F7F9FC] text-[#171C2C] font-sans">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:flex flex-col justify-between bg-[#171C2C] text-white transition-all duration-300 shrink-0 ${
          sidebarCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
            {!sidebarCollapsed && (
              <div>
                <p className="text-sm font-bold tracking-wider text-white">
                  SHREE JEWELS
                </p>
                <p className="text-[10px] font-medium text-[#DBEAFE]/70">
                  Admin Console (Demo)
                </p>
              </div>
            )}
            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label="Toggle sidebar"
              className="rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer mx-auto lg:mx-0"
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>
          </div>

          <nav className="p-3 space-y-1">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-white/10 p-3">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
            {!sidebarCollapsed && <span>Storefront</span>}
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {mobileNavOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileNavOpen(false)}
              className="fixed inset-0 bg-black/40"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="relative z-10 flex w-68 flex-col justify-between bg-[#171C2C] p-4 text-white"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                  <span className="text-sm font-bold tracking-wider">SHREE JEWELS</span>
                  <button
                    onClick={() => setMobileNavOpen(false)}
                    className="p-1 text-slate-300"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <nav className="space-y-1 max-h-[75vh] overflow-y-auto">
                  {SIDEBAR_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setTab(item.id);
                          setMobileNavOpen(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-medium ${
                          tab === item.id
                            ? 'bg-[#2563EB] text-white'
                            : 'text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
              <Link
                to="/"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/15 py-2.5 text-xs font-semibold text-slate-200"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Storefront</span>
              </Link>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main SaaS Workspace */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/80 bg-white/95 backdrop-blur-sm px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden rounded-lg border border-slate-200 p-2 text-[#171C2C]"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-[#171C2C] font-sans">
                {activeTitle}
              </h1>
              <p className="text-[11px] text-slate-500">
                Demonstration Admin Workspace &bull; Simulated Business Data
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-[11px] font-semibold text-[#16A36A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#16A36A]" />
              Demo Mode
            </span>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F7F9FC] px-3 py-1.5 text-xs font-semibold text-[#171C2C] hover:bg-slate-100"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">View Storefront</span>
            </Link>
          </div>
        </header>

        {/* Tab Body */}
        <main className="flex-1 p-4 sm:p-8 space-y-6 overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* 1. DASHBOARD OVERVIEW */}
              {tab === 'overview' && (
                <>
                  {/* 6 KPI Cards */}
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {[
                      {
                        label: 'Total Revenue (Demo Estimate)',
                        value: formatINR(estimatedEnquiryTotal + 1248700),
                        delta: '+14.2% est.',
                        icon: IndianRupee,
                        badgeBg: 'bg-[#DBEAFE] text-[#2563EB]',
                      },
                      {
                        label: 'Total Enquiries',
                        value: enquiries.length + 142,
                        delta: `${enquiries.length} active in session`,
                        icon: MessageCircle,
                        badgeBg: 'bg-[#DCFCE7] text-[#16A36A]',
                      },
                      {
                        label: 'Total Products',
                        value: products.length,
                        delta: 'Live in catalog',
                        icon: Gem,
                        badgeBg: 'bg-[#DBEAFE] text-[#2563EB]',
                      },
                      {
                        label: 'Total Customers',
                        value: customers.length + 340,
                        delta: 'Demo patron records',
                        icon: Users,
                        badgeBg: 'bg-[#DBEAFE] text-[#2563EB]',
                      },
                      {
                        label: 'Pending Enquiries',
                        value: pendingEnquiriesCount,
                        delta: 'Awaiting follow-up',
                        icon: Clock,
                        badgeBg: 'bg-amber-100 text-amber-800',
                      },
                      {
                        label: 'Confirmed Enquiries',
                        value: confirmedEnquiriesCount,
                        delta: 'Ready for showroom',
                        icon: CheckCircle2,
                        badgeBg: 'bg-[#DCFCE7] text-[#16A36A]',
                      },
                    ].map((kpi) => {
                      const Icon = kpi.icon;
                      return (
                        <motion.div
                          key={kpi.label}
                          whileHover={{ y: -2 }}
                          className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-shadow hover:shadow-md"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-slate-500">
                              {kpi.label}
                            </span>
                            <div className={`rounded-xl p-2 ${kpi.badgeBg}`}>
                              <Icon className="h-4 w-4" />
                            </div>
                          </div>
                          <p className="mt-3 text-2xl sm:text-3xl font-bold text-[#171C2C]">
                            {kpi.value}
                          </p>
                          <p className="mt-1 text-xs font-medium text-[#16A36A]">
                            {kpi.delta}
                          </p>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Charts */}
                  <AdminCharts
                    timeframe={timeframe}
                    products={products}
                    enquiries={enquiries}
                  />

                  {/* Recent Enquiries & Top Products */}
                  <div className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-bold text-[#171C2C]">
                          Recent WhatsApp Enquiries
                        </h3>
                        <button
                          onClick={() => setTab('enquiries')}
                          className="text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
                        >
                          View All &rarr;
                        </button>
                      </div>
                      <div className="space-y-3">
                        {enquiries.slice(0, 4).map((e) => (
                          <div
                            key={e.id}
                            className="flex items-center justify-between rounded-xl border border-slate-100 bg-[#F7F9FC] p-3.5"
                          >
                            <div>
                              <p className="text-sm font-bold text-[#171C2C]">
                                {e.customerName}{' '}
                                <span className="text-xs font-normal text-slate-500">
                                  ({e.id})
                                </span>
                              </p>
                              <p className="text-xs text-slate-500">
                                {e.items.length} item(s) &bull; {e.date}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-bold text-[#171C2C]">
                                {formatINR(e.estimatedValue)}
                              </p>
                              <span
                                className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                                  STATUS_BADGE[e.status] || 'bg-slate-100'
                                }`}
                              >
                                {e.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-bold text-[#171C2C]">
                          Most Enquired Jewellery
                        </h3>
                        <button
                          onClick={() => setTab('products')}
                          className="text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
                        >
                          Manage &rarr;
                        </button>
                      </div>
                      <div className="space-y-3">
                        {products.slice(0, 4).map((p) => (
                          <div
                            key={p.id}
                            className="flex items-center justify-between rounded-xl border border-slate-100 bg-[#F7F9FC] p-3"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={p.images[0]}
                                alt={p.name}
                                className="h-11 w-11 rounded-lg object-cover border border-slate-200"
                              />
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-[#171C2C] truncate">
                                  {p.name}
                                </p>
                                <p className="text-xs text-slate-500">{p.category}</p>
                              </div>
                            </div>
                            <div className="text-right shrink-0 pl-3">
                              <p className="text-sm font-bold text-[#2563EB]">
                                {formatINR(p.price)}
                              </p>
                              <p className="text-[11px] text-slate-500">
                                {p.stockCount} in stock
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* 2. ADVANCED ANALYTICS */}
              {tab === 'analytics' && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                    <div>
                      <h2 className="text-base font-bold text-[#171C2C]">
                        Performance &amp; Enquiry Analytics
                      </h2>
                      <p className="text-xs text-slate-500">
                        Filter simulated trends across time periods
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {TIMEFRAMES.map((tf) => (
                        <button
                          key={tf}
                          onClick={() => setTimeframe(tf)}
                          className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                            timeframe === tf
                              ? 'bg-[#2563EB] text-white'
                              : 'bg-[#F7F9FC] text-slate-600 hover:bg-[#DBEAFE] hover:text-[#2563EB]'
                          }`}
                        >
                          {tf}
                        </button>
                      ))}
                    </div>
                  </div>

                  <AdminCharts
                    timeframe={timeframe}
                    products={products}
                    enquiries={enquiries}
                    fullView
                  />
                </>
              )}

              {/* 3. PRODUCT MANAGEMENT */}
              {tab === 'products' && (
                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3 flex-1">
                      <div className="relative flex-1 min-w-[200px] max-w-xs">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                          type="text"
                          value={prodSearch}
                          onChange={(e) => {
                            setProdSearch(e.target.value);
                            setProdPage(1);
                          }}
                          placeholder="Search products..."
                          className="w-full rounded-xl border border-slate-200 bg-[#F7F9FC] pl-9 pr-3 py-2 text-xs focus:border-[#2563EB] focus:outline-none"
                        />
                      </div>

                      <select
                        value={prodCategory}
                        onChange={(e) => {
                          setProdCategory(e.target.value);
                          setProdPage(1);
                        }}
                        className="rounded-xl border border-slate-200 bg-[#F7F9FC] px-3 py-2 text-xs font-semibold"
                      >
                        <option value="All">All Categories</option>
                        {categoriesSummary.map((c) => (
                          <option key={c.name} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>

                      <select
                        value={prodSort}
                        onChange={(e) => setProdSort(e.target.value)}
                        className="rounded-xl border border-slate-200 bg-[#F7F9FC] px-3 py-2 text-xs font-semibold"
                      >
                        <option value="name">Sort: Name</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="stock-asc">Stock: Low to High</option>
                      </select>
                    </div>

                    <button
                      onClick={openAddProduct}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add Product</span>
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          <th className="py-3 pr-4">Product</th>
                          <th className="py-3 px-4">Category</th>
                          <th className="py-3 px-4">Price</th>
                          <th className="py-3 px-4">Stock</th>
                          <th className="py-3 px-4">Availability</th>
                          <th className="py-3 pl-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {pagedProducts.map((p) => (
                          <tr key={p.id} className="hover:bg-[#F7F9FC]">
                            <td className="py-3 pr-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={p.images[0]}
                                  alt={p.name}
                                  className="h-11 w-11 rounded-lg object-cover border border-slate-200"
                                />
                                <div>
                                  <p className="font-semibold text-[#171C2C]">{p.name}</p>
                                  <p className="text-[11px] text-slate-500">{p.weight}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-4 text-xs text-slate-600">{p.category}</td>
                            <td className="py-3 px-4 font-semibold text-[#171C2C]">
                              {formatINR(p.price)}
                            </td>
                            <td className="py-3 px-4 text-xs font-semibold">{p.stockCount}</td>
                            <td className="py-3 px-4">
                              <span
                                className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                  p.stockCount > 0
                                    ? 'bg-[#DCFCE7] text-[#16A36A]'
                                    : 'bg-red-100 text-red-700'
                                }`}
                              >
                                {p.stockCount > 0 ? 'Available' : 'Out of Stock'}
                              </span>
                            </td>
                            <td className="py-3 pl-4 text-right">
                              <div className="inline-flex gap-1.5">
                                <button
                                  onClick={() => openEditProduct(p)}
                                  aria-label="Edit product"
                                  className="rounded-lg border border-slate-200 p-1.5 text-[#2563EB] hover:bg-[#DBEAFE] cursor-pointer"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  onClick={() => deleteProduct(p.id)}
                                  aria-label="Delete product"
                                  className="rounded-lg border border-slate-200 p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination */}
                  <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                    <span>
                      Page {prodPage} of {totalProdPages} ({filteredProducts.length} items)
                    </span>
                    <div className="flex gap-2">
                      <button
                        disabled={prodPage <= 1}
                        onClick={() => setProdPage((p) => Math.max(1, p - 1))}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 font-semibold disabled:opacity-40 cursor-pointer"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" /> Prev
                      </button>
                      <button
                        disabled={prodPage >= totalProdPages}
                        onClick={() => setProdPage((p) => Math.min(totalProdPages, p + 1))}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 font-semibold disabled:opacity-40 cursor-pointer"
                      >
                        Next <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* 4. CATEGORIES */}
              {tab === 'categories' && (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {categoriesSummary.map((cat) => (
                    <div
                      key={cat.name}
                      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-bold text-[#171C2C]">{cat.name}</h3>
                        <span className="rounded-full bg-[#DBEAFE] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                          {cat.count} products
                        </span>
                      </div>
                      <div className="mt-4 space-y-1.5 text-xs text-slate-600">
                        <div className="flex justify-between">
                          <span>Total Stock:</span>
                          <span className="font-semibold text-[#171C2C]">
                            {cat.totalStock} pcs
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Catalogue Value:</span>
                          <span className="font-semibold text-[#16A36A]">
                            {formatINR(cat.value)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 5. ORDERS (DEMO LOG) */}
              {tab === 'orders' && (
                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
                  <div className="mb-4">
                    <h2 className="text-base font-bold text-[#171C2C]">
                      Demo Enquiry &amp; Showroom Order Log
                    </h2>
                    <p className="text-xs text-slate-500">
                      Demonstration records only — no online payments are processed.
                    </p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-[11px] font-semibold uppercase text-slate-500">
                          <th className="py-3 pr-4">Record ID</th>
                          <th className="py-3 px-4">Customer</th>
                          <th className="py-3 px-4">Date</th>
                          <th className="py-3 px-4">Est. Value</th>
                          <th className="py-3 pl-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {orders.map((o) => (
                          <tr key={o.id} className="hover:bg-[#F7F9FC]">
                            <td className="py-3.5 pr-4 font-bold text-[#2563EB]">#{o.id}</td>
                            <td className="py-3.5 px-4">{o.customerName}</td>
                            <td className="py-3.5 px-4 text-xs text-slate-500">{o.date}</td>
                            <td className="py-3.5 px-4 font-semibold">{formatINR(o.total)}</td>
                            <td className="py-3.5 pl-4">
                              <select
                                value={o.status}
                                onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                                className="rounded-lg border border-slate-200 bg-[#F7F9FC] px-2.5 py-1.5 text-xs font-semibold"
                              >
                                {ORDER_STATUSES.map((st) => (
                                  <option key={st} value={st}>
                                    {st}
                                  </option>
                                ))}
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 6. CUSTOMERS */}
              {tab === 'customers' && (
                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <h2 className="text-base font-bold text-[#171C2C]">
                      Customer Directory (Demo)
                    </h2>
                    <div className="relative w-full sm:w-64">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        value={custSearch}
                        onChange={(e) => setCustSearch(e.target.value)}
                        placeholder="Search customers..."
                        className="w-full rounded-xl border border-slate-200 bg-[#F7F9FC] pl-9 pr-3 py-2 text-xs focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-[11px] font-semibold uppercase text-slate-500">
                          <th className="py-3 pr-4">Customer</th>
                          <th className="py-3 px-4">City</th>
                          <th className="py-3 px-4">Tier</th>
                          <th className="py-3 px-4">Enquiries</th>
                          <th className="py-3 px-4">Est. Value</th>
                          <th className="py-3 pl-4 text-right">Details</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredCustomers.map((c) => (
                          <tr key={c.id} className="hover:bg-[#F7F9FC]">
                            <td className="py-3.5 pr-4">
                              <p className="font-semibold text-[#171C2C]">{c.name}</p>
                              <p className="text-xs text-slate-500">{c.email}</p>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-600">{c.city}</td>
                            <td className="py-3.5 px-4">
                              <span className="rounded-full bg-[#DBEAFE] px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB]">
                                {c.tier}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 font-semibold">{c.orders}</td>
                            <td className="py-3.5 px-4 font-bold text-[#16A36A]">
                              {formatINR(c.totalSpent)}
                            </td>
                            <td className="py-3.5 pl-4 text-right">
                              <button
                                onClick={() => setViewingCustomer(c)}
                                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#2563EB] hover:bg-[#DBEAFE] cursor-pointer"
                              >
                                <Eye className="h-3.5 w-3.5" /> View
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 7. INVENTORY */}
              {tab === 'inventory' && (
                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="relative w-full sm:w-64">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        value={invSearch}
                        onChange={(e) => setInvSearch(e.target.value)}
                        placeholder="Search inventory..."
                        className="w-full rounded-xl border border-slate-200 bg-[#F7F9FC] pl-9 pr-3 py-2 text-xs focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {['All', 'In Stock', 'Low Stock', 'Out of Stock'].map((f) => (
                        <button
                          key={f}
                          onClick={() => setInvFilter(f)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                            invFilter === f
                              ? 'bg-[#2563EB] text-white'
                              : 'bg-[#F7F9FC] text-slate-600 hover:bg-[#DBEAFE]'
                          }`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredInventory.map((p) => {
                      const status =
                        p.stockCount === 0
                          ? { label: 'Out of Stock', cls: 'bg-red-100 text-red-700' }
                          : p.stockCount <= 6
                          ? { label: 'Low Stock', cls: 'bg-amber-100 text-amber-800' }
                          : { label: 'Healthy', cls: 'bg-[#DCFCE7] text-[#16A36A]' };
                      return (
                        <div
                          key={p.id}
                          className="flex flex-col justify-between rounded-xl border border-slate-200 p-4"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-semibold text-sm text-[#171C2C]">
                                {p.name}
                              </p>
                              <p className="text-xs text-slate-500">
                                {p.category} &bull; {p.weight}
                              </p>
                            </div>
                            <span
                              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${status.cls}`}
                            >
                              {status.label}
                            </span>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                            <span className="text-xs text-slate-500">Stock Qty</span>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() =>
                                  updateProduct({
                                    ...p,
                                    stockCount: Math.max(0, p.stockCount - 1),
                                  })
                                }
                                className="h-7 w-7 rounded-lg border border-slate-200 font-bold hover:bg-[#F7F9FC] cursor-pointer"
                              >
                                -
                              </button>
                              <span className="w-8 text-center text-sm font-bold text-[#171C2C]">
                                {p.stockCount}
                              </span>
                              <button
                                onClick={() =>
                                  updateProduct({ ...p, stockCount: p.stockCount + 1 })
                                }
                                className="h-7 w-7 rounded-lg border border-slate-200 font-bold hover:bg-[#F7F9FC] cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 8. WHATSAPP ENQUIRIES */}
              {tab === 'enquiries' && (
                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="relative w-full sm:w-64">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        value={enqSearch}
                        onChange={(e) => setEnqSearch(e.target.value)}
                        placeholder="Search by customer, ID, phone..."
                        className="w-full rounded-xl border border-slate-200 bg-[#F7F9FC] pl-9 pr-3 py-2 text-xs focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {['All', ...ENQUIRY_STATUSES].map((st) => (
                        <button
                          key={st}
                          onClick={() => setEnqStatusFilter(st)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                            enqStatusFilter === st
                              ? 'bg-[#2563EB] text-white'
                              : 'bg-[#F7F9FC] text-slate-600 hover:bg-[#DBEAFE]'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-[11px] font-semibold uppercase text-slate-500">
                          <th className="py-3 pr-4">Enquiry</th>
                          <th className="py-3 px-4">Customer</th>
                          <th className="py-3 px-4">Products</th>
                          <th className="py-3 px-4">Est. Value</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 pl-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredEnquiries.map((e) => (
                          <tr key={e.id} className="hover:bg-[#F7F9FC]">
                            <td className="py-3.5 pr-4">
                              <p className="font-bold text-[#2563EB]">{e.id}</p>
                              <p className="text-[11px] text-slate-500">{e.date}</p>
                            </td>
                            <td className="py-3.5 px-4">
                              <p className="font-semibold text-[#171C2C]">
                                {e.customerName}
                              </p>
                              <p className="text-xs text-slate-500">
                                {e.phone} &bull; {e.city}
                              </p>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-600 max-w-xs">
                              {e.items
                                .map((i) => `${i.name} (x${i.quantity})`)
                                .join(', ')}
                            </td>
                            <td className="py-3.5 px-4 font-bold text-[#171C2C]">
                              {formatINR(e.estimatedValue)}
                            </td>
                            <td className="py-3.5 px-4">
                              <select
                                value={e.status}
                                onChange={(ev) =>
                                  updateEnquiryStatus(e.id, ev.target.value)
                                }
                                className={`rounded-lg px-2.5 py-1 text-xs font-semibold border border-slate-200 ${
                                  STATUS_BADGE[e.status] || ''
                                }`}
                              >
                                {ENQUIRY_STATUSES.map((st) => (
                                  <option key={st} value={st}>
                                    {st}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td className="py-3.5 pl-4 text-right">
                              <div className="inline-flex gap-1.5">
                                <button
                                  onClick={() => setViewingEnquiry(e)}
                                  className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-[#2563EB] hover:bg-[#DBEAFE] cursor-pointer"
                                >
                                  Details
                                </button>
                                <a
                                  href={buildWhatsAppUrl(
                                    `Hello ${e.customerName}, following up on your Shree Jewels enquiry (${e.id}).`
                                  )}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-lg bg-[#DCFCE7] px-2.5 py-1.5 text-xs font-semibold text-[#16A36A] hover:bg-emerald-200/70"
                                >
                                  <MessageCircle className="h-3.5 w-3.5" />
                                  WhatsApp
                                </a>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 9. APPOINTMENTS */}
              {tab === 'appointments' && (
                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
                  <h2 className="text-base font-bold text-[#171C2C] mb-4">
                    Showroom &amp; Video Appointments
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-[11px] font-semibold uppercase text-slate-500">
                          <th className="py-3 pr-4">Booking ID</th>
                          <th className="py-3 px-4">Customer</th>
                          <th className="py-3 px-4">Purpose</th>
                          <th className="py-3 px-4">Date &amp; Time</th>
                          <th className="py-3 pl-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {appointments.map((a) => (
                          <tr key={a.id} className="hover:bg-[#F7F9FC]">
                            <td className="py-3.5 pr-4 font-bold text-[#2563EB]">{a.id}</td>
                            <td className="py-3.5 px-4">
                              <p className="font-semibold">{a.name}</p>
                              <p className="text-xs text-slate-500">{a.phone}</p>
                            </td>
                            <td className="py-3.5 px-4 text-xs">{a.purpose}</td>
                            <td className="py-3.5 px-4 text-xs text-slate-600">
                              {a.date} &bull; {a.time}
                            </td>
                            <td className="py-3.5 pl-4">
                              <select
                                value={a.status}
                                onChange={(e) =>
                                  updateAppointmentStatus(a.id, e.target.value)
                                }
                                className="rounded-lg border border-slate-200 bg-[#F7F9FC] px-2.5 py-1 text-xs font-semibold"
                              >
                                <option>Scheduled</option>
                                <option>Confirmed</option>
                                <option>Completed</option>
                                <option>Cancelled</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 10. REVIEWS */}
              {tab === 'reviews' && (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {reviews.map((r) => (
                    <div
                      key={r.id}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-[#171C2C]">
                            {r.customerName}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                              STATUS_BADGE[r.status] || 'bg-slate-100'
                            }`}
                          >
                            {r.status}
                          </span>
                        </div>
                        <p className="text-xs font-medium text-[#2563EB] mt-0.5">
                          {r.productName}
                        </p>
                        <p className="mt-3 text-xs leading-relaxed text-slate-600">
                          &ldquo;{r.comment}&rdquo;
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                        <span className="text-slate-400">{r.date}</span>
                        <button
                          onClick={() =>
                            updateReviewStatus(
                              r.id,
                              r.status === 'Published' ? 'Hidden' : 'Published'
                            )
                          }
                          className="font-semibold text-[#2563EB] hover:underline cursor-pointer"
                        >
                          {r.status === 'Published' ? 'Hide' : 'Publish'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 11. REPORTS & EXPORTS */}
              {tab === 'reports' && (
                <AdminReportsTab
                  products={products}
                  customers={customers}
                  enquiries={enquiries}
                  appointments={appointments}
                  showToast={showToast}
                />
              )}

              {/* 12. SETTINGS */}
              {tab === 'settings' && (
                <form
                  onSubmit={handleSaveSettings}
                  className="max-w-2xl rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-4"
                >
                  <div>
                    <h2 className="text-base font-bold text-[#171C2C]">
                      Store Information &amp; Preferences (Demo)
                    </h2>
                    <p className="text-xs text-slate-500">
                      Update demonstration store contact details and notification toggles.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Business Name
                      </label>
                      <input
                        type="text"
                        value={settingsForm.businessName}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, businessName: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        WhatsApp Business Number
                      </label>
                      <input
                        type="text"
                        value={settingsForm.whatsappNumber}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            whatsappNumber: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Contact Number
                      </label>
                      <input
                        type="text"
                        value={settingsForm.phone}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, phone: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={settingsForm.email}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, email: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Store Address
                      </label>
                      <input
                        type="text"
                        value={settingsForm.address}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, address: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Currency
                      </label>
                      <select
                        value={settingsForm.currency}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, currency: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                      >
                        <option>INR (₹)</option>
                        <option>USD ($)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-100 text-sm">
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settingsForm.notifyNewEnquiry}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            notifyNewEnquiry: e.target.checked,
                          })
                        }
                        className="accent-[#2563EB]"
                      />
                      <span>Notify on new WhatsApp enquiry (Demo)</span>
                    </label>
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settingsForm.notifyLowStock}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            notifyLowStock: e.target.checked,
                          })
                        }
                        className="accent-[#2563EB]"
                      />
                      <span>Low-stock inventory alerts (≤ 6 units)</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="rounded-xl bg-[#2563EB] px-6 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer"
                  >
                    Save Settings
                  </button>
                </form>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Add / Edit Product Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setShowProductModal(false)}
            className="fixed inset-0 bg-black/40"
          />
          <form
            onSubmit={handleSaveProduct}
            className="relative z-10 w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-[#171C2C]">
                {editingProduct ? 'Edit Product' : 'Add Product'}
              </h3>
              <button
                type="button"
                onClick={() => setShowProductModal(false)}
                className="p-1 text-slate-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={prodForm.name}
                  onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Category
                </label>
                <select
                  value={prodForm.category}
                  onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  <option>Necklaces</option>
                  <option>Earrings</option>
                  <option>Bangles</option>
                  <option>Rings</option>
                  <option>Pendants</option>
                  <option>Mangalsutra</option>
                  <option>Bridal Sets</option>
                  <option>Anklets</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Material
                </label>
                <select
                  value={prodForm.material}
                  onChange={(e) => setProdForm({ ...prodForm, material: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  <option>22K Gold</option>
                  <option>18K Gold &amp; Diamond</option>
                  <option>Kundan &amp; Polki</option>
                  <option>Antique Gold</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Price (₹)
                </label>
                <input
                  type="number"
                  required
                  value={prodForm.price}
                  onChange={(e) => setProdForm({ ...prodForm, price: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Stock Quantity
                </label>
                <input
                  type="number"
                  required
                  value={prodForm.stockCount}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, stockCount: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowProductModal(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                {editingProduct ? 'Save Changes' : 'Add Product'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Enquiry Details Modal */}
      {viewingEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setViewingEnquiry(null)}
            className="fixed inset-0 bg-black/40"
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-[#171C2C]">
                Enquiry {viewingEnquiry.id}
              </h3>
              <button onClick={() => setViewingEnquiry(null)} className="p-1 text-slate-400">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <p>
                <span className="text-slate-500">Customer:</span>{' '}
                <strong>{viewingEnquiry.customerName}</strong>
              </p>
              <p>
                <span className="text-slate-500">Phone:</span> {viewingEnquiry.phone}
              </p>
              <p>
                <span className="text-slate-500">Address:</span> {viewingEnquiry.address},{' '}
                {viewingEnquiry.city} - {viewingEnquiry.pincode}
              </p>
              <div className="rounded-xl bg-[#F7F9FC] p-3 space-y-1 text-xs">
                {viewingEnquiry.items.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <span>
                      {item.name} (x{item.quantity})
                    </span>
                    <span className="font-semibold">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between border-t border-slate-200 pt-1.5 font-bold text-[#2563EB]">
                  <span>Estimated Total</span>
                  <span>{formatINR(viewingEnquiry.estimatedValue)}</span>
                </div>
              </div>
              <p className="text-xs text-slate-600">
                <strong>Message:</strong> {viewingEnquiry.message}
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                `Hello ${viewingEnquiry.customerName}, thank you for your Shree Jewels enquiry (${viewingEnquiry.id}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A36A] py-2.5 text-xs font-semibold text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Contact on WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* Customer Details Modal */}
      {viewingCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setViewingCustomer(null)}
            className="fixed inset-0 bg-black/40"
          />
          <div className="relative z-10 w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-[#171C2C]">{viewingCustomer.name}</h3>
              <button onClick={() => setViewingCustomer(null)} className="p-1 text-slate-400">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-1.5 text-sm">
              <p>
                <span className="text-slate-500">Email:</span> {viewingCustomer.email}
              </p>
              <p>
                <span className="text-slate-500">City:</span> {viewingCustomer.city}
              </p>
              <p>
                <span className="text-slate-500">Tier:</span> {viewingCustomer.tier}
              </p>
              <p>
                <span className="text-slate-500">Total Enquiries:</span>{' '}
                {viewingCustomer.orders}
              </p>
              <p>
                <span className="text-slate-500">Estimated Value:</span>{' '}
                <strong>{formatINR(viewingCustomer.totalSpent)}</strong>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
