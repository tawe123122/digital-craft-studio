import { Scissors } from 'lucide-react';
import { ClipartSvg, type ClipartMode } from '../data/clipartLibrary';
import SingleStrokeText from './SingleStrokeText';

export type FineMotorMode = 'tracing' | 'cutting' | 'shapes' | 'dots';
export type TracingStyle = 'mixed' | 'straight' | 'zigzag' | 'waves';
export type StrokeThickness = 'toddler' | 'prek';

export interface FineMotorPreviewProps {
  mode: FineMotorMode;
  tracingStyle: TracingStyle;
  thickness: StrokeThickness;
  title: string;
  subtitle: string;
  paperDimensionsClass: string;
  shopName: string;
  seed: number;
  startClipartId?: string;
  endClipartId?: string;
  clipartMode?: ClipartMode;
  showClipart?: boolean;
}

export const CUTTING_STYLE_LABELS = [
  '1. แถบตัดตามเรื่องราว (ตรง/คลื่น/ซิกแซก/ขั้นบันได)',
  '2. แถบตัดแนวตั้งขึ้นข้างบน (Vertical Snip Strips)',
  '3. แถบตัด + ตัดเข็มกลัดรูปทรงการ์ตูน (Cut-Out Badges)',
  '4. ตัดเส้นก้นหอยหมุนกระดาษ (Spiral Cut-Out)',
  '5. ตัดแฉกพระอาทิตย์ & จิ๊กซอว์ครึ่งรูปทรง (Fringe & Puzzle)',
  '6. ตัดรูปหัวใจ & ดาวหลายขนาด (Hearts & Stars Cut-Outs)',
  '7. ตัดรูปทรงพื้นฐานขนาดใหญ่ (Circle, Triangle, Square, Heart)',
  '8. ตัดรูปน่ารักสำหรับเด็กเล็ก (ก้อนเมฆ / มงกุฎ / บ้าน / ดอกไม้)',
  '9. ตัดจับคู่ขนาดใหญ่-เล็ก (Big & Small Hearts, Stars & Shapes)',
] as const;

export const DOT_STYLE_LABELS = [
  '1. เส้นทางเรื่องราว (ลากสายตา + ตัวเลข)',
  '2. จิ้มจุดภาพดอกไม้ & สายรุ้ง (Dot-a-Picture)',
  '3. หนอนตัวเลข 1–8 & หัวใจ/ดาว (Caterpillar & Shapes)',
  '4. จรวดอวกาศ & ดาวเสาร์ (Space Dot Art)',
  '5. จิ้มจุดตัวอักษร & ตัวเลขใหญ่ (Letters & Numbers)',
  '6. ไอศกรีม 3 ชั้น & ผีเสื้อสมมาตร (Ice Cream & Butterfly)',
] as const;

const TRACING_PATHS: Record<Exclude<TracingStyle, 'mixed'>, string[]> = {
  straight: [
    'M 20 40 L 540 40',
    'M 20 40 L 540 40',
    'M 20 22 L 540 58',
    'M 20 58 L 540 22',
    'M 20 40 L 160 40 L 160 18 L 350 18 L 350 62 L 540 62',
    'M 20 20 L 120 20 L 120 60 L 220 60 L 220 20 L 320 20 L 320 60 L 420 60 L 420 20 L 540 20',
  ],
  zigzag: [
    'M 20 60 L 150 20 L 280 60 L 410 20 L 540 60',
    'M 20 20 L 105 60 L 190 20 L 275 60 L 360 20 L 445 60 L 540 20',
    'M 20 60 L 85 20 L 150 60 L 215 20 L 280 60 L 345 20 L 410 60 L 475 20 L 540 60',
    'M 20 40 L 100 15 L 180 65 L 260 15 L 340 65 L 420 15 L 500 65 L 540 40',
    'M 20 65 L 120 65 L 180 15 L 240 65 L 360 65 L 420 15 L 480 65 L 540 65',
    'M 20 20 L 90 60 L 160 20 L 230 60 L 300 20 L 370 60 L 440 20 L 540 60',
  ],
  waves: [
    'M 20 40 Q 85 5 150 40 T 280 40 T 410 40 T 540 40',
    'M 20 55 Q 85 10 150 55 Q 215 10 280 55 Q 345 10 410 55 Q 475 10 540 55',
    'M 20 25 Q 85 70 150 25 Q 215 70 280 25 Q 345 70 410 25 Q 475 70 540 25',
    'M 20 40 C 100 0, 160 80, 240 40 C 320 0, 400 80, 540 40',
    'M 20 50 Q 65 10 110 50 T 200 50 T 290 50 T 380 50 T 470 50 T 540 50',
    'M 20 60 C 70 10, 130 10, 180 60 C 230 10, 290 10, 340 60 C 390 10, 450 10, 540 60',
  ],
};

const MIXED_PATHS = [
  'M 20 40 L 540 40',
  'M 20 40 Q 85 8 150 40 T 280 40 T 410 40 T 540 40',
  'M 20 60 L 125 20 L 230 60 L 335 20 L 440 60 L 540 20',
  'M 20 60 L 110 60 L 110 20 L 230 20 L 230 60 L 350 60 L 350 20 L 470 20 L 470 60 L 540 60',
  'M 20 55 Q 85 10 150 55 Q 215 10 280 55 Q 345 10 410 55 Q 475 10 540 55',
  'M 20 40 L 90 15 L 160 65 L 230 15 L 300 65 L 370 15 L 440 65 L 540 40',
];

const CUTTING_PATHS = [
  { label: 'Straight Cut', d: 'M 10 52 L 505 52', endY: 52 },
  { label: 'Wave Cut', d: 'M 10 52 Q 72 14 134 52 T 258 52 T 382 52 T 505 52', endY: 52 },
  { label: 'Zig-Zag Cut', d: 'M 10 74 L 108 26 L 206 74 L 304 26 L 402 74 L 505 26', endY: 26 },
  { label: 'Castle Step Cut', d: 'M 10 74 L 120 74 L 120 26 L 245 26 L 245 74 L 370 74 L 370 26 L 505 26', endY: 26 },
];

const SHAPE_LIST = [
  { name: 'CIRCLE', type: 'circle' },
  { name: 'SQUARE', type: 'square' },
  { name: 'TRIANGLE', type: 'triangle' },
  { name: 'RECTANGLE', type: 'rectangle' },
  { name: 'DIAMOND', type: 'diamond' },
  { name: 'STAR', type: 'star' },
] as const;

interface DotPt {
  x: number;
  y: number;
  label?: string;
}

const STORY_DOT_LANES: {
  name: string;
  guideD: string;
  dots: DotPt[];
}[] = [
  {
    name: 'Number Bridge (1–8)',
    guideD: 'M 38 45 L 492 45',
    dots: Array.from({ length: 8 }, (_, i) => ({
      x: 38 + i * 65,
      y: 45,
      label: String(i + 1),
    })),
  },
  {
    name: 'Ocean Wave Dots',
    guideD: 'M 38 46 Q 103 12 168 46 T 298 46 T 428 46 T 492 46',
    dots: Array.from({ length: 8 }, (_, i) => ({
      x: 38 + i * 65,
      y: 46 + Math.round(Math.sin(i * 1.15) * 24),
    })),
  },
  {
    name: 'Mountain Zig-Zag Dots',
    guideD: 'M 38 68 L 103 22 L 168 68 L 233 22 L 298 68 L 363 22 L 428 68 L 492 22',
    dots: Array.from({ length: 8 }, (_, i) => ({
      x: 38 + i * 65,
      y: i % 2 === 0 ? 68 : 22,
    })),
  },
  {
    name: 'Rainbow Hop Dots',
    guideD: 'M 38 68 Q 145 10 265 44 Q 385 78 492 24',
    dots: [
      { x: 38, y: 68 },
      { x: 103, y: 36 },
      { x: 168, y: 22 },
      { x: 233, y: 38 },
      { x: 298, y: 56 },
      { x: 363, y: 68 },
      { x: 428, y: 46 },
      { x: 492, y: 24 },
    ],
  },
];

