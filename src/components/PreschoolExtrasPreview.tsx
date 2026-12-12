import { Check, Scissors } from 'lucide-react';
import { ClipartSvg, type ClipartMode } from '../data/clipartLibrary';

export type CoverLayoutStyle = 'showcase' | 'playful' | 'storybook' | 'coloring' | 'minimal';
export type CoverAccentTheme = 'teal' | 'coral' | 'sunshine' | 'sage' | 'berry' | 'bw';
export type MiniPreviewType =
  | 'tracing'
  | 'cutting'
  | 'shapes'
  | 'dots'
  | 'matching'
  | 'counting'
  | 'freeform'
  | 'colorbynumber'
  | 'math'
  | 'handwriting'
  | 'alphabet'
  | 'folding';

export type CoverTopicCategory =
  | 'finemotor'
  | 'tracing'
  | 'cutting'
  | 'folding'
  | 'shapes'
  | 'counting'
  | 'matching'
  | 'handwriting'
  | 'alphabet'
  | 'colorbynumber'
  | 'math'
  | 'wordsearch'
  | 'mixed';

export interface CoverPreviewProps {
  title: string;
  subtitle: string;
  ageLabel: string;
  pageCountLabel: string;
  shopName: string;
  paperDimensionsClass: string;
  featuredIds: string[];
  accentTheme: CoverAccentTheme;
  layout?: CoverLayoutStyle;
  ribbonText?: string;
  whatsInside?: string[];
  showBelongsTo?: boolean;
  clipartMode?: ClipartMode;
  miniPreviewTypes?: MiniPreviewType[];
  topicCategory?: CoverTopicCategory;
}

export interface PreschoolActivityPreviewProps {
  activityType: 'matching' | 'counting';
  title: string;
  subtitle: string;
  paperDimensionsClass: string;
  shopName: string;
  clipartMode: ClipartMode;
  selectedCliparts: string[];
  seed: number;
}

const COVER_THEME_PALETTES: Record<
  CoverAccentTheme,
  {
    border: string;
    dashedBorder: string;
    badgeBg: string;
    softBg: string;
    tintBg: string;
    accentText: string;
    strokeHex: string;
    softHex: string;
  }
> = {
  teal: {
    border: 'border-teal-700',
    dashedBorder: 'border-teal-600',
    badgeBg: 'bg-teal-700 text-white',
    softBg: 'bg-teal-50/80',
    tintBg: 'bg-teal-50/40',
    accentText: 'text-teal-800',
    strokeHex: '#0f766e',
    softHex: '#ccfbf1',
  },
  coral: {
    border: 'border-rose-600',
    dashedBorder: 'border-rose-500',
    badgeBg: 'bg-rose-600 text-white',
    softBg: 'bg-rose-50/80',
    tintBg: 'bg-rose-50/40',
    accentText: 'text-rose-700',
    strokeHex: '#e11d48',
    softHex: '#ffe4e6',
  },
  sunshine: {
    border: 'border-amber-600',
    dashedBorder: 'border-amber-500',
    badgeBg: 'bg-amber-600 text-white',
    softBg: 'bg-amber-50/85',
    tintBg: 'bg-amber-50/40',
    accentText: 'text-amber-800',
    strokeHex: '#d97706',
    softHex: '#fef3c7',
  },
  sage: {
    border: 'border-emerald-800',
    dashedBorder: 'border-emerald-700',
    badgeBg: 'bg-emerald-800 text-white',
    softBg: 'bg-emerald-50/80',
    tintBg: 'bg-emerald-50/35',
    accentText: 'text-emerald-900',
    strokeHex: '#065f46',
    softHex: '#d1fae5',
  },
  berry: {
    border: 'border-violet-700',
    dashedBorder: 'border-violet-500',
    badgeBg: 'bg-violet-700 text-white',
    softBg: 'bg-violet-50/80',
    tintBg: 'bg-violet-50/35',
    accentText: 'text-violet-900',
    strokeHex: '#6d28d9',
    softHex: '#ede9fe',
  },
  bw: {
    border: 'border-slate-900',
    dashedBorder: 'border-slate-800',
    badgeBg: 'bg-slate-900 text-white',
    softBg: 'bg-slate-50',
    tintBg: 'bg-white',
    accentText: 'text-slate-900',
    strokeHex: '#0f172a',
    softHex: '#f1f5f9',
  },
};

function inferTopicCategory(miniList: MiniPreviewType[], title: string): CoverTopicCategory {
  const t = title.toLowerCase();
  if (t.includes('math') || t.includes('addition') || t.includes('subtraction') || t.includes('multiplication') || miniList[0] === 'math') {
    return 'math';
  }
  if (t.includes('word search')) return 'wordsearch';
  if (t.includes('color by number') || t.includes('color by sum') || miniList[0] === 'colorbynumber') {
    return 'colorbynumber';
  }
  if (t.includes('fold') || miniList[0] === 'folding') {
    return 'folding';
  }
  if (t.includes('scissor') || t.includes('cutting') || (miniList[0] === 'cutting' && miniList[1] === 'cutting')) {
    return 'cutting';
  }
  if (t.includes('shape') || t.includes('geometry') || (miniList[0] === 'shapes' && miniList[1] === 'shapes')) {
    return 'shapes';
  }
  if (t.includes('alphabet') || t.includes('a-z') || t.includes('a–z') || miniList[0] === 'alphabet') {
    return 'alphabet';
  }
  if (t.includes('handwriting') || t.includes('word') || t.includes('letter') || miniList[0] === 'handwriting') {
    return 'handwriting';
  }
  if (t.includes('count') || (miniList[0] === 'counting' && miniList[1] === 'counting')) {
    return 'counting';
  }
  if (t.includes('matching') || (miniList[0] === 'matching' && miniList[1] === 'matching')) {
    return 'matching';
  }
  if (t.includes('line tracing') || (miniList[0] === 'tracing' && miniList[1] === 'tracing')) {
    return 'tracing';
  }
  if (t.includes('fine motor')) return 'finemotor';
  return 'mixed';
}

