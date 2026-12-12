import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Download,
  FileText,
  Image as ImageIcon,
  LayoutGrid,
  Loader2,
  Presentation,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  exportNodeToPng,
  exportPreviewSlideToPdf,
  type ExportPaperSize,
} from '../utils/pdfExport';
import type { PreviewPageItem } from './PdfPreviewModal';

export type PreviewBoardTemplate = 'sneak-peek' | 'collage-4' | 'collage-6' | 'etsy-promo';
export type PreviewBoardAccent = 'teal' | 'coral' | 'sunshine' | 'sage' | 'berry' | 'slate';

interface ViewPreviewHelperModalProps {
  isOpen: boolean;
  onClose: () => void;
  pages: PreviewPageItem[];
  paperSize: ExportPaperSize;
  defaultTitle: string;
  defaultSubtitle: string;
  shopName: string;
  defaultHighlights?: string[];
}

const TEMPLATE_OPTIONS: {
  id: PreviewBoardTemplate;
  label: string;
  desc: string;
  maxSlots: number;
  width: number;
  height: number;
  ratioLabel: string;
}[] = [
  {
    id: 'sneak-peek',
    label: 'ปก + แง้มดูข้างใน (TPT / Etsy หน้าแรก)',
    desc: 'โชว์หน้าหลัก + หน้าตัวอย่างเรียงซ้อน พร้อมรายการสิ่งที่ได้ในชุด',
    maxSlots: 4,
    width: 1080,
    height: 810,
    ratioLabel: '4:3 (1080×810)',
  },
  {
    id: 'collage-4',
    label: 'กริดโชว์ 4 หน้าชัดๆ (Sneak Peek)',
    desc: 'แสดงใบงานตัวอย่าง 4 หน้าเต็มตา เหมาะเป็นรูปที่ 2–3 ในร้านค้า',
    maxSlots: 4,
    width: 1080,
    height: 810,
    ratioLabel: '4:3 (1080×810)',
  },
  {
    id: 'collage-6',
    label: 'แผ่นรวม 6 หน้า (TPT Preview PDF)',
    desc: 'ขนาด US Letter แนวตั้ง เหมาะอัปโหลดช่อง Preview File บน TPT',
    maxSlots: 6,
    width: 816,
    height: 1056,
    ratioLabel: 'US Letter (816×1056)',
  },
  {
    id: 'etsy-promo',
    label: 'สไลด์โปรโมทฟีเจอร์ (Etsy Showcase)',
    desc: 'สไลด์แนวนอน โชว์จุดเด่น + ใบงาน 3 หน้าเรียงเอียงแบบมืออาชีพ',
    maxSlots: 3,
    width: 1120,
    height: 700,
    ratioLabel: '16:10 (1120×700)',
  },
];

const ACCENT_PALETTES: Record<
  PreviewBoardAccent,
  {
    label: string;
    swatch: string;
    canvasBg: string;
    surfaceBg: string;
    border: string;
    accentHex: string;
    softAccentHex: string;
    textDark: string;
    textMuted: string;
  }
> = {
  teal: {
    label: 'Teal Studio',
    swatch: '#0f766e',
    canvasBg: '#f0fdfa',
    surfaceBg: '#ffffff',
    border: '#99f6e4',
    accentHex: '#0f766e',
    softAccentHex: '#ccfbf1',
    textDark: '#0f172a',
    textMuted: '#475569',
  },
  coral: {
    label: 'Warm Coral',
    swatch: '#e11d48',
    canvasBg: '#fff1f2',
    surfaceBg: '#ffffff',
    border: '#fecdd3',
    accentHex: '#be123c',
    softAccentHex: '#ffe4e6',
    textDark: '#0f172a',
    textMuted: '#475569',
  },
  sunshine: {
    label: 'Amber Honey',
    swatch: '#d97706',
    canvasBg: '#fffbeb',
    surfaceBg: '#ffffff',
    border: '#fde68a',
    accentHex: '#b45309',
    softAccentHex: '#fef3c7',
    textDark: '#0f172a',
    textMuted: '#475569',
  },
  sage: {
    label: 'Sage Olive',
    swatch: '#15803d',
    canvasBg: '#f0fdf4',
    surfaceBg: '#ffffff',
    border: '#bbf7d0',
    accentHex: '#15803d',
    softAccentHex: '#dcfce7',
    textDark: '#0f172a',
    textMuted: '#475569',
  },
  berry: {
    label: 'Berry Plum',
    swatch: '#7e22ce',
    canvasBg: '#faf5ff',
    surfaceBg: '#ffffff',
    border: '#e9d5ff',
    accentHex: '#6b21a8',
    softAccentHex: '#f3e8ff',
    textDark: '#0f172a',
    textMuted: '#475569',
  },
  slate: {
    label: 'Clean Neutral',
    swatch: '#334155',
    canvasBg: '#f8fafc',
    surfaceBg: '#ffffff',
    border: '#cbd5e1',
    accentHex: '#0f172a',
    softAccentHex: '#e2e8f0',
    textDark: '#0f172a',
    textMuted: '#475569',
  },
};