const LETTER_DOT_SETS: {
  left: { char: string; word: string; dots: DotPt[]; guideD: string };
  right: { char: string; word: string; dots: DotPt[]; guideD: string };
}[] = [
  {
    left: {
      char: 'A',
      word: 'APPLE',
      guideD: 'M 100 22 L 42 182 M 100 22 L 158 182 M 64 126 L 136 126',
      dots: [
        { x: 100, y: 24, label: '1' },
        { x: 85, y: 64 },
        { x: 70, y: 104 },
        { x: 56, y: 144 },
        { x: 42, y: 182 },
        { x: 115, y: 64 },
        { x: 130, y: 104 },
        { x: 144, y: 144 },
        { x: 158, y: 182 },
        { x: 84, y: 126 },
        { x: 116, y: 126 },
      ],
    },
    right: {
      char: 'B',
      word: 'BEE',
      guideD: 'M 52 24 L 52 182 M 52 24 C 155 24, 155 98, 52 100 M 52 100 C 165 100, 165 182, 52 182',
      dots: [
        { x: 52, y: 24, label: '1' },
        { x: 52, y: 62 },
        { x: 52, y: 100 },
        { x: 52, y: 141 },
        { x: 52, y: 182 },
        { x: 96, y: 26 },
        { x: 132, y: 50 },
        { x: 128, y: 84 },
        { x: 94, y: 100 },
        { x: 134, y: 118 },
        { x: 138, y: 156 },
        { x: 98, y: 180 },
      ],
    },
  },
  {
    left: {
      char: 'C',
      word: 'CAT',
      guideD: 'M 148 44 C 102 10, 42 36, 42 103 C 42 170, 102 196, 148 162',
      dots: [
        { x: 144, y: 44, label: '1' },
        { x: 110, y: 26 },
        { x: 70, y: 36 },
        { x: 46, y: 68 },
        { x: 42, y: 104 },
        { x: 48, y: 142 },
        { x: 74, y: 172 },
        { x: 112, y: 180 },
        { x: 146, y: 162 },
      ],
    },
    right: {
      char: 'S',
      word: 'STAR',
      guideD: 'M 142 42 C 110 14, 52 24, 54 62 C 56 102, 146 98, 146 142 C 146 184, 80 192, 52 162',
      dots: [
        { x: 140, y: 42, label: '1' },
        { x: 102, y: 24 },
        { x: 64, y: 38 },
        { x: 56, y: 74 },
        { x: 96, y: 98 },
        { x: 136, y: 116 },
        { x: 144, y: 152 },
        { x: 112, y: 178 },
        { x: 68, y: 172 },
      ],
    },
  },
  {
    left: {
      char: '1',
      word: 'ONE',
      guideD: 'M 66 56 L 104 26 L 104 182 M 54 182 L 154 182',
      dots: [
        { x: 66, y: 54 },
        { x: 104, y: 26, label: '★' },
        { x: 104, y: 64 },
        { x: 104, y: 104 },
        { x: 104, y: 144 },
        { x: 104, y: 182 },
        { x: 62, y: 182 },
        { x: 146, y: 182 },
      ],
    },
    right: {
      char: '2',
      word: 'TWO',
      guideD: 'M 54 58 C 58 18, 144 16, 144 62 C 144 106, 62 142, 48 182 L 152 182',
      dots: [
        { x: 54, y: 58, label: '★' },
        { x: 86, y: 28 },
        { x: 128, y: 34 },
        { x: 144, y: 68 },
        { x: 120, y: 104 },
        { x: 86, y: 138 },
        { x: 52, y: 178 },
        { x: 98, y: 178 },
        { x: 146, y: 178 },
      ],
    },
  },
];

