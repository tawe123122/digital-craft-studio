interface GlyphDef {
  w: number;
  d: string;
}

const SINGLE_STROKE_GLYPHS: Record<string, GlyphDef> = {
  // Uppercase A-Z (y: 4..24)
  A: { w: 16, d: 'M 2 24 L 8 4 L 14 24 M 4.2 16.5 L 11.8 16.5' },
  B: { w: 15, d: 'M 3 4 L 3 24 M 3 4 L 9.5 4 C 13.5 4, 13.5 13.5, 9.5 13.5 L 3 13.5 M 3 13.5 L 10 13.5 C 14.5 13.5, 14.5 24, 10 24 L 3 24' },
  C: { w: 15, d: 'M 13.5 7.5 C 11.5 3.2, 3.5 3.5, 3 14 C 2.5 24.5, 11.5 24.8, 13.5 20.5' },
  D: { w: 16, d: 'M 3 4 L 3 24 M 3 4 L 8.5 4 C 14.5 4, 14.5 24, 8.5 24 L 3 24' },
  E: { w: 14, d: 'M 12.5 4 L 3 4 L 3 24 L 12.5 24 M 3 13.5 L 11 13.5' },
  F: { w: 14, d: 'M 12.5 4 L 3 4 L 3 24 M 3 13.5 L 11 13.5' },
  G: { w: 16, d: 'M 13.5 7.5 C 11.5 3.2, 3.5 3.5, 3 14 C 2.5 24.5, 12 24.8, 13.5 20 L 13.5 14.5 L 8.5 14.5' },
  H: { w: 15, d: 'M 3 4 L 3 24 M 12.5 4 L 12.5 24 M 3 13.5 L 12.5 13.5' },
  I: { w: 10, d: 'M 2.5 4 L 7.5 4 M 5 4 L 5 24 M 2.5 24 L 7.5 24' },
  J: { w: 13, d: 'M 10.5 4 L 10.5 19 C 10.5 24.5, 3 24.5, 2.5 19.5' },
  K: { w: 15, d: 'M 3 4 L 3 24 M 13 4 L 3 14.5 L 13.5 24' },
  L: { w: 13, d: 'M 3 4 L 3 24 L 12 24' },
  M: { w: 19, d: 'M 2.5 24 L 2.5 4 L 9.5 16.5 L 16.5 4 L 16.5 24' },
  N: { w: 16, d: 'M 3 24 L 3 4 L 13 24 L 13 4' },
  O: { w: 16, d: 'M 8 4 C 2 4, 2 24, 8 24 C 14 24, 14 4, 8 4' },
  P: { w: 15, d: 'M 3 24 L 3 4 L 9.5 4 C 14 4, 14 14, 9.5 14 L 3 14' },
  Q: { w: 16, d: 'M 8 4 C 2 4, 2 24, 8 24 C 14 24, 14 4, 8 4 M 9.5 19 L 14.5 24.5' },
  R: { w: 15, d: 'M 3 24 L 3 4 L 9.5 4 C 14 4, 14 14, 9.5 14 L 3 14 M 8.5 14 L 13.5 24' },
  S: { w: 15, d: 'M 12.5 7 C 11 3.5, 3.5 3.5, 3.5 8.5 C 3.5 13.5, 12.5 13.5, 12.5 19.5 C 12.5 24.5, 4 24.5, 3 20.5' },
  T: { w: 14, d: 'M 1.5 4 L 12.5 4 M 7 4 L 7 24' },
  U: { w: 16, d: 'M 3 4 L 3 18 C 3 24.5, 13 24.5, 13 18 L 13 4' },
  V: { w: 16, d: 'M 2.5 4 L 8 24 L 13.5 4' },
  W: { w: 20, d: 'M 2 4 L 5.5 24 L 10 10 L 14.5 24 L 18 4' },
  X: { w: 15, d: 'M 2.5 4 L 12.5 24 M 12.5 4 L 2.5 24' },
  Y: { w: 15, d: 'M 2.5 4 L 7.5 14.5 L 12.5 4 M 7.5 14.5 L 7.5 24' },
  Z: { w: 15, d: 'M 2.5 4 L 12.5 4 L 2.5 24 L 12.5 24' },

  // Lowercase a-z (x-height: 13..24, ascender: 4, descender: 29)
  a: { w: 14, d: 'M 11.5 16.5 C 9.5 12, 2.5 12.5, 2.5 18.5 C 2.5 24.5, 9.5 25, 11.5 20.5 M 11.5 13 L 11.5 24' },
  b: { w: 14, d: 'M 3 4 L 3 24 M 3 16.5 C 5 12, 12 12.5, 12 18.5 C 12 24.5, 5 25, 3 20.5' },
  c: { w: 13, d: 'M 11 15.5 C 9.5 12, 3 12.5, 3 18.5 C 3 24.5, 9.5 25, 11 21.5' },
  d: { w: 14, d: 'M 11.5 4 L 11.5 24 M 11.5 16.5 C 9.5 12, 2.5 12.5, 2.5 18.5 C 2.5 24.5, 9.5 25, 11.5 20.5' },
  e: { w: 14, d: 'M 2.5 18.5 L 11.5 18.5 C 11.5 12.5, 2.5 12.5, 2.5 18.5 C 2.5 24.5, 9.5 25, 11.2 21.5' },
  f: { w: 10, d: 'M 9 5.5 C 7.5 3.5, 4.5 4, 4.5 7.5 L 4.5 24 M 2 13 L 8 13' },
  g: { w: 14, d: 'M 11.5 16.5 C 9.5 12, 2.5 12.5, 2.5 18.5 C 2.5 24.5, 9.5 25, 11.5 20.5 M 11.5 13 L 11.5 25 C 11.5 29.5, 5 29.5, 3.5 27.5' },
  h: { w: 14, d: 'M 3 4 L 3 24 M 3 16.5 C 5 12, 11 12.5, 11 16.5 L 11 24' },
  i: { w: 8, d: 'M 4 13 L 4 24 M 4 8 L 4 8.8' },
  j: { w: 9, d: 'M 5.5 13 L 5.5 25.5 C 5.5 29.5, 2 29.5, 1.5 27.5 M 5.5 8 L 5.5 8.8' },
  k: { w: 13, d: 'M 3 4 L 3 24 M 11 13 L 3 19 L 11.5 24' },
  l: { w: 8, d: 'M 4 4 L 4 24' },
  m: { w: 19, d: 'M 2.5 13 L 2.5 24 M 2.5 16 C 4.5 12, 9 12.5, 9.5 16 L 9.5 24 M 9.5 16 C 11.5 12, 16 12.5, 16.5 16 L 16.5 24' },
  n: { w: 14, d: 'M 3 13 L 3 24 M 3 16.5 C 5 12, 11 12.5, 11 16.5 L 11 24' },
  o: { w: 14, d: 'M 7 13 C 2 13, 2 24, 7 24 C 12 24, 12 13, 7 13' },
  p: { w: 14, d: 'M 3 13 L 3 29 M 3 16.5 C 5 12, 12 12.5, 12 18.5 C 12 24.5, 5 25, 3 20.5' },
  q: { w: 14, d: 'M 11.5 13 L 11.5 29 M 11.5 16.5 C 9.5 12, 2.5 12.5, 2.5 18.5 C 2.5 24.5, 9.5 25, 11.5 20.5' },
  r: { w: 11, d: 'M 3 13 L 3 24 M 3 16.5 C 4.5 12.5, 8 12.5, 9.5 14' },
  s: { w: 13, d: 'M 10.5 15 C 9 12.5, 3 12.5, 3 15.5 C 3 18.5, 10.5 18.5, 10.5 21.5 C 10.5 24.5, 4 24.5, 2.5 22' },
  t: { w: 10, d: 'M 4.5 6.5 L 4.5 21.5 C 4.5 24.5, 8 24.5, 9 23 M 2 13 L 7.5 13' },
  u: { w: 14, d: 'M 3 13 L 3 20 C 3 24.5, 11 24.5, 11 20 L 11 13 M 11 13 L 11 24' },
  v: { w: 14, d: 'M 2.5 13 L 7 24 L 11.5 13' },
  w: { w: 18, d: 'M 2 13 L 5 24 L 9 15 L 13 24 L 16 13' },
  x: { w: 13, d: 'M 2.5 13 L 10.5 24 M 10.5 13 L 2.5 24' },
  y: { w: 14, d: 'M 2.5 13 L 7 24 M 11.5 13 L 5 29' },
  z: { w: 13, d: 'M 2.5 13 L 10.5 13 L 2.5 24 L 10.5 24' },

  // Digits 0-9
  '0': { w: 15, d: 'M 7.5 4 C 2 4, 2 24, 7.5 24 C 13 24, 13 4, 7.5 4' },
  '1': { w: 12, d: 'M 3.5 7.5 L 7 4 L 7 24 M 3.5 24 L 10.5 24' },
  '2': { w: 15, d: 'M 3 8.5 C 3.5 3.5, 12 3.5, 12 8.5 C 12 13, 3 19.5, 3 24 L 12.5 24' },
  '3': { w: 15, d: 'M 3 7.5 C 4.5 3.5, 12 3.5, 12 8.5 C 12 12.5, 7 13.5, 5.5 13.5 C 12.5 13.5, 12.5 24, 7.5 24 C 4.5 24, 3 22, 2.5 20' },
  '4': { w: 15, d: 'M 10.5 24 L 10.5 4 L 2.5 17.5 L 13 17.5' },
  '5': { w: 15, d: 'M 12 4 L 3.5 4 L 3 12.5 C 5 11, 12.5 11.5, 12.5 18 C 12.5 24.5, 4.5 24.5, 2.5 21' },
  '6': { w: 15, d: 'M 11.5 6.5 C 9 3, 2.5 4.5, 2.5 15 C 2.5 24.5, 12.5 24.5, 12.5 18 C 12.5 12, 3 12, 2.5 16.5' },
  '7': { w: 15, d: 'M 2.5 4 L 12.5 4 L 5 24' },
  '8': { w: 15, d: 'M 7.5 13.5 C 3 13.5, 3 4, 7.5 4 C 12 4, 12 13.5, 7.5 13.5 C 2.5 13.5, 2.5 24, 7.5 24 C 12.5 24, 12.5 13.5, 7.5 13.5' },
  '9': { w: 15, d: 'M 12.5 11 C 12 15.5, 2.5 15.5, 2.5 9.5 C 2.5 3.5, 12.5 3.5, 12.5 13 C 12.5 23.5, 6 25, 3.5 21.5' },

  // Space & punctuation
  ' ': { w: 8, d: '' },
  '-': { w: 11, d: 'M 2.5 15 L 8.5 15' },
  '.': { w: 7, d: 'M 3.5 23 L 3.5 24' },
  ',': { w: 7, d: 'M 4 23 L 3 26.5' },
  '!': { w: 8, d: 'M 4 4 L 4 19 M 4 23 L 4 24' },
  '?': { w: 14, d: 'M 3 8 C 3.5 3.5, 11.5 3.5, 11.5 8.5 C 11.5 12.5, 7 13.5, 7 18 M 7 23 L 7 24' },
};

