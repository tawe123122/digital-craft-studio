import { ClipartSvg, type ClipartMode } from '../data/clipartLibrary';
import SingleStrokeText from './SingleStrokeText';

export interface AlphabetEntry {
  letter: string;
  lower: string;
  word: string;
  wordTh: string;
  clipartId: string;
}

export const ALPHABET_ENTRIES: AlphabetEntry[] = [
  { letter: 'A', lower: 'a', word: 'ant', wordTh: 'มด', clipartId: 'ant' },
  { letter: 'B', lower: 'b', word: 'bear', wordTh: 'หมี', clipartId: 'bear' },
  { letter: 'C', lower: 'c', word: 'cat', wordTh: 'แมว', clipartId: 'cat' },
  { letter: 'D', lower: 'd', word: 'dog', wordTh: 'สุนัข', clipartId: 'dog' },
  { letter: 'E', lower: 'e', word: 'elephant', wordTh: 'ช้าง', clipartId: 'elephant' },
  { letter: 'F', lower: 'f', word: 'fish', wordTh: 'ปลา', clipartId: 'fish' },
  { letter: 'G', lower: 'g', word: 'giraffe', wordTh: 'ยีราฟ', clipartId: 'giraffe' },
  { letter: 'H', lower: 'h', word: 'house', wordTh: 'บ้าน', clipartId: 'house' },
  { letter: 'I', lower: 'i', word: 'igloo', wordTh: 'บ้านน้ำแข็ง', clipartId: 'igloo' },
  { letter: 'J', lower: 'j', word: 'jellyfish', wordTh: 'แมงกะพรุน', clipartId: 'jellyfish' },
  { letter: 'K', lower: 'k', word: 'kite', wordTh: 'ว่าว', clipartId: 'kite' },
  { letter: 'L', lower: 'l', word: 'lion', wordTh: 'สิงโต', clipartId: 'lion' },
  { letter: 'M', lower: 'm', word: 'moon', wordTh: 'พระจันทร์', clipartId: 'moon' },
  { letter: 'N', lower: 'n', word: 'nest', wordTh: 'รังนก', clipartId: 'nest' },
  { letter: 'O', lower: 'o', word: 'owl', wordTh: 'นกฮูก', clipartId: 'owl' },
  { letter: 'P', lower: 'p', word: 'pig', wordTh: 'หมู', clipartId: 'pig' },
  { letter: 'Q', lower: 'q', word: 'queen', wordTh: 'ราชินี', clipartId: 'queen' },
  { letter: 'R', lower: 'r', word: 'rocket', wordTh: 'จรวด', clipartId: 'rocket' },
  { letter: 'S', lower: 's', word: 'sun', wordTh: 'พระอาทิตย์', clipartId: 'sun' },
  { letter: 'T', lower: 't', word: 'turtle', wordTh: 'เต่า', clipartId: 'turtle' },
  { letter: 'U', lower: 'u', word: 'umbrella', wordTh: 'ร่ม', clipartId: 'umbrella' },
  { letter: 'V', lower: 'v', word: 'van', wordTh: 'รถตู้', clipartId: 'van' },
  { letter: 'W', lower: 'w', word: 'whale', wordTh: 'วาฬ', clipartId: 'whale' },
  { letter: 'X', lower: 'x', word: 'xylophone', wordTh: 'ระนาด', clipartId: 'xylophone' },
  { letter: 'Y', lower: 'y', word: 'yarn', wordTh: 'ไหมพรม', clipartId: 'yarn' },
  { letter: 'Z', lower: 'z', word: 'zebra', wordTh: 'ม้าลาย', clipartId: 'zebra' },
];

export type AlphabetLayoutMode = 'single' | 'pair';

export interface AlphabetPreviewProps {
  letter: string;
  layoutMode?: AlphabetLayoutMode;
  title?: string;
  subtitle?: string;
  clipartMode: ClipartMode;
  paperDimensionsClass: string;
  shopName: string;
}

