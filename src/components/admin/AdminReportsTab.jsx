import { FileSpreadsheet, FileText, Download } from 'lucide-react';
import { formatINR } from '../../utils/formatters';
import { exportToExcel, exportToCSV, exportToPDF } from '../../utils/exportReports';
import { SALES_ANALYTICS } from '../../data/jewelleryData';

export default function AdminReportsTab({
  products,
  customers,
  enquiries,
  appointments,
  showToast,
}) {
  const reports = [
    {
      id: 'products',
      title: 'Product List',
      desc: `${products.length} jewellery items with SKU, category, price, and stock.`,
      getRows: () =>
        products.map((p) => ({
          ID: p.id,
          'Product Name': p.name,
          Category: p.category,
          Material: p.material,
          'Price (INR)': formatINR(p.price),
          'Stock Qty': p.stockCount,
          Status: p.stockCount > 0 ? 'In Stock' : 'Out of Stock',
        })),
      pdfCols: ['ID', 'Product Name', 'Category', 'Material', 'Price (INR)', 'Stock Qty'],
    },
    {
      id: 'enquiries',
      title: 'WhatsApp Enquiry Records',
      desc: `${enquiries.length} customer WhatsApp enquiries with products & status.`,
      getRows: () =>
        enquiries.map((e) => ({
          'Enquiry ID': e.id,
          Customer: e.customerName,
          Phone: e.phone,
          City: e.city,
          Products: e.items.map((i) => `${i.name} (x${i.quantity})`).join(', '),
          'Est. Value (INR)': formatINR(e.estimatedValue),
          Date: e.date,
          Status: e.status,
        })),
      pdfCols: ['Enquiry ID', 'Customer', 'Phone', 'Products', 'Est. Value (INR)', 'Status'],
    },
    {
      id: 'customers',
      title: 'Customer List',
      desc: `${customers.length} patron profiles with city and enquiry spend estimates.`,
      getRows: () =>
        customers.map((c) => ({
          ID: c.id,
          Name: c.name,
          Email: c.email,
          City: c.city,
          Tier: c.tier,
          'Total Enquiries': c.orders,
          'Est. Value (INR)': formatINR(c.totalSpent),
        })),
      pdfCols: ['ID', 'Name', 'City', 'Tier', 'Total Enquiries', 'Est. Value (INR)'],
    },
    {
      id: 'appointments',
      title: 'Appointment Records',
      desc: `${appointments.length} showroom and video consultation bookings.`,
      getRows: () =>
        appointments.map((a) => ({
          'Booking ID': a.id,
          Customer: a.name,
          Phone: a.phone,
          Purpose: a.purpose,
          Date: a.date,
          Time: a.time,
          Status: a.status,
        })),
      pdfCols: ['Booking ID', 'Customer', 'Phone', 'Purpose', 'Date', 'Status'],
    },
    {
      id: 'inventory',
      title: 'Inventory Report',
      desc: 'Current vault stock levels and low-stock alerts.',
      getRows: () =>
        products.map((p) => ({
          SKU: p.id,
          'Product Name': p.name,
          Category: p.category,
          Weight: p.weight,
          'Available Stock': p.stockCount,
          'Stock Status':
            p.stockCount === 0
              ? 'Out of Stock'
              : p.stockCount <= 6
              ? 'Low Stock'
              : 'Healthy',
        })),
      pdfCols: ['SKU', 'Product Name', 'Category', 'Weight', 'Available Stock', 'Stock Status'],
    },
    {
      id: 'monthly',
      title: 'Monthly Analytics',
      desc: 'Simulated 6-month enquiry volume and estimated value trend.',
      getRows: () =>
        SALES_ANALYTICS.map((m) => ({
          Month: m.month,
          'Total Enquiries (Demo)': m.orders,
          'Estimated Value (INR)': formatINR(m.sales),
        })),
      pdfCols: ['Month', 'Total Enquiries (Demo)', 'Estimated Value (INR)'],
    },
    {
      id: 'performance',
      title: 'Product Performance Report',
      desc: 'Products ranked by customer interest and ratings.',
      getRows: () =>
        [...products]
          .sort((a, b) => b.reviewsCount - a.reviewsCount)
          .map((p) => ({
            'Product Name': p.name,
            Category: p.category,
            'Price (INR)': formatINR(p.price),
            Rating: p.rating,
            'Interest Count': p.reviewsCount,
          })),
      pdfCols: ['Product Name', 'Category', 'Price (INR)', 'Rating', 'Interest Count'],
    },
  ];

  const handleExportExcel = (rep) => {
    const rows = rep.getRows();
    exportToExcel({
      sheets: [{ name: rep.title, rows }],
      fileName: `shree-jewels-${rep.id}-demo`,
    });
    showToast(`Exported ${rep.title} (.xlsx)`);
  };

  const handleExportCSV = (rep) => {
    const rows = rep.getRows();
    exportToCSV({
      rows,
      fileName: `shree-jewels-${rep.id}-demo`,
    });
    showToast(`Exported ${rep.title} (.csv)`);
  };

  const handleExportPDF = (rep) => {
    const rows = rep.getRows();
    const tableRows = rows.map((r) => rep.pdfCols.map((col) => String(r[col] ?? '')));
    exportToPDF({
      title: `Shree Jewels — ${rep.title}`,
      columns: rep.pdfCols,
      rows: tableRows,
      fileName: `shree-jewels-${rep.id}-demo`,
    });
    showToast(`Downloaded ${rep.title} (.pdf)`);
  };

  const handleFullWorkbook = () => {
    exportToExcel({
      sheets: reports.map((r) => ({ name: r.title, rows: r.getRows() })),
      fileName: 'shree-jewels-complete-demo-report',
    });
    showToast('Exported multi-sheet Excel workbook (.xlsx)');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div>
          <h2 className="text-lg font-bold text-[#171C2C]">
            Reports &amp; Data Exports (Demo Data)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Download live frontend demonstration records in Excel (.xlsx), CSV, or PDF format.
          </p>
        </div>
        <button
          type="button"
          onClick={handleFullWorkbook}
          className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-blue-700 cursor-pointer"
        >
          <FileSpreadsheet className="h-4 w-4" />
          <span>Export All Sheets (.xlsx)</span>
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {reports.map((rep) => (
          <div
            key={rep.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-shadow hover:shadow-md"
          >
            <div>
              <h3 className="text-base font-bold text-[#171C2C]">{rep.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">{rep.desc}</p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => handleExportExcel(rep)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#DCFCE7] px-3 py-2 text-xs font-semibold text-[#16A36A] hover:bg-emerald-200/70 cursor-pointer"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                <span>Export Excel</span>
              </button>
              <button
                type="button"
                onClick={() => handleExportCSV(rep)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#DBEAFE] px-3 py-2 text-xs font-semibold text-[#2563EB] hover:bg-blue-200/70 cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Export CSV</span>
              </button>
              <button
                type="button"
                onClick={() => handleExportPDF(rep)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F7F9FC] px-3 py-2 text-xs font-semibold text-[#171C2C] hover:bg-slate-200/70 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
