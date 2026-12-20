import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * Export one or more sheets to an Excel (.xlsx) workbook with auto-sized columns.
 */
export function exportToExcel({ sheets, fileName }) {
  const wb = XLSX.utils.book_new();

  sheets.forEach(({ name, rows }) => {
    const safeRows = rows && rows.length > 0 ? rows : [{ Note: 'No records available' }];
    const ws = XLSX.utils.json_to_sheet(safeRows);

    // Auto-calculate column widths from headers and cell contents
    const keys = Object.keys(safeRows[0]);
    ws['!cols'] = keys.map((key) => {
      const maxLen = Math.max(
        key.length,
        ...safeRows.map((r) => String(r[key] ?? '').length)
      );
      return { wch: Math.min(Math.max(maxLen + 4, 12), 42) };
    });

    XLSX.utils.book_append_sheet(wb, ws, name.slice(0, 31));
  });

  XLSX.writeFile(wb, `${fileName}.xlsx`);
}

/**
 * Export rows to a downloadable CSV (.csv) file.
 */
export function exportToCSV({ rows, fileName }) {
  const safeRows = rows && rows.length > 0 ? rows : [{ Note: 'No records available' }];
  const ws = XLSX.utils.json_to_sheet(safeRows);
  const csv = XLSX.utils.sheet_to_csv(ws);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${fileName}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Export a formatted table report to PDF (.pdf) using jsPDF + autoTable.
 */
export function exportToPDF({ title, subtitle, columns, rows, fileName }) {
  const doc = new jsPDF({ orientation: columns.length > 5 ? 'landscape' : 'portrait' });

  doc.setFontSize(16);
  doc.setTextColor(23, 28, 44);
  doc.text(title, 14, 18);

  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text(
    subtitle || `Shree Jewels • Generated ${new Date().toLocaleDateString('en-IN')} (Demo Data)`,
    14,
    25
  );

  autoTable(doc, {
    startY: 31,
    head: [columns],
    body: rows,
    theme: 'grid',
    headStyles: {
      fillColor: [37, 99, 235],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8.5,
    },
    bodyStyles: {
      textColor: [23, 28, 44],
      fontSize: 8,
    },
    alternateRowStyles: {
      fillColor: [247, 249, 252],
    },
    margin: { left: 14, right: 14 },
  });

  doc.save(`${fileName}.pdf`);
}
