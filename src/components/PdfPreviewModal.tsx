import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  LayoutGrid,
  Loader2,
  Presentation,
  Printer,
  X,
} from 'lucide-react';
import type { ExportPaperSize } from '../utils/pdfExport';

export interface PreviewPageItem {
  id: string;
  title: string;
  node: ReactNode;
}

interface PdfPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  pages: PreviewPageItem[];
  paperSize: ExportPaperSize;
  onDownloadPdf: () => void;
  isExporting: boolean;
  exportProgress: { current: number; total: number } | null;
  exportError: string | null;
  onBrowserPrint: () => void;
  printHintVisible: boolean;
  onOpenViewPreviewHelper?: () => void;
}

type PreviewMode = 'single' | 'grid';
type ZoomMode = 'fit' | 0.5 | 0.75 | 1;

export default function PdfPreviewModal({
  isOpen,
  onClose,
  pages,
  paperSize,
  onDownloadPdf,
  isExporting,
  exportProgress,
  exportError,
  onBrowserPrint,
  printHintVisible,
  onOpenViewPreviewHelper,
}: PdfPreviewModalProps) {
  const [viewMode, setViewMode] = useState<PreviewMode>('single');
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomMode, setZoomMode] = useState<ZoomMode>('fit');
  const [stageSize, setStageSize] = useState({ width: 820, height: 680 });
  const stageRef = useRef<HTMLDivElement>(null);

  // Intrinsic CSS pixel dimensions of US Letter (8.5x11in) or A4 (210x297mm) at 96dpi
  const baseWidthPx = paperSize === 'letter' ? 816 : 793.7;
  const baseHeightPx = paperSize === 'letter' ? 1056 : 1122.52;

  useEffect(() => {
    if (!isOpen) return;
    setActiveIndex((prev) => Math.min(prev, Math.max(0, pages.length - 1)));
  }, [isOpen, pages.length]);

  useEffect(() => {
    if (!isOpen) return;
    const el = stageRef.current;
    if (!el) return;

    const updateSize = () => {
      setStageSize({
        width: el.clientWidth,
        height: el.clientHeight,
      });
    };
    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, [isOpen, viewMode]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (viewMode === 'single' && e.key === 'ArrowLeft') {
        setActiveIndex((i) => Math.max(0, i - 1));
      } else if (viewMode === 'single' && e.key === 'ArrowRight') {
        setActiveIndex((i) => Math.min(pages.length - 1, i + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, viewMode, pages.length, onClose]);

  if (!isOpen) return null;

  const safeIndex = Math.min(activeIndex, Math.max(0, pages.length - 1));
  const currentPage = pages[safeIndex];

  const fitScale = Math.max(
    0.28,
    Math.min(
      1,
      (stageSize.width - 48) / baseWidthPx,
      (stageSize.height - 40) / baseHeightPx
    )
  );
  const activeScale = zoomMode === 'fit' ? fitScale : zoomMode;

  const gridThumbWidth = 210;
  const gridThumbScale = gridThumbWidth / baseWidthPx;
  const gridThumbHeight = Math.round(baseHeightPx * gridThumbScale);

  const stripThumbWidth = 54;
  const stripThumbScale = stripThumbWidth / baseWidthPx;
  const stripThumbHeight = Math.round(baseHeightPx * stripThumbScale);

  return (
    <div
      className="no-print fixed inset-0 z-50 flex flex-col bg-slate-950/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="ตัวอย่างก่อนพิมพ์และส่งออก PDF"
    >
      {/* Top Toolbar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900 px-4 py-3 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600/20 text-teal-300 border border-teal-500/30">
            <FileText className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-display text-sm font-bold text-white">
              ตัวอย่างก่อนพิมพ์ / ส่งออกไฟล์ PDF ({pages.length} หน้า)
            </h2>
            <p className="text-[11px] text-slate-400">
              {paperSize === 'letter' ? 'US Letter (8.5 × 11 นิ้ว)' : 'A4 (210 × 297 มม.)'} ·{' '}
              {currentPage ? `หน้า ${safeIndex + 1}: ${currentPage.title}` : ''}
            </p>
          </div>
        </div>

        {/* Center View Mode & Zoom */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-lg bg-slate-800 p-1 border border-slate-700">
            <button
              type="button"
              onClick={() => setViewMode('single')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === 'single' ? 'bg-white text-slate-900' : 'text-slate-300 hover:text-white'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>ดูทีละหน้า</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === 'grid' ? 'bg-white text-slate-900' : 'text-slate-300 hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>ดูภาพรวมทั้งเล่ม</span>
            </button>
          </div>

          {viewMode === 'single' && (
            <div className="hidden sm:flex items-center rounded-lg bg-slate-800 p-1 border border-slate-700">
              {(
                [
                  { id: 'fit', label: 'พอดีจอ' },
                  { id: 0.5, label: '50%' },
                  { id: 0.75, label: '75%' },
                  { id: 1, label: '100%' },
                ] as const
              ).map((z) => (
                <button
                  key={String(z.id)}
                  type="button"
                  onClick={() => setZoomMode(z.id)}
                  className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                    zoomMode === z.id ? 'bg-teal-600 text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {z.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={isExporting || pages.length === 0}
            onClick={onDownloadPdf}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-600 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-teal-500 disabled:opacity-60 whitespace-nowrap"
          >
            {isExporting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>
                  {exportProgress
                    ? `กำลังสร้าง PDF (${exportProgress.current}/${exportProgress.total})...`
                    : 'กำลังสร้างไฟล์ PDF...'}
                </span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                <span>ดาวน์โหลดไฟล์ PDF จริง</span>
              </>
            )}
          </button>

          {onOpenViewPreviewHelper && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenViewPreviewHelper();
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-teal-500/40 bg-teal-950/70 px-3 py-2 text-xs font-semibold text-teal-200 transition-colors hover:bg-teal-900 whitespace-nowrap"
            >
              <Presentation className="h-3.5 w-3.5" />
              <span>ทำ View Preview ลงขาย</span>
            </button>
          )}

          <button
            type="button"
            onClick={onBrowserPrint}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>สั่งพิมพ์</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างตัวอย่าง"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Non-blocking Print / Export Notice */}
      {(printHintVisible || exportError) && (
        <div className="border-b border-slate-800 bg-slate-900/95 px-4 py-2.5">
          {exportError ? (
            <div className="mx-auto flex max-w-4xl items-center gap-2 rounded-lg border border-red-500/40 bg-red-950/60 px-3.5 py-2 text-xs text-red-200">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
              <span>เกิดข้อผิดพลาดระหว่างสร้าง PDF: {exportError}</span>
            </div>
          ) : (
            <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 rounded-lg border border-amber-500/30 bg-amber-950/40 px-3.5 py-2 text-xs text-amber-100">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
                <span>
                  หากหน้าต่างพิมพ์ของเบราว์เซอร์ไม่แสดงขึ้นมา (เนื่องจากระบบเปิดแอปอยู่ในกรอบ Preview) ให้กดปุ่ม{' '}
                  <strong className="text-white">“ดาวน์โหลดไฟล์ PDF จริง”</strong> สีเขียวด้านบน แล้วเปิดไฟล์ PDF ที่ดาวน์โหลดเพื่อสั่งพิมพ์หรืออัปโหลดขายได้เลยครับ
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Main Content Stage */}
      {viewMode === 'single' ? (
        <div className="flex flex-1 flex-col overflow-hidden">
          <div
            ref={stageRef}
            className="relative flex flex-1 items-center justify-center overflow-auto p-6"
          >
            {currentPage && (
              <div
                style={{
                  width: Math.round(baseWidthPx * activeScale),
                  height: Math.round(baseHeightPx * activeScale),
                }}
                className="relative shrink-0 shadow-2xl ring-1 ring-white/10"
              >
                <div
                  style={{
                    width: baseWidthPx,
                    height: baseHeightPx,
                    transform: `scale(${activeScale})`,
                    transformOrigin: 'top left',
                  }}
                  className="pointer-events-none select-none overflow-hidden bg-white"
                >
                  {currentPage.node}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Page Controls + Filmstrip */}
          <footer className="border-t border-slate-800 bg-slate-900/95 px-4 py-3">
            <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={safeIndex <= 0}
                  onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700 disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>หน้าก่อนหน้า</span>
                </button>
                <span className="font-mono-num min-w-[90px] text-center text-xs font-bold text-slate-200">
                  หน้า {safeIndex + 1} / {pages.length}
                </span>
                <button
                  type="button"
                  disabled={safeIndex >= pages.length - 1}
                  onClick={() => setActiveIndex((i) => Math.min(pages.length - 1, i + 1))}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700 disabled:opacity-40"
                >
                  <span>หน้าถัดไป</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Quick Thumbnail Strip */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {pages.map((page, idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={page.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      title={`หน้า ${idx + 1}: ${page.title}`}
                      className={`group relative shrink-0 rounded border p-0.5 transition-all ${
                        active
                          ? 'border-teal-400 ring-2 ring-teal-400/50 bg-slate-800'
                          : 'border-slate-700 bg-slate-800/60 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <div
                        style={{ width: stripThumbWidth, height: stripThumbHeight }}
                        className="relative overflow-hidden bg-white"
                      >
                        <div
                          style={{
                            width: baseWidthPx,
                            height: baseHeightPx,
                            transform: `scale(${stripThumbScale})`,
                            transformOrigin: 'top left',
                          }}
                          className="pointer-events-none select-none"
                        >
                          {page.node}
                        </div>
                      </div>
                      <span
                        className={`font-mono-num block text-center text-[10px] font-bold pt-0.5 ${
                          active ? 'text-teal-300' : 'text-slate-400'
                        }`}
                      >
                        {idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </footer>
        </div>
      ) : (
        /* Grid Overview of Full Packet */
        <div className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {pages.map((page, idx) => (
              <button
                key={page.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setViewMode('single');
                }}
                className="group flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900 p-3 text-left transition-all hover:border-teal-500 hover:bg-slate-800/90"
              >
                <div
                  style={{ width: gridThumbWidth, height: gridThumbHeight }}
                  className="relative overflow-hidden rounded bg-white shadow-lg ring-1 ring-black/10 transition-transform group-hover:scale-[1.02]"
                >
                  <div
                    style={{
                      width: baseWidthPx,
                      height: baseHeightPx,
                      transform: `scale(${gridThumbScale})`,
                      transformOrigin: 'top left',
                    }}
                    className="pointer-events-none select-none"
                  >
                    {page.node}
                  </div>
                </div>
                <div className="mt-2.5 w-full">
                  <div className="flex items-center justify-between text-[11px] font-bold text-teal-300">
                    <span className="font-mono-num">หน้า {idx + 1}</span>
                    <span className="text-[10px] font-normal text-slate-400 group-hover:text-teal-200">
                      คลิกเพื่อขยาย
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs font-medium text-slate-200">
                    {page.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