function pickRecommendedIndices(pages: PreviewPageItem[], maxSlots: number, offset = 0): number[] {
  const nonTouIndices = pages
    .map((p, idx) => ({ p, idx }))
    .filter(({ p }) => p.id !== 'tou-compliance-page')
    .map(({ idx }) => idx);

  const pool = nonTouIndices.length > 0 ? nonTouIndices : pages.map((_, idx) => idx);
  if (pool.length === 0) return [];
  if (pool.length <= maxSlots) {
    return pool.map((_, i) => pool[(i + offset) % pool.length]);
  }

  // Always include index 0 (usually cover or main sheet) when offset === 0, then spread across the rest
  const picked: number[] = [];
  if (offset === 0) {
    picked.push(pool[0]);
    const rest = pool.slice(1);
    const step = Math.max(1, Math.floor(rest.length / Math.max(1, maxSlots - 1)));
    for (let i = 0; i < rest.length && picked.length < maxSlots; i += step) {
      picked.push(rest[i]);
    }
    for (const idx of rest) {
      if (picked.length >= maxSlots) break;
      if (!picked.includes(idx)) picked.push(idx);
    }
  } else {
    for (let i = 0; i < maxSlots; i++) {
      const candidate = pool[(offset + i * 2) % pool.length];
      if (!picked.includes(candidate)) {
        picked.push(candidate);
      }
    }
    for (const idx of pool) {
      if (picked.length >= maxSlots) break;
      if (!picked.includes(idx)) picked.push(idx);
    }
  }
  return picked.slice(0, maxSlots);
}