function CoverCornerFlourish({
  position,
  strokeHex,
  softHex,
  topic,
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  strokeHex: string;
  softHex: string;
  topic: CoverTopicCategory;
}) {
  const posClass =
    position === 'tl'
      ? 'top-2.5 left-2.5'
      : position === 'tr'
      ? 'top-2.5 right-2.5 scale-x-[-1]'
      : position === 'bl'
      ? 'bottom-2.5 left-2.5 scale-y-[-1]'
      : 'bottom-2.5 right-2.5 scale-[-1]';

  return (
    <svg
      viewBox="0 0 48 48"
      className={`pointer-events-none absolute h-10 w-10 opacity-75 ${posClass}`}
      aria-hidden="true"
    >
      <path d="M4 32 V10 Q4 4 10 4 H32" fill="none" stroke={strokeHex} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="10" cy="10" r="3" fill={softHex} stroke={strokeHex} strokeWidth="1.6" />
      {topic === 'math' ? (
        <text x="19" y="21" fontSize="11" fontWeight="800" fill={strokeHex} fontFamily="JetBrains Mono, monospace">
          {position === 'tl' ? '+' : position === 'tr' ? '−' : position === 'bl' ? '×' : '='}
        </text>
      ) : (
        <polygon
          points="22,9 23.6,13 28,13.3 24.6,16 25.6,20.2 22,17.8 18.4,20.2 19.4,16 16,13.3 20.4,13"
          fill={softHex}
          stroke={strokeHex}
          strokeWidth="1.3"
        />
      )}
    </svg>
  );
}

