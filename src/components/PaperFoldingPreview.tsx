import { ClipartSvg, type ClipartMode } from '../data/clipartLibrary';

export type PaperFoldingTemplateId =
  | 'half-heart'
  | 'accordion-caterpillar'
  | 'gate-fold'
  | 'corner-bookmark'
  | 'mini-booklet'
  | 'crease-strips'
  | 'butterfly-symmetry'
  | 'pocket-envelope';

export interface FoldingTemplateMeta {
  id: PaperFoldingTemplateId;
  labelTh: string;
  shortDescTh: string;
  titleEn: string;
  subtitleEn: string;
}

export const FOLDING_TEMPLATES: FoldingTemplateMeta[] = [
  {
    id: 'half-heart',
    labelTh: '1. พับครึ่งรูปหัวใจ (Half-Fold Heart)',
    shortDescTh: 'พับครึ่งตามรอยประกลางหน้าเพื่อประกบหัวใจ',
    titleEn: 'Fold Along the Line: Big Heart',
    subtitleEn: 'Color the heart, then fold the paper neatly in half along the dashed center line!',
  },
  {
    id: 'accordion-caterpillar',
    labelTh: '2. พับซิกแซกพัด/หนอนน้อย (Accordion Fold)',
    shortDescTh: 'พับทบสลับหน้า-หลังเป็นขั้นบันได 4 แถบ',
    titleEn: 'Accordion Fold: Wiggle Caterpillar',
    subtitleEn: 'Fold back and forth along each dashed line to make a bouncy accordion strip!',
  },
  {
    id: 'gate-fold',
    labelTh: '3. พับประตูซ้าย-ขวา (Gate Fold Card)',
    shortDescTh: 'พับปีกซ้ายและขวาเข้ามาประกบตรงกลาง',
    titleEn: 'Gate Fold Surprise Card',
    subtitleEn: 'Fold both left and right flaps inward along the dashed lines to meet in the middle!',
  },
  {
    id: 'corner-bookmark',
    labelTh: '4. พับมุมสามเหลี่ยมคั่นหนังสือ (Corner Fold)',
    shortDescTh: 'ฝึกพับมุมเฉียงทีละด้านตามเลขลำดับ 1–2–3',
    titleEn: 'Diagonal Corner Fold Practice',
    subtitleEn: 'Cut out the large square, then fold the dashed corners in order from 1 to 3!',
  },
  {
    id: 'mini-booklet',
    labelTh: '5. พับสมุดจิ๋ว 4 หน้า (Cross-Fold Booklet)',
    shortDescTh: 'พับครึ่งแนวตั้งและแนวนอนเป็นสมุดพับ 4 ช่อง',
    titleEn: 'Fold Your Own 4-Page Mini Book',
    subtitleEn: 'Fold in half horizontally, then fold vertically along the dashed cross lines!',
  },
  {
    id: 'crease-strips',
    labelTh: '6. แถบฝึกพับพื้นฐาน 3 แบบ (3 Fold Strips)',
    shortDescTh: 'ฝึกพับครึ่ง พับ 3 ส่วน และพับมุม สำหรับเด็กเล็ก',
    titleEn: 'Beginner Paper Folding Strips',
    subtitleEn: 'Cut out each strip and practice folding neatly along every dashed crease line!',
  },
  {
    id: 'butterfly-symmetry',
    labelTh: '7. พับครึ่งสมมาตรผีเสื้อ (Butterfly Symmetry)',
    shortDescTh: 'ระบายสีปีกผีเสื้อแล้วพับครึ่งตามแนวแกนกลาง',
    titleEn: 'Symmetry Fold: Happy Butterfly',
    subtitleEn: 'Color both butterfly wings symmetrically, then fold along the center body line!',
  },
  {
    id: 'pocket-envelope',
    labelTh: '8. ตัดและพับซองจดหมายจิ๋ว (Fold Envelope)',
    shortDescTh: 'ตัดขอบนอกแล้วพับปีก 4 ด้านเป็นซองใส่บัตร',
    titleEn: 'Cut & Fold Mini Pocket Envelope',
    subtitleEn: 'Cut out the solid outer border, then fold all four flaps inward on the dashed lines!',
  },
];

