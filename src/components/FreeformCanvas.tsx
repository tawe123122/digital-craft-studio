import React, { useRef } from 'react';
import { Copy, RotateCw, Scissors, Trash2 } from 'lucide-react';
import {
  CLIPART_CATEGORIES,
  CLIPART_LIBRARY,
  ClipartSvg,
  type ClipartCategory,
  type ClipartMode,
} from '../data/clipartLibrary';
import SingleStrokeText from './SingleStrokeText';

export type CanvasElementKind =
  | 'line-straight'
  | 'line-wave'
  | 'line-zigzag'
  | 'line-loop'
  | 'line-step'
  | 'line-handwriting'
  | 'line-scissor'
  | 'shape-circle'
  | 'shape-oval'
  | 'shape-square'
  | 'shape-rect'
  | 'shape-triangle'
  | 'shape-diamond'
  | 'shape-star'
  | 'shape-heart'
  | 'shape-hexagon'
  | 'dot-circle'
  | 'text-solid'
  | 'text-trace'
  | 'clipart';

export interface CanvasElement {
  id: string;
  kind: CanvasElementKind;
  x: number;
  y: number;
  w: number;
  h: number;
  dashed: boolean;
  strokeWidth: number;
  strokeColor: string;
  fillColor: string;
  rotation: number;
  text?: string;
  fontSize?: number;
  clipartId?: string;
  clipartMode?: ClipartMode;
}

export interface FreeformPageConfig {
  title: string;
  subtitle: string;
  showHeader: boolean;
  showGrid: boolean;
  elements: CanvasElement[];
}

export const LOGICAL_W = 680;
export const LOGICAL_H = 880;

export function createStarterFreeformElements(): CanvasElement[] {
  return [
    {
      id: 'el-1',
      kind: 'clipart',
      x: 30,
      y: 120,
      w: 64,
      h: 64,
      dashed: false,
      strokeWidth: 3,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
      clipartId: 'bee',
      clipartMode: 'bw',
    },
    {
      id: 'el-2',
      kind: 'line-wave',
      x: 110,
      y: 122,
      w: 440,
      h: 60,
      dashed: true,
      strokeWidth: 4,
      strokeColor: '#334155',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: 'el-3',
      kind: 'clipart',
      x: 570,
      y: 120,
      w: 64,
      h: 64,
      dashed: false,
      strokeWidth: 3,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
      clipartId: 'flower',
      clipartMode: 'bw',
    },
    {
      id: 'el-4',
      kind: 'shape-triangle',
      x: 50,
      y: 250,
      w: 140,
      h: 130,
      dashed: true,
      strokeWidth: 4,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: 'el-5',
      kind: 'shape-square',
      x: 265,
      y: 255,
      w: 130,
      h: 130,
      dashed: true,
      strokeWidth: 4,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: 'el-6',
      kind: 'shape-star',
      x: 475,
      y: 250,
      w: 140,
      h: 135,
      dashed: true,
      strokeWidth: 4,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: 'el-7',
      kind: 'line-handwriting',
      x: 40,
      y: 455,
      w: 600,
      h: 85,
      dashed: true,
      strokeWidth: 2,
      strokeColor: '#475569',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: 'el-8',
      kind: 'text-trace',
      x: 55,
      y: 463,
      w: 560,
      h: 70,
      dashed: true,
      strokeWidth: 2,
      strokeColor: '#334155',
      fillColor: 'none',
      rotation: 0,
      text: 'A  a   B  b   C  c',
      fontSize: 48,
    },
    {
      id: 'el-9',
      kind: 'line-scissor',
      x: 40,
      y: 620,
      w: 600,
      h: 65,
      dashed: true,
      strokeWidth: 3.5,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
    },
  ];
}

