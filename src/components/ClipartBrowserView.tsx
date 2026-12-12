import { useState } from 'react';
import { CheckCircle2, Download, Palette, Search } from 'lucide-react';
import {
  CLIPART_CATEGORIES,
  CLIPART_LIBRARY,
  type ClipartCategory,
  type ClipartItem,
  type ClipartMode,
} from '../data/clipartLibrary';

interface ClipartBrowserViewProps {
  onUseInWorksheet: (clipartId: string) => void;
}

function downloadSvgFile(item: ClipartItem, mode: ClipartMode) {
  const svgEl = document.getElementById(`clipart-export-${item.id}`);
  if (!svgEl) return;
  const serializer = new XMLSerializer();
  const source = serializer.serializeToString(svgEl);
  const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${item.id}_${mode}.svg`;
  a.click();
  URL.revokeObjectURL(url);
}

function downloadPngFile(item: ClipartItem, mode: ClipartMode) {
  const svgEl = document.getElementById(`clipart-export-${item.id}`);
  if (!svgEl) return;
  const serializer = new XMLSerializer();
  const source = serializer.serializeToString(svgEl);
  const svgBlob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, 600, 600);
      ctx.drawImage(img, 0, 0, 600, 600);
      const pngUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = pngUrl;
      a.download = `${item.id}_${mode}_600px.png`;
      a.click();
    }
    URL.revokeObjectURL(url);
  };
  img.src = url;
}

export default function ClipartBrowserView({ onUseInWorksheet }: ClipartBrowserViewProps) {
  const [mode, setMode] = useState<ClipartMode>('color');
  const [category, setCategory] = useState<'ทั้งหมด' | ClipartCategory>('ทั้งหมด');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filtered = CLIPART_LIBRARY.filter((c) => {
    const matchesCategory = category === 'ทั้งหมด' || c.category === category;
    const matchesSearch =
      !normalizedQuery ||
      c.nameTh.toLowerCase().includes(normalizedQuery) ||
      c.nameEn.toLowerCase().includes(normalizedQuery) ||
      c.id.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-7">
      <section className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-teal-700">
            <Palette className="h-4 w-4" />
            <span>คลังตัวการ์ตูนปลอดลิขสิทธิ์ {CLIPART_LIBRARY.length} แบบ</span>
          </div>
          <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-900">
            ตัวการ์ตูนสำหรับใบงานเด็กเล็ก &amp; หน้าปก (ถูกกฎ TPT และ Etsy 100%)
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            ภาพเวกเตอร์ทั้ง {CLIPART_LIBRARY.length} รูปถูกวาดขึ้นใหม่ภายในระบบนี้โดยไม่มีลายน้ำและไม่ติดลิขสิทธิ์ตัวละครภายนอก
            สลับได้ทั้งแบบ <strong>ขาว-ดำ</strong> เพื่อประหยัดหมึกในใบงาน และ <strong>สีพาสเทล</strong> เพื่อทำปกสินค้าและเกมจับคู่
          </p>
        </div>

        <div className="flex items-center gap-1 self-start rounded-lg bg-slate-100 p-1 shrink-0">
          <button
            type="button"
            onClick={() => setMode('bw')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              mode === 'bw' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ขาว-ดำ (พิมพ์ประหยัดหมึก)
          </button>
          <button
            type="button"
            onClick={() => setMode('color')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              mode === 'color' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            สีพาสเทล (ทำปกสินค้า)
          </button>
        </div>
      </section>

      {/* Search & Category Filter */}
      <div className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาตัวการ์ตูน (เช่น กระต่าย, dino, car)..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 text-xs text-teal-800 font-medium">
            <CheckCircle2 className="h-4 w-4 text-teal-700" />
            <span>แสดง {filtered.length} จาก {CLIPART_LIBRARY.length} ตัว · ใช้เชิงพาณิชย์ได้ทันที</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
          {(['ทั้งหมด', ...CLIPART_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                category === cat ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm font-medium text-slate-800">ไม่พบตัวการ์ตูนที่ตรงกับ “{searchQuery}”</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setCategory('ทั้งหมด');
            }}
            className="mt-3 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            แสดงทั้งหมด {CLIPART_LIBRARY.length} ตัว
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{item.category}</span>
                  <span className="font-mono-num">SVG / PNG</span>
                </div>

                <div className="mt-3 flex h-32 items-center justify-center rounded-lg border border-slate-100 bg-slate-50/70">
                  <svg
                    id={`clipart-export-${item.id}`}
                    viewBox="0 0 100 100"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-24 w-24"
                  >
                    {item.render(mode)}
                  </svg>
                </div>

                <div className="mt-3 flex items-baseline justify-between">
                  <h2 className="font-display text-sm font-semibold text-slate-900">{item.nameTh}</h2>
                  <span className="text-xs text-slate-500">{item.nameEn}</span>
                </div>
              </div>

              <div className="mt-4 space-y-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => onUseInWorksheet(item.id)}
                  className="w-full rounded-lg bg-teal-700 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800"
                >
                  ใส่ในใบงานลากเส้นทันที
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => downloadPngFile(item, mode)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>โหลด PNG</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadSvgFile(item, mode)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>โหลด SVG</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