export interface PaperFoldingPreviewProps {
  templateId: PaperFoldingTemplateId;
  title: string;
  subtitle: string;
  paperDimensionsClass: string;
  shopName: string;
  clipartId?: string;
  clipartMode?: ClipartMode;
  showCutGuides?: boolean;
  showStepNumbers?: boolean;
}

function FoldTag({ text, x, y }: { text: string; x: number; y: number }) {
  return (
    <g>
      <rect x={x - 38} y={y - 10} width="76" height="20" rx="4" fill="#ffffff" stroke="#0f172a" strokeWidth="1.4" />
      <text x={x} y={y + 4} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a" letterSpacing="0.8">
        {text}
      </text>
    </g>
  );
}

export default function PaperFoldingPreview({
  templateId,
  title,
  subtitle,
  paperDimensionsClass,
  shopName,
  clipartId = 'star',
  clipartMode = 'bw',
  showCutGuides = true,
  showStepNumbers = true,
}: PaperFoldingPreviewProps) {
  const meta = FOLDING_TEMPLATES.find((t) => t.id === templateId) ?? FOLDING_TEMPLATES[0];

  return (
    <div
      className={`print-page ${paperDimensionsClass} flex flex-col justify-between bg-white p-[0.6in] shadow-sm border border-slate-200 text-slate-900`}
    >
      <div>
        {/* Worksheet Header */}
        <div className="flex items-end justify-between border-b-2 border-slate-900 pb-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              {title || meta.titleEn}
            </h2>
            <p className="mt-1 text-xs text-slate-600">{subtitle || meta.subtitleEn}</p>
          </div>
          <div className="text-right text-xs text-slate-700 space-y-1.5 shrink-0">
            <div>Name: _______________________</div>
            <div>Date: _______________________</div>
          </div>
        </div>

        {/* Fold Legend Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50/60 px-4 py-2 text-[11px] font-semibold text-slate-700">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2">
              <svg viewBox="0 0 36 8" className="h-2 w-9">
                <line x1="0" y1="4" x2="36" y2="4" stroke="#0f172a" strokeWidth="2.5" strokeDasharray="6 4" />
              </svg>
              <span>Dashed Line = FOLD HERE</span>
            </span>
            {showCutGuides && (
              <span className="inline-flex items-center gap-2">
                <svg viewBox="0 0 36 8" className="h-2 w-9">
                  <line x1="0" y1="4" x2="36" y2="4" stroke="#475569" strokeWidth="2.2" />
                </svg>
                <span>Solid Line = Cut / Outer Edge</span>
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Press Crease Firmly
          </span>
        </div>

        {/* Main Activity Stage */}
        <div className="mt-5">
          {/* 1. HALF-HEART SYMMETRY FOLD */}
          {templateId === 'half-heart' && (
            <div className="flex flex-col items-center">
              <svg viewBox="0 0 580 560" className="w-full max-w-[580px]">
                {/* Outer cut/fold card */}
                <rect
                  x="30"
                  y="24"
                  width="520"
                  height="500"
                  rx="16"
                  fill="#ffffff"
                  stroke={showCutGuides ? '#334155' : '#cbd5e1'}
                  strokeWidth={showCutGuides ? 2.5 : 1.5}
                />

                {/* Big Heart spanning across center fold */}
                <path
                  d="M 290 455 C 290 455 85 315 85 182 C 85 110 140 66 205 66 C 248 66 276 92 290 122 C 304 92 332 66 375 66 C 440 66 495 110 495 182 C 495 315 290 455 290 455 Z"
                  fill="#ffffff"
                  stroke="#0f172a"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />

                {/* Inner decorative heart border */}
                <path
                  d="M 290 412 C 290 412 126 296 126 186 C 126 136 164 104 208 104 C 242 104 270 126 290 156 C 310 126 338 104 372 104 C 416 104 454 136 454 186 C 454 296 290 412 290 412 Z"
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />

                {/* Center Vertical Fold Line */}
                <line
                  x1="290"
                  y1="14"
                  x2="290"
                  y2="534"
                  stroke="#0f172a"
                  strokeWidth="3.5"
                  strokeDasharray="12 8"
                  strokeLinecap="round"
                />

                {/* Fold Direction Arrows */}
                <path d="M 185 265 Q 235 215 278 242" fill="none" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" />
                <polygon points="282,244 270,234 273,247" fill="#0f172a" />

                <path d="M 395 265 Q 345 215 302 242" fill="none" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" />
                <polygon points="298,244 310,234 307,247" fill="#0f172a" />

                <FoldTag text="FOLD HERE" x={290} y={40} />
                <FoldTag text="FOLD HERE" x={290} y={505} />

                {showStepNumbers && (
                  <g>
                    <circle cx="72" cy="64" r="15" fill="#0f172a" />
                    <text x="72" y="69" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">
                      1
                    </text>
                    <text x="96" y="68" fontSize="11" fontWeight="700" fill="#334155">
                      Color the heart
                    </text>
                    <circle cx="340" cy="64" r="15" fill="#0f172a" />
                    <text x="340" y="69" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">
                      2
                    </text>
                    <text x="364" y="68" fontSize="11" fontWeight="700" fill="#334155">
                      Fold sides together
                    </text>
                  </g>
                )}
              </svg>
            </div>
          )}

          {/* 2. ACCORDION ZIG-ZAG CATERPILLAR FOLD */}
          {templateId === 'accordion-caterpillar' && (
            <div className="space-y-4">
              <div className="relative rounded-xl border-2 border-slate-900 bg-white p-4">
                <div className="grid grid-cols-1 divide-y-0">
                  {[
                    { step: 1, tag: 'FOLD BACK ↓', desc: 'Top Band (Head)' },
                    { step: 2, tag: 'FOLD FORWARD ↓', desc: 'Second Band' },
                    { step: 3, tag: 'FOLD BACK ↓', desc: 'Third Band' },
                    { step: 4, tag: 'BASE FLAP', desc: 'Bottom Band (Tail)' },
                  ].map((band, idx) => (
                    <div key={band.step}>
                      <div className="flex items-center justify-between px-4 py-6">
                        <div className="flex items-center gap-4">
                          {showStepNumbers && (
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-extrabold text-white">
                              {band.step}
                            </span>
                          )}
                          <div>
                            <div className="text-sm font-bold text-slate-900">{band.desc}</div>
                            <div className="text-[11px] text-slate-500">
                              {idx < 3 ? 'Crease neatly along the dashed line below' : 'Hold gently & watch it wiggle!'}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          {idx === 0 && (
                            <ClipartSvg id={clipartId} mode={clipartMode} className="h-14 w-14" />
                          )}
                          {idx > 0 && idx < 3 && (
                            <div className="flex gap-3">
                              <span className="h-8 w-8 rounded-full border-2 border-slate-800" />
                              <span className="h-8 w-8 rounded-full border-2 border-slate-800" />
                              <span className="h-8 w-8 rounded-full border-2 border-slate-800" />
                            </div>
                          )}
                          {idx === 3 && (
                            <span className="rounded-lg border-2 border-dashed border-slate-400 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-600">
                              Wiggle Fan
                            </span>
                          )}
                        </div>
                      </div>

                      {idx < 3 && (
                        <div className="relative my-1 flex items-center justify-center">
                          <div className="w-full border-t-[3.5px] border-dashed border-slate-900" />
                          <span className="absolute bg-white px-3 text-[10px] font-extrabold uppercase tracking-widest text-slate-800 border border-slate-900 rounded">
                            {band.tag}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-center text-xs font-medium text-slate-500">
                Tip: Fold back, then forward, then back like a paper fan!
              </p>
            </div>
          )}

          {/* 3. TWO-SIDE GATE FOLD SURPRISE CARD */}
          {templateId === 'gate-fold' && (
            <div className="flex flex-col items-center">
              <svg viewBox="0 0 600 540" className="w-full max-w-[600px]">
                {/* Outer Sheet Border */}
                <rect
                  x="20"
                  y="20"
                  width="560"
                  height="490"
                  rx="12"
                  fill="#ffffff"
                  stroke={showCutGuides ? '#0f172a' : '#cbd5e1'}
                  strokeWidth={showCutGuides ? 2.8 : 1.5}
                />

                {/* Left Door Flap */}
                <rect x="20" y="20" width="140" height="490" fill="#f8fafc" fillOpacity="0.6" />
                {/* Right Door Flap */}
                <rect x="440" y="20" width="140" height="490" fill="#f8fafc" fillOpacity="0.6" />

                {/* Left & Right Vertical Fold Lines */}
                <line
                  x1="160"
                  y1="14"
                  x2="160"
                  y2="516"
                  stroke="#0f172a"
                  strokeWidth="3.5"
                  strokeDasharray="12 8"
                />
                <line
                  x1="440"
                  y1="14"
                  x2="440"
                  y2="516"
                  stroke="#0f172a"
                  strokeWidth="3.5"
                  strokeDasharray="12 8"
                />

                {/* Arrows folding inward */}
                <line x1="60" y1="265" x2="142" y2="265" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" />
                <polygon points="148,265 134,257 134,273" fill="#0f172a" />
                <text x="90" y="246" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">
                  FOLD IN →
                </text>

                <line x1="540" y1="265" x2="458" y2="265" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" />
                <polygon points="452,265 466,257 466,273" fill="#0f172a" />
                <text x="510" y="246" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">
                  ← FOLD IN
                </text>

                {/* Center Surprise Frame */}
                <rect
                  x="195"
                  y="95"
                  width="210"
                  height="330"
                  rx="16"
                  fill="#ffffff"
                  stroke="#0f172a"
                  strokeWidth="2.5"
                />
                <text x="300" y="135" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a" letterSpacing="1">
                  SURPRISE INSIDE!
                </text>
                <text x="300" y="388" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
                  Open the doors to peek!
                </text>

                <FoldTag text="FOLD 1" x={160} y={48} />
                <FoldTag text="FOLD 2" x={440} y={48} />
              </svg>

              {/* Center Clipart Overlay */}
              <div className="pointer-events-none -mt-[345px] mb-[225px] flex items-center justify-center">
                <ClipartSvg id={clipartId} mode={clipartMode} className="h-32 w-32" />
              </div>
            </div>
          )}

          {/* 4. DIAGONAL CORNER FOLD */}
          {templateId === 'corner-bookmark' && (
            <div className="flex flex-col items-center">
              <svg viewBox="0 0 560 540" className="w-full max-w-[540px]">
                {/* Outer Square Cut Line */}
                <rect
                  x="60"
                  y="30"
                  width="440"
                  height="440"
                  fill="#ffffff"
                  stroke="#0f172a"
                  strokeWidth={showCutGuides ? 3 : 2}
                />

                {/* Diagonal Fold Lines on Corners */}
                {/* Top-Left Corner Fold */}
                <line x1="60" y1="210" x2="240" y2="30" stroke="#0f172a" strokeWidth="3.5" strokeDasharray="11 7" />
                <path d="M 96 68 L 156 128" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
                <polygon points="162,134 157,120 148,129" fill="#0f172a" />

                {/* Top-Right Corner Fold */}
                <line x1="320" y1="30" x2="500" y2="210" stroke="#0f172a" strokeWidth="3.5" strokeDasharray="11 7" />
                <path d="M 464 68 L 404 128" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
                <polygon points="398,134 412,129 403,120" fill="#0f172a" />

                {/* Bottom-Center / Bottom-Left Fold */}
                <line x1="60" y1="290" x2="240" y2="470" stroke="#0f172a" strokeWidth="3.5" strokeDasharray="11 7" />
                <path d="M 96 432 L 156 372" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
                <polygon points="162,366 148,371 157,380" fill="#0f172a" />

                {/* Bottom-Right Corner Fold */}
                <line x1="320" y1="470" x2="500" y2="290" stroke="#0f172a" strokeWidth="3.5" strokeDasharray="11 7" />
                <path d="M 464 432 L 404 372" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
                <polygon points="398,366 403,380 412,371" fill="#0f172a" />

                {/* Center Square Guide */}
                <polygon
                  points="280,140 390,250 280,360 170,250"
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="2"
                  strokeDasharray="6 5"
                />

                {showStepNumbers && (
                  <g>
                    <circle cx="115" cy="95" r="14" fill="#0f172a" />
                    <text x="115" y="100" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">1</text>
                    <circle cx="445" cy="95" r="14" fill="#0f172a" />
                    <text x="445" y="100" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">2</text>
                    <circle cx="115" cy="405" r="14" fill="#0f172a" />
                    <text x="115" y="410" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">3</text>
                    <circle cx="445" cy="405" r="14" fill="#0f172a" />
                    <text x="445" y="410" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">4</text>
                  </g>
                )}

                <text x="280" y="505" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">
                  Fold all 4 corners to meet the center picture!
                </text>
              </svg>

              <div className="pointer-events-none -mt-[340px] mb-[230px] flex items-center justify-center">
                <ClipartSvg id={clipartId} mode={clipartMode} className="h-24 w-24" />
              </div>
            </div>
          )}

          {/* 5. 4-PAGE CROSS-FOLD MINI BOOKLET */}
          {templateId === 'mini-booklet' && (
            <div className="flex flex-col items-center">
              <div className="relative w-full max-w-[560px] rounded-xl border-2 border-slate-900 bg-white">
                <div className="grid grid-cols-2 grid-rows-2">
                  {/* Q1 */}
                  <div className="flex h-[265px] flex-col items-center justify-between border-b-[3px] border-r-[3px] border-dashed border-slate-900 p-5">
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500">
                      Page 1 · Cover
                    </span>
                    <ClipartSvg id={clipartId} mode={clipartMode} className="h-24 w-24" />
                    <span className="text-xs font-bold text-slate-800">My Mini Fold Book</span>
                  </div>

                  {/* Q2 */}
                  <div className="flex h-[265px] flex-col items-center justify-between border-b-[3px] border-dashed border-slate-900 p-5">
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500">
                      Page 2 · Draw
                    </span>
                    <div className="h-32 w-40 rounded-lg border-2 border-dashed border-slate-300 flex items-center justify-center text-[11px] text-slate-400">
                      Draw a picture here!
                    </div>
                    <span className="text-xs font-bold text-slate-800">Picture Box</span>
                  </div>

                  {/* Q3 */}
                  <div className="flex h-[265px] flex-col items-center justify-between border-r-[3px] border-dashed border-slate-900 p-5">
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500">
                      Page 3 · Trace
                    </span>
                    <svg viewBox="0 0 180 90" className="h-24 w-44">
                      <path d="M 10 45 Q 50 10 90 45 T 170 45" fill="none" stroke="#334155" strokeWidth="3.5" strokeDasharray="8 6" />
                    </svg>
                    <span className="text-xs font-bold text-slate-800">Trace the Wave</span>
                  </div>

                  {/* Q4 */}
                  <div className="flex h-[265px] flex-col items-center justify-between p-5">
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500">
                      Page 4 · Back
                    </span>
                    <div className="w-full space-y-4 px-2">
                      <div className="border-b border-slate-400 pb-1 text-[11px] text-slate-600">By:</div>
                      <div className="border-b border-slate-400 pb-1 text-[11px] text-slate-600">Star:</div>
                    </div>
                    <span className="text-xs font-bold text-slate-800">Author Signature</span>
                  </div>
                </div>

                {/* Center Cross Label */}
                <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded border border-slate-900 bg-white px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-900">
                  FOLD CROSS LINES
                </div>
              </div>
            </div>
          )}

          {/* 6. BEGINNER PAPER FOLDING STRIPS (3 STRIPS) */}
          {templateId === 'crease-strips' && (
            <div className="space-y-5">
              {/* Strip 1: Simple Half Fold */}
              <div className="rounded-xl border-2 border-slate-900 bg-white p-4">
                <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>Strip 1: Simple Half Fold (Fold left edge to right edge)</span>
                  <span className="text-[10px] font-semibold text-slate-500">1 Crease</span>
                </div>
                <div className="relative grid grid-cols-2 items-center rounded-lg border border-slate-300 py-5">
                  <div className="flex flex-col items-center justify-center gap-1 pr-4">
                    <ClipartSvg id={clipartId} mode={clipartMode} className="h-12 w-12" />
                    <span className="text-[10px] font-bold text-slate-600">FOLD RIGHT →</span>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-1 pl-4">
                    <div className="h-12 w-12 rounded-full border-2 border-dashed border-slate-400 flex items-center justify-center text-[10px] font-bold text-slate-400">
                      MATCH
                    </div>
                    <span className="text-[10px] font-bold text-slate-600">← FOLD LEFT</span>
                  </div>
                  <div className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 border-l-[3.5px] border-dashed border-slate-900" />
                </div>
              </div>

              {/* Strip 2: Tri-Fold (3 Equal Parts) */}
              <div className="rounded-xl border-2 border-slate-900 bg-white p-4">
                <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>Strip 2: Letter Tri-Fold (Fold both outer panels inward)</span>
                  <span className="text-[10px] font-semibold text-slate-500">2 Creases</span>
                </div>
                <div className="relative grid grid-cols-3 items-center rounded-lg border border-slate-300 py-5">
                  <div className="flex flex-col items-center justify-center border-r-[3.5px] border-dashed border-slate-900 py-2">
                    <span className="text-xs font-extrabold text-slate-800">1. FOLD IN →</span>
                  </div>
                  <div className="flex flex-col items-center justify-center border-r-[3.5px] border-dashed border-slate-900 py-2">
                    <ClipartSvg id={clipartId} mode={clipartMode} className="h-10 w-10" />
                  </div>
                  <div className="flex flex-col items-center justify-center py-2">
                    <span className="text-xs font-extrabold text-slate-800">← 2. FOLD IN</span>
                  </div>
                </div>
              </div>

              {/* Strip 3: Accordion 4-Fold */}
              <div className="rounded-xl border-2 border-slate-900 bg-white p-4">
                <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>Strip 3: Zig-Zag Mini Fan (Fold back &amp; forth 3 times)</span>
                  <span className="text-[10px] font-semibold text-slate-500">3 Creases</span>
                </div>
                <div className="grid grid-cols-4 items-center rounded-lg border border-slate-300 py-5 text-center">
                  <div className="border-r-[3.5px] border-dashed border-slate-900 py-3 text-[11px] font-bold text-slate-700">
                    1. Back
                  </div>
                  <div className="border-r-[3.5px] border-dashed border-slate-900 py-3 text-[11px] font-bold text-slate-700">
                    2. Front
                  </div>
                  <div className="border-r-[3.5px] border-dashed border-slate-900 py-3 text-[11px] font-bold text-slate-700">
                    3. Back
                  </div>
                  <div className="py-3 text-[11px] font-bold text-slate-700">
                    4. Finish!
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 7. BUTTERFLY SYMMETRY FOLD */}
          {templateId === 'butterfly-symmetry' && (
            <div className="flex flex-col items-center">
              <svg viewBox="0 0 580 540" className="w-full max-w-[580px]">
                <rect
                  x="25"
                  y="20"
                  width="530"
                  height="495"
                  rx="14"
                  fill="#ffffff"
                  stroke={showCutGuides ? '#334155' : '#cbd5e1'}
                  strokeWidth={2}
                />

                {/* Left Wings */}
                <path
                  d="M 278 210 C 130 65, 55 190, 195 270 C 75 330, 125 465, 278 365"
                  fill="#ffffff"
                  stroke="#0f172a"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                {/* Right Wings */}
                <path
                  d="M 302 210 C 450 65, 525 190, 385 270 C 505 330, 455 465, 302 365"
                  fill="#ffffff"
                  stroke="#0f172a"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />

                {/* Matching Symmetric Wing Circles */}
                <circle cx="170" cy="185" r="32" fill="none" stroke="#475569" strokeWidth="2.8" />
                <circle cx="410" cy="185" r="32" fill="none" stroke="#475569" strokeWidth="2.8" />
                <circle cx="178" cy="365" r="24" fill="none" stroke="#475569" strokeWidth="2.8" />
                <circle cx="402" cy="365" r="24" fill="none" stroke="#475569" strokeWidth="2.8" />

                {/* Butterfly Body & Head */}
                <ellipse cx="290" cy="288" rx="16" ry="96" fill="#ffffff" stroke="#0f172a" strokeWidth="3.2" />
                <circle cx="290" cy="172" r="22" fill="#ffffff" stroke="#0f172a" strokeWidth="3.2" />
                <path d="M 282 152 Q 258 108 242 115" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
                <path d="M 298 152 Q 322 108 338 115" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />

                {/* Vertical Fold Axis */}
                <line
                  x1="290"
                  y1="14"
                  x2="290"
                  y2="520"
                  stroke="#0f172a"
                  strokeWidth="3.5"
                  strokeDasharray="11 7"
                />

                <FoldTag text="FOLD AXIS" x={290} y={42} />
                <FoldTag text="FOLD HERE" x={290} y={490} />
              </svg>
            </div>
          )}

          {/* 8. MINI POCKET ENVELOPE */}
          {templateId === 'pocket-envelope' && (
            <div className="flex flex-col items-center">
              <svg viewBox="0 0 580 540" className="w-full max-w-[580px]">
                {/* Outer cut shape (Envelope cross) */}
                <polygon
                  points="145,35 435,35 435,135 545,135 545,385 435,385 435,505 145,505 145,385 35,385 35,135 145,135"
                  fill="#ffffff"
                  stroke="#0f172a"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />

                {/* Inner 4 Fold Lines */}
                <rect
                  x="145"
                  y="135"
                  width="290"
                  height="250"
                  fill="none"
                  stroke="#0f172a"
                  strokeWidth="3.5"
                  strokeDasharray="11 7"
                />

                {/* Flap labels */}
                <text x="290" y="92" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">
                  4. FOLD TOP FLAP DOWN ↓
                </text>
                <text x="290" y="452" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">
                  3. FOLD BOTTOM FLAP UP ↑
                </text>
                <text
                  x="90"
                  y="265"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="800"
                  fill="#0f172a"
                  transform="rotate(-90 90 265)"
                >
                  1. FOLD IN →
                </text>
                <text
                  x="490"
                  y="265"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="800"
                  fill="#0f172a"
                  transform="rotate(90 490 265)"
                >
                  2. FOLD IN →
                </text>

                <text x="290" y="346" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
                  Write a note or tuck a card inside!
                </text>
              </svg>

              <div className="pointer-events-none -mt-[350px] mb-[240px] flex items-center justify-center">
                <ClipartSvg id={clipartId} mode={clipartMode} className="h-24 w-24" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] text-slate-500">
        <span>
          © {new Date().getFullYear()} {shopName || 'Your Shop Name'} · Single Classroom &amp; Personal Use Only
        </span>
      </footer>
    </div>
  );
}
