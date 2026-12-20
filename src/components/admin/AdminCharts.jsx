import { useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { formatINR } from '../../utils/formatters';

const BLUE = '#2563EB';
const LIGHT_BLUE = '#93C5FD';
const GREEN = '#16A36A';
const AMBER = '#F59E0B';
const SLATE = '#64748B';

const PIE_COLORS = [BLUE, GREEN, '#60A5FA', '#34D399', AMBER, SLATE];

const TIMEFRAME_DATA = {
  Today: [
    { label: '10 AM', enquiries: 4, value: 185000 },
    { label: '12 PM', enquiries: 7, value: 342000 },
    { label: '2 PM', enquiries: 6, value: 290000 },
    { label: '4 PM', enquiries: 9, value: 465000 },
    { label: '6 PM', enquiries: 11, value: 580000 },
  ],
  'Last 7 Days': [
    { label: 'Mon', enquiries: 14, value: 620000 },
    { label: 'Tue', enquiries: 18, value: 840000 },
    { label: 'Wed', enquiries: 15, value: 710000 },
    { label: 'Thu', enquiries: 22, value: 1090000 },
    { label: 'Fri', enquiries: 26, value: 1320000 },
    { label: 'Sat', enquiries: 31, value: 1640000 },
    { label: 'Sun', enquiries: 24, value: 1180000 },
  ],
  'Last 30 Days': [
    { label: 'Wk 1', enquiries: 58, value: 2640000 },
    { label: 'Wk 2', enquiries: 72, value: 3290000 },
    { label: 'Wk 3', enquiries: 84, value: 3910000 },
    { label: 'Wk 4', enquiries: 96, value: 4520000 },
  ],
  'Last 3 Months': [
    { label: 'Oct', enquiries: 264, value: 1580000 },
    { label: 'Nov', enquiries: 312, value: 1890000 },
    { label: 'Dec', enquiries: 368, value: 2240000 },
  ],
  'This Year': [
    { label: 'Jul', enquiries: 142, value: 820000 },
    { label: 'Aug', enquiries: 168, value: 960000 },
    { label: 'Sep', enquiries: 194, value: 1120000 },
    { label: 'Oct', enquiries: 264, value: 1580000 },
    { label: 'Nov', enquiries: 312, value: 1890000 },
    { label: 'Dec', enquiries: 368, value: 2240000 },
  ],
};

export default function AdminCharts({ timeframe, products, enquiries, fullView = false }) {
  const trendData = TIMEFRAME_DATA[timeframe] || TIMEFRAME_DATA['This Year'];

  const categoryData = useMemo(() => {
    const map = {};
    products.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return Object.entries(map).map(([name, count]) => ({ name, count }));
  }, [products]);

  const statusData = useMemo(() => {
    const map = {};
    enquiries.forEach((e) => {
      map[e.status] = (map[e.status] || 0) + 1;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [enquiries]);

  const topProductsData = useMemo(() => {
    return [...products]
      .sort((a, b) => b.reviewsCount - a.reviewsCount)
      .slice(0, 5)
      .map((p) => ({
        name: p.name.split(' ').slice(0, 2).join(' '),
        enquiries: p.reviewsCount,
      }));
  }, [products]);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Enquiries & Value Trend */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <h3 className="text-base font-bold text-[#171C2C]">
                Enquiries Overview ({timeframe})
              </h3>
              <p className="text-xs text-slate-500">
                Simulated WhatsApp enquiry volume &amp; estimated product value
              </p>
            </div>
            <span className="rounded-full bg-[#DBEAFE] px-3 py-1 text-[11px] font-semibold text-[#2563EB]">
              Demo Analytics
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="adminBlueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={BLUE} stopOpacity={0.28} />
                    <stop offset="95%" stopColor={BLUE} stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 11, fill: '#64748B' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`}
                />
                <Tooltip
                  formatter={(value, name) =>
                    name === 'value' ? [formatINR(value), 'Est. Value (Demo)'] : [value, 'Enquiries']
                  }
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 10px 25px rgba(23,28,44,0.08)',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke={BLUE}
                  strokeWidth={2.5}
                  fill="url(#adminBlueGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Enquiry Status Distribution */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <h3 className="text-base font-bold text-[#171C2C]">
            Enquiry Status Distribution
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Live breakdown of WhatsApp enquiries
          </p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={50}
                  outerRadius={78}
                  paddingAngle={4}
                >
                  {statusData.map((_, idx) => (
                    <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {fullView && (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Top Enquired Products */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
            <h3 className="text-base font-bold text-[#171C2C] mb-1">
              Most Enquired Products
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              Product performance by customer interest (Demo)
            </p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topProductsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="enquiries" fill={GREEN} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category Distribution */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
            <h3 className="text-base font-bold text-[#171C2C] mb-1">
              Category Distribution
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              Number of active jewellery designs per category
            </p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="count" fill={LIGHT_BLUE} stroke={BLUE} strokeWidth={1} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
