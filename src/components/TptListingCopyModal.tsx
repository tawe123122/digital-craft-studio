import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  RefreshCw,
  ShieldCheck,
  Wand2,
  X,
} from 'lucide-react';
import {
  analyzeTptCompliance,
  buildTptListingCopy,
  sanitizeTptComplianceText,
  type TptCopyTone,
  type TptListingInput,
} from '../utils/tptListingHelper';

interface TptListingCopyModalProps {
  isOpen: boolean;
  onClose: () => void;
  listingInput: Omit<TptListingInput, 'tone'>;
}

const SAFE_WORD_REPLACEMENTS = [
  { risky: 'Q-Tip', safe: 'Cotton Swab' },
  { risky: 'Velcro', safe: 'Hook-and-Loop' },
  { risky: 'Play-Doh', safe: 'Modeling Dough' },
  { risky: 'Kleenex', safe: 'Facial Tissue' },
  { risky: 'Band-Aid', safe: 'Adhesive Bandage' },
  { risky: 'Onesie', safe: 'Baby Bodysuit' },
];

export default function TptListingCopyModal({
  isOpen,
  onClose,
  listingInput,
}: TptListingCopyModalProps) {
  const [tone, setTone] = useState<TptCopyTone>('natural-teacher');
  const [titleText, setTitleText] = useState('');
  const [descText, setDescText] = useState('');
  const [tagsText, setTagsText] = useState('');
  const [copiedField, setCopiedField] = useState<'title' | 'desc' | 'tags' | null>(null);

  const generated = useMemo(
    () => buildTptListingCopy({ ...listingInput, tone }),
    [listingInput, tone]
  );

  useEffect(() => {
    if (!isOpen) return;
    setTitleText(generated.title);
    setDescText(generated.description);
    setTagsText(generated.safeTags.join(', '));
  }, [isOpen, generated]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const compliance = useMemo(
    () => analyzeTptCompliance(titleText, `${descText}\n${tagsText}`),
    [titleText, descText, tagsText]
  );

  if (!isOpen) return null;

  const handleCopy = (field: 'title' | 'desc' | 'tags', value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const handleAutoFix = () => {
    setTitleText((prev) => sanitizeTptComplianceText(prev));
    setDescText((prev) => sanitizeTptComplianceText(prev));
    setTagsText((prev) => sanitizeTptComplianceText(prev));
  };

  const handleResetToGenerated = () => {
    setTitleText(generated.title);
    setDescText(generated.description);
    setTagsText(generated.safeTags.join(', '));
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-3 sm:p-5 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="ตัวช่วยเขียนคำอธิบายขายบน TPT แบบถูกกฎ"
    >
      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal-700 border border-teal-200">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">
                คำอธิบายสินค้าลงขาย TPT (ปลอดภัยตามกฎ &amp; หลบคำต้องห้าม)
              </h2>
              <p className="text-xs text-slate-500">
                เขียนด้วยประโยคธรรมชาติสไตล์ครูเจ้าของภาษา ปราศจากคำติดเครื่องหมายการค้า (Trademark) และไม่ยัดสแปมคีย์เวิร์ด
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            aria-label="ปิดหน้าต่าง"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="grid flex-1 grid-cols-1 gap-5 overflow-y-auto p-5 lg:grid-cols-12">
          {/* Left Column: Tone & Safe-Word Guide */}
          <div className="space-y-4 lg:col-span-4">
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                สไตล์การเขียนคำอธิบาย (Tone)
              </label>
              <div className="space-y-1.5">
                {[
                  {
                    id: 'natural-teacher' as const,
                    label: 'ครูอเมริกันเป็นธรรมชาติ (แนะนำ)',
                    desc: 'เล่าประโยชน์ห้องเรียน อ่านลื่น ผ่านตรวจ TPT ง่ายสุด',
                  },
                  {
                    id: 'concise-bullets' as const,
                    label: 'กระชับ เน้นหัวข้อสั้นๆ',
                    desc: 'สรุปสิ่งที่ได้เป็นข้อๆ เหมาะกับผู้ซื้อที่รีบตัดสินใจ',
                  },
                  {
                    id: 'homeschool-ot' as const,
                    label: 'เน้นฝึกทักษะ & Homeschool',
                    desc: 'เน้นพัฒนากล้ามเนื้อมือ สมาธิ และการใช้งานที่บ้าน',
                  },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTone(opt.id)}
                    className={`w-full rounded-lg border px-3 py-2 text-left transition-colors ${
                      tone === opt.id
                        ? 'border-teal-700 bg-teal-50 text-teal-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-semibold">{opt.label}</div>
                    <div className="mt-0.5 text-[11px] text-slate-500">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                <ShieldCheck className="h-4 w-4 text-teal-700" />
                <span>คำต้องห้าม vs คำเลี่ยงที่ถูกกฎ 100%</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-600">
                บอทของ TPT มักตรวจจับชื่อแบรนด์จดทะเบียน หากเลี่ยงไปใช้คำสามัญด้านล่างจะลงขายได้อย่างปลอดภัย:
              </p>
              <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white text-[11px]">
                {SAFE_WORD_REPLACEMENTS.map((row) => (
                  <div key={row.risky} className="flex items-center justify-between px-2.5 py-1.5">
                    <span className="font-medium text-red-700 line-through">{row.risky}</span>
                    <span className="font-semibold text-teal-800">{row.safe}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetToGenerated}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>สร้างข้อความใหม่ตามใบงานล่าสุด</span>
            </button>
          </div>

          {/* Right Column: Editable Copy & Live Compliance Scanner */}
          <div className="space-y-4 lg:col-span-8">
            {/* Live Compliance Result Banner */}
            {compliance.isSafe ? (
              <div className="flex items-center justify-between gap-3 rounded-xl border border-teal-200 bg-teal-50 px-4 py-2.5 text-xs text-teal-950">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-700" />
                  <span>
                    <strong>ผ่านเกณฑ์ความปลอดภัย TPT:</strong> ไม่พบคำติดเครื่องหมายการค้า ลิงก์ต้องห้าม หรือสแปมคีย์เวิร์ด ({compliance.wordCount} คำ)
                  </span>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-950">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" />
                    <span>พบ {compliance.issues.length} จุดที่ควรปรับก่อนลงขายบน TPT</span>
                  </div>
                  {compliance.issues.some((i) => i.safeReplacement) && (
                    <button
                      type="button"
                      onClick={handleAutoFix}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-amber-900 px-3 py-1 text-[11px] font-semibold text-white hover:bg-amber-950"
                    >
                      <Wand2 className="h-3 w-3" />
                      <span>แก้คำสุ่มเสี่ยงอัตโนมัติ</span>
                    </button>
                  )}
                </div>
                <ul className="space-y-1 text-[11px] text-amber-950">
                  {compliance.issues.map((issue) => (
                    <li key={issue.id}>
                      • <strong>{issue.foundTerm}:</strong> {issue.reasonTh}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Title Field */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-800">
                  1. ชื่อสินค้าบน TPT (Title)
                </label>
                <button
                  type="button"
                  onClick={() => handleCopy('title', titleText)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {copiedField === 'title' ? (
                    <>
                      <Check className="h-3 w-3 text-teal-700" />
                      <span className="text-teal-800">คัดลอกชื่อแล้ว</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>คัดลอกชื่อสินค้า</span>
                    </>
                  )}
                </button>
              </div>
              <input
                type="text"
                value={titleText}
                onChange={(e) => setTitleText(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-900"
              />
            </div>

            {/* Description Field */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-800">
                  2. คำอธิบายรายละเอียดสินค้า (Product Description)
                </label>
                <button
                  type="button"
                  onClick={() => handleCopy('desc', descText)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-teal-700 px-3 py-1 text-[11px] font-semibold text-white hover:bg-teal-800"
                >
                  {copiedField === 'desc' ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>คัดลอกคำอธิบายแล้ว</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>คัดลอกคำอธิบายทั้งหมด</span>
                    </>
                  )}
                </button>
              </div>
              <textarea
                rows={12}
                value={descText}
                onChange={(e) => setDescText(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-xs leading-relaxed text-slate-900"
              />
            </div>

            {/* Safe Search Tags */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-800">
                  3. คำค้นหาแนะนำที่ปลอดภัย (ใช้ใส่ช่อง Custom Categories / Tags)
                </label>
                <button
                  type="button"
                  onClick={() => handleCopy('tags', tagsText)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {copiedField === 'tags' ? (
                    <>
                      <Check className="h-3 w-3 text-teal-700" />
                      <span className="text-teal-800">คัดลอกแล้ว</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>คัดลอกแท็ก</span>
                    </>
                  )}
                </button>
              </div>
              <input
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