function buildLetterHuntBubbles(entry: AlphabetEntry): string[] {
  const idx = ALPHABET_ENTRIES.findIndex((e) => e.letter === entry.letter);
  const safeIdx = idx >= 0 ? idx : 0;
  const dist1 = ALPHABET_ENTRIES[(safeIdx + 3) % 26];
  const dist2 = ALPHABET_ENTRIES[(safeIdx + 7) % 26];
  const dist3 = ALPHABET_ENTRIES[(safeIdx + 11) % 26];
  const dist4 = ALPHABET_ENTRIES[(safeIdx + 17) % 26];

  const pool = [
    entry.letter,
    dist1.lower,
    entry.lower,
    dist2.letter,
    entry.letter,
    dist3.lower,
    dist4.letter,
    entry.lower,
    dist1.letter,
    entry.letter,
    dist2.lower,
    entry.lower,
  ];

  // Rotate deterministically by letter index so every letter has a distinct pattern
  const shift = safeIdx % pool.length;
  return [...pool.slice(shift), ...pool.slice(0, shift)];
}

function buildWordTraceLine(word: string): string {
  if (word.length <= 4) return `${word}   ${word}   ${word}`;
  if (word.length <= 7) return `${word}   ${word}`;
  return `${word}  ${word}`;
}