function renderElementSvgContent(el: CanvasElement) {
  const dash = el.dashed ? `${Math.max(6, el.strokeWidth * 2.6)} ${Math.max(5, el.strokeWidth * 2)}` : undefined;
  const { w, h, strokeWidth: sw, strokeColor: sc, fillColor: fc } = el;

  switch (el.kind) {
    case 'line-straight':
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
          <line
            x1="4"
            y1={h / 2}
            x2={w - 4}
            y2={h / 2}
            stroke={sc}
            strokeWidth={sw}
            strokeDasharray={dash}
            strokeLinecap="round"
          />
        </svg>
      );

    case 'line-wave': {
      const segs = Math.max(2, Math.round(w / 100));
      const segW = (w - 8) / segs;
      let d = `M 4 ${h / 2}`;
      for (let i = 0; i < segs; i++) {
        const x1 = 4 + i * segW + segW / 2;
        const x2 = 4 + (i + 1) * segW;
        const yCtrl = i % 2 === 0 ? 6 : h - 6;
        d += ` Q ${x1} ${yCtrl} ${x2} ${h / 2}`;
      }
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
          <path d={d} fill="none" stroke={sc} strokeWidth={sw} strokeDasharray={dash} strokeLinecap="round" />
        </svg>
      );
    }

    case 'line-zigzag': {
      const peaks = Math.max(3, Math.round(w / 75));
      const step = (w - 8) / peaks;
      let d = `M 4 ${h - 6}`;
      for (let i = 1; i <= peaks; i++) {
        const px = 4 + i * step;
        const py = i % 2 === 1 ? 6 : h - 6;
        d += ` L ${px} ${py}`;
      }
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
          <path
            d={d}
            fill="none"
            stroke={sc}
            strokeWidth={sw}
            strokeDasharray={dash}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    }

    case 'line-loop': {
      const loops = Math.max(3, Math.round(w / 90));
      const lw = (w - 8) / loops;
      let d = `M 4 ${h * 0.72}`;
      for (let i = 0; i < loops; i++) {
        const xStart = 4 + i * lw;
        const xMid = xStart + lw / 2;
        const xEnd = xStart + lw;
        d += ` C ${xStart + lw * 0.85} ${h * 0.1}, ${xStart + lw * 0.15} ${h * 0.1}, ${xMid} ${h * 0.72}`;
        d += ` Q ${(xMid + xEnd) / 2} ${h * 0.92} ${xEnd} ${h * 0.72}`;
      }
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
          <path d={d} fill="none" stroke={sc} strokeWidth={sw} strokeDasharray={dash} strokeLinecap="round" />
        </svg>
      );
    }

    case 'line-step': {
      const steps = Math.max(2, Math.round(w / 110));
      const swStep = (w - 8) / steps;
      let d = `M 4 ${h - 8}`;
      for (let i = 0; i < steps; i++) {
        const xMid = 4 + i * swStep + swStep / 2;
        const xEnd = 4 + (i + 1) * swStep;
        d += ` L ${xMid} ${h - 8} L ${xMid} 8 L ${xEnd} 8 L ${xEnd} ${h - 8}`;
      }
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
          <path
            d={d}
            fill="none"
            stroke={sc}
            strokeWidth={sw}
            strokeDasharray={dash}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    }

    case 'line-handwriting':
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
          <line x1="2" y1="6" x2={w - 2} y2="6" stroke={sc} strokeWidth={sw} />
          <line x1="2" y1={h / 2} x2={w - 2} y2={h / 2} stroke={sc} strokeWidth={Math.max(1.5, sw * 0.8)} strokeDasharray="8 6" />
          <line x1="2" y1={h - 6} x2={w - 2} y2={h - 6} stroke={sc} strokeWidth={sw} />
        </svg>
      );

    case 'line-scissor':
      return (
        <div className="flex h-full w-full items-center gap-2">
          <Scissors className="h-6 w-6 shrink-0 text-slate-900" />
          <svg viewBox={`0 0 ${Math.max(40, w - 32)} ${h}`} className="h-full flex-1 overflow-visible">
            <line
              x1="4"
              y1={h / 2}
              x2={Math.max(36, w - 36)}
              y2={h / 2}
              stroke={sc}
              strokeWidth={sw}
              strokeDasharray="10 8"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case 'shape-circle': {
      const r = Math.max(10, Math.min(w, h) / 2 - sw - 2);
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
          <circle cx={w / 2} cy={h / 2} r={r} fill={fc} stroke={sc} strokeWidth={sw} strokeDasharray={dash} />
        </svg>
      );
    }

    case 'shape-oval':
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
          <ellipse
            cx={w / 2}
            cy={h / 2}
            rx={Math.max(10, w / 2 - sw - 2)}
            ry={Math.max(10, h / 2 - sw - 2)}
            fill={fc}
            stroke={sc}
            strokeWidth={sw}
            strokeDasharray={dash}
          />
        </svg>
      );

    case 'shape-square': {
      const side = Math.max(20, Math.min(w, h) - sw * 2 - 4);
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
          <rect
            x={(w - side) / 2}
            y={(h - side) / 2}
            width={side}
            height={side}
            fill={fc}
            stroke={sc}
            strokeWidth={sw}
            strokeDasharray={dash}
            strokeLinejoin="round"
          />
        </svg>
      );
    }

    case 'shape-rect':
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
          <rect
            x={sw + 2}
            y={sw + 2}
            width={Math.max(20, w - sw * 2 - 4)}
            height={Math.max(20, h - sw * 2 - 4)}
            fill={fc}
            stroke={sc}
            strokeWidth={sw}
            strokeDasharray={dash}
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'shape-triangle':
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
          <polygon
            points={`${w / 2},${sw + 4} ${w - sw - 4},${h - sw - 4} ${sw + 4},${h - sw - 4}`}
            fill={fc}
            stroke={sc}
            strokeWidth={sw}
            strokeDasharray={dash}
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'shape-diamond':
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
          <polygon
            points={`${w / 2},${sw + 4} ${w - sw - 4},${h / 2} ${w / 2},${h - sw - 4} ${sw + 4},${h / 2}`}
            fill={fc}
            stroke={sc}
            strokeWidth={sw}
            strokeDasharray={dash}
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'shape-star': {
      const cx = w / 2;
      const cy = h / 2;
      const outerR = Math.min(w, h) / 2 - sw - 2;
      const innerR = outerR * 0.42;
      const pts: string[] = [];
      for (let i = 0; i < 10; i++) {
        const angle = -Math.PI / 2 + (i * Math.PI) / 5;
        const r = i % 2 === 0 ? outerR : innerR;
        pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
      }
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
          <polygon
            points={pts.join(' ')}
            fill={fc}
            stroke={sc}
            strokeWidth={sw}
            strokeDasharray={dash}
            strokeLinejoin="round"
          />
        </svg>
      );
    }

    case 'shape-heart':
      return (
        <svg viewBox="0 0 100 90" preserveAspectRatio="none" className="h-full w-full overflow-visible">
          <path
            d="M 50 82 C 20 62, 6 44, 10 26 C 14 10, 36 8, 50 24 C 64 8, 86 10, 90 26 C 94 44, 80 62, 50 82 Z"
            fill={fc}
            stroke={sc}
            strokeWidth={sw * 0.85}
            strokeDasharray={dash}
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'shape-hexagon': {
      const cx = w / 2;
      const cy = h / 2;
      const r = Math.min(w, h) / 2 - sw - 2;
      const pts = Array.from({ length: 6 }, (_, i) => {
        const a = (i * Math.PI) / 3 - Math.PI / 6;
        return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
      }).join(' ');
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
          <polygon points={pts} fill={fc} stroke={sc} strokeWidth={sw} strokeDasharray={dash} strokeLinejoin="round" />
        </svg>
      );
    }

    case 'dot-circle': {
      const r = Math.max(8, Math.min(w, h) / 2 - sw - 2);
      return (
        <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
          <circle cx={w / 2} cy={h / 2} r={r} fill="#ffffff" stroke={sc} strokeWidth={sw} />
        </svg>
      );
    }

    case 'text-solid':
      return (
        <div
          className="font-display flex h-full w-full items-center font-bold leading-tight"
          style={{ color: sc, fontSize: `${el.fontSize || 22}px` }}
        >
          {el.text || 'Trace the shapes!'}
        </div>
      );

    case 'text-trace': {
      const fs = el.fontSize || 48;
      const scFactor = Math.max(0.7, fs / 22);
      const localSw = Math.max(1.1, sw / scFactor);
      const localDash = el.dashed
        ? `${(Math.max(4, sw * 2) / scFactor).toFixed(2)} ${(Math.max(3.5, sw * 1.8) / scFactor).toFixed(2)}`
        : '';
      return (
        <SingleStrokeText
          text={el.text || 'A a B b C c'}
          className="h-full w-full"
          strokeColor={sc}
          strokeWidth={localSw}
          dashArray={localDash}
          scale={scFactor}
          letterGap={3}
          align="left"
          showGuides={false}
          boxWidth={w}
          boxHeight={h}
        />
      );
    }

    case 'clipart':
      return (
        <ClipartSvg
          id={el.clipartId || 'bee'}
          mode={el.clipartMode || 'bw'}
          className="h-full w-full"
        />
      );
  }
}