export default function ViewPreviewHelperModal({
  isOpen,
  onClose,
  pages,
  paperSize,
  defaultTitle,
  defaultSubtitle,
  shopName,
  defaultHighlights,
}: ViewPreviewHelperModalProps) {
  const [template, setTemplate] = useState<PreviewBoardTemplate>('sneak-peek');
  const [accent, setAccent] = useState<PreviewBoardAccent>('teal');
  const [headline, setHeadline] = useState(defaultTitle || 'Printable Worksheet Packet');
  const [subheadline, setSubheadline] = useState(
    defaultSubtitle || 'No-Prep Print & Go Activities for Preschool & Kindergarten'
  );
  const [kickerText, setKickerText] = useState('INSTANT PDF DOWNLOAD · NO PREP');
  const [highlightsText, setHighlightsText] = useState(
    (defaultHighlights && defaultHighlights.length > 0
      ? defaultHighlights
      : [
          'Print-Ready US Letter & A4 Format',
          'Engaging Kid-Friendly Illustrations',
          'Easy-to-Follow Practice Layouts',
          'Great for Morning Work & Centers',
        ]
    ).join('\n')
  );
  const [showWatermark, setShowWatermark] = useState(true);
  const [watermarkWord, setWatermarkWord] = useState('PREVIEW');
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [rotateOffset, setRotateOffset] = useState(0);

  const [isExportingPng, setIsExportingPng] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const exportBoardRef = useRef<HTMLDivElement>(null);
  const prevIsOpenRef = useRef(false);
  const [stageSize, setStageSize] = useState({ width: 780, height: 620 });

  const activeTemplateMeta =
    TEMPLATE_OPTIONS.find((t) => t.id === template) ?? TEMPLATE_OPTIONS[0];
  const palette = ACCENT_PALETTES[accent];

  // Intrinsic CSS pixel dimensions of US Letter (8.5x11in) or A4 (210x297mm) at 96dpi
  const pageBaseW = paperSize === 'letter' ? 816 : 793.7;
  const pageBaseH = paperSize === 'letter' ? 1056 : 1122.52;

  // Sync defaults cleanly ONLY when modal transitions from closed -> open
  useEffect(() => {
    const justOpened = isOpen && !prevIsOpenRef.current;
    prevIsOpenRef.current = isOpen;
    if (!justOpened) return;

    setHeadline(defaultTitle || 'Printable Worksheet Packet');
    setSubheadline(
      defaultSubtitle || 'No-Prep Print & Go Activities for Preschool & Kindergarten'
    );
    if (defaultHighlights && defaultHighlights.length > 0) {
      setHighlightsText(defaultHighlights.join('\n'));
    }
    setExportError(null);
    setRotateOffset(0);
    setSelectedIndices(pickRecommendedIndices(pages, activeTemplateMeta.maxSlots, 0));
  }, [isOpen, defaultTitle, defaultSubtitle, defaultHighlights, pages, activeTemplateMeta.maxSlots]);

  // Adjust selected count when switching templates
  useEffect(() => {
    if (!isOpen) return;
    setSelectedIndices((prev) => {
      const valid = prev.filter((idx) => idx >= 0 && idx < pages.length);
      if (valid.length >= activeTemplateMeta.maxSlots) {
        return valid.slice(0, activeTemplateMeta.maxSlots);
      }
      const fallback = pickRecommendedIndices(pages, activeTemplateMeta.maxSlots, rotateOffset);
      const merged = [...valid];
      for (const idx of fallback) {
        if (merged.length >= activeTemplateMeta.maxSlots) break;
        if (!merged.includes(idx)) merged.push(idx);
      }
      return merged;
    });
  }, [template, isOpen, pages.length, activeTemplateMeta.maxSlots, rotateOffset]);

  // ResizeObserver for stage scaling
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
  }, [isOpen, template]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const featuredPages = useMemo(() => {
    const resolved = selectedIndices
      .map((idx) => ({ idx, item: pages[idx] }))
      .filter((entry): entry is { idx: number; item: PreviewPageItem } => Boolean(entry.item));
    if (resolved.length > 0) return resolved;
    return pages.slice(0, activeTemplateMeta.maxSlots).map((item, idx) => ({ idx, item }));
  }, [selectedIndices, pages, activeTemplateMeta.maxSlots]);

  const highlightBullets = useMemo(
    () =>
      highlightsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 5),
    [highlightsText]
  );

  if (!isOpen) return null;

  const fitScale = Math.max(
    0.25,
    Math.min(
      0.95,
      (stageSize.width - 48) / activeTemplateMeta.width,
      (stageSize.height - 48) / activeTemplateMeta.height
    )
  );

  const togglePageSlot = (pageIdx: number) => {
    setSelectedIndices((prev) => {
      if (prev.includes(pageIdx)) {
        if (prev.length <= 1) return prev;
        return prev.filter((i) => i !== pageIdx);
      }
      if (prev.length >= activeTemplateMeta.maxSlots) {
        return [...prev.slice(1), pageIdx];
      }
      return [...prev, pageIdx];
    });
  };

  const handleAutoPick = () => {
    setRotateOffset(0);
    setSelectedIndices(pickRecommendedIndices(pages, activeTemplateMeta.maxSlots, 0));
  };

  const handleRotatePick = () => {
    const nextOffset = rotateOffset + 1;
    setRotateOffset(nextOffset);
    setSelectedIndices(pickRecommendedIndices(pages, activeTemplateMeta.maxSlots, nextOffset));
  };

  const handleDownloadPng = async () => {
    if (!exportBoardRef.current || isExportingPng || isExportingPdf) return;
    setExportError(null);
    setIsExportingPng(true);
    try {
      await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
      const slug = `view-preview-${template}`;
      await exportNodeToPng(exportBoardRef.current, `${slug}.png`, 2);
    } catch (err) {
      setExportError(
        err instanceof Error ? err.message : 'ไม่สามารถสร้างไฟล์ภาพ PNG ได้ กรุณาลองใหม่อีกครั้ง'
      );
    } finally {
      setIsExportingPng(false);
    }
  };

  const handleDownloadPreviewPdf = async () => {
    if (!exportBoardRef.current || isExportingPng || isExportingPdf) return;
    setExportError(null);
    setIsExportingPdf(true);
    try {
      await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
      const slug = `view-preview-${template}`;
      await exportPreviewSlideToPdf(
        exportBoardRef.current,
        activeTemplateMeta.width,
        activeTemplateMeta.height,
        `${slug}.pdf`
      );
    } catch (err) {
      setExportError(
        err instanceof Error ? err.message : 'ไม่สามารถสร้างไฟล์ PDF ได้ กรุณาลองใหม่อีกครั้ง'
      );
    } finally {
      setIsExportingPdf(false);
    }
  };

  const renderScaledPageCard = (
    item: PreviewPageItem,
    targetWidth: number,
    options?: { showWatermark?: boolean; badgeText?: string }
  ) => {
    const scale = targetWidth / pageBaseW;
    const targetHeight = Math.round(pageBaseH * scale);
    const wm = (watermarkWord || 'PREVIEW').trim() || 'PREVIEW';

    return (
      <div
        style={{ width: targetWidth, height: targetHeight }}
        className="relative shrink-0 overflow-hidden rounded-lg bg-white shadow-xl ring-1 ring-slate-900/10"
      >
        <div
          style={{
            width: pageBaseW,
            height: pageBaseH,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className="pointer-events-none select-none bg-white"
        >
          {item.node}
        </div>

        {options?.showWatermark && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
            <div
              style={{
                color: palette.accentHex,
                borderColor: palette.accentHex,
              }}
              className="-rotate-[28deg] rounded-md border-2 bg-white/75 px-3 py-1 text-center font-display text-sm font-extrabold tracking-[0.22em] opacity-80 shadow-sm"
            >
              {wm}
            </div>
          </div>
        )}

        {options?.badgeText && (
          <div
            style={{ backgroundColor: palette.accentHex }}
            className="absolute bottom-2 left-2 rounded px-2 py-0.5 text-[10px] font-bold tracking-wide text-white shadow"
          >
            {options.badgeText}
          </div>
        )}
      </div>
    );
  };

  const nonTouCount = pages.filter((p) => p.id !== 'tou-compliance-page').length;

  const renderPreviewBoard = () => {
    const { width, height } = activeTemplateMeta;
    const effectiveShop = shopName || 'Your Shop Name';

    /* 1. SNEAK PEEK: Cover / Main + Fanned Inside Pages (1080 x 810) */
    if (template === 'sneak-peek') {
      const hero = featuredPages[0];
      const peek1 = featuredPages[1] ?? featuredPages[0];
      const peek2 = featuredPages[2] ?? featuredPages[1] ?? featuredPages[0];
      const peek3 = featuredPages[3] ?? featuredPages[2] ?? featuredPages[0];

      return (
        <div
          style={{
            width,
            height,
            backgroundColor: palette.canvasBg,
          }}
          className="relative flex flex-col justify-between overflow-hidden p-11 text-slate-900"
        >
          {/* Decorative soft geometric corner frame */}
          <div
            style={{ borderColor: palette.border }}
            className="pointer-events-none absolute inset-5 rounded-2xl border-2 bg-white/45"
          />

          <div className="relative z-10 grid flex-1 grid-cols-12 items-center gap-8">
            {/* Left Copy Column */}
            <div className="col-span-5 flex flex-col justify-between space-y-5 pl-3">
              <div>
                <div
                  style={{ color: palette.accentHex }}
                  className="text-xs font-extrabold uppercase tracking-[0.16em]"
                >
                  {kickerText || 'INSTANT PDF DOWNLOAD · NO PREP'}
                </div>
                <h2 className="font-display mt-3 text-[34px] font-extrabold leading-[1.12] tracking-tight text-slate-900">
                  {headline}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{subheadline}</p>
              </div>

              <div
                style={{ borderColor: palette.border }}
                className="rounded-xl border bg-white/90 p-4 shadow-sm"
              >
                <div
                  style={{ color: palette.accentHex }}
                  className="text-[11px] font-bold uppercase tracking-wider"
                >
                  What&apos;s Included Inside
                </div>
                <ul className="mt-2.5 space-y-2 text-xs font-medium text-slate-700">
                  {highlightBullets.map((line, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span
                        style={{ color: palette.accentHex }}
                        className="mt-0.5 text-xs font-extrabold"
                      >
                        ✓
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                <span className="font-mono-num">{nonTouCount} Printable Pages</span>
                <span aria-hidden="true">·</span>
                <span>{paperSize === 'letter' ? 'US Letter 8.5×11"' : 'A4 Format'}</span>
                <span aria-hidden="true">·</span>
                <span>{effectiveShop}</span>
              </div>
            </div>

            {/* Right Fanned Pages Mockup */}
            <div className="col-span-7 relative flex h-[640px] items-center justify-center pr-2">
              {peek3 && (
                <div
                  style={{ transform: 'translate(135px, -28px) rotate(6deg)' }}
                  className="absolute"
                >
                  {renderScaledPageCard(peek3.item, 245, {
                    showWatermark,
                    badgeText: `Page ${peek3.idx + 1}`,
                  })}
                </div>
              )}
              {peek2 && (
                <div
                  style={{ transform: 'translate(-120px, 34px) rotate(-6deg)' }}
                  className="absolute"
                >
                  {renderScaledPageCard(peek2.item, 245, {
                    showWatermark,
                    badgeText: `Page ${peek2.idx + 1}`,
                  })}
                </div>
              )}
              {peek1 && peek1.idx !== hero?.idx && (
                <div
                  style={{ transform: 'translate(115px, 78px) rotate(3deg)' }}
                  className="absolute"
                >
                  {renderScaledPageCard(peek1.item, 250, {
                    showWatermark,
                    badgeText: `Page ${peek1.idx + 1}`,
                  })}
                </div>
              )}
              {hero && (
                <div className="relative z-20" style={{ transform: 'translate(-18px, -12px)' }}>
                  {renderScaledPageCard(hero.item, 315, {
                    showWatermark: showWatermark && hero.idx > 0,
                    badgeText: hero.idx === 0 ? 'Cover / Page 1' : `Page ${hero.idx + 1}`,
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    /* 2. COLLAGE-4: Crisp 4-Up Sneak Peek Grid (1080 x 810) */
    if (template === 'collage-4') {
      const slots = featuredPages.slice(0, 4);
      return (
        <div
          style={{
            width,
            height,
            backgroundColor: palette.canvasBg,
          }}
          className="flex flex-col justify-between overflow-hidden p-10 text-slate-900"
        >
          {/* Header Bar */}
          <div className="flex items-end justify-between border-b border-slate-300/70 pb-4">
            <div className="max-w-2xl">
              <div
                style={{ color: palette.accentHex }}
                className="text-xs font-extrabold uppercase tracking-[0.16em]"
              >
                SNEAK PEEK · {kickerText || 'SAMPLE PAGES INSIDE'}
              </div>
              <h2 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-slate-900 truncate">
                {headline}
              </h2>
              <p className="mt-1 text-xs text-slate-600 truncate">{subheadline}</p>
            </div>
            <div className="text-right text-xs font-semibold text-slate-600 shrink-0">
              <div style={{ color: palette.accentHex }} className="font-bold">
                {effectiveShop}
              </div>
              <div className="font-mono-num text-[11px] text-slate-500">
                {nonTouCount} Pages Total · {paperSize === 'letter' ? 'US Letter' : 'A4'}
              </div>
            </div>
          </div>

          {/* 4-Up Page Row */}
          <div className="my-auto grid grid-cols-4 items-center gap-5 py-4">
            {slots.map((entry, i) => (
              <div key={`${entry.item.id}-${i}`} className="flex flex-col items-center">
                {renderScaledPageCard(entry.item, 226, {
                  showWatermark,
                })}
                <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
                  <span className="font-mono-num" style={{ color: palette.accentHex }}>
                    Page {entry.idx + 1}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="max-w-[140px] truncate font-medium text-slate-600">
                    {entry.item.title}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Footer Highlight Strip */}
          <div
            style={{ borderColor: palette.border }}
            className="flex items-center justify-between rounded-xl border bg-white/90 px-5 py-3 text-xs text-slate-700"
          >
            <div className="flex items-center gap-4 font-semibold">
              {highlightBullets.slice(0, 3).map((b, i) => (
                <span key={i} className="inline-flex items-center gap-1.5">
                  <span style={{ color: palette.accentHex }}>✓</span>
                  <span>{b}</span>
                </span>
              ))}
            </div>
            <span className="font-bold" style={{ color: palette.accentHex }}>
              Full Packet Ready to Print
            </span>
          </div>
        </div>
      );
    }

    /* 3. COLLAGE-6: US Letter Portrait TPT Preview PDF Sheet (816 x 1056) */
    if (template === 'collage-6') {
      const slots = featuredPages.slice(0, 6);
      return (
        <div
          style={{
            width,
            height,
            backgroundColor: palette.canvasBg,
          }}
          className="flex flex-col justify-between overflow-hidden p-9 text-slate-900"
        >
          {/* Top Branded Banner */}
          <div
            style={{ backgroundColor: palette.accentHex }}
            className="rounded-xl px-6 py-4 text-white shadow-sm"
          >
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-white/85">
              <span>PRODUCT PREVIEW · SAMPLE PAGES</span>
              <span>{effectiveShop}</span>
            </div>
            <h2 className="font-display mt-1 text-2xl font-extrabold leading-tight tracking-tight">
              {headline}
            </h2>
            <p className="mt-1 text-xs text-white/90">{subheadline}</p>
          </div>

          {/* 3 Columns x 2 Rows = 6 Worksheet Thumbnails */}
          <div className="my-auto grid grid-cols-3 gap-x-5 gap-y-5 py-4">
            {slots.map((entry, i) => (
              <div key={`${entry.item.id}-${i}`} className="flex flex-col items-center">
                {renderScaledPageCard(entry.item, 224, {
                  showWatermark,
                })}
                <div className="mt-1.5 text-center text-[10px] font-bold text-slate-700">
                  <span className="font-mono-num" style={{ color: palette.accentHex }}>
                    Sample {i + 1} (Page {entry.idx + 1})
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom TPT Preview Notice */}
          <div
            style={{ borderColor: palette.border }}
            className="flex items-center justify-between rounded-xl border bg-white px-5 py-3 text-xs"
          >
            <div>
              <div className="font-bold text-slate-900">
                Includes {nonTouCount} High-Resolution Printable Pages ({paperSize === 'letter' ? 'US Letter' : 'A4'})
              </div>
              <div className="mt-0.5 text-[11px] text-slate-500">
                Full download includes clean, unwatermarked pages ready to print and use!
              </div>
            </div>
            <div
              style={{ backgroundColor: palette.softAccentHex, color: palette.accentHex }}
              className="rounded-lg px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider shrink-0"
            >
              Print &amp; Go PDF
            </div>
          </div>
        </div>
      );
    }

    /* 4. ETSY-PROMO: Wide Feature Showcase Slide (1120 x 700) */
    const promoSlots = featuredPages.slice(0, 3);
    return (
      <div
        style={{
          width,
          height,
          backgroundColor: palette.canvasBg,
        }}
        className="flex flex-col justify-between overflow-hidden p-10 text-slate-900"
      >
        <div className="flex items-start justify-between gap-8">
          <div className="max-w-xl">
            <div
              style={{ color: palette.accentHex }}
              className="text-xs font-extrabold uppercase tracking-[0.16em]"
            >
              {kickerText || 'PRINTABLE WORKBOOK · DIGITAL DOWNLOAD'}
            </div>
            <h2 className="font-display mt-1.5 text-[34px] font-extrabold leading-tight tracking-tight text-slate-900">
              {headline}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">{subheadline}</p>
          </div>

          <div
            style={{ borderColor: palette.border }}
            className="rounded-xl border bg-white px-4 py-3 text-xs shadow-sm shrink-0 min-w-[260px]"
          >
            <div
              style={{ color: palette.accentHex }}
              className="text-[11px] font-extrabold uppercase tracking-wider"
            >
              Packet Highlights
            </div>
            <ul className="mt-2 space-y-1.5 text-[11px] font-semibold text-slate-700">
              {highlightBullets.slice(0, 3).map((line, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <span style={{ color: palette.accentHex }}>✓</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3 Stepped Page Showcase */}
        <div className="flex flex-1 items-center justify-center gap-9 pt-3">
          {promoSlots.map((entry, idx) => {
            const rot = idx === 0 ? '-3deg' : idx === 2 ? '3deg' : '0deg';
            const yShift = idx === 1 ? '-10px' : '8px';
            return (
              <div
                key={`${entry.item.id}-${idx}`}
                style={{ transform: `translateY(${yShift}) rotate(${rot})` }}
                className="flex flex-col items-center"
              >
                {renderScaledPageCard(entry.item, 272, {
                  showWatermark,
                  badgeText: `Page ${entry.idx + 1}`,
                })}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t border-slate-300/70 pt-3 text-xs font-semibold text-slate-600">
          <span>
            Created by <strong className="text-slate-900">{effectiveShop}</strong>
          </span>
          <span className="font-mono-num">
            {nonTouCount} Pages · {paperSize === 'letter' ? 'US Letter (8.5×11")' : 'A4'} · Instant PDF
          </span>
        </div>
      </div>
    );
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex flex-col bg-slate-950/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="ตัวช่วยทำภาพ View Preview ลงขาย TPT และ Etsy"
    >
      {/* Top Toolbar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900 px-4 py-3 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600/20 text-teal-300 border border-teal-500/30">
            <Presentation className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-display text-sm font-bold text-white">
              ตัวช่วยทำ View Preview (ภาพตัวอย่าง &amp; ไฟล์ Preview ลงขาย TPT / Etsy)
            </h2>
            <p className="text-[11px] text-slate-400">
              {activeTemplateMeta.label} · ขนาดเอาต์พุต{' '}
              <span className="font-mono-num">{activeTemplateMeta.ratioLabel}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isExportingPng || isExportingPdf || pages.length === 0}
            onClick={handleDownloadPng}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-teal-500/50 bg-teal-600 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-teal-500 disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            {isExportingPng ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>กำลังสร้าง PNG...</span>
              </>
            ) : (
              <>
                <ImageIcon className="h-4 w-4" />
                <span>ดาวน์โหลดภาพ Preview (PNG)</span>
              </>
            )}
          </button>

          <button
            type="button"
            disabled={isExportingPng || isExportingPdf || pages.length === 0}
            onClick={handleDownloadPreviewPdf}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-700 disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            {isExportingPdf ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>กำลังสร้าง PDF...</span>
              </>
            ) : (
              <>
                <FileText className="h-4 w-4" />
                <span>ดาวน์โหลด View Preview (PDF)</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดตัวช่วยทำ View Preview"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </header>

      {exportError && (
        <div className="border-b border-slate-800 bg-red-950/70 px-4 py-2 text-xs text-red-200">
          <div className="mx-auto flex max-w-5xl items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
            <span>{exportError}</span>
          </div>
        </div>
      )}

      {/* Main Split Studio */}
      <div className="flex flex-1 flex-col overflow-hidden lg:flex-row">
        {/* Left Sidebar: Preview Settings */}
        <aside className="w-full shrink-0 overflow-y-auto border-b border-slate-800 bg-slate-900/95 p-4 text-slate-200 lg:w-96 lg:border-b-0 lg:border-r space-y-4">
          {/* 1. Template Style */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-white">
              <LayoutGrid className="h-3.5 w-3.5 text-teal-400" />
              <span>1. เลือกรูปแบบการจัดหน้า View Preview</span>
            </label>
            <div className="space-y-1.5">
              {TEMPLATE_OPTIONS.map((opt) => {
                const active = template === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTemplate(opt.id)}
                    className={`w-full rounded-lg border px-3 py-2 text-left transition-colors ${
                      active
                        ? 'border-teal-500 bg-teal-950/60 text-white'
                        : 'border-slate-800 bg-slate-800/60 text-slate-300 hover:border-slate-700 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold">{opt.label}</span>
                      <span className="font-mono-num text-[10px] text-slate-400 shrink-0">
                        {opt.maxSlots} หน้า
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-400 leading-snug">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Page Slots Picker */}
          <div className="border-t border-slate-800 pt-3.5">
            <div className="flex items-center justify-between gap-2 mb-2">
              <label className="text-xs font-bold text-white">
                2. เลือกหน้าใบงานที่จะโชว์ ({featuredPages.length}/{activeTemplateMeta.maxSlots})
              </label>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleAutoPick}
                  className="rounded border border-slate-700 bg-slate-800 px-2 py-1 text-[10px] font-semibold text-teal-300 hover:bg-slate-700"
                >
                  แนะนำอัตโนมัติ
                </button>
                {pages.length > 1 && (
                  <button
                    type="button"
                    onClick={handleRotatePick}
                    title="สลับชุดหน้าตัวอย่างถัดไป"
                    className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-800 px-2 py-1 text-[10px] font-semibold text-slate-200 hover:bg-slate-700"
                  >
                    <RefreshCw className="h-3 w-3" />
                    <span>สลับหน้า</span>
                  </button>
                )}
              </div>
            </div>

            <div className="max-h-36 space-y-1 overflow-y-auto pr-1">
              {pages.map((p, idx) => {
                const isPicked = selectedIndices.includes(idx);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => togglePageSlot(idx)}
                    className={`flex w-full items-center justify-between gap-2 rounded-md border px-2.5 py-1.5 text-left text-[11px] transition-colors ${
                      isPicked
                        ? 'border-teal-500/70 bg-teal-950/50 text-white'
                        : 'border-slate-800 bg-slate-800/40 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                    }`}
                  >
                    <span className="truncate">
                      <span className="font-mono-num mr-1.5 text-slate-500">{idx + 1}.</span>
                      {p.title}
                    </span>
                    {isPicked && <Check className="h-3.5 w-3.5 shrink-0 text-teal-400" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Accent & Watermark Protection */}
          <div className="border-t border-slate-800 pt-3.5 space-y-3">
            <div>
              <label className="block text-xs font-bold text-white mb-1.5">
                3. โทนสีกรอบพื้นหลัง Preview
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {(Object.entries(ACCENT_PALETTES) as [PreviewBoardAccent, (typeof ACCENT_PALETTES)['teal']][]).map(
                  ([key, val]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setAccent(key)}
                      className={`flex items-center gap-1.5 rounded-md border px-2 py-1.5 text-[11px] font-medium transition-colors ${
                        accent === key
                          ? 'border-teal-400 bg-slate-800 text-white'
                          : 'border-slate-800 bg-slate-800/50 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span
                        style={{ backgroundColor: val.swatch }}
                        className="h-3 w-3 shrink-0 rounded-full"
                      />
                      <span className="truncate">{val.label.split(' ')[0]}</span>
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="rounded-lg border border-slate-800 bg-slate-800/40 p-2.5 space-y-2">
              <label className="flex items-center justify-between gap-2 text-xs font-semibold text-white cursor-pointer">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-teal-400" />
                  <span>ใส่ลายน้ำกันคัดลอก (Preview Watermark)</span>
                </span>
                <input
                  type="checkbox"
                  checked={showWatermark}
                  onChange={(e) => setShowWatermark(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-600 text-teal-600"
                />
              </label>
              {showWatermark && (
                <input
                  type="text"
                  value={watermarkWord}
                  onChange={(e) => setWatermarkWord(e.target.value)}
                  placeholder="PREVIEW"
                  className="w-full rounded border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-white"
                />
              )}
            </div>
          </div>

          {/* 4. Marketing Text */}
          <div className="border-t border-slate-800 pt-3.5 space-y-2.5">
            <label className="block text-xs font-bold text-white">
              4. ข้อความบนภาพ Preview (ภาษาอังกฤษสำหรับลงขาย)
            </label>
            <div>
              <span className="block text-[10px] text-slate-400">แถบข้อความบนสุด (Kicker)</span>
              <input
                type="text"
                value={kickerText}
                onChange={(e) => setKickerText(e.target.value)}
                className="mt-1 w-full rounded border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-white"
              />
            </div>
            <div>
              <span className="block text-[10px] text-slate-400">ชื่อชุดสินค้าหลัก (Headline)</span>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="mt-1 w-full rounded border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-white"
              />
            </div>
            <div>
              <span className="block text-[10px] text-slate-400">คำอธิบายสั้น (Subtitle)</span>
              <input
                type="text"
                value={subheadline}
                onChange={(e) => setSubheadline(e.target.value)}
                className="mt-1 w-full rounded border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-white"
              />
            </div>
            <div>
              <span className="block text-[10px] text-slate-400">จุดเด่นในชุด (บรรทัดละ 1 ข้อ)</span>
              <textarea
                rows={3}
                value={highlightsText}
                onChange={(e) => setHighlightsText(e.target.value)}
                className="mt-1 w-full rounded border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-white"
              />
            </div>
          </div>
        </aside>

        {/* Center Live Scaled Preview Stage */}
        <div
          ref={stageRef}
          className="relative flex flex-1 items-center justify-center overflow-auto p-6"
        >
          <div
            style={{
              width: Math.round(activeTemplateMeta.width * fitScale),
              height: Math.round(activeTemplateMeta.height * fitScale),
            }}
            className="relative shrink-0 shadow-2xl ring-1 ring-white/15 rounded-xl overflow-hidden"
          >
            <div
              style={{
                width: activeTemplateMeta.width,
                height: activeTemplateMeta.height,
                transform: `scale(${fitScale})`,
                transformOrigin: 'top left',
              }}
              className="pointer-events-none select-none"
            >
              {renderPreviewBoard()}
            </div>
          </div>
        </div>
      </div>

      {/* Off-screen unscaled 1:1 capture container for sharp PNG & PDF export */}
      <div
        aria-hidden="true"
        className="fixed -left-[99999px] top-0 pointer-events-none"
      >
        <div ref={exportBoardRef}>{renderPreviewBoard()}</div>
      </div>
    </div>
  );
}
