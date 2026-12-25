// Generates the exported file as a Blob for each format. Tabular only, by design (see
// specs/Export.json's parityNotes): one worksheet, one table, or a table split across slides.
import { Workbook } from 'exceljs';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType } from 'docx';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import PptxGenJS from 'pptxgenjs';

export interface ExportColumn {
  field: string;
  header: string;
  width?: number;
}

export type ExportRow = Record<string, string>;

function safeSheetName(title: string): string {
  const cleaned = title.replace(/[:\\/?*[\]]/g, ' ').trim();
  return (cleaned || 'Sheet1').slice(0, 31);
}

export async function buildXlsx(title: string, columns: ExportColumn[], rows: ExportRow[]): Promise<Blob> {
  const workbook = new Workbook();
  const sheet = workbook.addWorksheet(safeSheetName(title));
  sheet.columns = columns.map((c) => ({
    header: c.header,
    key: c.field,
    width: c.width ?? Math.max(10, c.header.length + 2),
  }));
  sheet.getRow(1).font = { bold: true };
  rows.forEach((row) => sheet.addRow(columns.map((c) => row[c.field] ?? '')));
  const buffer = await workbook.xlsx.writeBuffer();
  return new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}

export async function buildDocx(title: string, columns: ExportColumn[], rows: ExportRow[]): Promise<Blob> {
  const headerRow = new TableRow({
    children: columns.map(
      (c) =>
        new TableCell({
          children: [new Paragraph({ children: [new TextRun({ text: c.header, bold: true })] })],
        }),
    ),
  });
  const dataRows = rows.map(
    (row) =>
      new TableRow({
        children: columns.map((c) => new TableCell({ children: [new Paragraph(row[c.field] ?? '')] })),
      }),
  );
  const document = new Document({
    sections: [
      {
        children: [
          ...(title ? [new Paragraph({ text: title, heading: HeadingLevel.HEADING_1 })] : []),
          new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows: [headerRow, ...dataRows] }),
        ],
      },
    ],
  });
  return Packer.toBlob(document);
}

// Synchronous (jsPDF has no async step here); returns a Promise to keep a uniform call site
// alongside the other three formats.
export function buildPdf(title: string, columns: ExportColumn[], rows: ExportRow[]): Promise<Blob> {
  const doc = new jsPDF({ orientation: columns.length > 6 ? 'landscape' : 'portrait' });
  let startY = 14;
  if (title) {
    doc.setFontSize(14);
    doc.text(title, 14, startY);
    startY += 8;
  }
  autoTable(doc, {
    startY,
    head: [columns.map((c) => c.header)],
    body: rows.map((row) => columns.map((c) => row[c.field] ?? '')),
  });
  return Promise.resolve(doc.output('blob'));
}

export async function buildPptx(
  title: string,
  columns: ExportColumn[],
  rows: ExportRow[],
  rowsPerSlide: number,
): Promise<Blob> {
  const pptx = new PptxGenJS();
  const header = columns.map((c) => ({ text: c.header, options: { bold: true, fill: { color: 'F3F2F1' } } }));
  const chunkSize = Math.max(1, rowsPerSlide);
  const chunks: ExportRow[][] = [];
  for (let i = 0; i < rows.length; i += chunkSize) chunks.push(rows.slice(i, i + chunkSize));
  if (chunks.length === 0) chunks.push([]);

  chunks.forEach((chunk, i) => {
    const slide = pptx.addSlide();
    if (title) {
      const slideTitle = chunks.length > 1 ? `${title} (${i + 1}/${chunks.length})` : title;
      slide.addText(slideTitle, { x: 0.3, y: 0.2, fontSize: 18, bold: true, w: 9.4 });
    }
    const body = chunk.map((row) => columns.map((c) => ({ text: row[c.field] ?? '' })));
    slide.addTable([header, ...body], { x: 0.3, y: title ? 0.8 : 0.3, w: 9.4, autoPage: false });
  });

  return (await pptx.write({ outputType: 'blob' })) as Blob;
}