export default function AlphabetPreview({
  letter,
  layoutMode = 'single',
  title,
  subtitle,
  clipartMode,
  paperDimensionsClass,
  shopName,
}: AlphabetPreviewProps) {
  const entryIdx = Math.max(
    0,
    ALPHABET_ENTRIES.findIndex((e) => e.letter === letter.toUpperCase())
  );
  const primary = ALPHABET_ENTRIES[entryIdx] ?? ALPHABET_ENTRIES[0];
  const secondary = ALPHABET_ENTRIES[(entryIdx + 1) % ALPHABET_ENTRIES.length];

  const resolvedTitle =
    title?.trim() ||
    (layoutMode === 'pair'
      ? `Alphabet Practice: ${primary.letter}${primary.lower} & ${secondary.letter}${secondary.lower}`
      : `Alphabet Practice: Letter ${primary.letter}${primary.lower}`);

  const resolvedSubtitle =
    subtitle?.trim() ||
    'Trace the uppercase and lowercase letters, trace the word, and color the picture!';

  const renderPairCard = (item: AlphabetEntry) => {
    const pairRow1 = `${item.letter}  ${item.lower}   ${item.letter}${item.lower}   ${item.letter}${item.lower}`;
    const pairRow2 = buildWordTraceLine(item.word);
    const wordFontSize = item.word.length >= 8 ? 22 : item.word.length >= 6 ? 26 : 30;

    return (
      <div className="rounded-2xl border-2 border-slate-800 bg-white p-4 space-y-3">
        <div className="grid grid-cols-12 gap-4 items-center">
          {/* Giant Hollow Colorable Uppercase + Lowercase */}
          <div className="col-span-5 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/40 py-2 px-3">
            <svg viewBox="0 0 180 96" className="h-24 w-full">
              <line x1="8" y1="18" x2="172" y2="18" stroke="#e2e8f0" strokeWidth="1.2" />
              <line x1="8" y1="50" x2="172" y2="50" stroke="#e2e8f0" strokeWidth="1.2" strokeDasharray="4 4" />
              <line x1="8" y1="78" x2="172" y2="78" stroke="#cbd5e1" strokeWidth="1.4" />
              <text
                x="56"
                y="76"
                textAnchor="middle"
                fill="#ffffff"
                stroke="#0f172a"
                strokeWidth="2.8"
                strokeLinejoin="round"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="74"
              >
                {item.letter}
              </text>
              <text
                x="126"
                y="76"
                textAnchor="middle"
                fill="#ffffff"
                stroke="#0f172a"
                strokeWidth="2.8"
                strokeLinejoin="round"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="72"
              >
                {item.lower}
              </text>
            </svg>
          </div>

          {/* Illustrated Word Card (e.g. A ant + ant picture) */}
          <div className="col-span-7 flex items-center justify-between gap-3 rounded-xl border-2 border-slate-200 bg-white px-4 py-2.5">
            <div className="flex flex-col justify-center">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {item.letter} is for
              </div>
              <svg viewBox="0 0 210 44" className="mt-0.5 h-10 w-44">
                <text
                  x="2"
                  y="33"
                  textAnchor="start"
                  fill="#ffffff"
                  stroke="#0f172a"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="800"
                  fontSize={wordFontSize}
                >
                  {item.letter} {item.word}
                </text>
              </svg>
              <div className="mt-0.5 text-xs font-semibold text-slate-500">
                Color the picture &amp; trace below
              </div>
            </div>
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1.5">
              <ClipartSvg id={item.clipartId} mode={clipartMode} className="h-20 w-20" />
            </div>
          </div>
        </div>

        {/* 2 Tracing Rows */}
        <div className="space-y-2">
          <div className="rounded-lg border border-slate-200 bg-white px-2 py-1">
            <SingleStrokeText
              text={pairRow1}
              boxWidth={620}
              boxHeight={56}
              scale={1.45}
              align="left"
              showGuides={true}
              strokeColor="#334155"
              strokeWidth={1.7}
              dashArray="2.4 2.2"
              className="h-14 w-full"
            />
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-2 py-1">
            <SingleStrokeText
              text={pairRow2}
              boxWidth={620}
              boxHeight={56}
              scale={1.45}
              align="left"
              showGuides={true}
              strokeColor="#334155"
              strokeWidth={1.7}
              dashArray="2.4 2.2"
              className="h-14 w-full"
            />
          </div>
        </div>
      </div>
    );
  };

  if (layoutMode === 'pair') {
    return (
      <div
        className={`print-page ${paperDimensionsClass} flex flex-col justify-between bg-white p-[0.55in] shadow-sm border border-slate-200 text-slate-900`}
      >
        <div>
          <div className="flex items-end justify-between border-b-2 border-slate-900 pb-2.5">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                {resolvedTitle}
              </h2>
              <p className="mt-0.5 text-xs text-slate-600">{resolvedSubtitle}</p>
            </div>
            <div className="text-right text-xs text-slate-700">Name: _______________________</div>
          </div>

          <div className="mt-5 space-y-5">
            {renderPairCard(primary)}
            {renderPairCard(secondary)}
          </div>
        </div>

        <footer className="flex items-center justify-between border-t border-slate-200 pt-2.5 text-[10px] text-slate-500">
          <span>
            © {new Date().getFullYear()} {shopName || 'Your Shop Name'} · Single Classroom &amp; Personal Use Only
          </span>
          <span className="font-mono-num">
            {primary.letter}{primary.lower} – {secondary.letter}{secondary.lower}
          </span>
        </footer>
      </div>
    );
  }

  // SINGLE LETTER FULL-PAGE FOCUS (default)
  const uppercaseRow = `${primary.letter}   ${primary.letter}   ${primary.letter}   ${primary.letter}   ${primary.letter}   ${primary.letter}`;
  const lowercaseRow = `${primary.lower}   ${primary.lower}   ${primary.lower}   ${primary.lower}   ${primary.lower}   ${primary.lower}`;
  const mixedRow = `${primary.letter}${primary.lower}   ${primary.letter}${primary.lower}   ${primary.letter}${primary.lower}   ${primary.letter}${primary.lower}`;
  const wordRow = buildWordTraceLine(primary.word);
  const huntBubbles = buildLetterHuntBubbles(primary);
  const heroWordFontSize = primary.word.length >= 8 ? 26 : primary.word.length >= 6 ? 30 : 34;

  return (
    <div
      className={`print-page ${paperDimensionsClass} flex flex-col justify-between bg-white p-[0.55in] shadow-sm border border-slate-200 text-slate-900`}
    >
      <div>
        {/* Header */}
        <div className="flex items-end justify-between border-b-2 border-slate-900 pb-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              {resolvedTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-600">{resolvedSubtitle}</p>
          </div>
          <div className="text-right text-xs text-slate-700 space-y-1.5 shrink-0">
            <div>Name: _______________________</div>
            <div>Date: _______________________</div>
          </div>
        </div>

        {/* Hero Row: Giant Uppercase/Lowercase Colorable Letters + Picture & Word */}
        <div className="mt-5 grid grid-cols-12 gap-4">
          {/* Left Hero Box: Big Colorable Aa */}
          <div className="col-span-6 flex flex-col items-center justify-between rounded-2xl border-2 border-slate-800 bg-white p-4">
            <div className="flex w-full items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <span>Color &amp; Trace</span>
              <span>Upper &amp; Lowercase</span>
            </div>
            <svg viewBox="0 0 230 120" className="my-1 h-32 w-full">
              <line x1="10" y1="20" x2="220" y2="20" stroke="#e2e8f0" strokeWidth="1.4" />
              <line x1="10" y1="62" x2="220" y2="62" stroke="#e2e8f0" strokeWidth="1.4" strokeDasharray="5 5" />
              <line x1="10" y1="100" x2="220" y2="100" stroke="#cbd5e1" strokeWidth="1.6" />
              <text
                x="72"
                y="98"
                textAnchor="middle"
                fill="#ffffff"
                stroke="#0f172a"
                strokeWidth="3.2"
                strokeLinejoin="round"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="96"
              >
                {primary.letter}
              </text>
              <text
                x="162"
                y="98"
                textAnchor="middle"
                fill="#ffffff"
                stroke="#0f172a"
                strokeWidth="3.2"
                strokeLinejoin="round"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="92"
              >
                {primary.lower}
              </text>
            </svg>
            <div className="text-[11px] font-medium text-slate-500">
              Big {primary.letter} · Little {primary.lower}
            </div>
          </div>

          {/* Right Hero Box: Picture + A word (e.g. A ant + ant illustration) */}
          <div className="col-span-6 flex flex-col items-center justify-between rounded-2xl border-2 border-slate-800 bg-white p-4">
            <div className="flex w-full items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <span>{primary.letter} is for {primary.word}</span>
              <span>Color Me!</span>
            </div>
            <div className="my-1 flex h-28 w-28 items-center justify-center">
              <ClipartSvg id={primary.clipartId} mode={clipartMode} className="h-28 w-28" />
            </div>
            <div className="flex w-full items-center justify-center border-t border-dashed border-slate-200 pt-1.5">
              <svg viewBox="0 0 240 46" className="h-11 w-full">
                <text
                  x="120"
                  y="35"
                  textAnchor="middle"
                  fill="#ffffff"
                  stroke="#0f172a"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="800"
                  fontSize={heroWordFontSize}
                >
                  {primary.letter}  {primary.word}
                </text>
              </svg>
            </div>
          </div>
        </div>

        {/* 4 Handwriting Tracing Rows */}
        <div className="mt-5 space-y-3">
          {[
            { label: '1. Trace Uppercase', text: uppercaseRow },
            { label: '2. Trace Lowercase', text: lowercaseRow },
            { label: '3. Trace Uppercase & Lowercase', text: mixedRow },
            { label: `4. Trace the Word "${primary.word}"`, text: wordRow },
          ].map((row) => (
            <div key={row.label} className="rounded-xl border border-slate-300 bg-white px-3 pt-1.5 pb-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {row.label}
              </div>
              <SingleStrokeText
                text={row.text}
                boxWidth={620}
                boxHeight={64}
                scale={1.65}
                align="left"
                showGuides={true}
                strokeColor="#334155"
                strokeWidth={1.8}
                dashArray="2.5 2.2"
                className="h-16 w-full"
              />
            </div>
          ))}
        </div>

        {/* Bottom Mini Activity: Find & Color the Letter */}
        <div className="mt-5 rounded-2xl border-2 border-slate-800 bg-white px-4 py-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
              5. Find &amp; Color Every {primary.letter} and {primary.lower}!
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              Circle or color the matching bubbles
            </span>
          </div>
          <div className="mt-3 grid grid-cols-6 gap-2.5 sm:grid-cols-12">
            {huntBubbles.map((ch, idx) => (
              <div
                key={idx}
                className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border-2 border-slate-800 bg-white font-display text-lg font-extrabold text-slate-900"
              >
                {ch}
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="flex items-center justify-between border-t border-slate-200 pt-2.5 text-[10px] text-slate-500">
        <span>
          © {new Date().getFullYear()} {shopName || 'Your Shop Name'} · Single Classroom &amp; Personal Use Only
        </span>
        <span className="font-mono-num">Letter {primary.letter}{primary.lower}</span>
      </footer>
    </div>
  );
}