function TopicHeroBadgeRow({
  topic,
  showcase,
  clipartMode,
  strokeHex,
  softHex,
}: {
  topic: CoverTopicCategory;
  showcase: string[];
  clipartMode: ClipartMode;
  strokeHex: string;
  softHex: string;
}) {
  if (topic === 'math') {
    return (
      <div className="flex items-center justify-center gap-2.5 pt-1">
        {[
          { expr: '4 + 5 = 9', bg: softHex },
          { expr: '8 − 3 = 5', bg: '#ffffff' },
          { expr: '3 × 2 = 6', bg: softHex },
        ].map((item, i) => (
          <div
            key={i}
            style={{ backgroundColor: item.bg, borderColor: strokeHex }}
            className="rounded-xl border-2 px-3 py-2 font-mono-num text-xs font-extrabold text-slate-900 shadow-xs"
          >
            {item.expr}
          </div>
        ))}
      </div>
    );
  }

  if (topic === 'shapes') {
    return (
      <div className="flex items-center justify-center gap-2.5 pt-1">
        {[
          <circle key="c" cx="20" cy="20" r="14" fill={softHex} stroke={strokeHex} strokeWidth="2.6" strokeDasharray="4 3" />,
          <polygon key="t" points="20,5 35,33 5,33" fill="#ffffff" stroke={strokeHex} strokeWidth="2.6" strokeDasharray="4 3" />,
          <rect key="s" x="7" y="7" width="26" height="26" rx="2" fill={softHex} stroke={strokeHex} strokeWidth="2.6" strokeDasharray="4 3" />,
          <polygon
            key="st"
            points="20,4 24.5,14 35.5,15 27,22.5 29.5,33.5 20,27.5 10.5,33.5 13,22.5 4.5,15 15.5,14"
            fill="#ffffff"
            stroke={strokeHex}
            strokeWidth="2.4"
            strokeDasharray="4 3"
          />,
        ].map((el, i) => (
          <div key={i} className="rounded-xl border border-slate-200 bg-white p-2 shadow-xs">
            <svg viewBox="0 0 40 40" className="h-10 w-10">
              {el}
            </svg>
          </div>
        ))}
      </div>
    );
  }

  if (topic === 'alphabet') {
    return (
      <div className="flex items-center justify-center gap-2.5 pt-1">
        {[
          { letters: 'Aa', word: 'ant', clip: 'ant' },
          { letters: 'Bb', word: 'bear', clip: 'bear' },
          { letters: 'Cc', word: 'cat', clip: 'cat' },
        ].map((item, idx) => (
          <div
            key={item.letters}
            className="flex items-center gap-1.5 rounded-xl border-2 border-slate-800 px-2.5 py-1.5 shadow-xs"
            style={{ backgroundColor: idx === 1 ? softHex : '#ffffff' }}
          >
            <span className="font-display text-sm font-extrabold" style={{ color: strokeHex }}>
              {item.letters}
            </span>
            <ClipartSvg id={item.clip} mode={clipartMode} className="h-7 w-7" />
          </div>
        ))}
      </div>
    );
  }

  if (topic === 'handwriting') {
    return (
      <div className="flex items-center justify-center gap-2.5 pt-1">
        {['Aa', 'Bb', 'Cc'].map((pair, idx) => (
          <div
            key={pair}
            className="flex h-12 w-14 flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-400 bg-white font-display text-lg font-extrabold tracking-tight"
            style={{ color: idx % 2 === 0 ? strokeHex : '#0f172a', backgroundColor: idx === 1 ? softHex : '#ffffff' }}
          >
            {pair}
          </div>
        ))}
      </div>
    );
  }

  if (topic === 'colorbynumber') {
    const swatches = [
      { num: '1', hex: '#ef4444' },
      { num: '2', hex: '#facc15' },
      { num: '3', hex: '#22c55e' },
      { num: '4', hex: '#38bdf8' },
    ];
    return (
      <div className="flex items-center justify-center gap-2.5 pt-1">
        {swatches.map((sw) => (
          <div
            key={sw.num}
            className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-slate-900 font-mono-num text-sm font-extrabold text-slate-900 shadow-xs"
            style={{ backgroundColor: clipartMode === 'bw' ? '#ffffff' : sw.hex }}
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/90 border border-slate-800 text-xs">
              {sw.num}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (topic === 'folding') {
    return (
      <div className="flex items-center justify-center gap-2.5 pt-1">
        <div className="relative flex h-12 w-16 items-center justify-center rounded-xl border-2 border-slate-800 bg-white shadow-xs">
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 border-l-2 border-dashed" style={{ borderColor: strokeHex }} />
          <span className="rounded bg-white px-1 text-[9px] font-extrabold tracking-wider text-slate-900">FOLD</span>
        </div>
        <div
          className="relative flex h-12 w-16 items-center justify-center rounded-xl border-2 border-slate-800 shadow-xs"
          style={{ backgroundColor: softHex }}
        >
          <svg viewBox="0 0 48 36" className="h-9 w-12">
            <path d="M24 30 C12 22 6 14 11 8 C15 4 21 6 24 11 C27 6 33 4 37 8 C42 14 36 22 24 30 Z" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
            <line x1="24" y1="5" x2="24" y2="32" stroke={strokeHex} strokeWidth="2" strokeDasharray="3 2" />
          </svg>
        </div>
      </div>
    );
  }

  if (topic === 'wordsearch') {
    return (
      <div className="flex items-center justify-center gap-1.5 pt-1">
        {['W', 'O', 'R', 'D'].map((ch, idx) => (
          <div
            key={idx}
            style={{ backgroundColor: idx % 2 === 0 ? softHex : '#ffffff', borderColor: strokeHex }}
            className="flex h-10 w-10 items-center justify-center rounded-lg border-2 font-mono-num text-base font-extrabold text-slate-900"
          >
            {ch}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2.5 pt-1">
      {showcase.slice(0, 2).map((id, i) => (
        <div key={`${id}-${i}`} className="rounded-xl border border-slate-200 bg-white p-2 shadow-xs">
          <ClipartSvg id={id} mode={clipartMode} className="h-12 w-12" />
        </div>
      ))}
    </div>
  );
}

function MiniWorksheetCard({
  kind,
  clipartId,
  clipartMode,
  rotateClass,
}: {
  kind: MiniPreviewType;
  clipartId: string;
  clipartMode: ClipartMode;
  rotateClass: string;
}) {
  const labelMap: Record<MiniPreviewType, string> = {
    tracing: 'Line Tracing',
    cutting: 'Scissor Skills',
    shapes: 'Trace Shapes',
    dots: 'Dot Markers',
    matching: 'Match Pictures',
    counting: 'Count & Color',
    freeform: 'Word Tracing',
    colorbynumber: 'Color by Number',
    math: 'Math Practice',
    handwriting: 'Handwriting',
    alphabet: 'Alphabet A–Z',
    folding: 'Paper Folding',
  };

  return (
    <div
      className={`w-[122px] h-[158px] rounded-lg border-2 border-slate-300 bg-white p-2.5 shadow-sm flex flex-col justify-between ${rotateClass}`}
    >
      {/* Mini Header */}
      <div>
        <div className="h-1.5 w-16 rounded bg-slate-800" />
        <div className="mt-1 h-1 w-20 rounded bg-slate-300" />
        <div className="mt-1.5 border-b border-slate-200" />
      </div>

      {/* Mini Body */}
      <div className="my-auto py-1">
        {kind === 'tracing' && (
          <div className="space-y-2.5">
            <div className="flex items-center gap-1.5">
              <ClipartSvg id={clipartId} mode={clipartMode} className="h-5 w-5 shrink-0" />
              <svg viewBox="0 0 64 16" className="h-4 flex-1">
                <path d="M2 8 Q 18 2, 32 8 T 62 8" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="4 3" />
              </svg>
            </div>
            <div className="flex items-center gap-1.5">
              <ClipartSvg id={clipartId} mode={clipartMode} className="h-5 w-5 shrink-0" />
              <svg viewBox="0 0 64 16" className="h-4 flex-1">
                <path d="M2 12 L 16 4 L 30 12 L 44 4 L 62 12" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="4 3" />
              </svg>
            </div>
            <div className="flex items-center gap-1.5">
              <ClipartSvg id={clipartId} mode={clipartMode} className="h-5 w-5 shrink-0" />
              <svg viewBox="0 0 64 16" className="h-4 flex-1">
                <line x1="2" y1="8" x2="62" y2="8" stroke="#334155" strokeWidth="2" strokeDasharray="4 3" />
              </svg>
            </div>
          </div>
        )}

        {kind === 'cutting' && (
          <div className="space-y-2.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-1">
                <Scissors className="h-3.5 w-3.5 text-slate-700 shrink-0" />
                <svg viewBox="0 0 64 14" className="h-3.5 flex-1">
                  <line x1="2" y1="7" x2="62" y2="7" stroke="#0f172a" strokeWidth="2" strokeDasharray="4 3" />
                </svg>
              </div>
            ))}
          </div>
        )}

        {kind === 'shapes' && (
          <div className="grid grid-cols-2 gap-2 place-items-center">
            <svg viewBox="0 0 36 36" className="h-8 w-8">
              <circle cx="18" cy="18" r="13" fill="none" stroke="#0f172a" strokeWidth="2" strokeDasharray="4 3" />
            </svg>
            <svg viewBox="0 0 36 36" className="h-8 w-8">
              <polygon points="18,4 32,30 4,30" fill="none" stroke="#0f172a" strokeWidth="2" strokeDasharray="4 3" />
            </svg>
            <svg viewBox="0 0 36 36" className="h-8 w-8">
              <rect x="6" y="6" width="24" height="24" fill="none" stroke="#0f172a" strokeWidth="2" strokeDasharray="4 3" />
            </svg>
            <svg viewBox="0 0 36 36" className="h-8 w-8">
              <polygon
                points="18,3 22,13 33,13 24,20 27,31 18,24 9,31 12,20 3,13 14,13"
                fill="none"
                stroke="#0f172a"
                strokeWidth="2"
                strokeDasharray="3 2"
              />
            </svg>
          </div>
        )}

        {(kind === 'freeform' || kind === 'handwriting') && (
          <div className="space-y-2.5 px-1">
            {['Aa', 'Bb', 'Cc'].map((txt) => (
              <div key={txt} className="relative border-y border-slate-300 py-0.5 text-center">
                <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-slate-300" />
                <span className="relative font-display text-[11px] font-bold tracking-widest text-slate-600">
                  {txt} · {txt.toLowerCase()}
                </span>
              </div>
            ))}
          </div>
        )}

        {kind === 'alphabet' && (
          <div className="space-y-1.5 px-1">
            <div className="flex items-center justify-between rounded border border-slate-300 px-1.5 py-1">
              <span className="font-display text-sm font-extrabold text-slate-800">Aa</span>
              <ClipartSvg id="ant" mode={clipartMode} className="h-6 w-6" />
              <span className="text-[9px] font-bold text-slate-600">ant</span>
            </div>
            <div className="relative border-y border-slate-300 py-0.5 text-center">
              <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-slate-300" />
              <span className="relative font-display text-[10px] font-bold tracking-widest text-slate-500">
                A a · ant
              </span>
            </div>
          </div>
        )}

        {kind === 'folding' && (
          <div className="space-y-2 px-1">
            <div className="relative mx-auto flex h-16 w-20 items-center justify-center rounded border-2 border-slate-800 bg-white">
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 border-l-2 border-dashed border-slate-900" />
              <span className="rounded bg-white px-1 text-[8px] font-extrabold text-slate-700">FOLD</span>
            </div>
            <div className="h-1.5 w-full border-t-2 border-dashed border-slate-500" />
          </div>
        )}

        {kind === 'math' && (
          <div className="grid grid-cols-2 gap-1.5 font-mono-num text-[9px] font-bold text-slate-800">
            {[
              ['14', '+ 5'],
              ['28', '− 9'],
              ['12', '+ 7'],
              ['30', '− 6'],
            ].map(([a, b], idx) => (
              <div key={idx} className="rounded border border-slate-200 px-1.5 py-1 text-right leading-tight">
                <div>{a}</div>
                <div className="border-b border-slate-700 pb-0.5">{b}</div>
                <div className="h-1.5" />
              </div>
            ))}
          </div>
        )}

        {kind === 'dots' && (
          <div className="grid grid-cols-3 gap-1.5 place-items-center py-1">
            {Array.from({ length: 9 }).map((_, idx) => (
              <div key={idx} className="h-4 w-4 rounded-full border-2 border-slate-700" />
            ))}
          </div>
        )}

        {kind === 'matching' && (
          <div className="space-y-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center justify-between px-1">
                <ClipartSvg id={clipartId} mode={clipartMode} className="h-5 w-5" />
                <div className="h-1.5 w-1.5 rounded-full bg-slate-800" />
                <div className="flex-1 border-b border-dashed border-slate-300 mx-1" />
                <div className="h-1.5 w-1.5 rounded-full bg-slate-800" />
                <ClipartSvg id={clipartId} mode={clipartMode} className="h-5 w-5" />
              </div>
            ))}
          </div>
        )}

        {kind === 'counting' && (
          <div className="space-y-2">
            {[2, 3].map((cnt, rowIdx) => (
              <div key={rowIdx} className="flex items-center justify-between rounded border border-slate-200 px-1.5 py-1">
                <div className="flex gap-0.5">
                  {Array.from({ length: cnt }).map((_, j) => (
                    <ClipartSvg key={j} id={clipartId} mode={clipartMode} className="h-4 w-4" />
                  ))}
                </div>
                <div className="flex gap-0.5 text-[7px] font-bold">
                  <span className="h-3.5 w-3.5 rounded-full border border-slate-700 flex items-center justify-center">
                    {cnt}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {kind === 'colorbynumber' && (
          <div className="space-y-1.5">
            <div className="mx-auto flex h-14 w-full items-center justify-center rounded border-2 border-slate-800 bg-white">
              <svg viewBox="0 0 80 54" className="h-12 w-16">
                <circle cx="24" cy="24" r="14" fill="none" stroke="#0f172a" strokeWidth="1.8" />
                <text x="24" y="27" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0f172a">
                  3
                </text>
                <path d="M40 38 Q54 14 70 38 Z" fill="none" stroke="#0f172a" strokeWidth="1.8" />
                <text x="55" y="34" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0f172a">
                  1
                </text>
              </svg>
            </div>
            <div className="grid grid-cols-2 gap-1 px-0.5">
              <div className="h-1.5 rounded-full bg-rose-500" />
              <div className="h-1.5 rounded-full bg-amber-400" />
              <div className="h-1.5 rounded-full bg-emerald-500" />
              <div className="h-1.5 rounded-full bg-sky-400" />
            </div>
          </div>
        )}
      </div>

      {/* Mini Footer Label */}
      <div className="border-t border-slate-100 pt-1 text-center text-[8px] font-bold uppercase tracking-wide text-slate-600">
        {labelMap[kind]}
      </div>
    </div>
  );
}

export function CoverPagePreview({
  title,
  subtitle,
  ageLabel,
  pageCountLabel,
  shopName,
  paperDimensionsClass,
  featuredIds,
  accentTheme,
  layout = 'showcase',
  ribbonText = 'NO PREP · PRINT & GO',
  whatsInside = [
    'Pre-Writing Line Tracing Paths',
    'Scissor Cutting Skills Practice',
    'Geometric Shapes & Handwriting',
    'Counting & Picture Matching',
  ],
  showBelongsTo = true,
  clipartMode,
  miniPreviewTypes = ['tracing', 'shapes', 'counting'],
  topicCategory,
}: CoverPreviewProps) {
  const palette = COVER_THEME_PALETTES[layout === 'coloring' ? 'bw' : accentTheme];
  const effectiveClipMode: ClipartMode = clipartMode ?? (layout === 'coloring' || accentTheme === 'bw' ? 'bw' : 'color');
  const miniList: MiniPreviewType[] =
    miniPreviewTypes.length >= 3
      ? miniPreviewTypes.slice(0, 3)
      : ([...miniPreviewTypes, 'tracing', 'shapes', 'counting'].slice(0, 3) as MiniPreviewType[]);
  const resolvedTopic = topicCategory ?? inferTopicCategory(miniList, title);

  const defaultTopicFeatured: Record<CoverTopicCategory, string[]> = {
    math: ['pencil', 'ruler', 'book', 'star'],
    shapes: ['star', 'pencil', 'ruler', 'sun'],
    handwriting: ['pencil', 'book', 'crayon', 'star'],
    alphabet: ['ant', 'bear', 'cat', 'zebra'],
    cutting: ['scissors', 'star', 'flower', 'butterfly'],
    folding: ['scissors', 'star', 'butterfly', 'flower'],
    colorbynumber: ['crayon', 'rainbow', 'flower', 'rocket'],
    wordsearch: ['book', 'pencil', 'ruler', 'star'],
    counting: ['apple', 'star', 'bee', 'flower'],
    matching: ['bee', 'flower', 'star', 'sun'],
    tracing: ['bee', 'flower', 'rocket', 'star'],
    finemotor: ['bee', 'flower', 'pencil', 'scissors'],
    mixed: ['bee', 'rocket', 'star', 'apple'],
  };

  const showcase =
    featuredIds.length >= 4
      ? featuredIds.slice(0, 4)
      : defaultTopicFeatured[resolvedTopic] ?? ['bee', 'flower', 'rocket', 'star'];

  const belongsToBox = showBelongsTo ? (
    <div className="mx-auto mt-3 flex max-w-md items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-400 bg-white/95 px-4 py-2 text-xs font-medium text-slate-700">
      <span className="font-semibold text-slate-800">This Workbook Belongs To:</span>
      <span className="flex-1 border-b border-slate-400 h-4" />
    </div>
  ) : null;

  // 1. SHOWCASE LAYOUT (TPT Bestseller Mockup with Topic Hero + Mini Pages + Corner Flourishes)
  if (layout === 'showcase') {
    return (
      <div
        className={`print-page ${paperDimensionsClass} flex flex-col justify-between bg-white p-[0.55in] shadow-sm border border-slate-200 text-slate-900`}
      >
        <div className={`relative flex flex-1 flex-col justify-between rounded-2xl border-4 ${palette.border} overflow-hidden`}>
          {/* Top Banner Strip */}
          <div className={`flex items-center justify-between px-8 py-4 ${palette.softBg} border-b-2 ${palette.border}`}>
            <span className={`rounded-md px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider ${palette.badgeBg}`}>
              {ribbonText || 'PRINT & GO PACKET'}
            </span>
            <div className="text-right text-xs font-semibold text-slate-700">
              <span>{ageLabel || 'Ages 2–5 · PreK - K'}</span>
              <span className="mx-2 text-slate-400">·</span>
              <span className="font-mono-num font-bold text-slate-900">{pageCountLabel || '20 Printable Pages'}</span>
            </div>
          </div>

          {/* Main Title + Showcase Area */}
          <div className="relative flex-1 flex flex-col justify-between px-8 py-6">
            <CoverCornerFlourish position="tl" strokeHex={palette.strokeHex} softHex={palette.softHex} topic={resolvedTopic} />
            <CoverCornerFlourish position="tr" strokeHex={palette.strokeHex} softHex={palette.softHex} topic={resolvedTopic} />

            <div className="text-center px-6 pt-1">
              <div className="mb-2 inline-flex items-center gap-2">
                <span className="h-1 w-8 rounded-full" style={{ backgroundColor: palette.strokeHex }} />
                <span className={`text-[11px] font-bold uppercase tracking-[0.2em] ${palette.accentText}`}>
                  {resolvedTopic === 'math'
                    ? 'Mathematics Edition'
                    : resolvedTopic === 'colorbynumber'
                    ? 'Color by Number Edition'
                    : resolvedTopic === 'shapes'
                    ? 'Shapes & Geometry'
                    : resolvedTopic === 'cutting'
                    ? 'Scissor Skills Edition'
                    : resolvedTopic === 'handwriting'
                    ? 'Handwriting Practice'
                    : 'Early Learning Series'}
                </span>
                <span className="h-1 w-8 rounded-full" style={{ backgroundColor: palette.strokeHex }} />
              </div>
              <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 leading-tight [text-wrap:balance]">
                {title || 'Fine Motor Skills Practice Packet'}
              </h1>
              <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600">
                {subtitle || 'Pre-Writing Line Tracing, Scissor Cutting, Shapes, and Counting Activities'}
              </p>
            </div>

            {/* Center Split: What's Included + Topic Badge + Mini Page Collage */}
            <div className={`my-5 grid grid-cols-12 items-center gap-5 rounded-2xl border-2 border-slate-200 p-6 ${palette.tintBg}`}>
              <div className="col-span-5 space-y-3">
                <p className={`text-xs font-bold uppercase tracking-wider ${palette.accentText}`}>
                  What&apos;s Included
                </p>
                <ul className="space-y-2 text-xs font-medium text-slate-800">
                  {whatsInside.slice(0, 5).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${palette.badgeBg}`}>
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Topic-Matched Visual Hero */}
                <TopicHeroBadgeRow
                  topic={resolvedTopic}
                  showcase={showcase}
                  clipartMode={effectiveClipMode}
                  strokeHex={palette.strokeHex}
                  softHex={palette.softHex}
                />
              </div>

              {/* Fanned Mini Worksheet Previews */}
              <div className="col-span-7 flex flex-col items-center justify-center">
                <div className="flex items-center justify-center -space-x-4 py-2">
                  <MiniWorksheetCard
                    kind={miniList[0]}
                    clipartId={showcase[0]}
                    clipartMode={effectiveClipMode}
                    rotateClass="-rotate-6 translate-y-2"
                  />
                  <MiniWorksheetCard
                    kind={miniList[1]}
                    clipartId={showcase[1 % showcase.length]}
                    clipartMode={effectiveClipMode}
                    rotateClass="z-10 scale-105"
                  />
                  <MiniWorksheetCard
                    kind={miniList[2]}
                    clipartId={showcase[2 % showcase.length]}
                    clipartMode={effectiveClipMode}
                    rotateClass="rotate-6 translate-y-2"
                  />
                </div>
                <p className="mt-3 text-[11px] font-medium text-slate-500">
                  Clean, Kid-Friendly &amp; Print-Ready Layout Inside
                </p>
              </div>
            </div>

            {belongsToBox}
          </div>

          {/* Bottom Brand Footer */}
          <div className="border-t border-slate-200 bg-slate-50/70 px-8 py-3.5 flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-500 uppercase tracking-wider text-[11px]">
              Created by <strong className="text-slate-900 ml-1 font-display text-sm normal-case">{shopName || 'BrightLeaf Printables'}</strong>
            </span>
            <span className="text-[11px] text-slate-500">Single Classroom &amp; Personal Use</span>
          </div>
        </div>
      </div>
    );
  }

  // 2. PLAYFUL CLASSROOM LAYOUT (Dashed frame + corner stars + topic hero panel)
  if (layout === 'playful') {
    return (
      <div
        className={`print-page ${paperDimensionsClass} flex flex-col justify-between bg-white p-[0.55in] shadow-sm border border-slate-200 text-slate-900`}
      >
        <div className={`relative flex flex-1 flex-col justify-between rounded-2xl border-4 border-dashed ${palette.dashedBorder} p-9`}>
          <CoverCornerFlourish position="tl" strokeHex={palette.strokeHex} softHex={palette.softHex} topic={resolvedTopic} />
          <CoverCornerFlourish position="tr" strokeHex={palette.strokeHex} softHex={palette.softHex} topic={resolvedTopic} />
          <CoverCornerFlourish position="bl" strokeHex={palette.strokeHex} softHex={palette.softHex} topic={resolvedTopic} />
          <CoverCornerFlourish position="br" strokeHex={palette.strokeHex} softHex={palette.softHex} topic={resolvedTopic} />

          {/* Top Metadata */}
          <div className="flex items-center justify-between px-4">
            <span className={`rounded-md px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider ${palette.badgeBg}`}>
              {ageLabel || 'PreK · Kindergarten'}
            </span>
            <span className={`text-xs font-bold uppercase tracking-wider ${palette.accentText}`}>
              {ribbonText || 'FUN LEARNING'}
            </span>
            <span className="font-mono-num text-xs font-bold text-slate-700">
              {pageCountLabel || '20 Pages'}
            </span>
          </div>

          {/* Playful Center */}
          <div className="my-auto text-center space-y-5">
            {/* Topic-Matched Decorative Icon Strip */}
            <TopicHeroBadgeRow
              topic={resolvedTopic}
              showcase={showcase}
              clipartMode={effectiveClipMode}
              strokeHex={palette.strokeHex}
              softHex={palette.softHex}
            />

            <div className="space-y-3 px-4">
              <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 leading-tight [text-wrap:balance]">
                {title || 'Fine Motor Skills Practice Packet'}
              </h1>
              <p className="mx-auto max-w-lg text-base leading-relaxed text-slate-600">
                {subtitle || 'Pre-Writing Line Tracing, Scissor Cutting, Shapes, and Counting Activities'}
              </p>
            </div>

            {/* Hero Trail / Visual Card */}
            <div className={`mx-auto max-w-lg rounded-2xl border-2 border-slate-200 p-5 ${palette.softBg}`}>
              <div className="flex items-center justify-between gap-3">
                <div className="rounded-xl bg-white p-2.5 border border-slate-200">
                  <ClipartSvg id={showcase[0]} mode={effectiveClipMode} className="h-16 w-16" />
                </div>
                <svg viewBox="0 0 180 56" className="h-12 flex-1">
                  <path
                    d="M 6 28 Q 48 6, 90 28 T 174 28"
                    fill="none"
                    stroke={palette.strokeHex}
                    strokeWidth="4"
                    strokeDasharray="9 7"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="rounded-xl bg-white p-2.5 border border-slate-200">
                  <ClipartSvg id={showcase[1 % showcase.length]} mode={effectiveClipMode} className="h-16 w-16" />
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-200/80 pt-3 text-left text-xs font-medium text-slate-700">
                {whatsInside.slice(0, 4).map((w, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <Check className={`h-3.5 w-3.5 shrink-0 ${palette.accentText}`} />
                    <span className="truncate">{w}</span>
                  </div>
                ))}
              </div>
            </div>

            {belongsToBox}
          </div>

          {/* Store Brand */}
          <div className="border-t border-slate-200 pt-3.5 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
              Created by
            </p>
            <p className="font-display mt-0.5 text-lg font-bold text-slate-900">
              {shopName || 'BrightLeaf Printables'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 3. STORYBOOK / MONTESSORI LAYOUT
  if (layout === 'storybook') {
    return (
      <div
        className={`print-page ${paperDimensionsClass} flex flex-col justify-between ${palette.softBg} p-[0.45in] shadow-sm border border-slate-200 text-slate-900`}
      >
        <div className={`relative flex flex-1 flex-col justify-between rounded-2xl bg-white border-2 ${palette.border} p-9`}>
          <CoverCornerFlourish position="tl" strokeHex={palette.strokeHex} softHex={palette.softHex} topic={resolvedTopic} />
          <CoverCornerFlourish position="tr" strokeHex={palette.strokeHex} softHex={palette.softHex} topic={resolvedTopic} />

          <div className="flex items-center justify-between border-b border-slate-200 pb-4 px-4">
            <span className={`text-xs font-bold uppercase tracking-widest ${palette.accentText}`}>
              {ribbonText || 'EARLY LEARNING EDITION'}
            </span>
            <span className="text-xs font-semibold text-slate-600">
              {ageLabel} · <span className="font-mono-num">{pageCountLabel}</span>
            </span>
          </div>

          <div className="my-auto text-center space-y-5">
            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 leading-tight [text-wrap:balance]">
              {title}
            </h1>
            <p className="mx-auto max-w-lg text-sm leading-relaxed text-slate-600">{subtitle}</p>

            {/* 4 Topic-Matched Visuals Grid */}
            <div className="mx-auto grid max-w-lg grid-cols-4 gap-3 pt-1">
              {showcase.map((id, idx) => (
                <div key={`${id}-${idx}`} className={`flex flex-col items-center rounded-2xl border border-slate-200 p-3 ${palette.tintBg}`}>
                  <ClipartSvg id={id} mode={effectiveClipMode} className="h-18 w-18" />
                </div>
              ))}
            </div>

            {/* Clean Included Strip */}
            <div className="mx-auto max-w-lg rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-left">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Activities Inside This Workbook
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-800 font-medium">
                {whatsInside.slice(0, 4).map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${palette.badgeBg}`} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {belongsToBox}
          </div>

          <div className="border-t border-slate-200 pt-4 flex items-center justify-between text-xs text-slate-500">
            <span className="font-display font-bold text-slate-900 text-sm">{shopName || 'BrightLeaf Printables'}</span>
            <span>Ready-to-Print PDF</span>
          </div>
        </div>
      </div>
    );
  }

  // 4. COLOR-ME COVER (B&W Ink-Saver Coloring Book Style)
  if (layout === 'coloring') {
    return (
      <div
        className={`print-page ${paperDimensionsClass} flex flex-col justify-between bg-white p-[0.55in] shadow-sm border border-slate-200 text-slate-900`}
      >
        <div className="relative flex flex-1 flex-col justify-between rounded-2xl border-4 border-slate-900 p-8">
          <CoverCornerFlourish position="tl" strokeHex="#0f172a" softHex="#ffffff" topic={resolvedTopic} />
          <CoverCornerFlourish position="tr" strokeHex="#0f172a" softHex="#ffffff" topic={resolvedTopic} />

          <div className="flex items-center justify-between border-b-2 border-slate-900 pb-3 px-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-900">
              {ribbonText || 'COLOR & LEARN COVER'}
            </span>
            <span className="font-mono-num text-xs font-bold text-slate-700">
              {ageLabel} · {pageCountLabel}
            </span>
          </div>

          <div className="my-auto text-center space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-600">
              Color the cover pictures &amp; border!
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 leading-tight [text-wrap:balance]">
              {title}
            </h1>
            <p className="mx-auto max-w-lg text-sm leading-relaxed text-slate-700">{subtitle}</p>

            {/* Large B&W Coloring Visuals */}
            <div className="mx-auto grid max-w-lg grid-cols-4 gap-4 rounded-2xl border-2 border-dashed border-slate-800 p-5">
              {showcase.map((id, i) => (
                <div key={`${id}-${i}`} className="flex items-center justify-center rounded-xl border border-slate-300 bg-white p-2.5">
                  <ClipartSvg id={id} mode="bw" className="h-18 w-18" />
                </div>
              ))}
            </div>

            <TopicHeroBadgeRow
              topic={resolvedTopic}
              showcase={showcase}
              clipartMode="bw"
              strokeHex="#0f172a"
              softHex="#ffffff"
            />

            {/* Child Name Box */}
            <div className="mx-auto max-w-md rounded-xl border-2 border-slate-900 px-5 py-3 text-left">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
                This Workbook Belongs To:
              </div>
              <div className="mt-4 border-b-2 border-slate-400" />
            </div>
          </div>

          <div className="border-t-2 border-slate-900 pt-4 flex items-center justify-between text-xs text-slate-600">
            <span className="font-display font-bold text-slate-900">{shopName || 'BrightLeaf Printables'}</span>
            <span>Ink-Saver Black &amp; White Edition</span>
          </div>
        </div>
      </div>
    );
  }

  // 5. MINIMAL EDITORIAL LAYOUT (Etsy Clean Classic with subtle corner framing)
  return (
    <div
      className={`print-page ${paperDimensionsClass} flex flex-col justify-between bg-white p-[0.65in] shadow-sm border border-slate-200 text-slate-900`}
    >
      <div className={`relative flex flex-1 flex-col justify-between rounded-xl border-4 ${palette.border} p-10`}>
        <CoverCornerFlourish position="tl" strokeHex={palette.strokeHex} softHex={palette.softHex} topic={resolvedTopic} />
        <CoverCornerFlourish position="tr" strokeHex={palette.strokeHex} softHex={palette.softHex} topic={resolvedTopic} />

        <div className="flex items-center justify-between px-3">
          <span className={`rounded-md px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider ${palette.badgeBg}`}>
            {ageLabel || 'PreK · Kindergarten'}
          </span>
          <span className="font-mono-num text-sm font-bold text-slate-700">
            {pageCountLabel || '20 Printable Pages'}
          </span>
        </div>

        <div className="my-auto text-center space-y-5">
          <p className={`text-xs font-bold uppercase tracking-[0.22em] ${palette.accentText}`}>
            {ribbonText || 'PRINTABLE WORKBOOK'}
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 leading-tight [text-wrap:balance]">
            {title || 'Fine Motor Skills Practice Packet'}
          </h1>
          <p className="mx-auto max-w-lg text-base leading-relaxed text-slate-600">
            {subtitle || 'Pre-Writing Line Tracing, Scissor Cutting, Shapes, and Counting Activities'}
          </p>

          <div className={`mx-auto mt-6 grid max-w-md grid-cols-4 gap-4 rounded-2xl border border-slate-200 p-5 ${palette.softBg}`}>
            {showcase.map((id, i) => (
              <div key={`${id}-${i}`} className="flex items-center justify-center rounded-xl bg-white p-2.5 border border-slate-100">
                <ClipartSvg id={id} mode={effectiveClipMode} className="h-16 w-16" />
              </div>
            ))}
          </div>

          {belongsToBox}
        </div>

        <div className="border-t-2 border-slate-200 pt-5 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
            Created by
          </p>
          <p className="font-display mt-1 text-lg font-bold text-slate-900">
            {shopName || 'BrightLeaf Printables'}
          </p>
        </div>
      </div>
    </div>
  );
}

export function PreschoolActivityPreview({
  activityType,
  title,
  subtitle,
  paperDimensionsClass,
  shopName,
  clipartMode,
  selectedCliparts,
  seed,
}: PreschoolActivityPreviewProps) {
  const pool = selectedCliparts.length >= 4 ? selectedCliparts : ['bee', 'bunny', 'star', 'apple'];
  const leftItems = pool.slice(0, 4);
  const rightItems = leftItems.map((_, idx) => leftItems[(idx + 1 + (seed % 3)) % leftItems.length]);

  const countingRows = leftItems.map((id, idx) => {
    const count = 2 + ((idx + seed) % 5); // 2 to 6 items
    const choices = Array.from(new Set([count, Math.max(1, count - 1), count + 1])).sort((a, b) => a - b);
    return { id, count, choices };
  });

  return (
    <div
      className={`print-page ${paperDimensionsClass} flex flex-col justify-between bg-white p-[0.6in] shadow-sm border border-slate-200 text-slate-900`}
    >
      <div>
        <div className="flex items-end justify-between border-b-2 border-slate-900 pb-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              {title || (activityType === 'matching' ? 'Match the Pictures!' : 'Count and Color!')}
            </h2>
            <p className="mt-1 text-xs text-slate-600">{subtitle}</p>
          </div>
          <div className="text-right text-xs text-slate-700 space-y-1.5">
            <div>Name: _______________________</div>
            <div>Date: _______________________</div>
          </div>
        </div>

        {activityType === 'matching' ? (
          <div className="mt-10 space-y-8 px-4">
            {leftItems.map((leftId, idx) => {
              const rightId = rightItems[idx];
              return (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-5">
                    <div className="flex h-24 w-24 items-center justify-center rounded-xl border-2 border-slate-300 bg-white">
                      <ClipartSvg id={leftId} mode={clipartMode} className="h-20 w-20" />
                    </div>
                    <div className="h-4 w-4 rounded-full bg-slate-900" />
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="h-4 w-4 rounded-full bg-slate-900" />
                    <div className="flex h-24 w-24 items-center justify-center rounded-xl border-2 border-slate-300 bg-white">
                      <ClipartSvg id={rightId} mode={clipartMode} className="h-20 w-20" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            {countingRows.map((row, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-xl border-2 border-slate-200 px-5 py-4"
              >
                <div className="flex flex-wrap items-center gap-3">
                  {Array.from({ length: row.count }).map((_, i) => (
                    <ClipartSvg key={i} id={row.id} mode={clipartMode} className="h-14 w-14" />
                  ))}
                </div>

                <div className="flex items-center gap-3 border-l-2 border-slate-200 pl-5">
                  {row.choices.map((num) => (
                    <div
                      key={num}
                      className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white"
                    >
                      <svg viewBox="0 0 48 48" className="h-12 w-12">
                        <text
                          x="24"
                          y="35"
                          textAnchor="middle"
                          fill="#ffffff"
                          stroke="#0f172a"
                          strokeWidth="2.4"
                          strokeLinejoin="round"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                          fontWeight="800"
                          fontSize="34"
                        >
                          {num}
                        </text>
                      </svg>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <footer className="flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] text-slate-500">
        <span>
          © {new Date().getFullYear()} {shopName || 'Your Shop Name'} · Single Classroom &amp; Personal Use Only
        </span>
      </footer>
    </div>
  );
}