export interface SingleStrokeTextProps {
  text: string;
  className?: string;
  strokeColor?: string;
  strokeWidth?: number;
  dashArray?: string;
  scale?: number;
  letterGap?: number;
  align?: 'center' | 'left';
  showGuides?: boolean;
  boxWidth?: number;
  boxHeight?: number;
}

export default function SingleStrokeText({
  text,
  className = 'h-10 w-full',
  strokeColor = '#334155',
  strokeWidth = 1.6,
  dashArray = '2.6 2.2',
  scale = 1,
  letterGap = 2.5,
  align = 'center',
  showGuides = false,
  boxWidth = 240,
  boxHeight = 40,
}: SingleStrokeTextProps) {
  const chars = Array.from(text);
  const items: { x: number; char: string; glyph?: GlyphDef }[] = [];

  let cursorX = 0;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const glyph = SINGLE_STROKE_GLYPHS[ch];
    const advance = glyph ? glyph.w : 14;
    items.push({ x: cursorX, char: ch, glyph });
    cursorX += advance + (i < chars.length - 1 ? letterGap : 0);
  }

  const totalRawWidth = Math.max(1, cursorX);
  const effectiveScale =
    align === 'center'
      ? Math.min(scale, (boxWidth - 20) / totalRawWidth)
      : scale;
  const scaledWidth = totalRawWidth * effectiveScale;
  const offsetX = align === 'center' ? (boxWidth - scaledWidth) / 2 : 6;
  const offsetY = (boxHeight - 28 * effectiveScale) / 2;

  return (
    <svg viewBox={`0 0 ${boxWidth} ${boxHeight}`} className={`${className} overflow-visible`}>
      {showGuides && (
        <>
          <line
            x1="8"
            y1={offsetY + 4 * effectiveScale}
            x2={boxWidth - 8}
            y2={offsetY + 4 * effectiveScale}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
          <line
            x1="8"
            y1={offsetY + 13 * effectiveScale}
            x2={boxWidth - 8}
            y2={offsetY + 13 * effectiveScale}
            stroke="#e2e8f0"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <line
            x1="8"
            y1={offsetY + 24 * effectiveScale}
            x2={boxWidth - 8}
            y2={offsetY + 24 * effectiveScale}
            stroke="#cbd5e1"
            strokeWidth="1"
          />
        </>
      )}

      <g transform={`translate(${offsetX.toFixed(2)}, ${offsetY.toFixed(2)}) scale(${effectiveScale.toFixed(3)})`}>
        {items.map((item, idx) =>
          item.glyph ? (
            item.glyph.d ? (
              <path
                key={idx}
                d={item.glyph.d}
                transform={`translate(${item.x}, 0)`}
                fill="none"
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                strokeDasharray={dashArray || undefined}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : null
          ) : (
            <text
              key={idx}
              x={item.x + 7}
              y={23}
              textAnchor="middle"
              fill="none"
              stroke={strokeColor}
              strokeWidth={strokeWidth * 0.65}
              strokeDasharray={dashArray || undefined}
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="600"
              fontSize="22"
            >
              {item.char}
            </text>
          )
        )}
      </g>
    </svg>
  );
}