export function FreeformSheetRenderer({
  config,
  paperDimensionsClass,
  shopName,
  interactive = false,
  selectedId = null,
  onSelect,
  onUpdateElement,
}: {
  config: FreeformPageConfig;
  paperDimensionsClass: string;
  shopName: string;
  interactive?: boolean;
  selectedId?: string | null;
  onSelect?: (id: string | null) => void;
  onUpdateElement?: (id: string, patch: Partial<CanvasElement>) => void;
}) {
  const stageRef = useRef<HTMLDivElement | null>(null);

  const handlePointerDown = (e: React.PointerEvent, el: CanvasElement) => {
    if (!interactive || !onSelect || !onUpdateElement || !stageRef.current) return;
    e.stopPropagation();
    onSelect(el.id);

    const rect = stageRef.current.getBoundingClientRect();
    const scaleX = LOGICAL_W / rect.width;
    const scaleY = LOGICAL_H / rect.height;
    const startX = e.clientX;
    const startY = e.clientY;
    const origX = el.x;
    const origY = el.y;

    const handleMove = (ev: PointerEvent) => {
      const dx = (ev.clientX - startX) * scaleX;
      const dy = (ev.clientY - startY) * scaleY;
      const snap = config.showGrid ? 10 : 1;
      const nx = Math.max(0, Math.min(LOGICAL_W - el.w, Math.round((origX + dx) / snap) * snap));
      const ny = Math.max(0, Math.min(LOGICAL_H - el.h, Math.round((origY + dy) / snap) * snap));
      onUpdateElement(el.id, { x: nx, y: ny });
    };

    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  return (
    <div
      className={`print-page ${paperDimensionsClass} relative flex flex-col justify-between bg-white p-[0.55in] shadow-sm border border-slate-200 text-slate-900 select-none`}
      onClick={() => interactive && onSelect?.(null)}
    >
      {/* Interactive Stage */}
      <div
        ref={stageRef}
        className="relative w-full flex-1"
        style={{
          aspectRatio: `${LOGICAL_W} / ${LOGICAL_H}`,
          backgroundImage:
            interactive && config.showGrid
              ? 'radial-gradient(#cbd5e1 1px, transparent 1px)'
              : undefined,
          backgroundSize: interactive && config.showGrid ? '20px 20px' : undefined,
        }}
      >
        {/* Optional Worksheet Header */}
        {config.showHeader && (
          <div className="flex items-end justify-between border-b-2 border-slate-900 pb-3">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                {config.title || 'Custom Worksheet'}
              </h2>
              <p className="mt-1 text-xs text-slate-600">{config.subtitle}</p>
            </div>
            <div className="text-right text-xs text-slate-700 space-y-1.5">
              <div>Name: _______________________</div>
              <div>Date: _______________________</div>
            </div>
          </div>
        )}

        {/* Positioned Elements */}
        {config.elements.map((el) => {
          const isSelected = interactive && selectedId === el.id;
          return (
            <div
              key={el.id}
              onPointerDown={(e) => handlePointerDown(e, el)}
              onClick={(e) => e.stopPropagation()}
              style={{
                left: `${(el.x / LOGICAL_W) * 100}%`,
                top: `${(el.y / LOGICAL_H) * 100}%`,
                width: `${(el.w / LOGICAL_W) * 100}%`,
                height: `${(el.h / LOGICAL_H) * 100}%`,
                transform: el.rotation ? `rotate(${el.rotation}deg)` : undefined,
              }}
              className={`absolute ${interactive ? 'cursor-move' : ''} ${
                isSelected ? 'ring-2 ring-teal-600 ring-offset-2 rounded-sm z-10' : ''
              }`}
            >
              {renderElementSvgContent(el)}
            </div>
          );
        })}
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

const TOOL_BUTTONS: { kind: CanvasElementKind; label: string; group: 'lines' | 'shapes' | 'extras'; defaultW: number; defaultH: number; dashed: boolean }[] = [
  // Lines
  { kind: 'line-straight', label: 'เส้นตรง (ประ/ทึบ)', group: 'lines', defaultW: 360, defaultH: 32, dashed: true },
  { kind: 'line-wave', label: 'เส้นโค้งคลื่น', group: 'lines', defaultW: 380, defaultH: 56, dashed: true },
  { kind: 'line-zigzag', label: 'เส้นซิกแซก', group: 'lines', defaultW: 380, defaultH: 56, dashed: true },
  { kind: 'line-loop', label: 'เส้นวนลูป', group: 'lines', defaultW: 380, defaultH: 64, dashed: true },
  { kind: 'line-step', label: 'เส้นขั้นบันได', group: 'lines', defaultW: 380, defaultH: 56, dashed: true },
  { kind: 'line-scissor', label: 'แถบฝึกตัดกรรไกร', group: 'lines', defaultW: 520, defaultH: 52, dashed: true },
  { kind: 'line-handwriting', label: 'บรรทัดเขียน 3 เส้น', group: 'lines', defaultW: 580, defaultH: 80, dashed: true },
  // Shapes
  { kind: 'shape-circle', label: 'วงกลม', group: 'shapes', defaultW: 120, defaultH: 120, dashed: true },
  { kind: 'shape-oval', label: 'วงรี', group: 'shapes', defaultW: 160, defaultH: 105, dashed: true },
  { kind: 'shape-square', label: 'สี่เหลี่ยมจัตุรัส', group: 'shapes', defaultW: 120, defaultH: 120, dashed: true },
  { kind: 'shape-rect', label: 'สี่เหลี่ยมผืนผ้า', group: 'shapes', defaultW: 180, defaultH: 110, dashed: true },
  { kind: 'shape-triangle', label: 'สามเหลี่ยม', group: 'shapes', defaultW: 130, defaultH: 120, dashed: true },
  { kind: 'shape-diamond', label: 'ข้าวหลามตัด', group: 'shapes', defaultW: 120, defaultH: 140, dashed: true },
  { kind: 'shape-star', label: 'ดวงดาว', group: 'shapes', defaultW: 130, defaultH: 130, dashed: true },
  { kind: 'shape-heart', label: 'หัวใจ', group: 'shapes', defaultW: 130, defaultH: 120, dashed: true },
  { kind: 'shape-hexagon', label: 'หกเหลี่ยม', group: 'shapes', defaultW: 130, defaultH: 120, dashed: true },
  // Extras
  { kind: 'dot-circle', label: 'วงกลมจิ้มสี/สติกเกอร์', group: 'extras', defaultW: 48, defaultH: 48, dashed: false },
  { kind: 'text-trace', label: 'ตัวอักษร/เลขเส้นประ', group: 'extras', defaultW: 380, defaultH: 65, dashed: true },
  { kind: 'text-solid', label: 'กล่องข้อความปกติ', group: 'extras', defaultW: 320, defaultH: 42, dashed: false },
];

export function FreeformToolboxControls({
  config,
  onChangeConfig,
  selectedElement,
  onAddElement,
  onUpdateElement,
  onDuplicateElement,
  onDeleteElement,
}: {
  config: FreeformPageConfig;
  onChangeConfig: (patch: Partial<FreeformPageConfig>) => void;
  selectedElement: CanvasElement | null;
  onAddElement: (el: Omit<CanvasElement, 'id'>) => void;
  onUpdateElement: (id: string, patch: Partial<CanvasElement>) => void;
  onDuplicateElement: (el: CanvasElement) => void;
  onDeleteElement: (id: string) => void;
}) {
  const [clipCat, setClipCat] = React.useState<'ทั้งหมด' | ClipartCategory>('ทั้งหมด');
  const [clipMode, setClipMode] = React.useState<ClipartMode>('bw');

  const spawnTool = (tool: (typeof TOOL_BUTTONS)[number]) => {
    const offset = (config.elements.length % 5) * 20;
    onAddElement({
      kind: tool.kind,
      x: 60 + offset,
      y: 130 + offset,
      w: tool.defaultW,
      h: tool.defaultH,
      dashed: tool.dashed,
      strokeWidth: tool.kind === 'line-handwriting' ? 2 : 3.5,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
      text: tool.kind === 'text-trace' ? 'A  a  1  2  3' : tool.kind === 'text-solid' ? 'Trace the shape!' : undefined,
      fontSize: tool.kind === 'text-trace' ? 46 : 22,
    });
  };

  const spawnClipart = (clipartId: string) => {
    const offset = (config.elements.length % 5) * 22;
    onAddElement({
      kind: 'clipart',
      x: 80 + offset,
      y: 140 + offset,
      w: 84,
      h: 84,
      dashed: false,
      strokeWidth: 3,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
      clipartId,
      clipartMode: clipMode,
    });
  };

  return (
    <div className="space-y-4 border-t border-slate-100 pt-4">
      {/* Header & Grid options */}
      <div className="space-y-2.5">
        <div>
          <label className="block text-xs font-medium text-slate-700">หัวข้อใบงาน</label>
          <input
            type="text"
            value={config.title}
            onChange={(e) => onChangeConfig({ title: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700">คำชี้แจง</label>
          <input
            type="text"
            value={config.subtitle}
            onChange={(e) => onChangeConfig({ subtitle: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-900"
          />
        </div>
        <div className="flex flex-wrap gap-4 pt-1 text-xs text-slate-700">
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={config.showHeader}
              onChange={(e) => onChangeConfig({ showHeader: e.target.checked })}
              className="h-3.5 w-3.5 rounded text-teal-700"
            />
            <span>แสดงหัวกระดาษ</span>
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={config.showGrid}
              onChange={(e) => onChangeConfig({ showGrid: e.target.checked })}
              className="h-3.5 w-3.5 rounded text-teal-700"
            />
            <span>ตารางจัดแนวจุดไข่ปลา</span>
          </label>
        </div>
      </div>

      {/* Selected Element Inspector */}
      {selectedElement && (
        <div className="rounded-lg border border-teal-200 bg-teal-50/70 p-3 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-teal-900">ปรับแต่งชิ้นที่เลือก (ลากย้ายบนกระดาษได้)</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onDuplicateElement(selectedElement)}
                title="ทำสำเนา"
                className="rounded border border-teal-200 bg-white p-1.5 text-slate-700 hover:bg-teal-100"
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onDeleteElement(selectedElement.id)}
                title="ลบออก"
                className="rounded border border-red-200 bg-white p-1.5 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {(selectedElement.kind === 'text-solid' || selectedElement.kind === 'text-trace') && (
            <div className="space-y-2">
              <input
                type="text"
                value={selectedElement.text || ''}
                onChange={(e) => onUpdateElement(selectedElement.id, { text: e.target.value })}
                className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                placeholder="พิมพ์ข้อความหรือตัวอักษร..."
              />
              <div>
                <label className="text-[11px] text-slate-600">
                  ขนาดตัวอักษร: {selectedElement.fontSize || 24}px
                </label>
                <input
                  type="range"
                  min={14}
                  max={72}
                  value={selectedElement.fontSize || 24}
                  onChange={(e) => onUpdateElement(selectedElement.id, { fontSize: Number(e.target.value) })}
                  className="w-full accent-teal-700"
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] text-slate-600">ความกว้าง: {selectedElement.w}px</label>
              <input
                type="range"
                min={28}
                max={640}
                value={selectedElement.w}
                onChange={(e) => onUpdateElement(selectedElement.id, { w: Number(e.target.value) })}
                className="w-full accent-teal-700"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-600">ความสูง: {selectedElement.h}px</label>
              <input
                type="range"
                min={20}
                max={420}
                value={selectedElement.h}
                onChange={(e) => onUpdateElement(selectedElement.id, { h: Number(e.target.value) })}
                className="w-full accent-teal-700"
              />
            </div>
          </div>

          {selectedElement.kind !== 'clipart' && selectedElement.kind !== 'text-solid' && (
            <div className="grid grid-cols-2 gap-2.5 items-center">
              <div>
                <label className="block text-[11px] text-slate-600">ความหนาเส้น: {selectedElement.strokeWidth}px</label>
                <input
                  type="range"
                  min={1.5}
                  max={8}
                  step={0.5}
                  value={selectedElement.strokeWidth}
                  onChange={(e) => onUpdateElement(selectedElement.id, { strokeWidth: Number(e.target.value) })}
                  className="w-full accent-teal-700"
                />
              </div>
              <label className="flex items-center gap-2 text-xs font-medium text-slate-800 cursor-pointer pt-3">
                <input
                  type="checkbox"
                  checked={selectedElement.dashed}
                  onChange={(e) => onUpdateElement(selectedElement.id, { dashed: e.target.checked })}
                  className="h-3.5 w-3.5 rounded text-teal-700"
                />
                <span>ใช้เป็นเส้นประ</span>
              </label>
            </div>
          )}

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() =>
                onUpdateElement(selectedElement.id, { rotation: (selectedElement.rotation + 45) % 360 })
              }
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50"
            >
              <RotateCw className="h-3 w-3" />
              <span>หมุน 45° ({selectedElement.rotation}°)</span>
            </button>

            {selectedElement.kind === 'clipart' && (
              <button
                type="button"
                onClick={() =>
                  onUpdateElement(selectedElement.id, {
                    clipartMode: selectedElement.clipartMode === 'color' ? 'bw' : 'color',
                  })
                }
                className="rounded border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50"
              >
                สลับสี/ขาวดำ
              </button>
            )}
          </div>
        </div>
      )}

      {/* Tool Palette: Lines */}
      <div>
        <p className="text-xs font-semibold text-slate-800 mb-1.5">1. เพิ่มเส้นตรง เส้นโค้ง เส้นประ &amp; บรรทัด</p>
        <div className="grid grid-cols-2 gap-1.5">
          {TOOL_BUTTONS.filter((t) => t.group === 'lines').map((t) => (
            <button
              key={t.kind}
              type="button"
              onClick={() => spawnTool(t)}
              className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[11px] font-medium text-slate-700 hover:border-teal-500 hover:bg-teal-50/50"
            >
              + {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tool Palette: Geometric Shapes */}
      <div>
        <p className="text-xs font-semibold text-slate-800 mb-1.5">2. เพิ่มรูปทรงเรขาคณิต (ลากเส้น / ระบายสี)</p>
        <div className="grid grid-cols-3 gap-1.5">
          {TOOL_BUTTONS.filter((t) => t.group === 'shapes').map((t) => (
            <button
              key={t.kind}
              type="button"
              onClick={() => spawnTool(t)}
              className="rounded-md border border-slate-200 bg-white px-2 py-1.5 text-center text-[11px] font-medium text-slate-700 hover:border-teal-500 hover:bg-teal-50/50"
            >
              + {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tool Palette: Text & Dots */}
      <div>
        <p className="text-xs font-semibold text-slate-800 mb-1.5">3. ข้อความเส้นประ &amp; วงกลมจิ้มสี</p>
        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
          {TOOL_BUTTONS.filter((t) => t.group === 'extras').map((t) => (
            <button
              key={t.kind}
              type="button"
              onClick={() => spawnTool(t)}
              className="rounded-md border border-slate-200 bg-white px-2 py-1.5 text-center text-[11px] font-medium text-slate-700 hover:border-teal-500 hover:bg-teal-50/50"
            >
              + {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tool Palette: 80 Copyright-Free Cartoon Cliparts */}
      <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-slate-800">4. แทรกตัวการ์ตูน (80 ตัว)</p>
          <div className="flex rounded bg-white p-0.5 border border-slate-200">
            <button
              type="button"
              onClick={() => setClipMode('bw')}
              className={`rounded px-2 py-0.5 text-[10px] font-medium ${
                clipMode === 'bw' ? 'bg-slate-900 text-white' : 'text-slate-600'
              }`}
            >
              ขาว-ดำ
            </button>
            <button
              type="button"
              onClick={() => setClipMode('color')}
              className={`rounded px-2 py-0.5 text-[10px] font-medium ${
                clipMode === 'color' ? 'bg-teal-700 text-white' : 'text-slate-600'
              }`}
            >
              สีพาสเทล
            </button>
          </div>
        </div>
        <select
          value={clipCat}
          onChange={(e) => setClipCat(e.target.value as 'ทั้งหมด' | ClipartCategory)}
          className="w-full rounded border border-slate-300 bg-white px-2 py-1 text-[11px] text-slate-900"
        >
          <option value="ทั้งหมด">ทุกหมวดหมู่ ({CLIPART_LIBRARY.length} ตัว)</option>
          {CLIPART_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <div className="grid max-h-40 grid-cols-4 gap-1.5 overflow-y-auto pr-1">
          {CLIPART_LIBRARY.filter((c) => clipCat === 'ทั้งหมด' || c.category === clipCat).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => spawnClipart(c.id)}
              title={`แทรก ${c.nameTh}`}
              className="flex flex-col items-center rounded border border-slate-200 bg-white p-1 hover:border-teal-500 hover:bg-teal-50"
            >
              <ClipartSvg id={c.id} mode={clipMode} className="h-7 w-7" />
              <span className="mt-0.5 text-[9px] text-slate-700 truncate w-full text-center">{c.nameTh}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Clear / Reset Canvas */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onChangeConfig({ elements: createStarterFreeformElements() })}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          วางแม่แบบตัวอย่าง
        </button>
        <button
          type="button"
          onClick={() => onChangeConfig({ elements: [] })}
          className="rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50"
        >
          ล้างหน้ากระดาษเปล่า
        </button>
      </div>
    </div>
  );
}