export default function FineMotorPreview({
  mode,
  tracingStyle,
  thickness,
  title,
  subtitle,
  paperDimensionsClass,
  shopName,
  seed,
  startClipartId = 'bee',
  endClipartId = 'flower',
  clipartMode = 'bw',
  showClipart = true,
}: FineMotorPreviewProps) {
  const strokeWidth = thickness === 'toddler' ? 4.5 : 3;
  const dashArray = thickness === 'toddler' ? '12 10' : '9 7';
  const dotR = thickness === 'toddler' ? 15 : 13;

  const rawPaths =
    tracingStyle === 'mixed' ? MIXED_PATHS : TRACING_PATHS[tracingStyle];
  const rotatedPaths = rawPaths.map((_, idx) => rawPaths[(idx + (seed % rawPaths.length)) % rawPaths.length]);

  const cutVariant = Math.abs(seed) % CUTTING_STYLE_LABELS.length;
  const dotVariant = Math.abs(seed) % 6;
  const rotatedCutting = CUTTING_PATHS.map(
    (_, idx) => CUTTING_PATHS[(idx + Math.abs(seed)) % CUTTING_PATHS.length]
  );

  const badgeShapes: ('circle' | 'star' | 'heart')[] = ['circle', 'star', 'heart'];
  const badgeCliparts = [endClipartId, startClipartId, endClipartId === 'star' ? 'cupcake' : 'star'];
  const letterPair = LETTER_DOT_SETS[Math.floor(Math.abs(seed) / 6) % LETTER_DOT_SETS.length];

  return (
    <div
      className={`print-page ${paperDimensionsClass} flex flex-col justify-between bg-white p-[0.6in] shadow-sm border border-slate-200 text-slate-900`}
    >
      <div>
        {/* Worksheet Header */}
        <div className="flex items-end justify-between border-b-2 border-slate-900 pb-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              {title || 'Fine Motor Skills Practice'}
            </h2>
            <p className="mt-1 text-xs text-slate-600">{subtitle}</p>
          </div>
          <div className="text-right text-xs text-slate-700 space-y-1.5">
            <div>Name: _______________________</div>
            <div>Date: _______________________</div>
          </div>
        </div>

        {/* MODE 1: LINE TRACING WITH CARTOON START/END */}
        {mode === 'tracing' && (
          <div className="mt-8 space-y-5">
            {rotatedPaths.map((d, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-2.5"
              >
                {showClipart ? (
                  <div className="shrink-0">
                    <ClipartSvg id={startClipartId} mode={clipartMode} className="h-14 w-14" />
                  </div>
                ) : (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                    {idx + 1}
                  </div>
                )}

                <svg viewBox="0 0 560 80" className="h-20 flex-1 overflow-visible">
                  <path
                    d={d}
                    fill="none"
                    stroke="#334155"
                    strokeWidth={strokeWidth}
                    strokeDasharray={dashArray}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                {showClipart ? (
                  <div className="shrink-0">
                    <ClipartSvg id={endClipartId} mode={clipartMode} className="h-14 w-14" />
                  </div>
                ) : (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-slate-900">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-900" />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* MODE 2: SCISSOR CUTTING PRACTICE — 5 ENGAGING LAYOUTS */}
        {mode === 'cutting' && (
          <div className="mt-6">
            {/* Variant 0: Varied Story Cutting Tracks */}
            {cutVariant === 0 && (
              <div className="space-y-4">
                {rotatedCutting.map((strip, idx) => (
                  <div
                    key={idx}
                    className="relative rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/30 px-4 py-3.5"
                  >
                    <div className="mb-1 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                      <span className="inline-flex items-center gap-1.5 text-slate-900">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white">
                          {idx + 1}
                        </span>
                        <span>Snip along the dashed {strip.label}</span>
                      </span>
                      <span className="text-[10px] font-bold text-slate-500">CUT TO THE PICTURE →</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div className="flex flex-col items-center gap-0.5 shrink-0">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-900 bg-white">
                          <Scissors className="h-4 w-4 text-slate-900" />
                        </div>
                        <span className="text-[8px] font-bold uppercase text-slate-600">START</span>
                      </div>

                      <svg viewBox="0 0 515 100" className="h-22 flex-1 overflow-visible">
                        <path
                          d={strip.d}
                          fill="none"
                          stroke="#e2e8f0"
                          strokeWidth={14}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d={strip.d}
                          fill="none"
                          stroke="#0f172a"
                          strokeWidth={strokeWidth}
                          strokeDasharray="11 7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      {showClipart ? (
                        <div className="shrink-0 flex flex-col items-center rounded-xl border-2 border-slate-800 bg-white px-2 py-1">
                          <ClipartSvg
                            id={idx % 2 === 0 ? endClipartId : startClipartId}
                            mode={clipartMode}
                            className="h-12 w-12"
                          />
                          <span className="text-[8px] font-bold uppercase tracking-wider text-slate-700">STOP</span>
                        </div>
                      ) : (
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-slate-900 bg-white text-[9px] font-bold">
                          STOP
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Variant 1: Vertical Fringe & Ribbon Snip Strips (Cut Up!) */}
            {cutVariant === 1 && (
              <div className="space-y-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50/40 p-4">
                  <div className="mb-3 flex items-center justify-between text-xs font-semibold text-slate-700">
                    <span>Start at the scissors on the bottom and snip UP to the stop line!</span>
                    <span className="rounded border border-slate-300 bg-white px-2 py-0.5 text-[10px] font-bold uppercase">
                      Vertical Snip Strips
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-3 rounded-xl border-2 border-dashed border-slate-400 bg-white p-4">
                    {[
                      { label: 'Straight', clipart: endClipartId, d: 'M 55 370 L 55 15' },
                      {
                        label: 'Wave',
                        clipart: startClipartId,
                        d: 'M 55 370 Q 25 325 55 280 T 55 190 T 55 100 T 55 15',
                      },
                      {
                        label: 'Zig-Zag',
                        clipart: endClipartId === 'star' ? 'cupcake' : 'star',
                        d: 'M 55 370 L 30 320 L 80 270 L 30 220 L 80 170 L 30 120 L 80 70 L 55 15',
                      },
                      {
                        label: 'Step',
                        clipart: startClipartId === 'apple' ? 'sun' : 'apple',
                        d: 'M 55 370 L 32 370 L 32 295 L 78 295 L 78 215 L 32 215 L 32 135 L 78 135 L 78 55 L 55 15',
                      },
                    ].map((col, idx) => (
                      <div key={idx} className="flex flex-col items-center">
                        <div className="flex flex-col items-center rounded-xl border-2 border-slate-800 bg-slate-50/60 px-3 py-2 w-full">
                          {showClipart ? (
                            <ClipartSvg id={col.clipart} mode={clipartMode} className="h-14 w-14" />
                          ) : (
                            <span className="font-display text-lg font-bold text-slate-800">#{idx + 1}</span>
                          )}
                          <span className="mt-1 text-[9px] font-bold uppercase tracking-wider text-slate-600">
                            STOP ({col.label})
                          </span>
                        </div>
                        <div className="w-full border-b-2 border-slate-900 my-1.5" />

                        <svg viewBox="0 0 110 385" className="h-[375px] w-full overflow-visible">
                          <path
                            d={col.d}
                            fill="none"
                            stroke="#e2e8f0"
                            strokeWidth={14}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d={col.d}
                            fill="none"
                            stroke="#0f172a"
                            strokeWidth={strokeWidth}
                            strokeDasharray="11 8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>

                        <div className="mt-1 flex flex-col items-center gap-0.5">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-900 bg-white">
                            <Scissors className="h-4 w-4 -rotate-90 text-slate-900" />
                          </div>
                          <span className="text-[9px] font-bold uppercase text-slate-700">CUT UP ↑</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Variant 2: Snip Tracks + Cut-Out Character Badges */}
            {cutVariant === 2 && (
              <div className="space-y-5">
                <div className="space-y-3.5">
                  {CUTTING_PATHS.slice(1, 3).map((strip, idx) => (
                    <div
                      key={strip.label}
                      className="rounded-xl border border-slate-200 bg-slate-50/30 px-4 py-3"
                    >
                      <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-slate-600">
                        <span>Track {idx + 1}: {strip.label}</span>
                        <span>Hold paper steady with helper hand</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-slate-900 bg-white">
                          <Scissors className="h-4 w-4 text-slate-900" />
                        </div>
                        <svg viewBox="0 0 515 95" className="h-20 flex-1 overflow-visible">
                          <path
                            d={strip.d}
                            fill="none"
                            stroke="#0f172a"
                            strokeWidth={strokeWidth}
                            strokeDasharray="11 7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {showClipart && (
                          <ClipartSvg
                            id={idx === 0 ? startClipartId : endClipartId}
                            mode={clipartMode}
                            className="h-12 w-12 shrink-0"
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-slate-200 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-xs font-bold text-slate-800">
                      Part 2: Cut Out the Cute Picture Badges Along the Dashed Shapes!
                    </p>
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500">
                      <Scissors className="h-3.5 w-3.5" />
                      <span>Turn paper slowly as you cut</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {badgeShapes.map((shapeKind, idx) => (
                      <div key={shapeKind} className="relative flex flex-col items-center justify-center py-2">
                        <svg viewBox="0 0 180 180" className="h-44 w-44">
                          {shapeKind === 'circle' && (
                            <circle
                              cx="90"
                              cy="90"
                              r="78"
                              fill="#ffffff"
                              stroke="#0f172a"
                              strokeWidth={strokeWidth}
                              strokeDasharray="10 7"
                            />
                          )}
                          {shapeKind === 'star' && (
                            <polygon
                              points="90,10 112,58 166,62 124,98 138,152 90,122 42,152 56,98 14,62 68,58"
                              fill="#ffffff"
                              stroke="#0f172a"
                              strokeWidth={strokeWidth}
                              strokeDasharray="9 6"
                              strokeLinejoin="round"
                            />
                          )}
                          {shapeKind === 'heart' && (
                            <path
                              d="M 90 156 C 90 156 18 108 18 58 C 18 32 38 18 60 18 C 76 18 86 28 90 38 C 94 28 104 18 120 18 C 142 18 162 32 162 58 C 162 108 90 156 90 156 Z"
                              fill="#ffffff"
                              stroke="#0f172a"
                              strokeWidth={strokeWidth}
                              strokeDasharray="10 7"
                              strokeLinejoin="round"
                            />
                          )}
                        </svg>
                        {showClipart && (
                          <div className="pointer-events-none absolute inset-0 flex items-center justify-center pb-2">
                            <ClipartSvg
                              id={badgeCliparts[idx]}
                              mode={clipartMode}
                              className="h-16 w-16"
                            />
                          </div>
                        )}
                        <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                          {shapeKind} Badge
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Variant 3: Spiral Cut-Out Challenge & Diamond Split */}
            {cutVariant === 3 && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-slate-200 px-3.5 py-3">
                    <div className="mb-1 text-[11px] font-semibold text-slate-600">1. Scallop Wave Cut</div>
                    <div className="flex items-center gap-2">
                      <Scissors className="h-4 w-4 shrink-0 text-slate-900" />
                      <svg viewBox="0 0 240 70" className="h-16 flex-1">
                        <path
                          d="M 5 52 Q 35 12 65 52 Q 95 12 125 52 Q 155 12 185 52 Q 215 12 235 52"
                          fill="none"
                          stroke="#0f172a"
                          strokeWidth={strokeWidth}
                          strokeDasharray="9 6"
                          strokeLinecap="round"
                        />
                      </svg>
                      {showClipart && (
                        <ClipartSvg id={startClipartId} mode={clipartMode} className="h-10 w-10 shrink-0" />
                      )}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 px-3.5 py-3">
                    <div className="mb-1 text-[11px] font-semibold text-slate-600">2. Sharp Zig-Zag Cut</div>
                    <div className="flex items-center gap-2">
                      <Scissors className="h-4 w-4 shrink-0 text-slate-900" />
                      <svg viewBox="0 0 240 70" className="h-16 flex-1">
                        <path
                          d="M 5 55 L 45 15 L 85 55 L 125 15 L 165 55 L 205 15 L 235 45"
                          fill="none"
                          stroke="#0f172a"
                          strokeWidth={strokeWidth}
                          strokeDasharray="9 6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {showClipart && (
                        <ClipartSvg id={endClipartId} mode={clipartMode} className="h-10 w-10 shrink-0" />
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-12 gap-5 items-center rounded-xl border border-slate-200 p-5">
                  <div className="col-span-7 flex flex-col items-center">
                    <p className="mb-2 text-xs font-bold text-slate-800">
                      Spiral Cut-Out: Start at the scissors &amp; spiral to the center!
                    </p>
                    <div className="relative flex items-center justify-center">
                      <svg viewBox="0 0 300 300" className="h-[290px] w-[290px]">
                        <path
                          d="M 275 150
                             A 125 125 0 1 1 150 25
                             A 105 105 0 1 1 45 150
                             A 85 85 0 1 1 150 235
                             A 65 65 0 1 1 215 150
                             A 45 45 0 1 1 150 105
                             A 25 25 0 0 1 174 134"
                          fill="none"
                          stroke="#0f172a"
                          strokeWidth={strokeWidth}
                          strokeDasharray="10 7"
                          strokeLinecap="round"
                        />
                        <circle cx="275" cy="150" r="14" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
                      </svg>
                      <div className="pointer-events-none absolute right-[10px] top-[135px]">
                        <Scissors className="h-4 w-4 -rotate-90 text-slate-900" />
                      </div>
                      {showClipart && (
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                          <ClipartSvg id={endClipartId} mode={clipartMode} className="h-12 w-12" />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="col-span-5 flex flex-col items-center border-l border-slate-200 pl-4">
                    <p className="mb-2 text-xs font-bold text-slate-800 text-center">
                      Diamond Puzzle Cut-Out
                    </p>
                    <svg viewBox="0 0 200 260" className="h-[250px] w-[195px]">
                      <polygon
                        points="100,15 185,130 100,245 15,130"
                        fill="#ffffff"
                        stroke="#0f172a"
                        strokeWidth={strokeWidth}
                        strokeDasharray="10 7"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M 15 130 L 60 110 L 100 145 L 140 110 L 185 130"
                        fill="none"
                        stroke="#334155"
                        strokeWidth="2.8"
                        strokeDasharray="7 5"
                      />
                    </svg>
                    <span className="mt-1 text-[10px] font-medium text-slate-500">
                      Cut outside first, then snip the middle!
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Variant 4: Sunburst Fringe Snip & Cut-and-Match Shape Puzzles */}
            {cutVariant === 4 && (
              <div className="space-y-5">
                <div className="rounded-xl border border-slate-200 bg-slate-50/30 p-4">
                  <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-800">
                    <span>1. Sunburst Fringe Snip: Cut along each ray up to the inner circle!</span>
                    <Scissors className="h-4 w-4 text-slate-700" />
                  </div>
                  <div className="relative flex justify-center">
                    <svg viewBox="0 0 460 220" className="h-[210px] w-full max-w-[460px]">
                      {Array.from({ length: 12 }, (_, idx) => {
                        const angle = (idx * 30 * Math.PI) / 180;
                        const x1 = 230 + Math.cos(angle) * 58;
                        const y1 = 110 + Math.sin(angle) * 58;
                        const x2 = 230 + Math.cos(angle) * 102;
                        const y2 = 110 + Math.sin(angle) * 102;
                        return (
                          <g key={idx}>
                            <line
                              x1={x1}
                              y1={y1}
                              x2={x2}
                              y2={y2}
                              stroke="#0f172a"
                              strokeWidth={strokeWidth}
                              strokeDasharray="8 6"
                              strokeLinecap="round"
                            />
                            <circle cx={x2} cy={y2} r="3.5" fill="#0f172a" />
                          </g>
                        );
                      })}
                      <circle cx="230" cy="110" r="102" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />
                      <circle cx="230" cy="110" r="56" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
                      {!showClipart && (
                        <>
                          <circle cx="212" cy="100" r="4" fill="#0f172a" />
                          <circle cx="248" cy="100" r="4" fill="#0f172a" />
                          <path d="M 212 122 Q 230 138 248 122" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
                        </>
                      )}
                    </svg>
                    {showClipart && (
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <ClipartSvg id={endClipartId} mode={clipartMode} className="h-16 w-16" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="mb-3 text-xs font-bold text-slate-800">
                    2. Cut &amp; Match Puzzles: Cut around each shape, then cut along the wavy center line!
                  </p>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="flex flex-col items-center">
                      <svg viewBox="0 0 210 185" className="h-44 w-52">
                        <path
                          d="M 105 166 C 105 166 20 112 20 58 C 20 28 44 14 68 14 C 86 14 98 25 105 38 C 112 25 124 14 142 14 C 166 14 190 28 190 58 C 190 112 105 166 105 166 Z"
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth={strokeWidth}
                          strokeDasharray="10 7"
                        />
                        <path
                          d="M 105 38 L 92 75 L 118 110 L 105 164"
                          fill="none"
                          stroke="#334155"
                          strokeWidth="3"
                          strokeDasharray="7 5"
                        />
                      </svg>
                      <span className="text-[10px] font-bold uppercase text-slate-600">Heart Puzzle Cut</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <svg viewBox="0 0 210 185" className="h-44 w-52">
                        <circle
                          cx="105"
                          cy="92"
                          r="78"
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth={strokeWidth}
                          strokeDasharray="10 7"
                        />
                        <path
                          d="M 27 92 Q 66 64 105 92 T 183 92"
                          fill="none"
                          stroke="#334155"
                          strokeWidth="3"
                          strokeDasharray="7 5"
                        />
                      </svg>
                      <span className="text-[10px] font-bold uppercase text-slate-600">Circle Wave Puzzle Cut</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Variant 5: Toddler Hearts & Stars Cut-Outs (Large & Medium) */}
            {cutVariant === 5 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-2 text-xs font-semibold text-slate-700">
                  <span className="inline-flex items-center gap-2">
                    <Scissors className="h-4 w-4 text-slate-900" />
                    <span>Color the big Hearts &amp; Stars, then cut carefully along each dashed line!</span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Hearts &amp; Stars
                  </span>
                </div>

                {/* Top Row: 2 Extra-Large Hero Cut-Outs */}
                <div className="grid grid-cols-2 gap-5">
                  {/* Big Heart */}
                  <div className="relative flex flex-col items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                    <div className="flex w-full items-center justify-between text-xs font-bold text-slate-800">
                      <span>1. Big Heart</span>
                      <span className="text-[10px] font-medium text-slate-500">Start at scissors ↓</span>
                    </div>
                    <div className="relative my-2 flex items-center justify-center">
                      <svg viewBox="0 0 240 220" className="h-[220px] w-[240px] overflow-visible">
                        <path
                          d="M 120 198 C 120 198 22 136 22 70 C 22 36 48 16 78 16 C 98 16 112 28 120 44 C 128 28 142 16 162 16 C 192 16 218 36 218 70 C 218 136 120 198 120 198 Z"
                          fill="#ffffff"
                          stroke="#e2e8f0"
                          strokeWidth={14}
                          strokeLinejoin="round"
                        />
                        <path
                          d="M 120 198 C 120 198 22 136 22 70 C 22 36 48 16 78 16 C 98 16 112 28 120 44 C 128 28 142 16 162 16 C 192 16 218 36 218 70 C 218 136 120 198 120 198 Z"
                          fill="none"
                          stroke="#0f172a"
                          strokeWidth={strokeWidth}
                          strokeDasharray="11 8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {!showClipart && (
                          <g>
                            <circle cx="96" cy="90" r="4.5" fill="#0f172a" />
                            <circle cx="144" cy="90" r="4.5" fill="#0f172a" />
                            <path d="M 104 114 Q 120 128 136 114" fill="none" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" />
                          </g>
                        )}
                      </svg>
                      {showClipart && (
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center pb-3">
                          <ClipartSvg id={startClipartId} mode={clipartMode} className="h-16 w-16" />
                        </div>
                      )}
                      <div className="pointer-events-none absolute -bottom-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-slate-900 bg-white">
                        <Scissors className="h-3.5 w-3.5 -rotate-90 text-slate-900" />
                      </div>
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-slate-700">
                      HEART
                    </span>
                  </div>

                  {/* Big Star */}
                  <div className="relative flex flex-col items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                    <div className="flex w-full items-center justify-between text-xs font-bold text-slate-800">
                      <span>2. Big Star</span>
                      <span className="text-[10px] font-medium text-slate-500">Turn paper slowly</span>
                    </div>
                    <div className="relative my-2 flex items-center justify-center">
                      <svg viewBox="0 0 240 220" className="h-[220px] w-[240px] overflow-visible">
                        <polygon
                          points="120,12 148,74 216,80 164,126 180,194 120,158 60,194 76,126 24,80 92,74"
                          fill="#ffffff"
                          stroke="#e2e8f0"
                          strokeWidth={14}
                          strokeLinejoin="round"
                        />
                        <polygon
                          points="120,12 148,74 216,80 164,126 180,194 120,158 60,194 76,126 24,80 92,74"
                          fill="none"
                          stroke="#0f172a"
                          strokeWidth={strokeWidth}
                          strokeDasharray="10 7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {!showClipart && (
                          <g>
                            <circle cx="102" cy="102" r="4" fill="#0f172a" />
                            <circle cx="138" cy="102" r="4" fill="#0f172a" />
                            <path d="M 106 120 Q 120 132 134 120" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
                          </g>
                        )}
                      </svg>
                      {showClipart && (
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center pt-1">
                          <ClipartSvg id={endClipartId} mode={clipartMode} className="h-14 w-14" />
                        </div>
                      )}
                      <div className="pointer-events-none absolute -bottom-1 left-[54px] flex h-7 w-7 items-center justify-center rounded-full border-2 border-slate-900 bg-white">
                        <Scissors className="h-3.5 w-3.5 -rotate-45 text-slate-900" />
                      </div>
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-slate-700">
                      STAR
                    </span>
                  </div>
                </div>

                {/* Bottom Row: 3 Medium Hearts & Stars */}
                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="mb-2 text-xs font-bold text-slate-800">
                    3. Extra Cut-Outs: Cut out the matching Hearts and Stars below!
                  </p>
                  <div className="grid grid-cols-3 gap-4">
                    {/* Medium Heart */}
                    <div className="flex flex-col items-center">
                      <svg viewBox="0 0 160 150" className="h-36 w-40">
                        <path
                          d="M 80 134 C 80 134 16 92 16 48 C 16 25 34 12 54 12 C 68 12 76 21 80 31 C 84 21 92 12 106 12 C 126 12 144 25 144 48 C 144 92 80 134 80 134 Z"
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth={strokeWidth}
                          strokeDasharray="9 6"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M 80 112 C 80 112 36 82 36 52 C 36 38 46 30 58 30 C 68 30 75 36 80 44 C 85 36 92 30 102 30 C 114 30 124 38 124 52 C 124 82 80 112 80 112 Z"
                          fill="none"
                          stroke="#cbd5e1"
                          strokeWidth="2"
                          strokeDasharray="5 4"
                        />
                      </svg>
                      <span className="text-[10px] font-bold uppercase text-slate-600">Sweet Heart</span>
                    </div>

                    {/* Medium Star */}
                    <div className="flex flex-col items-center">
                      <svg viewBox="0 0 160 150" className="h-36 w-40">
                        <polygon
                          points="80,10 100,52 146,56 112,88 122,134 80,110 38,134 48,88 14,56 60,52"
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth={strokeWidth}
                          strokeDasharray="9 6"
                          strokeLinejoin="round"
                        />
                        <circle cx="80" cy="78" r="20" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" />
                      </svg>
                      <span className="text-[10px] font-bold uppercase text-slate-600">Happy Star</span>
                    </div>

                    {/* Chunky Rounded Star / Heart Pair */}
                    <div className="flex flex-col items-center">
                      <svg viewBox="0 0 160 150" className="h-36 w-40">
                        <rect
                          x="20"
                          y="14"
                          width="120"
                          height="120"
                          rx="28"
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth={strokeWidth}
                          strokeDasharray="9 6"
                        />
                        <path
                          d="M 80 110 C 80 110 42 84 42 58 C 42 44 52 36 64 36 C 72 36 77 41 80 48 C 83 41 88 36 96 36 C 108 36 118 44 118 58 C 118 84 80 110 80 110 Z"
                          fill="none"
                          stroke="#475569"
                          strokeWidth="2.5"
                        />
                      </svg>
                      <span className="text-[10px] font-bold uppercase text-slate-600">Heart Card</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Variant 6: Chunky Toddler Basic Shapes Cut-Outs (Circle, Triangle, Square, Heart) */}
            {cutVariant === 6 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-2 text-xs font-semibold text-slate-700">
                  <span className="inline-flex items-center gap-2">
                    <Scissors className="h-4 w-4 text-slate-900" />
                    <span>Cut around each big basic shape along the thick dashed lines!</span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Basic Shapes
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  {/* 1. Circle */}
                  <div className="relative flex flex-col items-center justify-between rounded-xl border border-slate-200 p-4">
                    <div className="flex w-full items-center justify-between text-xs font-bold text-slate-800">
                      <span>1. Cut the Circle</span>
                      <Scissors className="h-3.5 w-3.5 text-slate-600" />
                    </div>
                    <svg viewBox="0 0 220 200" className="my-1 h-[195px] w-[220px]">
                      <circle cx="110" cy="100" r="82" fill="#ffffff" stroke="#e2e8f0" strokeWidth={12} />
                      <circle
                        cx="110"
                        cy="100"
                        r="82"
                        fill="none"
                        stroke="#0f172a"
                        strokeWidth={strokeWidth}
                        strokeDasharray="11 7"
                      />
                      <circle cx="90" cy="88" r="4" fill="#0f172a" />
                      <circle cx="130" cy="88" r="4" fill="#0f172a" />
                      <path d="M 94 112 Q 110 126 126 112" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-800">CIRCLE</span>
                  </div>

                  {/* 2. Triangle */}
                  <div className="relative flex flex-col items-center justify-between rounded-xl border border-slate-200 p-4">
                    <div className="flex w-full items-center justify-between text-xs font-bold text-slate-800">
                      <span>2. Cut the Triangle</span>
                      <Scissors className="h-3.5 w-3.5 text-slate-600" />
                    </div>
                    <svg viewBox="0 0 220 200" className="my-1 h-[195px] w-[220px]">
                      <polygon
                        points="110,16 196,178 24,178"
                        fill="#ffffff"
                        stroke="#e2e8f0"
                        strokeWidth={12}
                        strokeLinejoin="round"
                      />
                      <polygon
                        points="110,16 196,178 24,178"
                        fill="none"
                        stroke="#0f172a"
                        strokeWidth={strokeWidth}
                        strokeDasharray="11 7"
                        strokeLinejoin="round"
                      />
                      <circle cx="93" cy="122" r="4" fill="#0f172a" />
                      <circle cx="127" cy="122" r="4" fill="#0f172a" />
                      <path d="M 96 142 Q 110 154 124 142" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-800">TRIANGLE</span>
                  </div>

                  {/* 3. Square */}
                  <div className="relative flex flex-col items-center justify-between rounded-xl border border-slate-200 p-4">
                    <div className="flex w-full items-center justify-between text-xs font-bold text-slate-800">
                      <span>3. Cut the Square</span>
                      <Scissors className="h-3.5 w-3.5 text-slate-600" />
                    </div>
                    <svg viewBox="0 0 220 200" className="my-1 h-[195px] w-[220px]">
                      <rect
                        x="32"
                        y="20"
                        width="156"
                        height="156"
                        rx="8"
                        fill="#ffffff"
                        stroke="#e2e8f0"
                        strokeWidth={12}
                      />
                      <rect
                        x="32"
                        y="20"
                        width="156"
                        height="156"
                        rx="8"
                        fill="none"
                        stroke="#0f172a"
                        strokeWidth={strokeWidth}
                        strokeDasharray="11 7"
                      />
                      <circle cx="90" cy="88" r="4" fill="#0f172a" />
                      <circle cx="130" cy="88" r="4" fill="#0f172a" />
                      <path d="M 94 112 Q 110 126 126 112" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-800">SQUARE</span>
                  </div>

                  {/* 4. Heart */}
                  <div className="relative flex flex-col items-center justify-between rounded-xl border border-slate-200 p-4">
                    <div className="flex w-full items-center justify-between text-xs font-bold text-slate-800">
                      <span>4. Cut the Heart</span>
                      <Scissors className="h-3.5 w-3.5 text-slate-600" />
                    </div>
                    <svg viewBox="0 0 220 200" className="my-1 h-[195px] w-[220px]">
                      <path
                        d="M 110 180 C 110 180 24 124 24 66 C 24 36 46 18 72 18 C 90 18 103 29 110 42 C 117 29 130 18 148 18 C 174 18 196 36 196 66 C 196 124 110 180 110 180 Z"
                        fill="#ffffff"
                        stroke="#e2e8f0"
                        strokeWidth={12}
                        strokeLinejoin="round"
                      />
                      <path
                        d="M 110 180 C 110 180 24 124 24 66 C 24 36 46 18 72 18 C 90 18 103 29 110 42 C 117 29 130 18 148 18 C 174 18 196 36 196 66 C 196 124 110 180 110 180 Z"
                        fill="none"
                        stroke="#0f172a"
                        strokeWidth={strokeWidth}
                        strokeDasharray="11 7"
                        strokeLinejoin="round"
                      />
                      <circle cx="90" cy="82" r="4" fill="#0f172a" />
                      <circle cx="130" cy="82" r="4" fill="#0f172a" />
                      <path d="M 94 104 Q 110 118 126 104" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-800">HEART</span>
                  </div>
                </div>
              </div>
            )}

            {/* Variant 7: Cute Toddler-Safe Object Cut-Outs (Cloud, Crown, House, Flower) */}
            {cutVariant === 7 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-2 text-xs font-semibold text-slate-700">
                  <span className="inline-flex items-center gap-2">
                    <Scissors className="h-4 w-4 text-slate-900" />
                    <span>Color the pictures first, then cut carefully around the smooth dashed outlines!</span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Cute Objects
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  {/* 1. Fluffy Cloud */}
                  <div className="flex flex-col items-center justify-between rounded-xl border border-slate-200 p-4">
                    <div className="flex w-full items-center justify-between text-xs font-bold text-slate-800">
                      <span>1. Fluffy Cloud</span>
                      <span className="text-[10px] font-medium text-slate-500">Gentle curves</span>
                    </div>
                    <svg viewBox="0 0 240 190" className="my-1 h-[190px] w-[230px]">
                      <path
                        d="M 56 150 C 28 150 18 126 28 106 C 34 94 46 88 56 90 C 60 54 92 32 126 38 C 150 42 166 56 174 74 C 198 72 220 90 220 116 C 220 138 202 150 180 150 Z"
                        fill="#ffffff"
                        stroke="#e2e8f0"
                        strokeWidth={12}
                        strokeLinejoin="round"
                      />
                      <path
                        d="M 56 150 C 28 150 18 126 28 106 C 34 94 46 88 56 90 C 60 54 92 32 126 38 C 150 42 166 56 174 74 C 198 72 220 90 220 116 C 220 138 202 150 180 150 Z"
                        fill="none"
                        stroke="#0f172a"
                        strokeWidth={strokeWidth}
                        strokeDasharray="10 7"
                        strokeLinejoin="round"
                      />
                      <circle cx="102" cy="106" r="4" fill="#0f172a" />
                      <circle cx="138" cy="106" r="4" fill="#0f172a" />
                      <path d="M 108 122 Q 120 133 132 122" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-800">CLOUD</span>
                  </div>

                  {/* 2. Royal Crown */}
                  <div className="flex flex-col items-center justify-between rounded-xl border border-slate-200 p-4">
                    <div className="flex w-full items-center justify-between text-xs font-bold text-slate-800">
                      <span>2. Royal Crown</span>
                      <span className="text-[10px] font-medium text-slate-500">Straight angles</span>
                    </div>
                    <svg viewBox="0 0 240 190" className="my-1 h-[190px] w-[230px]">
                      <polygon
                        points="26,154 26,56 76,100 120,34 164,100 214,56 214,154"
                        fill="#ffffff"
                        stroke="#e2e8f0"
                        strokeWidth={12}
                        strokeLinejoin="round"
                      />
                      <polygon
                        points="26,154 26,56 76,100 120,34 164,100 214,56 214,154"
                        fill="none"
                        stroke="#0f172a"
                        strokeWidth={strokeWidth}
                        strokeDasharray="10 7"
                        strokeLinejoin="round"
                      />
                      <circle cx="120" cy="116" r="12" fill="none" stroke="#475569" strokeWidth="2.5" />
                      <circle cx="72" cy="126" r="8" fill="none" stroke="#475569" strokeWidth="2.2" />
                      <circle cx="168" cy="126" r="8" fill="none" stroke="#475569" strokeWidth="2.2" />
                    </svg>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-800">CROWN</span>
                  </div>

                  {/* 3. Cozy House */}
                  <div className="flex flex-col items-center justify-between rounded-xl border border-slate-200 p-4">
                    <div className="flex w-full items-center justify-between text-xs font-bold text-slate-800">
                      <span>3. Cozy House</span>
                      <span className="text-[10px] font-medium text-slate-500">Roof &amp; walls</span>
                    </div>
                    <svg viewBox="0 0 240 190" className="my-1 h-[190px] w-[230px]">
                      <polygon
                        points="120,22 210,92 186,92 186,168 54,168 54,92 30,92"
                        fill="#ffffff"
                        stroke="#e2e8f0"
                        strokeWidth={12}
                        strokeLinejoin="round"
                      />
                      <polygon
                        points="120,22 210,92 186,92 186,168 54,168 54,92 30,92"
                        fill="none"
                        stroke="#0f172a"
                        strokeWidth={strokeWidth}
                        strokeDasharray="10 7"
                        strokeLinejoin="round"
                      />
                      <rect x="98" y="114" width="44" height="54" rx="4" fill="none" stroke="#475569" strokeWidth="2.5" />
                      <circle cx="133" cy="142" r="3" fill="#475569" />
                      <rect x="68" y="102" width="20" height="20" fill="none" stroke="#475569" strokeWidth="2.2" />
                      <rect x="152" y="102" width="20" height="20" fill="none" stroke="#475569" strokeWidth="2.2" />
                    </svg>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-800">HOUSE</span>
                  </div>

                  {/* 4. Big Daisy Flower */}
                  <div className="flex flex-col items-center justify-between rounded-xl border border-slate-200 p-4">
                    <div className="flex w-full items-center justify-between text-xs font-bold text-slate-800">
                      <span>4. Big Flower</span>
                      <span className="text-[10px] font-medium text-slate-500">Rounded petals</span>
                    </div>
                    <svg viewBox="0 0 240 190" className="my-1 h-[190px] w-[230px]">
                      <path
                        d="M 120 18 C 142 18 152 38 144 54 C 164 42 188 54 186 76 C 185 90 172 98 160 100 C 176 106 186 124 176 142 C 166 158 144 156 134 142 C 140 162 130 176 120 176 C 110 176 100 162 106 142 C 96 156 74 158 64 142 C 54 124 64 106 80 100 C 68 98 55 90 54 76 C 52 54 76 42 96 54 C 88 38 98 18 120 18 Z"
                        fill="#ffffff"
                        stroke="#e2e8f0"
                        strokeWidth={12}
                        strokeLinejoin="round"
                      />
                      <path
                        d="M 120 18 C 142 18 152 38 144 54 C 164 42 188 54 186 76 C 185 90 172 98 160 100 C 176 106 186 124 176 142 C 166 158 144 156 134 142 C 140 162 130 176 120 176 C 110 176 100 162 106 142 C 96 156 74 158 64 142 C 54 124 64 106 80 100 C 68 98 55 90 54 76 C 52 54 76 42 96 54 C 88 38 98 18 120 18 Z"
                        fill="none"
                        stroke="#0f172a"
                        strokeWidth={strokeWidth}
                        strokeDasharray="10 7"
                        strokeLinejoin="round"
                      />
                      <circle cx="120" cy="98" r="24" fill="#ffffff" stroke="#475569" strokeWidth="2.5" />
                      <circle cx="112" cy="94" r="3" fill="#475569" />
                      <circle cx="128" cy="94" r="3" fill="#475569" />
                      <path d="M 112 104 Q 120 111 128 104" fill="none" stroke="#475569" strokeWidth="2.3" strokeLinecap="round" />
                    </svg>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-800">FLOWER</span>
                  </div>
                </div>
              </div>
            )}

            {/* Variant 8: Big & Small Shape Pairs Cut-Outs (Hearts, Stars, Diamonds & Circles) */}
            {cutVariant === 8 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-2 text-xs font-semibold text-slate-700">
                  <span className="inline-flex items-center gap-2">
                    <Scissors className="h-4 w-4 text-slate-900" />
                    <span>Cut out the BIG and SMALL shapes, then sort them by size!</span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Big &amp; Small
                  </span>
                </div>

                {/* Row 1: Big & Small Hearts */}
                <div className="rounded-xl border border-slate-200 p-4">
                  <div className="mb-1 flex items-center justify-between text-xs font-bold text-slate-800">
                    <span>1. Hearts: Big Heart &amp; Little Heart</span>
                    <span className="text-[10px] font-medium text-slate-500">Cut both dashed hearts</span>
                  </div>
                  <div className="grid grid-cols-12 items-center gap-4">
                    <div className="col-span-7 flex flex-col items-center">
                      <svg viewBox="0 0 210 155" className="h-36 w-52">
                        <path
                          d="M 105 142 C 105 142 28 96 28 48 C 28 24 46 10 68 10 C 84 10 97 20 105 32 C 113 20 126 10 142 10 C 164 10 182 24 182 48 C 182 96 105 142 105 142 Z"
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth={strokeWidth}
                          strokeDasharray="10 7"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-[10px] font-bold uppercase text-slate-600">BIG HEART</span>
                    </div>
                    <div className="col-span-5 flex flex-col items-center">
                      <svg viewBox="0 0 140 120" className="h-28 w-32">
                        <path
                          d="M 70 104 C 70 104 26 74 26 44 C 26 28 38 18 52 18 C 61 18 67 24 70 31 C 73 24 79 18 88 18 C 102 18 114 28 114 44 C 114 74 70 104 70 104 Z"
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth={strokeWidth}
                          strokeDasharray="8 6"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-[10px] font-bold uppercase text-slate-600">SMALL HEART</span>
                    </div>
                  </div>
                </div>

                {/* Row 2: Big & Small Stars */}
                <div className="rounded-xl border border-slate-200 p-4">
                  <div className="mb-1 flex items-center justify-between text-xs font-bold text-slate-800">
                    <span>2. Stars: Big Star &amp; Little Star</span>
                    <span className="text-[10px] font-medium text-slate-500">Cut both dashed stars</span>
                  </div>
                  <div className="grid grid-cols-12 items-center gap-4">
                    <div className="col-span-7 flex flex-col items-center">
                      <svg viewBox="0 0 210 155" className="h-36 w-52">
                        <polygon
                          points="105,8 128,54 178,60 140,94 150,144 105,118 60,144 70,94 32,60 82,54"
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth={strokeWidth}
                          strokeDasharray="10 7"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-[10px] font-bold uppercase text-slate-600">BIG STAR</span>
                    </div>
                    <div className="col-span-5 flex flex-col items-center">
                      <svg viewBox="0 0 140 120" className="h-28 w-32">
                        <polygon
                          points="70,14 84,46 118,50 92,72 98,106 70,88 42,106 48,72 22,50 56,46"
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth={strokeWidth}
                          strokeDasharray="8 6"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-[10px] font-bold uppercase text-slate-600">SMALL STAR</span>
                    </div>
                  </div>
                </div>

                {/* Row 3: Diamond, Oval & Circle Trio */}
                <div className="rounded-xl border border-slate-200 p-4">
                  <div className="mb-1 text-xs font-bold text-slate-800">
                    3. Bonus Cut-Outs: Diamond, Oval &amp; Circle
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col items-center">
                      <svg viewBox="0 0 150 115" className="h-28 w-36">
                        <polygon
                          points="75,10 132,57 75,105 18,57"
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth={strokeWidth}
                          strokeDasharray="9 6"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-[10px] font-bold uppercase text-slate-600">DIAMOND</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <svg viewBox="0 0 150 115" className="h-28 w-36">
                        <ellipse
                          cx="75"
                          cy="57"
                          rx="58"
                          ry="38"
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth={strokeWidth}
                          strokeDasharray="9 6"
                        />
                      </svg>
                      <span className="text-[10px] font-bold uppercase text-slate-600">OVAL</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <svg viewBox="0 0 150 115" className="h-28 w-36">
                        <circle
                          cx="75"
                          cy="57"
                          r="44"
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth={strokeWidth}
                          strokeDasharray="9 6"
                        />
                      </svg>
                      <span className="text-[10px] font-bold uppercase text-slate-600">CIRCLE</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* MODE 3: SHAPE TRACING */}
        {mode === 'shapes' && (
          <div className="mt-8 grid grid-cols-2 gap-6">
            {SHAPE_LIST.map((shape) => (
              <div
                key={shape.name}
                className="flex flex-col items-center justify-between rounded-xl border border-slate-200 p-5"
              >
                <svg viewBox="0 0 180 140" className="h-36 w-48">
                  {shape.type === 'circle' && (
                    <circle
                      cx="90"
                      cy="70"
                      r="52"
                      fill="none"
                      stroke="#1e293b"
                      strokeWidth={strokeWidth}
                      strokeDasharray={dashArray}
                    />
                  )}
                  {shape.type === 'square' && (
                    <rect
                      x="38"
                      y="18"
                      width="104"
                      height="104"
                      fill="none"
                      stroke="#1e293b"
                      strokeWidth={strokeWidth}
                      strokeDasharray={dashArray}
                      strokeLinejoin="round"
                    />
                  )}
                  {shape.type === 'triangle' && (
                    <polygon
                      points="90,16 146,122 34,122"
                      fill="none"
                      stroke="#1e293b"
                      strokeWidth={strokeWidth}
                      strokeDasharray={dashArray}
                      strokeLinejoin="round"
                    />
                  )}
                  {shape.type === 'rectangle' && (
                    <rect
                      x="20"
                      y="30"
                      width="140"
                      height="80"
                      fill="none"
                      stroke="#1e293b"
                      strokeWidth={strokeWidth}
                      strokeDasharray={dashArray}
                      strokeLinejoin="round"
                    />
                  )}
                  {shape.type === 'diamond' && (
                    <polygon
                      points="90,14 146,70 90,126 34,70"
                      fill="none"
                      stroke="#1e293b"
                      strokeWidth={strokeWidth}
                      strokeDasharray={dashArray}
                      strokeLinejoin="round"
                    />
                  )}
                  {shape.type === 'star' && (
                    <polygon
                      points="90,14 106,52 148,54 115,80 126,120 90,97 54,120 65,80 32,54 74,52"
                      fill="none"
                      stroke="#1e293b"
                      strokeWidth={strokeWidth}
                      strokeDasharray={dashArray}
                      strokeLinejoin="round"
                    />
                  )}
                </svg>

                <div className="mt-2 border-t border-slate-100 pt-2.5 w-full flex justify-center">
                  <SingleStrokeText
                    text={shape.name}
                    className="h-11 w-full max-w-[240px]"
                    strokeColor="#334155"
                    strokeWidth={1.65}
                    dashArray="2.4 2.3"
                    scale={1.12}
                    letterGap={3}
                    align="center"
                    showGuides={true}
                    boxWidth={240}
                    boxHeight={44}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* MODE 4: Q-TIP / DOT MARKER ACTIVITIES — 6 ENGAGING VARIATIONS */}
        {mode === 'dots' && (
          <div className="mt-6">
            {/* Variant 0: Story Dot Trails with Guide Paths & Characters */}
            {dotVariant === 0 && (
              <div className="space-y-4">
                {STORY_DOT_LANES.map((lane, idx) => (
                  <div
                    key={lane.name}
                    className="rounded-xl border border-slate-200 bg-slate-50/30 px-4 py-3"
                  >
                    <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-slate-600">
                      <span>{idx + 1}. {lane.name}</span>
                      <span className="text-[10px] uppercase tracking-wider text-slate-400">
                        Dab each circle left → right
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      {showClipart ? (
                        <ClipartSvg
                          id={idx % 2 === 0 ? startClipartId : endClipartId}
                          mode={clipartMode}
                          className="h-11 w-11 shrink-0"
                        />
                      ) : (
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                          {idx + 1}
                        </span>
                      )}

                      <svg viewBox="0 0 530 90" className="h-22 flex-1 overflow-visible">
                        <path
                          d={lane.guideD}
                          fill="none"
                          stroke="#cbd5e1"
                          strokeWidth="3"
                          strokeDasharray="6 6"
                          strokeLinecap="round"
                        />
                        {lane.dots.map((pt, i) => (
                          <g key={i}>
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r={dotR}
                              fill="#ffffff"
                              stroke="#0f172a"
                              strokeWidth="2.4"
                            />
                            {pt.label && (
                              <text
                                x={pt.x}
                                y={pt.y + 4}
                                textAnchor="middle"
                                fontSize="11"
                                fontWeight="700"
                                fill="#94a3b8"
                              >
                                {pt.label}
                              </text>
                            )}
                          </g>
                        ))}
                      </svg>

                      {showClipart && (
                        <ClipartSvg
                          id={idx % 2 === 0 ? endClipartId : 'star'}
                          mode={clipartMode}
                          className="h-11 w-11 shrink-0"
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Variant 1: Dot-a-Flower & Dot-a-Rainbow */}
            {dotVariant === 1 && (
              <div className="grid grid-cols-2 gap-5">
                <div className="flex flex-col items-center justify-between rounded-xl border border-slate-200 p-4">
                  <div className="flex w-full items-center justify-between text-xs font-bold text-slate-800">
                    <span>1. Dot-a-Flower</span>
                    {showClipart && <ClipartSvg id={startClipartId} mode={clipartMode} className="h-7 w-7" />}
                  </div>
                  <svg viewBox="0 0 260 320" className="my-2 h-[300px] w-full">
                    {/* Stem & Leaf guide */}
                    <path d="M 130 135 L 130 290" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="6 6" />
                    <path d="M 130 235 Q 80 220 75 192 Q 108 192 130 235" fill="none" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="5 5" />
                    <path d="M 130 245 Q 180 230 185 202 Q 152 202 130 245" fill="none" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="5 5" />
                    {/* 6 Petal dots */}
                    {[0, 60, 120, 180, 240, 300].map((deg) => {
                      const rad = (deg * Math.PI) / 180;
                      const cx = 130 + Math.cos(rad) * 54;
                      const cy = 92 + Math.sin(rad) * 54;
                      return (
                        <circle
                          key={deg}
                          cx={cx}
                          cy={cy}
                          r="22"
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth="2.5"
                        />
                      );
                    })}
                    {/* Smiling center */}
                    <circle cx="130" cy="92" r="26" fill="#ffffff" stroke="#0f172a" strokeWidth="2.8" />
                    <circle cx="122" cy="87" r="2.5" fill="#0f172a" />
                    <circle cx="138" cy="87" r="2.5" fill="#0f172a" />
                    <path d="M 121 98 Q 130 106 139 98" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
                    {/* Stem & leaf dots */}
                    {[166, 206, 246, 284].map((yPos) => (
                      <circle key={yPos} cx="130" cy={yPos} r="14" fill="#ffffff" stroke="#0f172a" strokeWidth="2.3" />
                    ))}
                    <circle cx="88" cy="204" r="14" fill="#ffffff" stroke="#0f172a" strokeWidth="2.3" />
                    <circle cx="172" cy="214" r="14" fill="#ffffff" stroke="#0f172a" strokeWidth="2.3" />
                  </svg>
                  <SingleStrokeText
                    text="FLOWER"
                    className="h-10 w-44"
                    strokeColor="#334155"
                    strokeWidth={1.6}
                    dashArray="2.4 2.2"
                    scale={1}
                    letterGap={3}
                    align="center"
                    showGuides={true}
                    boxWidth={200}
                    boxHeight={40}
                  />
                </div>

                <div className="flex flex-col items-center justify-between rounded-xl border border-slate-200 p-4">
                  <div className="flex w-full items-center justify-between text-xs font-bold text-slate-800">
                    <span>2. Dot-a-Rainbow</span>
                    {showClipart && <ClipartSvg id={endClipartId} mode={clipartMode} className="h-7 w-7" />}
                  </div>
                  <svg viewBox="0 0 260 320" className="my-2 h-[300px] w-full">
                    <path d="M 32 210 A 98 98 0 0 1 228 210" fill="none" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="6 6" />
                    <path d="M 64 210 A 66 66 0 0 1 196 210" fill="none" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="6 6" />
                    {/* Outer arch 9 dots */}
                    {Array.from({ length: 9 }, (_, i) => {
                      const angle = Math.PI + (i / 8) * Math.PI;
                      return (
                        <circle
                          key={`out-${i}`}
                          cx={130 + Math.cos(angle) * 98}
                          cy={205 + Math.sin(angle) * 98}
                          r="15"
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth="2.4"
                        />
                      );
                    })}
                    {/* Inner arch 7 dots */}
                    {Array.from({ length: 7 }, (_, i) => {
                      const angle = Math.PI + (i / 6) * Math.PI;
                      return (
                        <circle
                          key={`in-${i}`}
                          cx={130 + Math.cos(angle) * 62}
                          cy={205 + Math.sin(angle) * 62}
                          r="14"
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth="2.4"
                        />
                      );
                    })}
                    {/* Fluffy clouds */}
                    <path
                      d="M 22 252 Q 16 232 34 226 Q 44 210 64 218 Q 84 214 88 234 Q 100 242 92 256 Z"
                      fill="#ffffff"
                      stroke="#0f172a"
                      strokeWidth="2.4"
                    />
                    <path
                      d="M 168 256 Q 160 242 172 234 Q 176 214 196 218 Q 216 210 226 226 Q 244 232 238 252 Z"
                      fill="#ffffff"
                      stroke="#0f172a"
                      strokeWidth="2.4"
                    />
                  </svg>
                  <SingleStrokeText
                    text="RAINBOW"
                    className="h-10 w-48"
                    strokeColor="#334155"
                    strokeWidth={1.6}
                    dashArray="2.4 2.2"
                    scale={1}
                    letterGap={3}
                    align="center"
                    showGuides={true}
                    boxWidth={220}
                    boxHeight={40}
                  />
                </div>
              </div>
            )}

            {/* Variant 2: Numbered Caterpillar (1-8) + Heart & Star Dots */}
            {dotVariant === 2 && (
              <div className="space-y-5">
                <div className="rounded-xl border border-slate-200 bg-slate-50/30 p-4">
                  <div className="mb-1 flex items-center justify-between text-xs font-bold text-slate-800">
                    <span>1. Number Caterpillar: Dab the dots in order from 1 to 8!</span>
                    {showClipart && <ClipartSvg id="leaf" mode={clipartMode} className="h-7 w-7" />}
                  </div>
                  <svg viewBox="0 0 600 155" className="h-36 w-full">
                    {/* Antennae */}
                    <path d="M 62 46 Q 48 20 35 24" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="34" cy="24" r="4" fill="#0f172a" />
                    <path d="M 80 46 Q 88 18 102 22" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="102" cy="22" r="4" fill="#0f172a" />
                    {/* Caterpillar smiling head */}
                    <circle cx="72" cy="76" r="30" fill="#ffffff" stroke="#0f172a" strokeWidth="2.8" />
                    <circle cx="62" cy="70" r="3.5" fill="#0f172a" />
                    <circle cx="80" cy="70" r="3.5" fill="#0f172a" />
                    <path d="M 60 85 Q 71 95 82 85" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
                    {/* 8 wiggly body dots */}
                    {Array.from({ length: 8 }, (_, i) => {
                      const cx = 132 + i * 60;
                      const cy = i % 2 === 0 ? 88 : 66;
                      return (
                        <g key={i}>
                          <circle cx={cx} cy={cy} r="22" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
                          <text x={cx} y={cy + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#94a3b8">
                            {i + 1}
                          </text>
                        </g>
                      );
                    })}
                    {/* Grass */}
                    <path d="M 25 136 L 575 136" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="6 6" />
                  </svg>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div className="flex flex-col items-center rounded-xl border border-slate-200 p-4">
                    <span className="text-xs font-bold text-slate-800">2. Dot-a-Heart</span>
                    <svg viewBox="0 0 240 220" className="mt-2 h-52 w-full">
                      <path
                        d="M 120 190 C 120 190 30 130 30 72 C 30 40 54 22 82 22 C 102 22 114 34 120 48 C 126 34 138 22 158 22 C 186 22 210 40 210 72 C 210 130 120 190 120 190 Z"
                        fill="none"
                        stroke="#cbd5e1"
                        strokeWidth="2.5"
                        strokeDasharray="6 5"
                      />
                      {[
                        { x: 120, y: 50 },
                        { x: 90, y: 26 },
                        { x: 52, y: 34 },
                        { x: 32, y: 68 },
                        { x: 42, y: 106 },
                        { x: 74, y: 144 },
                        { x: 120, y: 184 },
                        { x: 166, y: 144 },
                        { x: 198, y: 106 },
                        { x: 208, y: 68 },
                        { x: 188, y: 34 },
                        { x: 150, y: 26 },
                      ].map((pt, i) => (
                        <circle
                          key={i}
                          cx={pt.x}
                          cy={pt.y}
                          r="13"
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth="2.4"
                        />
                      ))}
                    </svg>
                  </div>

                  <div className="flex flex-col items-center rounded-xl border border-slate-200 p-4">
                    <span className="text-xs font-bold text-slate-800">3. Dot-a-Star</span>
                    <svg viewBox="0 0 240 220" className="mt-2 h-52 w-full">
                      <polygon
                        points="120,18 148,78 214,84 164,126 178,192 120,158 62,192 76,126 26,84 92,78"
                        fill="none"
                        stroke="#cbd5e1"
                        strokeWidth="2.5"
                        strokeDasharray="6 5"
                      />
                      {[
                        { x: 120, y: 22 },
                        { x: 146, y: 76 },
                        { x: 208, y: 86 },
                        { x: 164, y: 126 },
                        { x: 176, y: 188 },
                        { x: 120, y: 156 },
                        { x: 64, y: 188 },
                        { x: 76, y: 126 },
                        { x: 32, y: 86 },
                        { x: 94, y: 76 },
                        { x: 120, y: 110 },
                      ].map((pt, i) => (
                        <circle
                          key={i}
                          cx={pt.x}
                          cy={pt.y}
                          r="13"
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth="2.4"
                        />
                      ))}
                    </svg>
                  </div>
                </div>
              </div>
            )}

            {/* Variant 3: Space Rocket & Ringed Planet Dot Art */}
            {dotVariant === 3 && (
              <div className="grid grid-cols-12 gap-5">
                <div className="col-span-6 flex flex-col items-center justify-between rounded-xl border border-slate-200 p-4">
                  <span className="text-xs font-bold text-slate-800">1. Dot-a-Rocket Blast Off!</span>
                  <svg viewBox="0 0 240 310" className="my-2 h-[300px] w-full">
                    <path
                      d="M 120 22 C 166 72, 174 150, 160 220 L 80 220 C 66 150, 74 72, 120 22 Z"
                      fill="none"
                      stroke="#cbd5e1"
                      strokeWidth="2.5"
                      strokeDasharray="6 5"
                    />
                    {/* Rocket outline dots */}
                    {[
                      { x: 120, y: 26 },
                      { x: 96, y: 58 },
                      { x: 144, y: 58 },
                      { x: 82, y: 98 },
                      { x: 158, y: 98 },
                      { x: 78, y: 142 },
                      { x: 162, y: 142 },
                      { x: 82, y: 186 },
                      { x: 158, y: 186 },
                      // Fins
                      { x: 50, y: 204 },
                      { x: 190, y: 204 },
                      // Exhaust flame dots
                      { x: 100, y: 244 },
                      { x: 140, y: 244 },
                      { x: 120, y: 278 },
                    ].map((pt, i) => (
                      <circle key={i} cx={pt.x} cy={pt.y} r="13" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" />
                    ))}
                    {/* Center window */}
                    <circle cx="120" cy="128" r="22" fill="#ffffff" stroke="#0f172a" strokeWidth="2.8" />
                  </svg>
                  <SingleStrokeText
                    text="ROCKET"
                    className="h-10 w-44"
                    strokeColor="#334155"
                    strokeWidth={1.6}
                    dashArray="2.4 2.2"
                    scale={1}
                    letterGap={3}
                    align="center"
                    showGuides={true}
                    boxWidth={200}
                    boxHeight={40}
                  />
                </div>

                <div className="col-span-6 flex flex-col justify-between gap-4">
                  <div className="flex flex-col items-center rounded-xl border border-slate-200 p-4">
                    <span className="text-xs font-bold text-slate-800">2. Dot the Planet Ring</span>
                    <svg viewBox="0 0 240 165" className="mt-1 h-40 w-full">
                      <circle cx="120" cy="82" r="42" fill="#ffffff" stroke="#0f172a" strokeWidth="2.8" />
                      <ellipse cx="120" cy="82" rx="92" ry="28" fill="none" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="5 5" transform="rotate(-14 120 82)" />
                      {[
                        { x: 34, y: 102 },
                        { x: 64, y: 112 },
                        { x: 102, y: 114 },
                        { x: 140, y: 106 },
                        { x: 176, y: 94 },
                        { x: 206, y: 74 },
                        { x: 178, y: 54 },
                        { x: 64, y: 66 },
                      ].map((pt, i) => (
                        <circle key={i} cx={pt.x} cy={pt.y} r="12" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" />
                      ))}
                    </svg>
                  </div>

                  <div className="flex flex-col items-center rounded-xl border border-slate-200 p-4">
                    <div className="flex w-full items-center justify-between text-xs font-bold text-slate-800">
                      <span>3. Shooting Star Trail</span>
                      {showClipart && <ClipartSvg id="star" mode={clipartMode} className="h-7 w-7" />}
                    </div>
                    <svg viewBox="0 0 240 110" className="mt-1 h-28 w-full">
                      <path d="M 24 84 Q 100 32 195 36" fill="none" stroke="#cbd5e1" strokeWidth="2.8" strokeDasharray="6 5" />
                      {[
                        { x: 26, y: 82 },
                        { x: 66, y: 60 },
                        { x: 108, y: 45 },
                        { x: 152, y: 38 },
                        { x: 196, y: 36 },
                      ].map((pt, i) => (
                        <circle key={i} cx={pt.x} cy={pt.y} r="14" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" />
                      ))}
                    </svg>
                  </div>
                </div>
              </div>
            )}

            {/* Variant 4: Big Dot Letters & Numbers Formation */}
            {dotVariant === 4 && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  {[letterPair.left, letterPair.right].map((item, idx) => (
                    <div
                      key={item.char}
                      className="flex flex-col items-center justify-between rounded-xl border border-slate-200 p-4"
                    >
                      <div className="flex w-full items-center justify-between text-xs font-bold text-slate-800">
                        <span>{idx + 1}. Dab Letter / Number &ldquo;{item.char}&rdquo;</span>
                        {showClipart && (
                          <ClipartSvg
                            id={idx === 0 ? startClipartId : endClipartId}
                            mode={clipartMode}
                            className="h-8 w-8"
                          />
                        )}
                      </div>

                      <svg viewBox="0 0 200 210" className="my-2 h-[220px] w-full">
                        <path
                          d={item.guideD}
                          fill="none"
                          stroke="#e2e8f0"
                          strokeWidth="38"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d={item.guideD}
                          fill="none"
                          stroke="#94a3b8"
                          strokeWidth="2.2"
                          strokeDasharray="6 5"
                        />
                        {item.dots.map((pt, dIdx) => (
                          <g key={dIdx}>
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r="14"
                              fill="#ffffff"
                              stroke="#0f172a"
                              strokeWidth="2.4"
                            />
                            {pt.label && (
                              <text
                                x={pt.x}
                                y={pt.y + 4}
                                textAnchor="middle"
                                fontSize="11"
                                fontWeight="700"
                                fill="#64748b"
                              >
                                {pt.label}
                              </text>
                            )}
                          </g>
                        ))}
                      </svg>

                      <SingleStrokeText
                        text={item.word}
                        className="h-10 w-44"
                        strokeColor="#334155"
                        strokeWidth={1.6}
                        dashArray="2.4 2.2"
                        scale={1}
                        letterGap={3}
                        align="center"
                        showGuides={true}
                        boxWidth={200}
                        boxHeight={40}
                      />
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/40 px-5 py-3">
                  <span className="text-xs font-bold text-slate-700">
                    Bonus Color Pattern: Dab Red, Blue, Red, Blue...
                  </span>
                  <div className="flex items-center gap-3">
                    {Array.from({ length: 6 }, (_, i) => (
                      <div
                        key={i}
                        className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-900 bg-white text-[11px] font-bold text-slate-400"
                      >
                        {i % 2 === 0 ? 'A' : 'B'}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Variant 5: Dot-an-Ice Cream Cone & Symmetrical Butterfly */}
            {dotVariant === 5 && (
              <div className="grid grid-cols-2 gap-5">
                <div className="flex flex-col items-center justify-between rounded-xl border border-slate-200 p-4">
                  <span className="text-xs font-bold text-slate-800">1. Dot-an-Ice Cream Cone</span>
                  <svg viewBox="0 0 240 310" className="my-2 h-[300px] w-full">
                    {/* Cone */}
                    <polygon points="75,180 165,180 120,295" fill="#ffffff" stroke="#0f172a" strokeWidth="2.6" />
                    {/* Cone dots */}
                    {[
                      { x: 96, y: 204 },
                      { x: 144, y: 204 },
                      { x: 120, y: 234 },
                      { x: 120, y: 268 },
                    ].map((pt, i) => (
                      <circle key={`cone-${i}`} cx={pt.x} cy={pt.y} r="11" fill="#ffffff" stroke="#0f172a" strokeWidth="2.2" />
                    ))}
                    {/* 3 Scoops */}
                    <circle cx="120" cy="146" r="46" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="5 5" />
                    <circle cx="120" cy="96" r="38" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="5 5" />
                    <circle cx="120" cy="52" r="28" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="5 5" />
                    {/* Scoop dots */}
                    {[
                      { x: 94, y: 152 },
                      { x: 120, y: 152 },
                      { x: 146, y: 152 },
                      { x: 102, y: 102 },
                      { x: 138, y: 102 },
                      { x: 120, y: 58 },
                    ].map((pt, i) => (
                      <circle key={`sc-${i}`} cx={pt.x} cy={pt.y} r="14" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" />
                    ))}
                    {/* Cherry on top */}
                    <circle cx="120" cy="22" r="10" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" />
                    <path d="M 120 12 Q 128 2 138 6" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                  <SingleStrokeText
                    text="SWEET"
                    className="h-10 w-44"
                    strokeColor="#334155"
                    strokeWidth={1.6}
                    dashArray="2.4 2.2"
                    scale={1}
                    letterGap={3}
                    align="center"
                    showGuides={true}
                    boxWidth={200}
                    boxHeight={40}
                  />
                </div>

                <div className="flex flex-col items-center justify-between rounded-xl border border-slate-200 p-4">
                  <span className="text-xs font-bold text-slate-800">2. Symmetrical Butterfly Dots</span>
                  <svg viewBox="0 0 240 310" className="my-2 h-[300px] w-full">
                    {/* Butterfly wings */}
                    <path d="M 114 115 C 32 42, 18 135, 92 158 C 30 185, 48 258, 114 212" fill="none" stroke="#0f172a" strokeWidth="2.6" />
                    <path d="M 126 115 C 208 42, 222 135, 148 158 C 210 185, 192 258, 126 212" fill="none" stroke="#0f172a" strokeWidth="2.6" />
                    {/* Antennae */}
                    <path d="M 115 72 Q 98 42 86 46" fill="none" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
                    <path d="M 125 72 Q 142 42 154 46" fill="none" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
                    {/* Body dots */}
                    {[84, 116, 148, 180, 212].map((yPos) => (
                      <circle key={yPos} cx="120" cy={yPos} r="13" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" />
                    ))}
                    {/* Symmetric wing dots */}
                    {[
                      { x: 64, y: 112 },
                      { x: 176, y: 112 },
                      { x: 68, y: 198 },
                      { x: 172, y: 198 },
                    ].map((pt, i) => (
                      <circle key={i} cx={pt.x} cy={pt.y} r="16" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" />
                    ))}
                  </svg>
                  <SingleStrokeText
                    text="BUG"
                    className="h-10 w-36"
                    strokeColor="#334155"
                    strokeWidth={1.6}
                    dashArray="2.4 2.2"
                    scale={1}
                    letterGap={3}
                    align="center"
                    showGuides={true}
                    boxWidth={160}
                    boxHeight={40}
                  />
                </div>
              </div>
            )}
          </div>
        )}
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
