import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Download,
  Eye,
  FileText,
  Layers,
  Loader2,
  Plus,
  Presentation,
  RefreshCw,
  Shuffle,
  Trash2,
  Wand2,
  X,
} from 'lucide-react';
import { exportPagesToPdf } from '../utils/pdfExport';
import PdfPreviewModal, { type PreviewPageItem } from './PdfPreviewModal';
import ViewPreviewHelperModal from './ViewPreviewHelperModal';
import TptListingCopyModal from './TptListingCopyModal';
import {
  buildListingTitle,
  generateThemedPacket,
  PACKET_SKILL_CATEGORIES,
  PACKET_THEMES,
  PAGE_COUNT_PRICING_GUIDE,
  type PacketDifficultyMode,
  type PacketPageSnapshot,
  type PacketSkillFocus,
  type PacketThemeId,
} from '../utils/packetGenerator';
import type { StudioTemplateId } from '../data/playbookData';
import {
  CLIPART_CATEGORIES,
  CLIPART_LIBRARY,
  ClipartSvg,
  type ClipartCategory,
  type ClipartMode,
} from '../data/clipartLibrary';
import FineMotorPreview, {
  CUTTING_STYLE_LABELS,
  DOT_STYLE_LABELS,
  type FineMotorMode,
  type StrokeThickness,
  type TracingStyle,
} from './FineMotorPreview';
import {
  CoverPagePreview,
  PreschoolActivityPreview,
  type CoverAccentTheme,
  type CoverLayoutStyle,
  type CoverTopicCategory,
  type MiniPreviewType,
} from './PreschoolExtrasPreview';
import {
  createStarterFreeformElements,
  FreeformSheetRenderer,
  FreeformToolboxControls,
  type CanvasElement,
  type FreeformPageConfig,
} from './FreeformCanvas';
import ColorByNumberPreview, {
  COLOR_BY_NUMBER_SCENES,
  type ColorByNumberMode,
  type ColorByNumberSceneId,
} from './ColorByNumberPreview';
import AlphabetPreview, {
  ALPHABET_ENTRIES,
  type AlphabetLayoutMode,
} from './AlphabetPreview';
import PaperFoldingPreview, {
  FOLDING_TEMPLATES,
  type PaperFoldingTemplateId,
} from './PaperFoldingPreview';

interface ProductStudioViewProps {
  activeTemplate: StudioTemplateId;
  onChangeTemplate: (template: StudioTemplateId) => void;
  incomingClipartId?: string | null;
  onClearIncomingClipart?: () => void;
}

type PaperSize = 'letter' | 'a4';
type MathOp = 'addition' | 'subtraction' | 'multiplication' | 'mixed';
type MathDigits = 1 | 2 | 3;
type PlannerMode = 'daily' | 'weekly';
type BudgetMode = 'savings' | 'ledger';
type ThemeColor = 'slate' | 'sage' | 'navy' | 'taupe';

interface MathProblem {
  id: number;
  a: number;
  b: number;
  op: '+' | '-' | '×';
  answer: number;
}

interface CoverThemePreset {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  ageLabel: string;
  ribbonText: string;
  layout: CoverLayoutStyle;
  accent: CoverAccentTheme;
  clipartMode: ClipartMode;
  featuredIds: string[];
  whatsInside: string[];
  miniPreviews: MiniPreviewType[];
  topicCategory: CoverTopicCategory;
}

const COVER_THEME_PRESETS: CoverThemePreset[] = [
  {
    id: 'finemotor-tracing',
    label: 'ลากเส้นกล้ามเนื้อมัดเล็ก',
    title: 'Pre-Writing Line Tracing Practice Packet',
    subtitle: 'Straight, Curved, Wave, Zig-Zag & Loop Tracing Paths for Beginners',
    ageLabel: 'Ages 2–5 · PreK - K',
    ribbonText: 'LINE TRACING ONLY',
    layout: 'playful',
    accent: 'teal',
    clipartMode: 'color',
    featuredIds: ['bee', 'flower', 'rocket', 'star'],
    whatsInside: [
      'Straight & Step Tracing Paths',
      'Curved & Ocean Wave Lines',
      'Zig-Zag & Mountain Trails',
      'Continuous Loop Pencil Control',
    ],
    miniPreviews: ['tracing', 'tracing', 'freeform'],
    topicCategory: 'tracing',
  },
  {
    id: 'scissor-cut',
    label: 'ฝึกตัดกรรไกรเด็กเล็ก',
    title: 'Scissor Skills & Cutting Practice Workbook',
    subtitle: 'Straight, Zigzag, and Curved Cutting Lines with Cut-Out Shapes for Beginners',
    ageLabel: 'Ages 3–5 · Preschool',
    ribbonText: 'SCISSOR SKILLS ONLY',
    layout: 'showcase',
    accent: 'coral',
    clipartMode: 'color',
    featuredIds: ['scissors', 'star', 'flower', 'butterfly'],
    whatsInside: [
      'Straight, Wave & Zigzag Strips',
      'Hearts & Stars Cut-Out Practice',
      'Big Basic Shapes (Circle, Triangle, Square)',
      'Cute Cloud, Crown, House & Flower Cut-Outs',
    ],
    miniPreviews: ['cutting', 'cutting', 'shapes'],
    topicCategory: 'cutting',
  },
  {
    id: 'paper-folding',
    label: 'พับกระดาษตามเส้น',
    title: 'Fold Along the Line Activity Pack',
    subtitle: 'Heart, Butterfly, Accordion, Gate Fold & Cut-and-Fold Paper Crafts for Kids',
    ageLabel: 'Ages 4–7 · PreK - Grade 1',
    ribbonText: 'PAPER FOLDING ONLY',
    layout: 'showcase',
    accent: 'teal',
    clipartMode: 'color',
    featuredIds: ['scissors', 'star', 'butterfly', 'flower'],
    whatsInside: [
      'Dashed Line Fold & Solid Cut Guides',
      'Half-Heart & Butterfly Symmetry Folds',
      'Accordion Strip & Gate Fold Surprise Card',
      'Corner Bookmark, Mini Book & Pocket Envelope',
    ],
    miniPreviews: ['folding', 'folding', 'folding'],
    topicCategory: 'folding',
  },
  {
    id: 'shapes-geometry',
    label: 'รูปทรง & คัดลายมือ',
    title: '2D Shapes Tracing & Geometry Workbook',
    subtitle: 'Trace Dashed Geometric Shapes and Single-Stroke Shape Names on 3-Line Guides',
    ageLabel: 'Ages 3–6 · PreK - K',
    ribbonText: 'SHAPES TRACING ONLY',
    layout: 'storybook',
    accent: 'sage',
    clipartMode: 'color',
    featuredIds: ['star', 'pencil', 'ruler', 'sun'],
    whatsInside: [
      'Circle, Square, Triangle & Star',
      'Diamond, Heart, Oval & Hexagon',
      'Single-Stroke Dashed Shape Words',
      '3-Line Handwriting Guides',
    ],
    miniPreviews: ['shapes', 'shapes', 'handwriting'],
    topicCategory: 'shapes',
  },
  {
    id: 'alphabet-a-to-z',
    label: 'คัด A–Z ตัวใหญ่-เล็ก + รูป',
    title: 'Alphabet A–Z Tracing & Coloring Workbook',
    subtitle: 'Uppercase & Lowercase Letter Tracing A–Z with Matching Picture & Word',
    ageLabel: 'Ages 3–6 · PreK - K',
    ribbonText: 'ALPHABET A–Z ONLY',
    layout: 'showcase',
    accent: 'sunshine',
    clipartMode: 'color',
    featuredIds: ['ant', 'bear', 'cat', 'zebra'],
    whatsInside: [
      'Uppercase & Lowercase A–Z Letters',
      'Illustrated Word on Every Page (A ant)',
      '3-Line Single-Stroke Tracing Guides',
      'Find & Circle Letter Recognition Hunt',
    ],
    miniPreviews: ['alphabet', 'alphabet', 'alphabet'],
    topicCategory: 'alphabet',
  },
  {
    id: 'color-by-number',
    label: 'ระบายสีตามตัวเลข (EN)',
    title: 'Color by Number Practice Workbook',
    subtitle: 'Fun English Color-by-Number Scenes with Colorable Words & Pencil Legend',
    ageLabel: 'Ages 3–6 · PreK - K',
    ribbonText: 'COLOR BY NUMBER ONLY',
    layout: 'showcase',
    accent: 'berry',
    clipartMode: 'color',
    featuredIds: ['crayon', 'rocket', 'cupcake', 'rainbow'],
    whatsInside: [
      'Numbers 1–7 Color Key Legend',
      'Colorable English Vocabulary Word',
      'Animals, Space, Food & Vehicles',
      'Kid-Friendly Bold Line Art',
    ],
    miniPreviews: ['colorbynumber', 'colorbynumber', 'colorbynumber'],
    topicCategory: 'colorbynumber',
  },
  {
    id: 'math-fluency',
    label: 'คณิตศาสตร์ (+ / − / ×)',
    title: 'Math Fluency & Practice Workbook',
    subtitle: 'Addition, Subtraction & Multiplication Drills with Clean Kid-Friendly Layout',
    ageLabel: 'Grades 1–3 · Ages 6–9',
    ribbonText: 'MATH PRACTICE ONLY',
    layout: 'showcase',
    accent: 'teal',
    clipartMode: 'bw',
    featuredIds: ['pencil', 'ruler', 'book', 'star'],
    whatsInside: [
      'Addition & Subtraction Drills',
      '1-Digit & 2-Digit Vertical Math',
      'Beginner Multiplication Practice',
      'Clean Layout with Cute Accents',
    ],
    miniPreviews: ['math', 'math', 'math'],
    topicCategory: 'math',
  },
  {
    id: 'animals-counting',
    label: 'นับเลข & จับคู่ภาพ',
    title: 'Count & Color Numbers Workbook',
    subtitle: 'Count the Cute Pictures and Color the Matching Hollow Bubble Number',
    ageLabel: 'Ages 2–5 · Toddler & PreK',
    ribbonText: 'COUNT & COLOR ONLY',
    layout: 'showcase',
    accent: 'sunshine',
    clipartMode: 'color',
    featuredIds: ['apple', 'bee', 'bunny', 'star'],
    whatsInside: [
      'Count Pictures & Color Numbers',
      'Large Hollow Bubble Numerals',
      'Early Number Sense Practice',
      'Ink-Friendly Kid-Safe Layout',
    ],
    miniPreviews: ['counting', 'counting', 'matching'],
    topicCategory: 'counting',
  },
  {
    id: 'color-me-bw',
    label: 'ขาวดำให้เด็กระบายสีปกเอง',
    title: 'My Preschool Activity & Coloring Book',
    subtitle: 'Printable Ink-Saver Worksheets Ready to Trace, Color, and Practice',
    ageLabel: 'Ages 3–5 · PreK',
    ribbonText: 'COLOR-ME EDITION',
    layout: 'coloring',
    accent: 'bw',
    clipartMode: 'bw',
    featuredIds: ['dino', 'castle', 'rocket', 'rainbow'],
    whatsInside: [
      'Colorable Cover Page Included',
      'Kid-Friendly Bold Line Art',
      'Clear Practice Instructions',
      '100% Ink-Saver Black & White',
    ],
    miniPreviews: ['tracing', 'cutting', 'shapes'],
    topicCategory: 'mixed',
  },
];

const WORD_PRESETS: Record<string, { title: string; words: string[] }> = {
  animals: {
    title: 'Animals Word Search',
    words: ['LION', 'TIGER', 'ZEBRA', 'PANDA', 'KOALA', 'EAGLE', 'WHALE', 'SHARK', 'RABBIT', 'MONKEY'],
  },
  classroom: {
    title: 'Classroom Objects Word Search',
    words: ['PENCIL', 'ERASER', 'RULER', 'BOOK', 'DESK', 'CHAIR', 'MARKER', 'PAPER', 'GLOBE', 'FOLDER'],
  },
  fruits: {
    title: 'Fresh Fruits Word Search',
    words: ['APPLE', 'MANGO', 'BANANA', 'ORANGE', 'GRAPE', 'MELON', 'PEACH', 'CHERRY', 'LEMON', 'KIWI'],
  },
  sightwords: {
    title: 'Sight Words Practice Search',
    words: ['BECAUSE', 'BEFORE', 'FRIEND', 'SCHOOL', 'ALWAYS', 'AROUND', 'LITTLE', 'MOTHER', 'PEOPLE', 'SHOULD'],
  },
};

const THEME_STYLES: Record<ThemeColor, { label: string; border: string; headerBg: string; accentText: string; boxBg: string }> = {
  slate: {
    label: 'ขาว-ดำ มินิมอล (ประหยัดหมึก)',
    border: 'border-slate-800',
    headerBg: 'bg-slate-900 text-white',
    accentText: 'text-slate-900',
    boxBg: 'bg-slate-100',
  },
  sage: {
    label: 'เขียว Sage (ขายดีบน Etsy)',
    border: 'border-emerald-800',
    headerBg: 'bg-emerald-800 text-white',
    accentText: 'text-emerald-900',
    boxBg: 'bg-emerald-50',
  },
  navy: {
    label: 'น้ำเงิน Navy Ink',
    border: 'border-blue-950',
    headerBg: 'bg-blue-950 text-white',
    accentText: 'text-blue-950',
    boxBg: 'bg-slate-100',
  },
  taupe: {
    label: 'น้ำตาลอุ่น Neutral',
    border: 'border-stone-700',
    headerBg: 'bg-stone-800 text-white',
    accentText: 'text-stone-800',
    boxBg: 'bg-stone-100',
  },
};

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateMathProblems(op: MathOp, digits: MathDigits, count: number): MathProblem[] {
  const min = digits === 1 ? 1 : digits === 2 ? 10 : 100;
  const max = digits === 1 ? 9 : digits === 2 ? 99 : 999;

  const problems: MathProblem[] = [];
  for (let i = 0; i < count; i++) {
    let actualOp: '+' | '-' | '×' = '+';
    if (op === 'addition') actualOp = '+';
    else if (op === 'subtraction') actualOp = '-';
    else if (op === 'multiplication') actualOp = '×';
    else actualOp = i % 2 === 0 ? '+' : '-';

    let a = randomInt(min, max);
    let b = randomInt(min, max);

    if (actualOp === '×' && digits === 3) b = randomInt(2, 12);
    else if (actualOp === '×' && digits === 2) b = randomInt(2, 19);

    if (actualOp === '-' && b > a) [a, b] = [b, a];

    const answer = actualOp === '+' ? a + b : actualOp === '-' ? a - b : a * b;
    problems.push({ id: i + 1, a, b, op: actualOp, answer });
  }
  return problems;
}

interface WordSearchData {
  grid: string[][];
  placedWords: string[];
  answerCells: Set<string>;
}

function generateWordSearch(wordsInput: string[], size: number, seed: number): WordSearchData {
  void seed;
  const cleanWords = Array.from(
    new Set(
      wordsInput
        .map((w) => w.trim().toUpperCase().replace(/[^A-Z]/g, ''))
        .filter((w) => w.length >= 3 && w.length <= size)
    )
  ).slice(0, 12);

  const grid: string[][] = Array.from({ length: size }, () => Array(size).fill(''));
  const answerCells = new Set<string>();
  const placedWords: string[] = [];

  const directions: [number, number][] = [
    [0, 1],
    [1, 0],
    [1, 1],
  ];

  for (const word of cleanWords) {
    for (let attempt = 0; attempt < 120; attempt++) {
      const [dr, dc] = directions[Math.floor(Math.random() * directions.length)];
      const maxR = dr === 0 ? size - 1 : size - word.length;
      const maxC = dc === 0 ? size - 1 : size - word.length;
      if (maxR < 0 || maxC < 0) continue;

      const startR = Math.floor(Math.random() * (maxR + 1));
      const startC = Math.floor(Math.random() * (maxC + 1));

      let fits = true;
      for (let i = 0; i < word.length; i++) {
        const r = startR + dr * i;
        const c = startC + dc * i;
        const existing = grid[r][c];
        if (existing !== '' && existing !== word[i]) {
          fits = false;
          break;
        }
      }

      if (fits) {
        for (let i = 0; i < word.length; i++) {
          const r = startR + dr * i;
          const c = startC + dc * i;
          grid[r][c] = word[i];
          answerCells.add(`${r}-${c}`);
        }
        placedWords.push(word);
        break;
      }
    }
  }

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === '') {
        grid[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
      }
    }
  }

  return { grid, placedWords, answerCells };
}

export default function ProductStudioView({
  activeTemplate,
  onChangeTemplate,
  incomingClipartId,
  onClearIncomingClipart,
}: ProductStudioViewProps) {
  // Common export settings
  const [paperSize, setPaperSize] = useState<PaperSize>('letter');
  const [shopName, setShopName] = useState('BrightLeaf Printables');
  const [includeTouPage, setIncludeTouPage] = useState(true);
  const [previewScope, setPreviewScope] = useState<'current' | 'packet'>('current');
  const [packetPages, setPacketPages] = useState<PacketPageSnapshot[]>([]);

  // Smart Themed Auto-Generator state
  const [showAutoGenerator, setShowAutoGenerator] = useState(false);
  const [autoSkillFocus, setAutoSkillFocus] = useState<PacketSkillFocus>('finemotor_all');
  const [autoThemeId, setAutoThemeId] = useState<PacketThemeId>('ocean');
  const [autoPageCount, setAutoPageCount] = useState<number>(15);
  const [autoColorMode, setAutoColorMode] = useState<ClipartMode>('bw');
  const [autoDifficulty, setAutoDifficulty] = useState<PacketDifficultyMode>('progressive');
  const [autoIncludeCover, setAutoIncludeCover] = useState(true);
  const [autoSeed, setAutoSeed] = useState(0);
  const [copiedListing, setCopiedListing] = useState(false);

  // Preview modal & direct PDF export state
  const printAreaRef = useRef<HTMLDivElement>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isViewPreviewHelperOpen, setIsViewPreviewHelperOpen] = useState(false);
  const [isTptCopyOpen, setIsTptCopyOpen] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [exportProgress, setExportProgress] = useState<{ current: number; total: number } | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [printBlockedHint, setPrintBlockedHint] = useState(false);

  // Fine Motor Preschool state
  const [fmMode, setFmMode] = useState<FineMotorMode>('tracing');
  const [fmTracingStyle, setFmTracingStyle] = useState<TracingStyle>('mixed');
  const [fmThickness, setFmThickness] = useState<StrokeThickness>('toddler');
  const [fmTitle, setFmTitle] = useState('Pre-Writing Line Tracing Practice');
  const [fmSubtitle, setFmSubtitle] = useState('Help the character reach its friend by tracing the dashed lines!');
  const [fmSeed, setFmSeed] = useState(0);
  const [fmStartClipart, setFmStartClipart] = useState('bee');
  const [fmEndClipart, setFmEndClipart] = useState('flower');
  const [fmClipartMode, setFmClipartMode] = useState<ClipartMode>('bw');
  const [fmShowClipart, setFmShowClipart] = useState(true);
  const [pickerCategory, setPickerCategory] = useState<'ทั้งหมด' | ClipartCategory>('ทั้งหมด');

  useEffect(() => {
    if (incomingClipartId) {
      setFmStartClipart(incomingClipartId);
      setFmShowClipart(true);
      onChangeTemplate('finemotor');
      onClearIncomingClipart?.();
    }
  }, [incomingClipartId, onChangeTemplate, onClearIncomingClipart]);

  // Preschool Matching & Counting state
  const [actType, setActType] = useState<'matching' | 'counting'>('matching');
  const [actTitle, setActTitle] = useState('Match the Cute Animals!');
  const [actSubtitle, setActSubtitle] = useState('Draw a line from each picture on the left to its match on the right.');
  const [actClipartMode, setActClipartMode] = useState<ClipartMode>('bw');
  const [actCliparts, setActCliparts] = useState<string[]>(['bee', 'bunny', 'bear', 'frog']);
  const [actSeed, setActSeed] = useState(1);

  // Paper Folding Along Lines state
  const [foldTemplateId, setFoldTemplateId] = useState<PaperFoldingTemplateId>('half-heart');
  const [foldTitle, setFoldTitle] = useState(FOLDING_TEMPLATES[0].titleEn);
  const [foldSubtitle, setFoldSubtitle] = useState(FOLDING_TEMPLATES[0].subtitleEn);
  const [foldClipartId, setFoldClipartId] = useState('star');
  const [foldClipartMode, setFoldClipartMode] = useState<ClipartMode>('bw');
  const [foldShowCutGuides, setFoldShowCutGuides] = useState(true);
  const [foldShowStepNumbers, setFoldShowStepNumbers] = useState(true);

  // Keep Auto-Generator skill category synced with the currently selected tab & mode
  useEffect(() => {
    if (activeTemplate === 'math') {
      setAutoSkillFocus('math_only');
    } else if (activeTemplate === 'alphabet') {
      setAutoSkillFocus('alphabet_only');
    } else if (activeTemplate === 'colorbynumber') {
      setAutoSkillFocus('colorbynumber_only');
    } else if (activeTemplate === 'folding') {
      setAutoSkillFocus('folding_only');
    } else if (activeTemplate === 'matching') {
      setAutoSkillFocus(actType === 'counting' ? 'counting_only' : 'matching_only');
    } else if (activeTemplate === 'freeform') {
      setAutoSkillFocus('handwriting_only');
    } else if (activeTemplate === 'finemotor') {
      setAutoSkillFocus(
        fmMode === 'cutting'
          ? 'cutting_only'
          : fmMode === 'shapes'
          ? 'shapes_only'
          : fmMode === 'tracing'
          ? 'tracing_only'
          : 'finemotor_all'
      );
    }
  }, [activeTemplate, fmMode, actType]);

  // Alphabet A-Z (Uppercase + Lowercase + Word & Picture) state
  const [alphaLetter, setAlphaLetter] = useState<string>('A');
  const [alphaLayoutMode, setAlphaLayoutMode] = useState<AlphabetLayoutMode>('single');
  const [alphaClipartMode, setAlphaClipartMode] = useState<ClipartMode>('bw');
  const [alphaTitle, setAlphaTitle] = useState<string>('');
  const [alphaSubtitle, setAlphaSubtitle] = useState<string>(
    'Trace the uppercase and lowercase letters, trace the word, and color the picture!'
  );

  // Color by Number (English) state + Non-Repeating Random Pool
  const [cbnSceneId, setCbnSceneId] = useState<ColorByNumberSceneId>('caterpillar');
  const [cbnTitle, setCbnTitle] = useState('Color by Number: Happy Worm');
  const [cbnDirections, setCbnDirections] = useState('Directions: Color the picture by number using the color key below.');
  const [cbnMode, setCbnMode] = useState<ColorByNumberMode>('numbers');
  const [cbnIncludeKey, setCbnIncludeKey] = useState(false);
  const [cbnRandomAlsoMode, setCbnRandomAlsoMode] = useState(false);
  const [cbnRemainingPool, setCbnRemainingPool] = useState<ColorByNumberSceneId[]>(() =>
    COLOR_BY_NUMBER_SCENES.filter((s) => s.id !== 'caterpillar').map((s) => s.id)
  );

  const handleRandomizeCbnScene = () => {
    const activePool =
      cbnRemainingPool.length > 0
        ? cbnRemainingPool
        : COLOR_BY_NUMBER_SCENES.filter((s) => s.id !== cbnSceneId).map((s) => s.id);
    const pickedIdx = Math.floor(Math.random() * activePool.length);
    const nextSceneId = activePool[pickedIdx];
    const nextRemaining = activePool.filter((id) => id !== nextSceneId);
    const meta = COLOR_BY_NUMBER_SCENES.find((s) => s.id === nextSceneId) ?? COLOR_BY_NUMBER_SCENES[0];
    const nextMode: ColorByNumberMode = cbnRandomAlsoMode
      ? Math.random() < 0.5
        ? 'numbers'
        : 'addition'
      : cbnMode;

    setCbnSceneId(nextSceneId);
    setCbnRemainingPool(nextRemaining);
    if (cbnRandomAlsoMode) {
      setCbnMode(nextMode);
      setCbnDirections(
        nextMode === 'addition'
          ? 'Directions: Add the numbers and color each space using the color key below.'
          : 'Directions: Color the picture by number using the color key below.'
      );
    }
    setCbnTitle(
      nextMode === 'addition'
        ? meta.titleEn.replace('Color by Number:', 'Color by Sum:')
        : meta.titleEn
    );
    setPreviewScope('current');
  };

  const handleGenerateRandomCbnBatch = (activityPagesCount: number) => {
    const freshSeed = Math.floor(Math.random() * 900000) + 1000;
    const generated = generateThemedPacket({
      skillFocus: 'colorbynumber_only',
      themeId: autoThemeId,
      totalPages: activityPagesCount,
      includeCover: false,
      clipartMode: 'bw',
      difficulty: 'progressive',
      variationSeed: freshSeed,
      includeTouNoticeOnCover: includeTouPage,
    });

    const expanded: PacketPageSnapshot[] = [];
    for (const page of generated) {
      expanded.push(page);
      if (cbnIncludeKey && page.kind === 'colorbynumber') {
        expanded.push({
          ...page,
          id: `${page.id}-key`,
          label: `${page.label} (เฉลย)`,
          showFilledAnswer: true,
        });
      }
    }
    setPacketPages(expanded);
    setPreviewScope('packet');
  };

  const handleAddFullAlphabetPacket = () => {
    const baseTime = Date.now();
    const entriesToAdd =
      alphaLayoutMode === 'single'
        ? ALPHABET_ENTRIES
        : ALPHABET_ENTRIES.filter((_, idx) => idx % 2 === 0);

    const newPages: PacketPageSnapshot[] = entriesToAdd.map((entry, idx) => {
      const nextEntry = ALPHABET_ENTRIES[(idx * 2 + 1) % ALPHABET_ENTRIES.length];
      return {
        id: `alpha-${entry.letter}-${baseTime}-${idx}`,
        label:
          alphaLayoutMode === 'single'
            ? `คัด ${entry.letter}${entry.lower} · ${entry.word} (${entry.wordTh})`
            : `คัดคู่ ${entry.letter}${entry.lower} & ${nextEntry.letter}${nextEntry.lower}`,
        kind: 'alphabet',
        letter: entry.letter,
        layoutMode: alphaLayoutMode,
        subtitle: alphaSubtitle,
        clipartMode: alphaClipartMode,
      };
    });

    setPacketPages((prev) => [...prev, ...newPages]);
    setPreviewScope('packet');
  };

  const handleAddAllFoldingPacket = () => {
    const baseTime = Date.now();
    const newPages: PacketPageSnapshot[] = FOLDING_TEMPLATES.map((tpl, idx) => ({
      id: `fold-${tpl.id}-${baseTime}-${idx}`,
      label: `พับกระดาษ · ${tpl.labelTh.replace(/^\d+\.\s*/, '')}`,
      kind: 'folding',
      templateId: tpl.id,
      title: tpl.titleEn,
      subtitle: tpl.subtitleEn,
      clipartId: foldClipartId,
      clipartMode: foldClipartMode,
      showCutGuides: foldShowCutGuides,
      showStepNumbers: foldShowStepNumbers,
    }));

    setPacketPages((prev) => [...prev, ...newPages]);
    setPreviewScope('packet');
  };

  // Cover Page state
  const [coverTitle, setCoverTitle] = useState('Fine Motor Skills & Preschool Practice Packet');
  const [coverSubtitle, setCoverSubtitle] = useState('Pre-Writing Line Tracing, Scissor Cutting & Pencil Control Worksheets');
  const [coverAgeLabel, setCoverAgeLabel] = useState('Ages 2–5 · PreK - K');
  const [coverPageCount, setCoverPageCount] = useState('20 Printable Pages');
  const [coverFeatured, setCoverFeatured] = useState<string[]>(['bee', 'flower', 'rocket', 'star']);
  const [coverAccent, setCoverAccent] = useState<CoverAccentTheme>('teal');
  const [coverLayout, setCoverLayout] = useState<CoverLayoutStyle>('showcase');
  const [coverRibbon, setCoverRibbon] = useState('NO PREP · PRINT & GO');
  const [coverWhatsInsideText, setCoverWhatsInsideText] = useState(
    'Pre-Writing Line Tracing Paths\nScissor Cutting Skills Practice\nLoops & Step Pencil Control\nCotton Swab & Dot Marker Activities'
  );
  const [coverShowBelongsTo, setCoverShowBelongsTo] = useState(true);
  const [coverClipartMode, setCoverClipartMode] = useState<ClipartMode>('color');
  const [coverMiniPreviews, setCoverMiniPreviews] = useState<MiniPreviewType[]>(['tracing', 'cutting', 'dots']);
  const [coverTopicCategory, setCoverTopicCategory] = useState<CoverTopicCategory | undefined>('finemotor');

  // Freeform Canvas state
  const [freeformConfig, setFreeformConfig] = useState<FreeformPageConfig>({
    title: 'Shapes, Lines & Handwriting Practice',
    subtitle: 'Trace the dashed lines, shapes, and letters carefully!',
    showHeader: true,
    showGrid: true,
    elements: createStarterFreeformElements(),
  });
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);

  const selectedElement =
    freeformConfig.elements.find((el) => el.id === selectedElementId) ?? null;

  const handleAddFreeformElement = (el: Omit<CanvasElement, 'id'>) => {
    const id = `el-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    setFreeformConfig((prev) => ({
      ...prev,
      elements: [...prev.elements, { ...el, id }],
    }));
    setSelectedElementId(id);
  };

  const handleUpdateFreeformElement = (id: string, patch: Partial<CanvasElement>) => {
    setFreeformConfig((prev) => ({
      ...prev,
      elements: prev.elements.map((el) => (el.id === id ? { ...el, ...patch } : el)),
    }));
  };

  const handleDuplicateFreeformElement = (el: CanvasElement) => {
    const id = `el-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    setFreeformConfig((prev) => ({
      ...prev,
      elements: [...prev.elements, { ...el, id, x: Math.min(600, el.x + 20), y: Math.min(800, el.y + 20) }],
    }));
    setSelectedElementId(id);
  };

  const handleDeleteFreeformElement = (id: string) => {
    setFreeformConfig((prev) => ({
      ...prev,
      elements: prev.elements.filter((el) => el.id !== id),
    }));
    if (selectedElementId === id) setSelectedElementId(null);
  };

  // Math state
  const [mathTitle, setMathTitle] = useState('2-Digit Addition & Subtraction Practice');
  const [mathSubtitle, setMathSubtitle] = useState('Solve each problem carefully. Show your work.');
  const [mathOp, setMathOp] = useState<MathOp>('mixed');
  const [mathDigits, setMathDigits] = useState<MathDigits>(2);
  const [mathCount, setMathCount] = useState<12 | 20 | 24>(20);
  const [mathIncludeKey, setMathIncludeKey] = useState(true);
  const [mathShowDecor, setMathShowDecor] = useState(true);
  const [mathSeed, setMathSeed] = useState(1);

  const mathDecorPair = useMemo<[string, string]>(() => {
    const pairs: [string, string][] = [
      ['pencil', 'star'],
      ['ruler', 'apple'],
      ['book', 'sun'],
      ['crayon', 'star'],
    ];
    return pairs[Math.abs(mathSeed - 1) % pairs.length];
  }, [mathSeed]);

  const mathProblems = useMemo(() => {
    void mathSeed;
    return generateMathProblems(mathOp, mathDigits, mathCount);
  }, [mathOp, mathDigits, mathCount, mathSeed]);

  // Word Search state
  const [wsTitle, setWsTitle] = useState(WORD_PRESETS.animals.title);
  const [wsWordsText, setWsWordsText] = useState(WORD_PRESETS.animals.words.join('\n'));
  const [wsSize, setWsSize] = useState<10 | 12>(12);
  const [wsIncludeKey, setWsIncludeKey] = useState(true);
  const [wsSeed, setWsSeed] = useState(1);

  const wordSearchData = useMemo(() => {
    const words = wsWordsText.split(/[\n,]+/);
    return generateWordSearch(words, wsSize, wsSeed);
  }, [wsWordsText, wsSize, wsSeed]);

  // Planner state
  const [plannerMode, setPlannerMode] = useState<PlannerMode>('daily');
  const [plannerTitle, setPlannerTitle] = useState('DAILY FOCUS PLANNER');
  const [plannerTheme, setPlannerTheme] = useState<ThemeColor>('sage');

  // Budget state
  const [budgetMode, setBudgetMode] = useState<BudgetMode>('savings');
  const [budgetTitle, setBudgetTitle] = useState('$1,000 SAVINGS CHALLENGE');
  const [budgetCurrency, setBudgetCurrency] = useState('$');
  const [budgetTarget, setBudgetTarget] = useState(1000);
  const [budgetBoxCount, setBudgetBoxCount] = useState<25 | 50>(25);
  const [budgetTheme, setBudgetTheme] = useState<ThemeColor>('slate');

  const canAddToPacket =
    activeTemplate === 'finemotor' ||
    activeTemplate === 'folding' ||
    activeTemplate === 'alphabet' ||
    activeTemplate === 'freeform' ||
    activeTemplate === 'matching' ||
    activeTemplate === 'colorbynumber' ||
    activeTemplate === 'math' ||
    activeTemplate === 'cover';

  const handleAddCurrentPageToPacket = () => {
    const uid = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    if (activeTemplate === 'alphabet') {
      const entry = ALPHABET_ENTRIES.find((e) => e.letter === alphaLetter) ?? ALPHABET_ENTRIES[0];
      setPacketPages((prev) => [
        ...prev,
        {
          id: uid,
          label: `คัด ${entry.letter}${entry.lower} · ${entry.word} (${entry.wordTh})`,
          kind: 'alphabet',
          letter: entry.letter,
          layoutMode: alphaLayoutMode,
          title: alphaTitle || undefined,
          subtitle: alphaSubtitle || undefined,
          clipartMode: alphaClipartMode,
        },
      ]);
    } else if (activeTemplate === 'finemotor') {
      const modeName =
        fmMode === 'tracing'
          ? 'ลากเส้น'
          : fmMode === 'cutting'
          ? 'ตัดกรรไกร'
          : fmMode === 'shapes'
          ? 'ลากเส้นรูปทรง'
          : 'จิ้มสีวงกลม';
      setPacketPages((prev) => [
        ...prev,
        {
          id: uid,
          label: `กล้ามเนื้อมัดเล็ก · ${modeName}`,
          kind: 'finemotor',
          fmMode,
          fmTracingStyle,
          fmThickness,
          fmTitle,
          fmSubtitle,
          fmSeed,
          startClipartId: fmStartClipart,
          endClipartId: fmEndClipart,
          clipartMode: fmClipartMode,
          showClipart: fmShowClipart,
        },
      ]);
    } else if (activeTemplate === 'folding') {
      const foldMeta = FOLDING_TEMPLATES.find((t) => t.id === foldTemplateId) ?? FOLDING_TEMPLATES[0];
      setPacketPages((prev) => [
        ...prev,
        {
          id: uid,
          label: `พับกระดาษ · ${foldMeta.labelTh.replace(/^\d+\.\s*/, '')}`,
          kind: 'folding',
          templateId: foldTemplateId,
          title: foldTitle,
          subtitle: foldSubtitle,
          clipartId: foldClipartId,
          clipartMode: foldClipartMode,
          showCutGuides: foldShowCutGuides,
          showStepNumbers: foldShowStepNumbers,
        },
      ]);
    } else if (activeTemplate === 'freeform') {
      setPacketPages((prev) => [
        ...prev,
        {
          id: uid,
          label: `ออกแบบอิสระ · ${freeformConfig.title.slice(0, 20)}`,
          kind: 'freeform',
          config: JSON.parse(JSON.stringify(freeformConfig)) as FreeformPageConfig,
        },
      ]);
    } else if (activeTemplate === 'matching') {
      setPacketPages((prev) => [
        ...prev,
        {
          id: uid,
          label: actType === 'matching' ? 'จับคู่ภาพการ์ตูน' : 'นับจำนวนและระบายสีเลข',
          kind: 'matching',
          activityType: actType,
          title: actTitle,
          subtitle: actSubtitle,
          clipartMode: actClipartMode,
          selectedCliparts: [...actCliparts],
          seed: actSeed,
        },
      ]);
    } else if (activeTemplate === 'colorbynumber') {
      const sceneMeta = COLOR_BY_NUMBER_SCENES.find((s) => s.id === cbnSceneId);
      setPacketPages((prev) => [
        ...prev,
        {
          id: uid,
          label: `ระบายสีตามตัวเลข · ${sceneMeta?.labelTh ?? cbnSceneId}`,
          kind: 'colorbynumber',
          sceneId: cbnSceneId,
          title: cbnTitle,
          directions: cbnDirections,
          mode: cbnMode,
        },
      ]);
    } else if (activeTemplate === 'math') {
      setPacketPages((prev) => [
        ...prev,
        {
          id: uid,
          label: `คณิตศาสตร์ · ${mathTitle.slice(0, 22)}`,
          kind: 'math',
          title: mathTitle,
          subtitle: mathSubtitle,
          problems: mathProblems.map((p) => ({ ...p })),
          count: mathCount,
          showDecorations: mathShowDecor,
          decorPair: mathDecorPair,
        },
      ]);
    } else if (activeTemplate === 'cover') {
      const whatsInside = coverWhatsInsideText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      setPacketPages((prev) => [
        ...prev,
        {
          id: uid,
          label: `หน้าปก · ${coverTitle.slice(0, 22)}`,
          kind: 'cover',
          title: coverTitle,
          subtitle: coverSubtitle,
          ageLabel: coverAgeLabel,
          pageCountLabel: coverPageCount,
          featuredIds: [...coverFeatured],
          accentTheme: coverAccent,
          layout: coverLayout,
          ribbonText: coverRibbon,
          whatsInside,
          showBelongsTo: coverShowBelongsTo,
          clipartMode: coverClipartMode,
          miniPreviewTypes: [...coverMiniPreviews],
          topicCategory: coverTopicCategory,
        },
      ]);
    }
  };

  const applyCoverPreset = (preset: CoverThemePreset) => {
    setCoverTitle(preset.title);
    setCoverSubtitle(preset.subtitle);
    setCoverAgeLabel(preset.ageLabel);
    setCoverRibbon(preset.ribbonText);
    setCoverLayout(preset.layout);
    setCoverAccent(preset.accent);
    setCoverClipartMode(preset.clipartMode);
    setCoverFeatured(preset.featuredIds);
    setCoverWhatsInsideText(preset.whatsInside.join('\n'));
    setCoverMiniPreviews(preset.miniPreviews);
    setCoverTopicCategory(preset.topicCategory);
  };

  const handleAutoMatchCoverFromPacket = () => {
    const contentPages = packetPages.filter((p) => p.kind !== 'cover');
    const collectedCliparts: string[] = [];
    const previewKinds: MiniPreviewType[] = [];
    const highlights = new Set<string>();
    const kindsSeen = new Set<string>();
    const fmModesSeen = new Set<string>();
    const actTypesSeen = new Set<string>();

    const pushClipart = (id?: string) => {
      if (id && !collectedCliparts.includes(id)) collectedCliparts.push(id);
    };
    const pushKind = (k: MiniPreviewType) => {
      if (!previewKinds.includes(k)) previewKinds.push(k);
    };

    if (contentPages.length > 0) {
      for (const page of contentPages) {
        kindsSeen.add(page.kind);
        if (page.kind === 'finemotor') {
          fmModesSeen.add(page.fmMode);
          if (page.showClipart) {
            pushClipart(page.startClipartId);
            pushClipart(page.endClipartId);
          }
          pushKind(page.fmMode);
          if (page.fmMode === 'tracing') highlights.add('Pre-Writing Line Tracing Paths');
          if (page.fmMode === 'cutting') highlights.add('Scissor Cutting Skills Practice');
          if (page.fmMode === 'shapes') highlights.add('Geometric Shapes Tracing');
          if (page.fmMode === 'dots') highlights.add('Cotton Swab & Dot Marker Activities');
        } else if (page.kind === 'matching') {
          actTypesSeen.add(page.activityType);
          page.selectedCliparts.forEach(pushClipart);
          pushKind(page.activityType);
          if (page.activityType === 'matching') highlights.add('Picture Matching Worksheets');
          if (page.activityType === 'counting') highlights.add('Counting & Number Recognition');
        } else if (page.kind === 'colorbynumber') {
          pushKind('colorbynumber');
          highlights.add('Numbers 1–7 Color Key Legend');
          highlights.add('Colorable English Words');
          highlights.add('Kid-Friendly Bold Line Art');
        } else if (page.kind === 'math') {
          pushKind('math');
          highlights.add('Addition & Subtraction Practice');
          highlights.add('Clean Kid-Friendly Layout');
          highlights.add('Show-Your-Work Spacing');
        } else if (page.kind === 'alphabet') {
          const entry = ALPHABET_ENTRIES.find((e) => e.letter === page.letter);
          if (entry) pushClipart(entry.clipartId);
          pushKind('alphabet');
          highlights.add('Uppercase & Lowercase A–Z Letters');
          highlights.add('Illustrated Word on Every Page (A ant)');
          highlights.add('3-Line Single-Stroke Tracing Guides');
        } else if (page.kind === 'folding') {
          pushClipart(page.clipartId);
          pushKind('folding');
          highlights.add('Dashed Fold Lines & Solid Cut Guides');
          highlights.add('Heart, Butterfly & Accordion Fold Crafts');
          highlights.add('Step-by-Step Fold Arrows for Kids');
        } else if (page.kind === 'freeform') {
          page.config.elements.forEach((el) => {
            if (el.kind === 'clipart') pushClipart(el.clipartId);
          });
          pushKind('handwriting');
          highlights.add('Custom Shapes, Lines & Handwriting');
        }
      }

      const pageTotal = contentPages.length;
      setCoverPageCount(`${pageTotal} Activity ${pageTotal === 1 ? 'Page' : 'Pages'}${includeTouPage ? ' + TOU' : ''}`);
    } else {
      // Fall back strictly to the currently selected worksheet category (not mixed!)
      if (activeTemplate === 'math') {
        kindsSeen.add('math');
        pushKind('math');
        highlights.add('Addition & Subtraction Practice');
        highlights.add('Fluency Vertical Equations');
        highlights.add('Clean Kid-Friendly Layout');
      } else if (activeTemplate === 'colorbynumber') {
        kindsSeen.add('colorbynumber');
        pushKind('colorbynumber');
        highlights.add('Numbers 1–7 Color Key Legend');
        highlights.add('Colorable English Words');
      } else if (activeTemplate === 'matching') {
        kindsSeen.add('matching');
        actTypesSeen.add(actType);
        actCliparts.forEach(pushClipart);
        pushKind(actType);
        highlights.add(actType === 'counting' ? 'Counting & Number Recognition' : 'Picture Matching Worksheets');
      } else if (activeTemplate === 'alphabet') {
        kindsSeen.add('alphabet');
        const entry = ALPHABET_ENTRIES.find((e) => e.letter === alphaLetter);
        if (entry) pushClipart(entry.clipartId);
        pushKind('alphabet');
        highlights.add('Uppercase & Lowercase A–Z Letters');
        highlights.add('Illustrated Word on Every Page (A ant)');
      } else if (activeTemplate === 'folding') {
        kindsSeen.add('folding');
        pushClipart(foldClipartId);
        pushKind('folding');
        highlights.add('Dashed Fold Lines & Solid Cut Guides');
        highlights.add('Step-by-Step Fold Arrows for Kids');
      } else if (activeTemplate === 'freeform') {
        kindsSeen.add('freeform');
        freeformConfig.elements.forEach((el) => {
          if (el.kind === 'clipart') pushClipart(el.clipartId);
        });
        pushKind('handwriting');
        highlights.add('Custom Shapes, Lines & Handwriting');
      } else {
        kindsSeen.add('finemotor');
        fmModesSeen.add(fmMode);
        pushClipart(fmStartClipart);
        pushClipart(fmEndClipart);
        pushKind(fmMode);
        highlights.add('Pre-Writing Fine Motor Practice');
      }
      setCoverPageCount('15+ Printable Pages');
    }

    // Strictly detect single-topic cover metadata so covers never lump unrelated items
    let detectedTopic: CoverTopicCategory = 'mixed';
    if (kindsSeen.size === 1 && kindsSeen.has('math')) {
      detectedTopic = 'math';
      setCoverTitle('Math Fluency & Practice Workbook');
      setCoverSubtitle('Addition, Subtraction & Multiplication Drills with Clean Kid-Friendly Layout');
      setCoverRibbon('MATH PRACTICE ONLY');
      setCoverFeatured(['pencil', 'ruler', 'book', 'star']);
      setCoverMiniPreviews(['math', 'math', 'math']);
    } else if (kindsSeen.size === 1 && kindsSeen.has('colorbynumber')) {
      detectedTopic = 'colorbynumber';
      setCoverTitle('Color by Number Practice Workbook');
      setCoverSubtitle('Fun English Color-by-Number Pages with Colorable Words & Pencil Key');
      setCoverRibbon('COLOR BY NUMBER ONLY');
      setCoverFeatured(['crayon', 'rainbow', 'rocket', 'cupcake']);
      setCoverMiniPreviews(['colorbynumber', 'colorbynumber', 'colorbynumber']);
    } else if (kindsSeen.size === 1 && kindsSeen.has('finemotor') && fmModesSeen.size === 1) {
      const singleMode = Array.from(fmModesSeen)[0] as FineMotorMode;
      detectedTopic = singleMode === 'dots' ? 'finemotor' : singleMode;
      if (singleMode === 'shapes') {
        setCoverTitle('2D Shapes Tracing & Geometry Workbook');
        setCoverSubtitle('Trace Dashed Geometric Shapes and Single-Stroke Shape Names');
        setCoverRibbon('SHAPES TRACING ONLY');
        setCoverFeatured(['star', 'pencil', 'ruler', 'sun']);
      } else if (singleMode === 'cutting') {
        setCoverTitle('Scissor Skills & Cutting Practice Pack');
        setCoverSubtitle('Straight, Wave, Zig-Zag Cutting Strips & Cut-Out Shapes');
        setCoverRibbon('SCISSOR SKILLS ONLY');
        setCoverFeatured(
          collectedCliparts.length >= 3
            ? ['scissors', ...collectedCliparts.slice(0, 3)]
            : ['scissors', 'star', 'flower', 'butterfly']
        );
      } else if (singleMode === 'tracing') {
        setCoverTitle('Pre-Writing Line Tracing Packet');
        setCoverSubtitle('Straight, Curved, Wave & Zig-Zag Tracing Paths for Beginners');
        setCoverRibbon('LINE TRACING ONLY');
      }
    } else if (kindsSeen.size === 1 && kindsSeen.has('matching') && actTypesSeen.size === 1) {
      const singleAct = Array.from(actTypesSeen)[0] as 'matching' | 'counting';
      detectedTopic = singleAct;
      setCoverTitle(singleAct === 'counting' ? 'Count & Color Numbers Workbook' : 'Picture Matching & Visual Skills Pack');
      setCoverRibbon(singleAct === 'counting' ? 'COUNT & COLOR ONLY' : 'VISUAL MATCHING ONLY');
    } else if (kindsSeen.size === 1 && kindsSeen.has('alphabet')) {
      detectedTopic = 'alphabet';
      setCoverTitle('Alphabet A–Z Tracing & Coloring Workbook');
      setCoverSubtitle('Uppercase & Lowercase Letter Tracing A–Z with Matching Picture & Word');
      setCoverRibbon('ALPHABET A–Z ONLY');
      setCoverFeatured(['ant', 'bear', 'cat', 'zebra']);
      setCoverMiniPreviews(['alphabet', 'alphabet', 'alphabet']);
    } else if (kindsSeen.size === 1 && kindsSeen.has('folding')) {
      detectedTopic = 'folding';
      setCoverTitle('Fold Along the Line Activity Pack');
      setCoverSubtitle('Heart, Butterfly, Accordion, Gate Fold & Cut-and-Fold Paper Crafts for Kids');
      setCoverRibbon('PAPER FOLDING ONLY');
      setCoverFeatured(['scissors', 'star', 'butterfly', 'flower']);
      setCoverMiniPreviews(['folding', 'folding', 'folding']);
    } else if (kindsSeen.size === 1 && kindsSeen.has('freeform')) {
      detectedTopic = 'handwriting';
      setCoverTitle('Handwriting & Word Tracing Practice Pack');
      setCoverSubtitle('Trace Single-Line Dashed Words, Shapes & Letters on 3-Line Guides');
      setCoverRibbon('HANDWRITING PRACTICE');
    }

    setCoverTopicCategory(detectedTopic);

    if (
      detectedTopic !== 'math' &&
      detectedTopic !== 'colorbynumber' &&
      detectedTopic !== 'shapes' &&
      detectedTopic !== 'alphabet' &&
      detectedTopic !== 'folding'
    ) {
      const topicSafeFallbacks = ['bee', 'flower', 'star', 'apple'];
      for (const id of topicSafeFallbacks) {
        if (collectedCliparts.length >= 4) break;
        pushClipart(id);
      }
      setCoverFeatured(collectedCliparts.slice(0, 4));
      while (previewKinds.length < 3) {
        previewKinds.push(previewKinds[0] ?? 'tracing');
      }
      setCoverMiniPreviews(previewKinds.slice(0, 3));
    }

    const finalInside = Array.from(highlights).slice(0, 4);
    if (finalInside.length > 0) {
      setCoverWhatsInsideText(finalInside.join('\n'));
    }

    setCoverLayout('showcase');
  };

  const selectedAutoSkill =
    PACKET_SKILL_CATEGORIES.find((s) => s.id === autoSkillFocus) ?? PACKET_SKILL_CATEGORIES[0];
  const selectedAutoTheme =
    PACKET_THEMES.find((t) => t.id === autoThemeId) ?? PACKET_THEMES[0];
  const generatedListingTitle = buildListingTitle(autoSkillFocus, autoThemeId);

  const handleRunAutoGenerator = (mode: 'replace' | 'append', nextSeed?: number) => {
    const seedToUse = nextSeed !== undefined ? nextSeed : autoSeed;
    const pages = generateThemedPacket({
      skillFocus: autoSkillFocus,
      themeId: autoThemeId,
      totalPages: autoPageCount,
      includeCover: autoIncludeCover,
      clipartMode: autoColorMode,
      difficulty: autoDifficulty,
      variationSeed: seedToUse,
      includeTouNoticeOnCover: includeTouPage,
    });

    if (mode === 'replace') {
      setPacketPages(pages);
      const firstCover = pages.find((p) => p.kind === 'cover');
      if (firstCover && firstCover.kind === 'cover') {
        setCoverTitle(firstCover.title);
        setCoverSubtitle(firstCover.subtitle);
        setCoverAgeLabel(firstCover.ageLabel);
        setCoverPageCount(firstCover.pageCountLabel);
        setCoverFeatured(firstCover.featuredIds);
        setCoverAccent(firstCover.accentTheme);
        setCoverLayout(firstCover.layout);
        setCoverRibbon(firstCover.ribbonText);
        setCoverWhatsInsideText(firstCover.whatsInside.join('\n'));
        setCoverShowBelongsTo(firstCover.showBelongsTo);
        setCoverClipartMode(firstCover.clipartMode);
        setCoverMiniPreviews(firstCover.miniPreviewTypes);
        setCoverTopicCategory(firstCover.topicCategory);
      }
    } else {
      const activityOnly = pages.filter((p) => p.kind !== 'cover');
      setPacketPages((prev) => [...prev, ...activityOnly]);
    }
    setPreviewScope('packet');
  };

  const handleCopyListingTitle = () => {
    navigator.clipboard?.writeText(generatedListingTitle);
    setCopiedListing(true);
    setTimeout(() => setCopiedListing(false), 1800);
  };

  const movePacketPage = (index: number, delta: -1 | 1) => {
    setPacketPages((prev) => {
      const target = index + delta;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(target, 0, item);
      return copy;
    });
  };

  const removePacketPage = (id: string) => {
    setPacketPages((prev) => {
      const next = prev.filter((p) => p.id !== id);
      if (next.length === 0) setPreviewScope('current');
      return next;
    });
  };

  const toggleActClipart = (id: string) => {
    setActCliparts((prev) => {
      if (prev.includes(id)) {
        return prev.length > 4 ? prev.filter((x) => x !== id) : prev;
      }
      return [...prev.slice(-3), id];
    });
  };

  const toggleCoverFeatured = (id: string) => {
    setCoverFeatured((prev) => {
      if (prev.includes(id)) {
        return prev.length > 4 ? prev.filter((x) => x !== id) : prev;
      }
      return [...prev.slice(-3), id];
    });
  };

  const handlePrintPdf = () => {
    setSelectedElementId(null);
    setExportError(null);
    const inIframe = typeof window !== 'undefined' && window.self !== window.top;
    if (inIframe) {
      setPrintBlockedHint(true);
    }
    try {
      window.print();
    } catch {
      setPrintBlockedHint(true);
    }
  };

  const handleDownloadPdf = async () => {
    if (!printAreaRef.current || isExportingPdf) return;
    setExportError(null);
    setPrintBlockedHint(false);
    setSelectedElementId(null);
    setIsExportingPdf(true);
    setExportProgress({ current: 0, total: totalPageCount });

    try {
      // Wait for React to re-render cleanly without interactive grid dots or selection outlines
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      });

      const baseSlug =
        previewScope === 'packet' && packetPages.length > 0
          ? `worksheet-packet-${autoThemeId}-${totalPageCount}p`
          : `worksheet-${activeTemplate}-${paperSize}`;

      await exportPagesToPdf(
        printAreaRef.current,
        paperSize,
        `${baseSlug}.pdf`,
        (current, total) => setExportProgress({ current, total })
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'ไม่สามารถสร้างไฟล์ PDF ได้ กรุณาลองใหม่อีกครั้ง';
      setExportError(msg);
    } finally {
      setIsExportingPdf(false);
      setExportProgress(null);
    }
  };

  const paperDimensionsClass =
    paperSize === 'letter' ? 'w-[8.5in] min-h-[11in]' : 'w-[210mm] min-h-[297mm]';

  const activeTheme = THEME_STYLES[activeTemplate === 'planner' ? plannerTheme : budgetTheme];

  const renderMathWorksheetPage = (params: {
    title: string;
    subtitle: string;
    problems: { id: number; a: number; b: number; op: '+' | '-' | '×'; answer: number }[];
    count: 12 | 20 | 24;
    showDecorations: boolean;
    decorPair: [string, string];
    pageNum?: number;
  }) => {
    const { title, subtitle, problems, count, showDecorations, decorPair, pageNum = 1 } = params;
    return (
      <div
        className={`print-page ${paperDimensionsClass} flex flex-col justify-between bg-white p-[0.65in] shadow-sm border border-slate-200 text-slate-900`}
      >
        <div>
          <div className="flex items-end justify-between border-b-2 border-slate-900 pb-3">
            <div className="flex items-center gap-3">
              {showDecorations && (
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-slate-50/70">
                  <ClipartSvg id={decorPair[0]} mode="bw" className="h-8 w-8" />
                </div>
              )}
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                  {title || 'Math Fluency Practice'}
                </h2>
                <p className="mt-1 text-xs text-slate-600">{subtitle}</p>
              </div>
            </div>
            <div className="text-right text-xs text-slate-700 space-y-2 shrink-0">
              <div>Name: _________________________</div>
              <div className="inline-flex items-center justify-end gap-1.5">
                {showDecorations && (
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-slate-700" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                )}
                <span>Date: _____________ Score: ____ / {count}</span>
              </div>
            </div>
          </div>

          <div
            className={`mt-7 grid gap-x-8 ${
              count === 12
                ? 'grid-cols-3 gap-y-11'
                : count === 20
                ? 'grid-cols-4 gap-y-9'
                : 'grid-cols-4 gap-y-7'
            }`}
          >
            {problems.map((prob, index) => (
              <div key={prob.id} className="font-mono-num relative flex flex-col items-end pr-4">
                <span className="absolute left-0 top-0 text-[11px] font-medium text-slate-400">
                  {index + 1})
                </span>
                <div className="text-xl font-semibold tracking-wider text-slate-900">{prob.a}</div>
                <div className="flex w-20 items-center justify-between border-b-2 border-slate-900 pb-1 text-xl font-semibold tracking-wider text-slate-900">
                  <span>{prob.op}</span>
                  <span>{prob.b}</span>
                </div>
                <div className="h-7" />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3">
          {showDecorations && (
            <div className="mb-2.5 flex items-center justify-between rounded-xl border border-dashed border-slate-300 bg-slate-50/40 px-3.5 py-2">
              <div className="flex items-center gap-2.5">
                <ClipartSvg id={decorPair[1]} mode="bw" className="h-7 w-7 shrink-0" />
                <span className="text-[11px] font-medium text-slate-600">
                  Great effort! Color the 3 bonus stars when you finish:
                </span>
              </div>
              <div className="flex items-center gap-2">
                {[0, 1, 2].map((starIdx) => (
                  <svg
                    key={starIdx}
                    viewBox="0 0 24 24"
                    className="h-5 w-5 text-slate-700"
                    fill="#ffffff"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                  >
                    <polygon points="12 2.5 14.9 8.6 21.6 9.5 16.7 14.2 17.9 20.9 12 17.7 6.1 20.9 7.3 14.2 2.4 9.5 9.1 8.6 12 2.5" />
                  </svg>
                ))}
              </div>
            </div>
          )}
          <footer className="flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] text-slate-500">
            <span>© {new Date().getFullYear()} {shopName || 'Your Shop Name'} · Single Classroom &amp; Personal Use Only</span>
            <span className="font-mono-num">Page {pageNum}</span>
          </footer>
        </div>
      </div>
    );
  };

  const buildPagesList = (interactiveFreeform: boolean): PreviewPageItem[] => {
    const items: PreviewPageItem[] = [];

    if (previewScope === 'packet' && packetPages.length > 0) {
      packetPages.forEach((snap, idx) => {
        if (snap.kind === 'cover') {
          items.push({
            id: snap.id,
            title: snap.label || `หน้าปก (${idx + 1})`,
            node: (
              <CoverPagePreview
                title={snap.title}
                subtitle={snap.subtitle}
                ageLabel={snap.ageLabel}
                pageCountLabel={snap.pageCountLabel}
                shopName={shopName}
                paperDimensionsClass={paperDimensionsClass}
                featuredIds={snap.featuredIds}
                accentTheme={snap.accentTheme}
                layout={snap.layout}
                ribbonText={snap.ribbonText}
                whatsInside={snap.whatsInside}
                showBelongsTo={snap.showBelongsTo}
                clipartMode={snap.clipartMode}
                miniPreviewTypes={snap.miniPreviewTypes}
                topicCategory={snap.topicCategory}
              />
            ),
          });
        } else if (snap.kind === 'matching') {
          items.push({
            id: snap.id,
            title: snap.label || `จับคู่/นับเลข (${idx + 1})`,
            node: (
              <PreschoolActivityPreview
                activityType={snap.activityType}
                title={snap.title}
                subtitle={snap.subtitle}
                paperDimensionsClass={paperDimensionsClass}
                shopName={shopName}
                clipartMode={snap.clipartMode}
                selectedCliparts={snap.selectedCliparts}
                seed={snap.seed}
              />
            ),
          });
        } else if (snap.kind === 'colorbynumber') {
          items.push({
            id: snap.id,
            title: snap.label || `ระบายสีตามตัวเลข (${idx + 1})`,
            node: (
              <ColorByNumberPreview
                sceneId={snap.sceneId}
                title={snap.title}
                directions={snap.directions}
                mode={snap.mode}
                paperDimensionsClass={paperDimensionsClass}
                shopName={shopName}
                showFilledAnswer={snap.showFilledAnswer}
              />
            ),
          });
        } else if (snap.kind === 'math') {
          items.push({
            id: snap.id,
            title: snap.label || `คณิตศาสตร์ (${idx + 1})`,
            node: renderMathWorksheetPage({
              title: snap.title,
              subtitle: snap.subtitle,
              problems: snap.problems,
              count: snap.count,
              showDecorations: snap.showDecorations,
              decorPair: snap.decorPair,
              pageNum: idx + 1,
            }),
          });
        } else if (snap.kind === 'alphabet') {
          items.push({
            id: snap.id,
            title: snap.label || `คัด A–Z (${idx + 1})`,
            node: (
              <AlphabetPreview
                letter={snap.letter}
                layoutMode={snap.layoutMode}
                title={snap.title}
                subtitle={snap.subtitle}
                clipartMode={snap.clipartMode}
                paperDimensionsClass={paperDimensionsClass}
                shopName={shopName}
              />
            ),
          });
        } else if (snap.kind === 'folding') {
          items.push({
            id: snap.id,
            title: snap.label || `พับกระดาษตามเส้น (${idx + 1})`,
            node: (
              <PaperFoldingPreview
                templateId={snap.templateId}
                title={snap.title}
                subtitle={snap.subtitle}
                paperDimensionsClass={paperDimensionsClass}
                shopName={shopName}
                clipartId={snap.clipartId}
                clipartMode={snap.clipartMode}
                showCutGuides={snap.showCutGuides}
                showStepNumbers={snap.showStepNumbers}
              />
            ),
          });
        } else if (snap.kind === 'freeform') {
          items.push({
            id: snap.id,
            title: snap.label || `ออกแบบอิสระ (${idx + 1})`,
            node: (
              <FreeformSheetRenderer
                config={snap.config}
                paperDimensionsClass={paperDimensionsClass}
                shopName={shopName}
              />
            ),
          });
        } else {
          items.push({
            id: snap.id,
            title: snap.label || `กล้ามเนื้อมัดเล็ก (${idx + 1})`,
            node: (
              <FineMotorPreview
                mode={snap.fmMode}
                tracingStyle={snap.fmTracingStyle}
                thickness={snap.fmThickness}
                title={snap.fmTitle}
                subtitle={snap.fmSubtitle}
                paperDimensionsClass={paperDimensionsClass}
                shopName={shopName}
                seed={snap.fmSeed}
                startClipartId={snap.startClipartId}
                endClipartId={snap.endClipartId}
                clipartMode={snap.clipartMode}
                showClipart={snap.showClipart}
              />
            ),
          });
        }
      });
    } else {
      if (activeTemplate === 'finemotor') {
        items.push({
          id: 'current-finemotor',
          title: fmTitle || 'กล้ามเนื้อมัดเล็ก',
          node: (
            <FineMotorPreview
              mode={fmMode}
              tracingStyle={fmTracingStyle}
              thickness={fmThickness}
              title={fmTitle}
              subtitle={fmSubtitle}
              paperDimensionsClass={paperDimensionsClass}
              shopName={shopName}
              seed={fmSeed}
              startClipartId={fmStartClipart}
              endClipartId={fmEndClipart}
              clipartMode={fmClipartMode}
              showClipart={fmShowClipart}
            />
          ),
        });
      } else if (activeTemplate === 'folding') {
        items.push({
          id: 'current-folding',
          title: foldTitle || 'พับกระดาษตามเส้น',
          node: (
            <PaperFoldingPreview
              templateId={foldTemplateId}
              title={foldTitle}
              subtitle={foldSubtitle}
              paperDimensionsClass={paperDimensionsClass}
              shopName={shopName}
              clipartId={foldClipartId}
              clipartMode={foldClipartMode}
              showCutGuides={foldShowCutGuides}
              showStepNumbers={foldShowStepNumbers}
            />
          ),
        });
      } else if (activeTemplate === 'alphabet') {
        const entry = ALPHABET_ENTRIES.find((e) => e.letter === alphaLetter) ?? ALPHABET_ENTRIES[0];
        items.push({
          id: 'current-alphabet',
          title: `คัด ${entry.letter}${entry.lower} · ${entry.word}`,
          node: (
            <AlphabetPreview
              letter={alphaLetter}
              layoutMode={alphaLayoutMode}
              title={alphaTitle}
              subtitle={alphaSubtitle}
              clipartMode={alphaClipartMode}
              paperDimensionsClass={paperDimensionsClass}
              shopName={shopName}
            />
          ),
        });
      } else if (activeTemplate === 'freeform') {
        items.push({
          id: 'current-freeform',
          title: freeformConfig.title || 'กระดานออกแบบอิสระ',
          node: (
            <FreeformSheetRenderer
              config={freeformConfig}
              paperDimensionsClass={paperDimensionsClass}
              shopName={shopName}
              interactive={interactiveFreeform}
              selectedId={interactiveFreeform ? selectedElementId : null}
              onSelect={interactiveFreeform ? setSelectedElementId : undefined}
              onUpdateElement={interactiveFreeform ? handleUpdateFreeformElement : undefined}
            />
          ),
        });
      } else if (activeTemplate === 'matching') {
        items.push({
          id: 'current-matching',
          title: actTitle || 'จับคู่ & นับเลขเด็กเล็ก',
          node: (
            <PreschoolActivityPreview
              activityType={actType}
              title={actTitle}
              subtitle={actSubtitle}
              paperDimensionsClass={paperDimensionsClass}
              shopName={shopName}
              clipartMode={actClipartMode}
              selectedCliparts={actCliparts}
              seed={actSeed}
            />
          ),
        });
      } else if (activeTemplate === 'colorbynumber') {
        items.push({
          id: 'current-colorbynumber',
          title: cbnTitle || 'Color by Number',
          node: (
            <ColorByNumberPreview
              sceneId={cbnSceneId}
              title={cbnTitle}
              directions={cbnDirections}
              mode={cbnMode}
              paperDimensionsClass={paperDimensionsClass}
              shopName={shopName}
              showFilledAnswer={false}
            />
          ),
        });
        if (cbnIncludeKey) {
          items.push({
            id: 'current-colorbynumber-key',
            title: 'เฉลยระบายสี (Answer Key)',
            node: (
              <ColorByNumberPreview
                sceneId={cbnSceneId}
                title={cbnTitle}
                directions={cbnDirections}
                mode={cbnMode}
                paperDimensionsClass={paperDimensionsClass}
                shopName={shopName}
                showFilledAnswer={true}
              />
            ),
          });
        }
      } else if (activeTemplate === 'cover') {
        items.push({
          id: 'current-cover',
          title: coverTitle || 'หน้าปกชุดใบงาน',
          node: (
            <CoverPagePreview
              title={coverTitle}
              subtitle={coverSubtitle}
              ageLabel={coverAgeLabel}
              pageCountLabel={coverPageCount}
              shopName={shopName}
              paperDimensionsClass={paperDimensionsClass}
              featuredIds={coverFeatured}
              accentTheme={coverAccent}
              layout={coverLayout}
              ribbonText={coverRibbon}
              whatsInside={coverWhatsInsideText
                .split('\n')
                .map((s) => s.trim())
                .filter(Boolean)}
              showBelongsTo={coverShowBelongsTo}
              clipartMode={coverClipartMode}
              miniPreviewTypes={coverMiniPreviews}
              topicCategory={coverTopicCategory}
            />
          ),
        });
      } else if (activeTemplate === 'math') {
        items.push({
          id: 'current-math',
          title: mathTitle || 'ใบงานคณิตศาสตร์',
          node: renderMathWorksheetPage({
            title: mathTitle,
            subtitle: mathSubtitle,
            problems: mathProblems,
            count: mathCount,
            showDecorations: mathShowDecor,
            decorPair: mathDecorPair,
            pageNum: 1,
          }),
        });
        if (mathIncludeKey) {
          items.push({
            id: 'current-math-key',
            title: 'เฉลยคณิตศาสตร์ (Answer Key)',
            node: (
              <div
                className={`print-page ${paperDimensionsClass} flex flex-col justify-between bg-white p-[0.65in] shadow-sm border border-slate-200 text-slate-900`}
              >
                <div>
                  <div className="flex items-end justify-between border-b-2 border-slate-900 pb-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-teal-700">Answer Key</p>
                      <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                        {mathTitle || 'Math Fluency Practice'}
                      </h2>
                    </div>
                    <div className="text-xs font-medium text-slate-500">{mathCount} Problems · Teacher Reference</div>
                  </div>

                  <div
                    className={`mt-8 grid gap-x-8 ${
                      mathCount === 12
                        ? 'grid-cols-3 gap-y-12'
                        : mathCount === 20
                        ? 'grid-cols-4 gap-y-10'
                        : 'grid-cols-4 gap-y-8'
                    }`}
                  >
                    {mathProblems.map((prob, index) => (
                      <div key={prob.id} className="font-mono-num relative flex flex-col items-end pr-4">
                        <span className="absolute left-0 top-0 text-[11px] font-medium text-slate-400">
                          {index + 1})
                        </span>
                        <div className="text-lg font-medium tracking-wider text-slate-700">{prob.a}</div>
                        <div className="flex w-20 items-center justify-between border-b-2 border-slate-800 pb-1 text-lg font-medium tracking-wider text-slate-700">
                          <span>{prob.op}</span>
                          <span>{prob.b}</span>
                        </div>
                        <div className="pt-1 text-xl font-bold tracking-wider text-teal-700">{prob.answer}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <footer className="flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] text-slate-500">
                  <span>© {new Date().getFullYear()} {shopName || 'Your Shop Name'} · Answer Key</span>
                  <span className="font-mono-num">Page 2</span>
                </footer>
              </div>
            ),
          });
        }
      } else if (activeTemplate === 'wordsearch') {
        items.push({
          id: 'current-ws',
          title: wsTitle || 'เกมค้นหาคำศัพท์',
          node: (
            <div
              className={`print-page ${paperDimensionsClass} flex flex-col justify-between bg-white p-[0.65in] shadow-sm border border-slate-200 text-slate-900`}
            >
              <div>
                <div className="flex items-end justify-between border-b-2 border-slate-900 pb-3">
                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                      {wsTitle || 'Word Search Puzzle'}
                    </h2>
                    <p className="mt-1 text-xs text-slate-600">
                      Find and circle all the hidden words listed below. Words go across, down, or diagonally.
                    </p>
                  </div>
                  <div className="text-right text-xs text-slate-700">Name: _______________________</div>
                </div>

                <div className="mt-8 flex justify-center">
                  <div
                    className="grid border-2 border-slate-900 p-2"
                    style={{ gridTemplateColumns: `repeat(${wsSize}, minmax(0, 1fr))` }}
                  >
                    {wordSearchData.grid.map((row, r) =>
                      row.map((letter, c) => (
                        <div
                          key={`${r}-${c}`}
                          className="font-mono-num flex h-9 w-9 items-center justify-center text-base font-bold text-slate-900"
                        >
                          {letter}
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="mt-8 border-t border-slate-200 pt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Word Bank ({wordSearchData.placedWords.length} Words)
                  </p>
                  <div className="mt-3 grid grid-cols-3 gap-x-6 gap-y-2.5 sm:grid-cols-4">
                    {wordSearchData.placedWords.map((word) => (
                      <div key={word} className="font-mono-num flex items-center gap-2 text-sm font-medium text-slate-800">
                        <span className="inline-block h-3.5 w-3.5 border border-slate-400" />
                        <span>{word}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <footer className="flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] text-slate-500">
                <span>© {new Date().getFullYear()} {shopName || 'Your Shop Name'} · Single Classroom &amp; Personal Use Only</span>
                <span className="font-mono-num">Page 1</span>
              </footer>
            </div>
          ),
        });
        if (wsIncludeKey) {
          items.push({
            id: 'current-ws-key',
            title: 'เฉลยค้นหาคำศัพท์ (Answer Key)',
            node: (
              <div
                className={`print-page ${paperDimensionsClass} flex flex-col justify-between bg-white p-[0.65in] shadow-sm border border-slate-200 text-slate-900`}
              >
                <div>
                  <div className="flex items-end justify-between border-b-2 border-slate-900 pb-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-teal-700">Answer Key</p>
                      <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                        {wsTitle || 'Word Search Puzzle'}
                      </h2>
                    </div>
                    <div className="text-xs font-medium text-slate-500">Teacher Solution</div>
                  </div>

                  <div className="mt-8 flex justify-center">
                    <div
                      className="grid border-2 border-slate-900 p-2"
                      style={{ gridTemplateColumns: `repeat(${wsSize}, minmax(0, 1fr))` }}
                    >
                      {wordSearchData.grid.map((row, r) =>
                        row.map((letter, c) => {
                          const isAns = wordSearchData.answerCells.has(`${r}-${c}`);
                          return (
                            <div
                              key={`${r}-${c}`}
                              className={`font-mono-num flex h-9 w-9 items-center justify-center text-base font-bold ${
                                isAns ? 'bg-teal-100 text-teal-900 rounded-sm' : 'text-slate-300'
                              }`}
                            >
                              {letter}
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>

                <footer className="flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] text-slate-500">
                  <span>© {new Date().getFullYear()} {shopName || 'Your Shop Name'} · Answer Key</span>
                  <span className="font-mono-num">Page 2</span>
                </footer>
              </div>
            ),
          });
        }
      } else if (activeTemplate === 'planner') {
        items.push({
          id: 'current-planner',
          title: plannerTitle || 'แพลนเนอร์มินิมอล',
          node: (
            <div
              className={`print-page ${paperDimensionsClass} flex flex-col justify-between bg-white p-[0.6in] shadow-sm border border-slate-200 text-slate-900`}
            >
              <div>
                <div className={`flex items-end justify-between border-b-2 ${activeTheme.border} pb-4`}>
                  <div>
                    <h2 className={`font-display text-2xl font-bold tracking-widest ${activeTheme.accentText}`}>
                      {plannerTitle || 'DAILY FOCUS PLANNER'}
                    </h2>
                    <p className="mt-1 text-xs tracking-wide text-slate-500">
                      {plannerMode === 'daily'
                        ? 'Plan with clarity. Focus on what matters most today.'
                        : 'Plan your week with intention and balanced priorities.'}
                    </p>
                  </div>
                  <div className="text-xs text-slate-600">
                    {plannerMode === 'daily' ? 'Date: ____ / ____ / 20____' : 'Week of: ____ / ____ / 20____'}
                  </div>
                </div>

                {plannerMode === 'daily' ? (
                  <div className="mt-6 grid grid-cols-12 gap-6">
                    <div className="col-span-6 space-y-2">
                      <div className={`px-3 py-1.5 text-xs font-bold tracking-wider uppercase ${activeTheme.headerBg}`}>
                        Time Schedule
                      </div>
                      <div className="divide-y divide-slate-200 border border-slate-200">
                        {['07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'].map((time) => (
                          <div key={time} className="flex h-11 items-center px-3">
                            <span className="font-mono-num w-14 text-xs font-medium text-slate-500">{time}</span>
                            <span className="h-full border-l border-slate-100 pl-3" />
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="col-span-6 space-y-5">
                      <div>
                        <div className={`px-3 py-1.5 text-xs font-bold tracking-wider uppercase ${activeTheme.headerBg}`}>
                          Top 3 Priorities
                        </div>
                        <div className="divide-y divide-slate-200 border border-slate-200">
                          {[1, 2, 3].map((n) => (
                            <div key={n} className="flex h-11 items-center gap-3 px-3">
                              <span className="font-mono-num text-xs font-bold text-slate-400">0{n}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className={`px-3 py-1.5 text-xs font-bold tracking-wider uppercase ${activeTheme.headerBg}`}>
                          To-Do Checklist
                        </div>
                        <div className="divide-y divide-slate-200 border border-slate-200">
                          {Array.from({ length: 8 }).map((_, idx) => (
                            <div key={idx} className="flex h-9 items-center px-3">
                              <span className="h-3.5 w-3.5 rounded-sm border border-slate-400" />
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className={`px-3 py-1.5 text-xs font-bold tracking-wider uppercase ${activeTheme.headerBg}`}>
                          Notes &amp; Gratitude
                        </div>
                        <div className="h-32 border border-slate-200 p-3" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    {['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'].map((day) => (
                      <div key={day} className="border border-slate-300">
                        <div className={`px-3 py-1.5 text-xs font-bold tracking-wider ${activeTheme.headerBg}`}>{day}</div>
                        <div className="divide-y divide-slate-100">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <div key={i} className="h-8 px-3 flex items-center">
                              <span className="h-3 w-3 rounded-sm border border-slate-300" />
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                    <div className="border border-slate-300">
                      <div className={`px-3 py-1.5 text-xs font-bold tracking-wider ${activeTheme.headerBg}`}>
                        WEEKLY GOALS &amp; NOTES
                      </div>
                      <div className="divide-y divide-slate-100">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <div key={i} className="h-8" />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <footer className="flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] text-slate-500">
                <span>© {new Date().getFullYear()} {shopName || 'Your Shop Name'} · Personal Use Only</span>
                <span>{paperSize === 'letter' ? 'US Letter' : 'A4'}</span>
              </footer>
            </div>
          ),
        });
      } else if (activeTemplate === 'budget') {
        items.push({
          id: 'current-budget',
          title: budgetTitle || 'ตารางออมเงิน',
          node: (
            <div
              className={`print-page ${paperDimensionsClass} flex flex-col justify-between bg-white p-[0.6in] shadow-sm border border-slate-200 text-slate-900`}
            >
              <div>
                <div className={`flex items-end justify-between border-b-2 ${activeTheme.border} pb-4`}>
                  <div>
                    <h2 className={`font-display text-2xl font-bold tracking-wider ${activeTheme.accentText}`}>
                      {budgetTitle || 'SAVINGS TRACKER'}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      {budgetMode === 'savings'
                        ? 'Color or check off each box as you save toward your goal.'
                        : 'Track your monthly income, expenses, and savings in one clear sheet.'}
                    </p>
                  </div>
                  <div className="font-mono-num text-right text-xs text-slate-700">
                    {budgetMode === 'savings'
                      ? `Goal: ${budgetCurrency}${budgetTarget.toLocaleString()}`
                      : 'Month: _______________'}
                  </div>
                </div>

                {budgetMode === 'savings' ? (
                  <div className="mt-8 space-y-6">
                    <div className={`grid grid-cols-3 gap-4 border border-slate-200 p-4 ${activeTheme.boxBg}`}>
                      <div>
                        <div className="text-[11px] uppercase tracking-wider text-slate-500">Target Goal</div>
                        <div className="font-mono-num mt-1 text-lg font-bold text-slate-900">
                          {budgetCurrency}{budgetTarget.toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] uppercase tracking-wider text-slate-500">Amount Per Box</div>
                        <div className="font-mono-num mt-1 text-lg font-bold text-slate-900">
                          {budgetCurrency}{Math.round(budgetTarget / budgetBoxCount).toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] uppercase tracking-wider text-slate-500">Start Date</div>
                        <div className="mt-2 border-b border-slate-400" />
                      </div>
                    </div>

                    <div className="grid grid-cols-5 gap-3">
                      {Array.from({ length: budgetBoxCount }).map((_, idx) => {
                        const stepAmount = Math.round(budgetTarget / budgetBoxCount);
                        return (
                          <div
                            key={idx}
                            className="flex h-20 flex-col items-center justify-center rounded-md border-2 border-slate-300 bg-white"
                          >
                            <span className="font-mono-num text-[10px] text-slate-400">#{idx + 1}</span>
                            <span className="font-mono-num mt-1 text-base font-bold text-slate-800">
                              {budgetCurrency}{stepAmount.toLocaleString()}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="mt-6 space-y-6">
                    <div>
                      <div className={`px-3 py-1.5 text-xs font-bold tracking-wider uppercase ${activeTheme.headerBg}`}>
                        Income Sources
                      </div>
                      <table className="w-full border border-slate-200 text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                            <th className="px-3 py-2 text-left">Source / Description</th>
                            <th className="px-3 py-2 text-right w-32">Projected ({budgetCurrency})</th>
                            <th className="px-3 py-2 text-right w-32">Actual ({budgetCurrency})</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {Array.from({ length: 4 }).map((_, i) => (
                            <tr key={i} className="h-8">
                              <td className="px-3" />
                              <td className="border-l border-slate-100 px-3" />
                              <td className="border-l border-slate-100 px-3" />
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div>
                      <div className={`px-3 py-1.5 text-xs font-bold tracking-wider uppercase ${activeTheme.headerBg}`}>
                        Fixed Bills &amp; Variable Expenses
                      </div>
                      <table className="w-full border border-slate-200 text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                            <th className="px-3 py-2 text-left">Expense Category</th>
                            <th className="px-3 py-2 text-center w-20">Paid</th>
                            <th className="px-3 py-2 text-right w-32">Budget ({budgetCurrency})</th>
                            <th className="px-3 py-2 text-right w-32">Actual ({budgetCurrency})</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {Array.from({ length: 12 }).map((_, i) => (
                            <tr key={i} className="h-8">
                              <td className="px-3" />
                              <td className="border-l border-slate-100 text-center">
                                <span className="inline-block h-3.5 w-3.5 border border-slate-400" />
                              </td>
                              <td className="border-l border-slate-100 px-3" />
                              <td className="border-l border-slate-100 px-3" />
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
              <footer className="flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] text-slate-500">
                <span>© {new Date().getFullYear()} {shopName || 'Your Shop Name'} · Personal Use Only</span>
                <span>{paperSize === 'letter' ? 'US Letter' : 'A4'}</span>
              </footer>
            </div>
          ),
        });
      }
    }

    if (includeTouPage) {
      items.push({
        id: 'tou-compliance-page',
        title: 'Terms of Use (หน้าลิขสิทธิ์ท้ายเล่ม)',
        node: (
          <div
            className={`print-page ${paperDimensionsClass} flex flex-col justify-between bg-white p-[0.75in] shadow-sm border border-slate-200 text-slate-900`}
          >
            <div className="space-y-6">
              <div className="border-b-2 border-slate-900 pb-4">
                <p className="text-xs font-bold uppercase tracking-widest text-teal-700">Thank You for Your Purchase</p>
                <h2 className="font-display mt-1 text-2xl font-bold text-slate-900">Terms of Use &amp; Licensing</h2>
                <p className="mt-1 text-sm text-slate-600">Created by {shopName || 'Your Shop Name'}</p>
              </div>
              <div className="grid grid-cols-2 gap-6 pt-2">
                <div className="rounded-lg border border-slate-200 p-5">
                  <h3 className="text-sm font-bold text-slate-900">YOU MAY:</h3>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
                    <li>• Print and use this resource for your own personal use or single classroom.</li>
                    <li>• Make copies for your students or homeschool children year after year.</li>
                    <li>• Share privately with your own students via secure password-protected portals.</li>
                  </ul>
                </div>
                <div className="rounded-lg border border-slate-200 p-5">
                  <h3 className="text-sm font-bold text-slate-900">YOU MAY NOT:</h3>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
                    <li>• Resell, redistribute, or share this file digitally or in print with other teachers or buyers.</li>
                    <li>• Post this file on public websites, shared Google Drives, or social media groups.</li>
                    <li>• Claim this work as your own or extract elements to create new products for sale.</li>
                  </ul>
                </div>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-5 text-xs leading-relaxed text-slate-600">
                <p className="font-semibold text-slate-900">Original Artwork &amp; Typography Attribution</p>
                <p className="mt-1">
                  All illustrations, geometric shapes, and layouts in this packet are original works created with commercial-safe open typography (SIL Open Font License).
                </p>
              </div>
            </div>
            <footer className="border-t border-slate-200 pt-3 text-center text-[11px] text-slate-500">
              © {new Date().getFullYear()} {shopName || 'Your Shop Name'} · All Rights Reserved
            </footer>
          </div>
        ),
      });
    }

    return items;
  };

  const studioPages = buildPagesList(!isExportingPdf);
  const modalPages = isPreviewOpen ? buildPagesList(false) : [];
  const viewPreviewModalPages = isViewPreviewHelperOpen ? buildPagesList(false) : [];
  const totalPageCount = studioPages.length;

  const firstCoverSnap = packetPages.find((p) => p.kind === 'cover');
  const viewPreviewDefaults = (() => {
    if (previewScope === 'packet' && packetPages.length > 0) {
      if (firstCoverSnap && firstCoverSnap.kind === 'cover') {
        return {
          title: firstCoverSnap.title,
          subtitle: firstCoverSnap.subtitle,
          highlights: firstCoverSnap.whatsInside,
        };
      }
      return {
        title: generatedListingTitle.split('|')[0]?.trim() || 'Preschool Printable Activity Packet',
        subtitle: selectedAutoSkill.subtitleEn,
        highlights: selectedAutoSkill.whatsInside,
      };
    }
    if (activeTemplate === 'finemotor') {
      return {
        title: fmTitle || 'Fine Motor Skills Practice',
        subtitle: fmSubtitle || 'Kid-friendly tracing, cutting, and fine motor activities!',
        highlights:
          fmMode === 'cutting'
            ? [
                'Line Cutting Strips (Straight, Wave, Zig-Zag)',
                'Toddler Hearts & Stars Cut-Outs',
                'Big Basic Shapes & Cute Objects',
                'Print-Ready US Letter & A4 PDF',
              ]
            : ['Pre-Writing Line Tracing', 'Toddler & PreK Friendly', 'Print-Ready US Letter & A4'],
      };
    }
    if (activeTemplate === 'folding') {
      return {
        title: foldTitle || 'Fold Along the Line Activity Pack',
        subtitle: foldSubtitle || 'Heart, Butterfly, Accordion & Cut-and-Fold Paper Crafts for Kids',
        highlights: [
          'Dashed Fold Lines & Solid Cut Guides',
          'Step-by-Step Fold Arrows & Numbered Steps',
          'Half-Heart, Butterfly & Accordion Crafts',
          'Print-Ready US Letter & A4 PDF',
        ],
      };
    }
    if (activeTemplate === 'alphabet') {
      return {
        title: 'Alphabet A–Z Tracing & Coloring Workbook',
        subtitle: 'Uppercase & Lowercase Letter Tracing A–Z with Matching Picture & Word',
        highlights: [
          'Uppercase & Lowercase A–Z Letters',
          'Illustrated Word on Every Page (A ant)',
          '3-Line Single-Stroke Tracing Guides',
        ],
      };
    }
    if (activeTemplate === 'colorbynumber') {
      return {
        title: cbnTitle || 'Color by Number Practice Workbook',
        subtitle: 'Fun English Color-by-Number Scenes with Colorable Words & Pencil Key',
        highlights: ['Numbers 1–7 Color Key Legend', 'Colorable English Vocabulary Word', 'No-Prep Print & Go PDF'],
      };
    }
    if (activeTemplate === 'math') {
      return {
        title: mathTitle || 'Math Fluency & Practice Workbook',
        subtitle: mathSubtitle || 'Clean vertical math drills ready to print and use!',
        highlights: ['Clear Vertical Equations', 'Kid-Friendly Layout', 'Optional Answer Key Included'],
      };
    }
    if (activeTemplate === 'cover') {
      return {
        title: coverTitle || 'Printable Activity Workbook',
        subtitle: coverSubtitle || 'No-Prep Printable Worksheets',
        highlights: coverWhatsInsideText.split('\n').filter(Boolean),
      };
    }
    return {
      title: 'Printable Activity & Practice Packet',
      subtitle: 'Instant Digital PDF Download for Classroom & Homeschool',
      highlights: ['Print-Ready US Letter & A4', 'Clean High-Resolution Layout', 'No Prep Print & Go'],
    };
  })();

  return (
    <div className="space-y-5">
      {/* Studio Controls Header (hidden when printing) */}
      <div className="no-print flex flex-col gap-3 border-b border-slate-200 pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="font-display text-lg font-bold text-slate-900">
            สตูดิโอสร้างใบงาน PDF
          </h1>
          <p className="mt-0.5 text-xs text-slate-600">
            เลือกหมวดหมู่ใบงานด้านล่าง ปรับแต่งได้ทันที แล้วดูตัวอย่างทั้งเล่มหรือสร้างภาพ View Preview เพื่อลงขาย
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowAutoGenerator((v) => !v)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              showAutoGenerator
                ? 'border-teal-700 bg-teal-700 text-white'
                : 'border-teal-300 bg-teal-50 text-teal-900 hover:bg-teal-100'
            }`}
          >
            <Wand2 className="h-3.5 w-3.5" />
            <span>{showAutoGenerator ? 'ซ่อนตัวจัดชุด' : 'สร้างชุดอัตโนมัติ'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedElementId(null);
              setIsPreviewOpen(true);
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Eye className="h-3.5 w-3.5 text-teal-700" />
            <span>ดูตัวอย่าง ({totalPageCount})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedElementId(null);
              setIsViewPreviewHelperOpen(true);
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-teal-600 hover:bg-teal-50/60 hover:text-teal-900 whitespace-nowrap shrink-0"
          >
            <Presentation className="h-3.5 w-3.5 text-teal-700" />
            <span>ทำ View Preview</span>
          </button>

          <button
            type="button"
            onClick={() => setIsTptCopyOpen(true)}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-teal-600 hover:bg-teal-50/60 hover:text-teal-900 whitespace-nowrap shrink-0"
          >
            <FileText className="h-3.5 w-3.5 text-teal-700" />
            <span>คำอธิบายขาย TPT</span>
          </button>

          <button
            type="button"
            disabled={isExportingPdf}
            onClick={handleDownloadPdf}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            {isExportingPdf ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>
                  {exportProgress
                    ? `กำลังสร้าง PDF (${exportProgress.current}/${exportProgress.total})...`
                    : 'กำลังสร้าง PDF...'}
                </span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" />
                <span>ดาวน์โหลด PDF ({totalPageCount} หน้า)</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Inline Feedback Banner for Print or Export */}
      {(printBlockedHint || exportError) && (
        <div className="no-print">
          {exportError ? (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-900">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                <span>เกิดข้อผิดพลาดในการสร้างไฟล์ PDF: {exportError}</span>
              </div>
              <button
                type="button"
                onClick={() => setExportError(null)}
                className="text-red-500 hover:text-red-700"
                aria-label="ปิดข้อความ"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-950">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
                <span>
                  หากกด “พิมพ์” แล้วหน้าต่างพิมพ์ไม่เด้งขึ้น (เพราะเบราว์เซอร์บล็อกการสั่งพิมพ์ในกรอบ Preview) แนะนำให้กดปุ่ม{' '}
                  <strong>“ดาวน์โหลด PDF”</strong> ด้านบนเพื่อโหลดไฟล์จริงเก็บลงเครื่อง แล้วเปิดไฟล์เพื่อสั่งพิมพ์ได้เลยครับ
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>ดาวน์โหลด PDF ตอนนี้</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPrintBlockedHint(false)}
                  className="p-1 text-amber-700 hover:text-amber-950"
                  aria-label="ปิดคำแนะนำ"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Smart Themed Packet Generator Drawer (no-print) */}
      {showAutoGenerator && (
        <section className="no-print rounded-xl border border-teal-200 bg-white p-5 space-y-5">
          <div className="flex flex-col gap-2 border-b border-slate-100 pb-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">
                ตัวช่วยจัดชุดใบงานอัตโนมัติเฉพาะหมวดหมู่ (ไม่ปนหลายหมวด)
              </h2>
              <p className="mt-0.5 text-xs text-slate-600">
                เลือกหมวดหมู่ใบงานที่ต้องการขายเป็นหลัก + ธีมภาพการ์ตูน + จำนวนหน้า ระบบจะสร้างเฉพาะหมวดที่เลือกเท่านั้น พร้อมจัดรูปแบบแต่ละหน้าให้ต่างกันและไม่ซ้ำจำเจ
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  const next = autoSeed + 1;
                  setAutoSeed(next);
                  handleRunAutoGenerator('replace', next);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>สุ่มชุดใหม่ไม่ซ้ำ (Vol. {autoSeed + 1})</span>
              </button>
            </div>
          </div>

          {/* Step 1: Choose STRICT Single Worksheet Skill Category */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-2">
              1. เลือกหมวดหมู่ใบงานที่ต้องการสร้าง (สร้างออกมาเฉพาะหมวดนี้ล้วนๆ ไม่ปนหมวดอื่น)
            </label>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {PACKET_SKILL_CATEGORIES.map((skill) => {
                const active = autoSkillFocus === skill.id;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => setAutoSkillFocus(skill.id)}
                    className={`rounded-lg border p-3 text-left transition-colors ${
                      active
                        ? 'border-teal-700 bg-teal-50/90 ring-1 ring-teal-700'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-900">{skill.labelTh}</div>
                    <div className="mt-1 text-[11px] text-slate-500 leading-snug">{skill.shortDescTh}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Choose Illustration Theme (hidden/adapted for topic-pure categories like Math/Shapes/Alphabet) */}
          {autoSkillFocus === 'math_only' ? (
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-slate-700">
              <span className="font-semibold text-slate-900">2. การตกแต่งประกอบหมวดคณิตศาสตร์:</span>{' '}
              ใช้ไอคอนอุปกรณ์การเรียน (ดินสอ ไม้บรรทัด สมุด ดาวรางวัล) แบบมินิมอลให้โดยอัตโนมัติ ไม่ปนธีมสัตว์เพื่อให้เหมาะกับการเรียนคณิตศาสตร์
            </div>
          ) : autoSkillFocus === 'shapes_only' ? (
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-slate-700">
              <span className="font-semibold text-slate-900">2. รูปแบบหมวดรูปทรงเรขาคณิต:</span>{' '}
              ใช้รูปทรง 2 มิติเส้นประและคำศัพท์ชื่อรูปทรงให้โดยอัตโนมัติในทุกหน้า
            </div>
          ) : autoSkillFocus === 'alphabet_only' ? (
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-slate-700">
              <span className="font-semibold text-slate-900">2. รูปภาพและคำศัพท์ประจำตัวอักษร A–Z:</span>{' '}
              จับคู่ตัวอักษรตัวพิมพ์ใหญ่-เล็กกับคำศัพท์และรูปการ์ตูนตรงคำให้อัตโนมัติครบ A–Z (เช่น A ant รูปมด, B bear รูปหมี ... Z zebra รูปม้าลาย) โดยไม่ซ้ำกัน
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-2">
                2. เลือกธีมการ์ตูนประกอบ (เพื่อให้ภาพทุกหน้าในชุดเข้ากันเป็นเรื่องเดียว)
              </label>
              {autoSkillFocus === 'colorbynumber_only' && (
                <p className="mb-2 text-[11px] font-medium text-teal-800">
                  ระบบจะสุ่มฉากระบายสีตามตัวเลขทั้ง {COLOR_BY_NUMBER_SCENES.length} ภาพแบบไม่ซ้ำกันในชุดเดียว (กด &ldquo;สุ่มชุดใหม่ไม่ซ้ำ&rdquo; ด้านบนเพื่อเปลี่ยนลำดับสุ่มใหม่ได้ตลอด)
                </p>
              )}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
                {PACKET_THEMES.map((theme) => {
                  const active = autoThemeId === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setAutoThemeId(theme.id)}
                      className={`flex flex-col justify-between rounded-lg border p-3 text-left transition-colors ${
                        active
                          ? 'border-teal-700 bg-teal-50/80 ring-1 ring-teal-700'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-2">
                        {theme.featuredIds.slice(0, 2).map((cid) => (
                          <ClipartSvg key={cid} id={cid} mode={autoColorMode} className="h-6 w-6 shrink-0" />
                        ))}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">{theme.labelTh}</div>
                        <div className="mt-0.5 text-[11px] text-slate-500 leading-snug">{theme.shortDescTh}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3: Choose Page Count, Ink Mode & Difficulty */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <label className="block text-xs font-semibold text-slate-800 mb-2">
                3. เลือกจำนวนหน้าในชุด (รวมหน้าปกในหน้าแรก)
              </label>
              <div className="grid grid-cols-6 gap-1.5">
                {[5, 10, 15, 20, 26, 30].map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setAutoPageCount(cnt)}
                    className={`rounded-lg border py-2 text-center text-xs font-bold font-mono-num transition-colors ${
                      autoPageCount === cnt
                        ? 'border-teal-700 bg-teal-700 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {cnt} หน้า
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3">
              <label className="block text-xs font-semibold text-slate-800 mb-2">4. โหมดหมึกพิมพ์</label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setAutoColorMode('bw')}
                  className={`rounded-lg border px-2 py-2 text-xs font-semibold ${
                    autoColorMode === 'bw'
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  ขาว-ดำ (TPT นิยม)
                </button>
                <button
                  type="button"
                  onClick={() => setAutoColorMode('color')}
                  className={`rounded-lg border px-2 py-2 text-xs font-semibold ${
                    autoColorMode === 'color'
                      ? 'border-teal-700 bg-teal-50 text-teal-900'
                      : 'border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  สีพาสเทล
                </button>
              </div>
            </div>

            <div className="lg:col-span-4">
              <label className="block text-xs font-semibold text-slate-800 mb-2">5. ระดับความยากง่าย</label>
              <select
                value={autoDifficulty}
                onChange={(e) => setAutoDifficulty(e.target.value as PacketDifficultyMode)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900"
              >
                {autoSkillFocus === 'math_only' ? (
                  <>
                    <option value="progressive">ไต่ระดับง่าย → ยาก (เลข 1 หลัก → 2 หลัก &amp; คูณ)</option>
                    <option value="toddler">เน้นเลข 1 หลัก พื้นฐาน (อนุบาล – ป.1)</option>
                    <option value="prek">เน้นเลข 2 หลัก &amp; การคูณ (ป.1 – ป.3)</option>
                  </>
                ) : (
                  <>
                    <option value="progressive">ไต่ระดับง่าย → ยาก (แนะนำ: ขายได้ทุกช่วงวัย)</option>
                    <option value="toddler">เน้นเส้นหนาสำหรับวัยเตาะแตะ (2–3 ขวบ)</option>
                    <option value="prek">เน้นเส้นมาตรฐานสำหรับอนุบาล (4–5 ขวบ)</option>
                  </>
                )}
              </select>
            </div>
          </div>

          {/* Step 4: Pricing Strategy & Ready Listing Title + Generate CTAs */}
          <div className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-slate-50/80 p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <span className="font-bold text-teal-800">
                  {PAGE_COUNT_PRICING_GUIDE[autoPageCount]?.priceLabel}
                </span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-600">{PAGE_COUNT_PRICING_GUIDE[autoPageCount]?.tipTh}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-slate-700">ชื่อสินค้าแนะนำ (TPT/Etsy):</span>
                <span className="font-medium text-slate-900">{generatedListingTitle}</span>
                <button
                  type="button"
                  onClick={handleCopyListingTitle}
                  className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:bg-slate-100"
                >
                  {copiedListing ? (
                    <>
                      <Check className="h-3 w-3 text-teal-700" />
                      <span className="text-teal-800">คัดลอกแล้ว</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>คัดลอกชื่อ</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setIsTptCopyOpen(true)}
                  className="inline-flex items-center gap-1 rounded border border-teal-300 bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-teal-900 hover:bg-teal-100"
                >
                  <FileText className="h-3 w-3 text-teal-700" />
                  <span>ดูคำอธิบายลงขาย TPT (ถูกกฎ)</span>
                </button>
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer pt-0.5">
                <input
                  type="checkbox"
                  checked={autoIncludeCover}
                  onChange={(e) => setAutoIncludeCover(e.target.checked)}
                  className="h-3.5 w-3.5 rounded text-teal-700"
                />
                <span>สร้างหน้าปกประจำหมวดหมู่ไว้หน้าแรกให้อัตโนมัติ</span>
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {packetPages.length > 0 && (
                <button
                  type="button"
                  onClick={() => handleRunAutoGenerator('append')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>เพิ่มต่อท้ายชุดเดิม</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => handleRunAutoGenerator('replace')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap"
              >
                <Wand2 className="h-4 w-4" />
                <span>
                  {autoSkillFocus === 'math_only' ||
                  autoSkillFocus === 'shapes_only' ||
                  autoSkillFocus === 'alphabet_only'
                    ? `สร้างชุด${selectedAutoSkill.labelTh} ${autoPageCount} หน้า`
                    : `สร้างชุด${selectedAutoSkill.labelTh} ${autoPageCount} หน้า (${selectedAutoTheme.labelTh})`}
                </span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Clean Grouped Category Switcher (hidden when printing) */}
      <div className="no-print rounded-xl border border-slate-200 bg-white p-3 space-y-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-semibold text-slate-400 whitespace-nowrap">
            ใบงานฝึกทักษะ
          </span>
          {[
            { id: 'finemotor' as const, label: 'กล้ามเนื้อมัดเล็ก' },
            { id: 'folding' as const, label: 'พับกระดาษตามเส้น' },
            { id: 'alphabet' as const, label: 'คัด A–Z + รูป' },
            { id: 'matching' as const, label: 'จับคู่ & นับเลข' },
            { id: 'colorbynumber' as const, label: 'ระบายสีตามตัวเลข' },
            { id: 'math' as const, label: 'คณิตศาสตร์' },
            { id: 'wordsearch' as const, label: 'ค้นหาคำศัพท์' },
          ].map((tab) => {
            const isSelected = activeTemplate === tab.id && previewScope === 'current';
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  onChangeTemplate(tab.id);
                  setPreviewScope('current');
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-teal-700 text-white'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2">
          <span className="mr-1 text-[11px] font-semibold text-slate-400 whitespace-nowrap">
            ออกแบบ &amp; หน้าปก
          </span>
          {[
            { id: 'freeform' as const, label: 'ออกแบบอิสระ' },
            { id: 'cover' as const, label: 'หน้าปกชุดใบงาน' },
            { id: 'planner' as const, label: 'แพลนเนอร์มินิมอล' },
            { id: 'budget' as const, label: 'ตารางออมเงิน' },
          ].map((tab) => {
            const isSelected = activeTemplate === tab.id && previewScope === 'current';
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  onChangeTemplate(tab.id);
                  setPreviewScope('current');
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Workspace: Left Configurator + Right Live Sheet Preview */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12 xl:items-start">
        {/* Left Panel: Customization Controls + Packet Builder (no-print) */}
        <aside className="no-print space-y-5 rounded-xl border border-slate-200 bg-white p-5 xl:col-span-4">
          {/* Preview Scope Switcher when Packet has pages */}
          {packetPages.length > 0 && (
            <div className="rounded-lg border border-teal-200 bg-teal-50/70 p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-900">
                  <Layers className="h-4 w-4 text-teal-700" />
                  <span>ชุดใบงานของคุณ ({packetPages.length} หน้า)</span>
                </span>
                <div className="flex rounded-md bg-white p-0.5 border border-teal-200">
                  <button
                    type="button"
                    onClick={() => setPreviewScope('current')}
                    className={`rounded px-2 py-1 text-[11px] font-medium ${
                      previewScope === 'current' ? 'bg-teal-700 text-white' : 'text-slate-600'
                    }`}
                  >
                    หน้ากำลังแต่ง
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewScope('packet')}
                    className={`rounded px-2 py-1 text-[11px] font-medium ${
                      previewScope === 'packet' ? 'bg-teal-700 text-white' : 'text-slate-600'
                    }`}
                  >
                    ดูทั้งชุด
                  </button>
                </div>
              </div>

              <div className="max-h-40 space-y-1 overflow-y-auto pr-1">
                {packetPages.map((p, idx) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-2 rounded bg-white px-2.5 py-1.5 text-xs border border-teal-100"
                  >
                    <span className="truncate font-medium text-slate-800">
                      <span className="font-mono-num text-slate-400 mr-1.5">{idx + 1}.</span>
                      {p.label}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => movePacketPage(idx, -1)}
                        aria-label="เลื่อนขึ้น"
                        className="p-1 text-slate-400 hover:text-slate-700"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => movePacketPage(idx, 1)}
                        aria-label="เลื่อนลง"
                        className="p-1 text-slate-400 hover:text-slate-700"
                      >
                        <ArrowDown className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removePacketPage(p.id)}
                        aria-label="ลบหน้า"
                        className="p-1 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewScope('packet');
                    setIsPreviewOpen(true);
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-teal-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-teal-900 hover:bg-teal-100/60"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>ดูตัวอย่างทั้งเล่ม</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewScope('packet');
                    setIsViewPreviewHelperOpen(true);
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-teal-700 bg-teal-700 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-teal-800"
                >
                  <Presentation className="h-3.5 w-3.5" />
                  <span>ทำ View Preview</span>
                </button>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <h2 className="font-display text-sm font-semibold text-slate-900">
              ตั้งค่าหน้ากระดาษและองค์ประกอบ
            </h2>

            {/* Paper Size */}
            <div>
              <label className="block text-xs font-medium text-slate-700">ขนาดกระดาษมาตรฐาน</label>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaperSize('letter')}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                    paperSize === 'letter'
                      ? 'border-teal-700 bg-teal-50 text-teal-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  US Letter (8.5×11")
                </button>
                <button
                  type="button"
                  onClick={() => setPaperSize('a4')}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                    paperSize === 'a4'
                      ? 'border-teal-700 bg-teal-50 text-teal-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  A4 (สากล/ไทย)
                </button>
              </div>
            </div>

            {/* 1. FINE MOTOR CONTROLS */}
            {activeTemplate === 'finemotor' && (
              <div className="space-y-4 border-t border-slate-100 pt-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700">ประเภทแบบฝึกกล้ามเนื้อมัดเล็ก</label>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {[
                      {
                        id: 'tracing' as const,
                        label: 'ลากเส้นตามรอยประ',
                        defaultTitle: 'Pre-Writing Line Tracing Practice',
                        defaultSub: 'Help the character reach its friend by tracing the dashed lines!',
                      },
                      {
                        id: 'cutting' as const,
                        label: 'ฝึกตัดกรรไกร',
                        defaultTitle: 'Scissor Cutting Skills Practice',
                        defaultSub: 'Hold scissors safely and cut carefully along each dashed line.',
                      },
                      {
                        id: 'shapes' as const,
                        label: 'ลากเส้นรูปทรง',
                        defaultTitle: 'Trace & Color Basic Shapes',
                        defaultSub: 'Trace each dashed shape and its word carefully, then color it!',
                      },
                      {
                        id: 'dots' as const,
                        label: 'จิ้มสี / สติกเกอร์วงกลม',
                        defaultTitle: 'Cotton Swab & Dot Marker Fine Motor',
                        defaultSub: 'Use a cotton swab, dot marker, or sticker to fill each circle.',
                      },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setFmMode(opt.id);
                          setFmTitle(opt.defaultTitle);
                          setFmSubtitle(opt.defaultSub);
                          setPreviewScope('current');
                        }}
                        className={`rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                          fmMode === opt.id
                            ? 'border-teal-700 bg-teal-50 text-teal-900'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">หัวข้อใบงาน (ภาษาอังกฤษสำหรับ TPT)</label>
                  <input
                    type="text"
                    value={fmTitle}
                    onChange={(e) => setFmTitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">คำชี้แจงด้านบน</label>
                  <input
                    type="text"
                    value={fmSubtitle}
                    onChange={(e) => setFmSubtitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>

                {fmMode === 'tracing' && (
                  <div>
                    <label className="block text-xs font-medium text-slate-700">รูปแบบเส้นประ</label>
                    <select
                      value={fmTracingStyle}
                      onChange={(e) => setFmTracingStyle(e.target.value as TracingStyle)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900"
                    >
                      <option value="mixed">ผสมทุกรูปแบบ (แนะนำ)</option>
                      <option value="straight">เส้นตรง &amp; ขั้นบันได (ง่ายสุด)</option>
                      <option value="zigzag">เส้นซิกแซก (ฝึกหักมุม)</option>
                      <option value="waves">เส้นคลื่นโค้ง (ฝึกความพริ้ว)</option>
                    </select>
                  </div>
                )}

                {fmMode === 'cutting' && (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      เลือกรูปแบบหน้าฝึกตัดกรรไกร ({CUTTING_STYLE_LABELS.length} แนว: เส้นตัด + หัวใจ/ดาว/รูปทรง)
                    </label>
                    <div className="space-y-1">
                      {CUTTING_STYLE_LABELS.map((label, idx) => {
                        const active = Math.abs(fmSeed) % CUTTING_STYLE_LABELS.length === idx;
                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() => setFmSeed(idx)}
                            className={`w-full rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-medium transition-colors ${
                              active
                                ? 'border-teal-700 bg-teal-50 text-teal-900'
                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {fmMode === 'dots' && (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      เลือกรูปแบบหน้าจิ้มสี / สติกเกอร์ (6 แนว)
                    </label>
                    <div className="space-y-1">
                      {DOT_STYLE_LABELS.map((label, idx) => {
                        const active = Math.abs(fmSeed) % DOT_STYLE_LABELS.length === idx;
                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() => setFmSeed(idx)}
                            className={`w-full rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-medium transition-colors ${
                              active
                                ? 'border-teal-700 bg-teal-50 text-teal-900'
                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-slate-700">ขนาดเส้นตามช่วงวัย</label>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFmThickness('toddler')}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                        fmThickness === 'toddler'
                          ? 'border-teal-700 bg-teal-50 text-teal-900'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      เส้นหนา (2–3 ขวบ)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFmThickness('prek')}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                        fmThickness === 'prek'
                          ? 'border-teal-700 bg-teal-50 text-teal-900'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      มาตรฐาน (4–5 ขวบ)
                    </button>
                  </div>
                </div>

                {/* Cartoon Clipart Picker for Fine Motor */}
                {fmMode !== 'shapes' && (
                  <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3">
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={fmShowClipart}
                          onChange={(e) => setFmShowClipart(e.target.checked)}
                          className="h-4 w-4 rounded border-slate-300 text-teal-700"
                        />
                        <span>ใส่ตัวการ์ตูนปลอดลิขสิทธิ์</span>
                      </label>
                      {fmShowClipart && (
                        <div className="flex rounded bg-white p-0.5 border border-slate-200">
                          <button
                            type="button"
                            onClick={() => setFmClipartMode('bw')}
                            className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                              fmClipartMode === 'bw' ? 'bg-slate-900 text-white' : 'text-slate-600'
                            }`}
                          >
                            ขาว-ดำ
                          </button>
                          <button
                            type="button"
                            onClick={() => setFmClipartMode('color')}
                            className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                              fmClipartMode === 'color' ? 'bg-teal-700 text-white' : 'text-slate-600'
                            }`}
                          >
                            สีพาสเทล
                          </button>
                        </div>
                      )}
                    </div>

                    {fmShowClipart && (
                      <div className="space-y-2.5">
                        {fmMode === 'tracing' && (
                          <div>
                            <label className="block text-[11px] font-medium text-slate-600 mb-1">
                              จับคู่เรื่องราวยอดฮิต (คลิกเดียว)
                            </label>
                            <div className="flex flex-wrap gap-1">
                              {[
                                { label: 'ผึ้ง→ดอกไม้', s: 'bee', e: 'flower' },
                                { label: 'กระต่าย→แครอท', s: 'bunny', e: 'carrot' },
                                { label: 'รถโรงเรียน→โรงเรียน', s: 'bus', e: 'school' },
                                { label: 'หมู→โรงนาฟาร์ม', s: 'pig', e: 'barn' },
                                { label: 'เรือ→ประภาคาร', s: 'boat', e: 'lighthouse' },
                                { label: 'เพนกวิน→บ้านน้ำแข็ง', s: 'penguin', e: 'igloo' },
                                { label: 'แมว→บ้านน้อย', s: 'cat', e: 'house' },
                                { label: 'จรวด→ดาว', s: 'rocket', e: 'star' },
                              ].map((pair) => (
                                <button
                                  key={pair.label}
                                  type="button"
                                  onClick={() => {
                                    setFmStartClipart(pair.s);
                                    setFmEndClipart(pair.e);
                                  }}
                                  className="rounded border border-slate-200 bg-white px-2 py-1 text-[10px] font-medium text-slate-700 hover:border-teal-500 hover:text-teal-800"
                                >
                                  {pair.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-2.5">
                          {(fmMode === 'tracing' || fmMode === 'dots') && (
                            <div>
                              <label className="block text-[11px] font-medium text-slate-600">การ์ตูนจุดเริ่มต้น (ซ้าย)</label>
                              <select
                                value={fmStartClipart}
                                onChange={(e) => setFmStartClipart(e.target.value)}
                                className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-xs text-slate-900"
                              >
                                {CLIPART_CATEGORIES.map((cat) => (
                                  <optgroup key={cat} label={cat}>
                                    {CLIPART_LIBRARY.filter((c) => c.category === cat).map((c) => (
                                      <option key={c.id} value={c.id}>
                                        {c.nameTh} ({c.nameEn})
                                      </option>
                                    ))}
                                  </optgroup>
                                ))}
                              </select>
                            </div>
                          )}
                          <div className={fmMode === 'tracing' || fmMode === 'dots' ? '' : 'col-span-2'}>
                            <label className="block text-[11px] font-medium text-slate-600">
                              {fmMode === 'tracing' || fmMode === 'dots' ? 'การ์ตูนเป้าหมาย (ขวา)' : 'การ์ตูนปลายทาง'}
                            </label>
                            <select
                              value={fmEndClipart}
                              onChange={(e) => setFmEndClipart(e.target.value)}
                              className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-xs text-slate-900"
                            >
                              {CLIPART_CATEGORIES.map((cat) => (
                                <optgroup key={cat} label={cat}>
                                  {CLIPART_LIBRARY.filter((c) => c.category === cat).map((c) => (
                                    <option key={c.id} value={c.id}>
                                      {c.nameTh} ({c.nameEn})
                                    </option>
                                  ))}
                                </optgroup>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {(fmMode === 'tracing' || fmMode === 'cutting' || fmMode === 'dots') && (
                  <button
                    type="button"
                    onClick={() => setFmSeed((s) => s + 1)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>
                      {fmMode === 'cutting'
                        ? `สุ่มแนวฝึกตัดกรรไกรแบบถัดไป (${(Math.abs(fmSeed) % CUTTING_STYLE_LABELS.length) + 1}/${CUTTING_STYLE_LABELS.length})`
                        : fmMode === 'dots'
                        ? `สุ่มแนวใบงานจิ้มสีแบบถัดไป (${(Math.abs(fmSeed) % DOT_STYLE_LABELS.length) + 1}/${DOT_STYLE_LABELS.length})`
                        : 'สลับลำดับเส้นเพื่อทำหน้าใหม่'}
                    </span>
                  </button>
                )}
              </div>
            )}

            {/* 1.2 PAPER FOLDING ALONG LINES CONTROLS */}
            {activeTemplate === 'folding' && (
              <div className="space-y-4 border-t border-slate-100 pt-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    เลือกรูปแบบใบงานพับกระดาษตามเส้น ({FOLDING_TEMPLATES.length} แบบ)
                  </label>
                  <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
                    {FOLDING_TEMPLATES.map((tpl) => {
                      const active = foldTemplateId === tpl.id;
                      return (
                        <button
                          key={tpl.id}
                          type="button"
                          onClick={() => {
                            setFoldTemplateId(tpl.id);
                            setFoldTitle(tpl.titleEn);
                            setFoldSubtitle(tpl.subtitleEn);
                            setPreviewScope('current');
                          }}
                          className={`w-full rounded-lg border px-2.5 py-2 text-left transition-colors ${
                            active
                              ? 'border-teal-700 bg-teal-50 text-teal-950'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <div className="text-xs font-semibold">{tpl.labelTh}</div>
                          <div className="mt-0.5 text-[11px] text-slate-500">{tpl.shortDescTh}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">หัวข้อใบงาน (ภาษาอังกฤษ)</label>
                  <input
                    type="text"
                    value={foldTitle}
                    onChange={(e) => setFoldTitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">คำชี้แจง (Directions)</label>
                  <input
                    type="text"
                    value={foldSubtitle}
                    onChange={(e) => setFoldSubtitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900"
                  />
                </div>

                <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50/70 p-3">
                  <label className="flex items-center gap-2 text-xs font-medium text-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={foldShowCutGuides}
                      onChange={(e) => setFoldShowCutGuides(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-teal-700"
                    />
                    <span>แสดงเส้นตัดขอบทึบและไอคอนกรรไกร</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs font-medium text-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={foldShowStepNumbers}
                      onChange={(e) => setFoldShowStepNumbers(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-teal-700"
                    />
                    <span>แสดงตัวเลขลำดับการพับ (Step 1, 2, 3...)</span>
                  </label>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-slate-700">การ์ตูนตกแต่งบนแบบพับ</label>
                    <div className="flex rounded bg-slate-100 p-0.5">
                      <button
                        type="button"
                        onClick={() => setFoldClipartMode('bw')}
                        className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                          foldClipartMode === 'bw' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                        }`}
                      >
                        ขาว-ดำ
                      </button>
                      <button
                        type="button"
                        onClick={() => setFoldClipartMode('color')}
                        className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                          foldClipartMode === 'color' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                        }`}
                      >
                        สีพาสเทล
                      </button>
                    </div>
                  </div>
                  <select
                    value={foldClipartId}
                    onChange={(e) => setFoldClipartId(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900"
                  >
                    {CLIPART_CATEGORIES.map((cat) => (
                      <optgroup key={cat} label={cat}>
                        {CLIPART_LIBRARY.filter((c) => c.category === cat).map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.nameTh} ({c.nameEn})
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={handleAddAllFoldingPacket}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-teal-700 bg-teal-50 px-3 py-2.5 text-xs font-semibold text-teal-900 transition-colors hover:bg-teal-100"
                >
                  <Layers className="h-4 w-4 text-teal-700" />
                  <span>เพิ่มครบทั้ง {FOLDING_TEMPLATES.length} แบบพับกระดาษเข้าชุดขาย</span>
                </button>
              </div>
            )}

            {/* 1.5 ALPHABET A-Z CONTROLS */}
            {activeTemplate === 'alphabet' && (() => {
              const currentEntry =
                ALPHABET_ENTRIES.find((e) => e.letter === alphaLetter) ?? ALPHABET_ENTRIES[0];
              const currentIdx = ALPHABET_ENTRIES.findIndex((e) => e.letter === currentEntry.letter);
              return (
                <div className="space-y-4 border-t border-slate-100 pt-4">
                  <div className="flex items-center justify-between rounded-lg border border-teal-200 bg-teal-50/70 px-3 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <ClipartSvg
                        id={currentEntry.clipartId}
                        mode={alphaClipartMode}
                        className="h-9 w-9 shrink-0 rounded-md bg-white p-0.5 border border-teal-200"
                      />
                      <div>
                        <div className="text-xs font-bold text-slate-900">
                          {currentEntry.letter} {currentEntry.lower} · {currentEntry.word} ({currentEntry.wordTh})
                        </div>
                        <div className="text-[11px] text-slate-600">
                          ตัวพิมพ์ใหญ่-เล็ก + รูปภาพ + บรรทัดเส้นประ 3 เส้น
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          const prevIdx = (currentIdx - 1 + ALPHABET_ENTRIES.length) % ALPHABET_ENTRIES.length;
                          setAlphaLetter(ALPHABET_ENTRIES[prevIdx].letter);
                        }}
                        className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        ก่อนหน้า
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const nextIdx = (currentIdx + 1) % ALPHABET_ENTRIES.length;
                          setAlphaLetter(ALPHABET_ENTRIES[nextIdx].letter);
                        }}
                        className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        ถัดไป
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      เลือกตัวอักษร A–Z (คลิกเพื่อดูและแต่งทีละตัว)
                    </label>
                    <div className="grid grid-cols-7 gap-1.5">
                      {ALPHABET_ENTRIES.map((item) => {
                        const active = item.letter === currentEntry.letter;
                        return (
                          <button
                            key={item.letter}
                            type="button"
                            onClick={() => setAlphaLetter(item.letter)}
                            title={`${item.letter}${item.lower} · ${item.word} (${item.wordTh})`}
                            className={`rounded-lg border py-1.5 text-center font-display text-xs font-bold transition-colors ${
                              active
                                ? 'border-teal-700 bg-teal-700 text-white'
                                : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                            }`}
                          >
                            {item.letter}{item.lower}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      รูปแบบการจัดวางหน้ากระดาษ
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setAlphaLayoutMode('single')}
                        className={`rounded-lg border px-2.5 py-2 text-xs font-medium ${
                          alphaLayoutMode === 'single'
                            ? 'border-teal-700 bg-teal-50 text-teal-900'
                            : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        1 ตัวอักษร/หน้า (ครบ 4 บรรทัด)
                      </button>
                      <button
                        type="button"
                        onClick={() => setAlphaLayoutMode('pair')}
                        className={`rounded-lg border px-2.5 py-2 text-xs font-medium ${
                          alphaLayoutMode === 'pair'
                            ? 'border-teal-700 bg-teal-50 text-teal-900'
                            : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        2 ตัวอักษร/หน้า (Aa &amp; Bb)
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      สีของภาพประกอบคำศัพท์
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setAlphaClipartMode('bw')}
                        className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                          alphaClipartMode === 'bw'
                            ? 'border-slate-900 bg-slate-900 text-white'
                            : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        ขาว-ดำ (ให้เด็กระบายสี)
                      </button>
                      <button
                        type="button"
                        onClick={() => setAlphaClipartMode('color')}
                        className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                          alphaClipartMode === 'color'
                            ? 'border-teal-700 bg-teal-50 text-teal-900'
                            : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        สีพาสเทลสดใส
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      หัวข้อใบงาน (เว้นว่างเพื่อตั้งชื่อตามตัวอักษรอัตโนมัติ)
                    </label>
                    <input
                      type="text"
                      value={alphaTitle}
                      onChange={(e) => setAlphaTitle(e.target.value)}
                      placeholder={`Alphabet Practice: Letter ${currentEntry.letter}${currentEntry.lower}`}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700">คำชี้แจง (Directions)</label>
                    <input
                      type="text"
                      value={alphaSubtitle}
                      onChange={(e) => setAlphaSubtitle(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleAddFullAlphabetPacket}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-teal-700 bg-teal-50 px-3 py-2.5 text-xs font-semibold text-teal-900 transition-colors hover:bg-teal-100"
                  >
                    <Layers className="h-4 w-4 text-teal-700" />
                    <span>
                      {alphaLayoutMode === 'single'
                        ? 'เพิ่มครบทั้ง A–Z (26 หน้า) เข้าชุดขาย'
                        : 'เพิ่มครบทั้ง A–Z แบบคู่ (13 หน้า) เข้าชุดขาย'}
                    </span>
                  </button>
                </div>
              );
            })()}

            {/* 2. MATCHING & COUNTING CONTROLS */}
            {activeTemplate === 'matching' && (
              <div className="space-y-4 border-t border-slate-100 pt-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700">รูปแบบกิจกรรมเด็กเล็ก</label>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActType('matching');
                        setActTitle('Match the Cute Pictures!');
                        setActSubtitle('Draw a line from each picture on the left to its match on the right.');
                      }}
                      className={`rounded-lg border px-2.5 py-2 text-xs font-medium ${
                        actType === 'matching'
                          ? 'border-teal-700 bg-teal-50 text-teal-900'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      ลากเส้นจับคู่ภาพ
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActType('counting');
                        setActTitle('Count and Color!');
                        setActSubtitle('Count the pictures in each box and color the matching number.');
                      }}
                      className={`rounded-lg border px-2.5 py-2 text-xs font-medium ${
                        actType === 'counting'
                          ? 'border-teal-700 bg-teal-50 text-teal-900'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      นับจำนวน &amp; ระบายสีเลข
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">หัวข้อใบงาน</label>
                  <input
                    type="text"
                    value={actTitle}
                    onChange={(e) => setActTitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">คำชี้แจง</label>
                  <input
                    type="text"
                    value={actSubtitle}
                    onChange={(e) => setActSubtitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-slate-700">เลือกตัวการ์ตูน 4 ตัว</label>
                    <div className="flex rounded bg-slate-100 p-0.5">
                      <button
                        type="button"
                        onClick={() => setActClipartMode('bw')}
                        className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                          actClipartMode === 'bw' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                        }`}
                      >
                        ขาว-ดำ
                      </button>
                      <button
                        type="button"
                        onClick={() => setActClipartMode('color')}
                        className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                          actClipartMode === 'color' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                        }`}
                      >
                        สีพาสเทล
                      </button>
                    </div>
                  </div>
                  <select
                    value={pickerCategory}
                    onChange={(e) => setPickerCategory(e.target.value as 'ทั้งหมด' | ClipartCategory)}
                    className="mt-2 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                  >
                    <option value="ทั้งหมด">ทุกหมวดหมู่ ({CLIPART_LIBRARY.length} ตัว)</option>
                    {CLIPART_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <div className="mt-2 grid max-h-48 grid-cols-4 gap-1.5 overflow-y-auto pr-1">
                    {CLIPART_LIBRARY.filter((c) => pickerCategory === 'ทั้งหมด' || c.category === pickerCategory).map((c) => {
                      const active = actCliparts.includes(c.id);
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => toggleActClipart(c.id)}
                          title={c.nameTh}
                          className={`flex flex-col items-center rounded-lg border p-1.5 transition-colors ${
                            active
                              ? 'border-teal-700 bg-teal-50'
                              : 'border-slate-200 bg-white hover:bg-slate-50'
                          }`}
                        >
                          <ClipartSvg id={c.id} mode={actClipartMode} className="h-7 w-7" />
                          <span className="mt-0.5 text-[10px] text-slate-700 truncate w-full text-center">
                            {c.nameTh}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActSeed((s) => s + 1)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>สุ่มตำแหน่ง / จำนวนใหม่</span>
                </button>
              </div>
            )}

            {/* 3. COVER PAGE CONTROLS */}
            {activeTemplate === 'cover' && (
              <div className="space-y-4 border-t border-slate-100 pt-4">
                {/* Auto-Match from Packet */}
                <button
                  type="button"
                  onClick={handleAutoMatchCoverFromPacket}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-teal-300 bg-teal-50 px-3 py-2.5 text-xs font-semibold text-teal-900 transition-colors hover:bg-teal-100"
                >
                  <Wand2 className="h-4 w-4 text-teal-700" />
                  <span>
                    {packetPages.some((p) => p.kind !== 'cover')
                      ? `ดึงภาพและเนื้อหาจากชุดใบงาน (${packetPages.filter((p) => p.kind !== 'cover').length} หน้า) อัตโนมัติ`
                      : 'ดึงการ์ตูนและหัวข้อจากใบงานที่ทำอยู่'}
                  </span>
                </button>

                {/* Quick Niche Presets */}
                <div>
                  <label className="block text-xs font-medium text-slate-700">ชุดธีมหน้าปกสำเร็จรูปตามแนวใบงาน</label>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {COVER_THEME_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => applyCoverPreset(preset)}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-700 hover:border-teal-500 hover:bg-teal-50/60 hover:text-teal-900"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Layout Style */}
                <div>
                  <label className="block text-xs font-medium text-slate-700">สไตล์การจัดวางหน้าปก</label>
                  <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                    {[
                      { id: 'showcase' as const, label: 'โชว์หน้าตัวอย่าง (ขายดี TPT)' },
                      { id: 'playful' as const, label: 'สดใส + เส้นประเด็กเล็ก' },
                      { id: 'storybook' as const, label: 'นิทาน / มอนเตสซอรี่' },
                      { id: 'coloring' as const, label: 'ขาวดำให้เด็กระบายสีเอง' },
                      { id: 'minimal' as const, label: 'มินิมอล Etsy คลาสสิก' },
                    ].map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => {
                          setCoverLayout(st.id);
                          if (st.id === 'coloring') {
                            setCoverClipartMode('bw');
                          }
                        }}
                        className={`rounded-lg border px-2.5 py-2 text-left text-[11px] font-medium transition-colors ${
                          coverLayout === st.id
                            ? 'border-teal-700 bg-teal-50 text-teal-900'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Palettes */}
                <div>
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-medium text-slate-700">ชุดสีหน้าปก</label>
                    <div className="flex rounded bg-slate-100 p-0.5">
                      <button
                        type="button"
                        onClick={() => setCoverClipartMode('color')}
                        className={`rounded px-2 py-0.5 text-[10px] font-medium ${
                          coverClipartMode === 'color' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                        }`}
                      >
                        การ์ตูนสี
                      </button>
                      <button
                        type="button"
                        onClick={() => setCoverClipartMode('bw')}
                        className={`rounded px-2 py-0.5 text-[10px] font-medium ${
                          coverClipartMode === 'bw' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                        }`}
                      >
                        ขาว-ดำ
                      </button>
                    </div>
                  </div>
                  <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'teal' as const, label: 'เขียว Teal' },
                      { id: 'coral' as const, label: 'ส้มชมพูสดใส' },
                      { id: 'sunshine' as const, label: 'เหลืองอบอุ่น' },
                      { id: 'sage' as const, label: 'เขียวเสจ' },
                      { id: 'berry' as const, label: 'ม่วงพาสเทล' },
                      { id: 'bw' as const, label: 'ดำประหยัดหมึก' },
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setCoverAccent(t.id)}
                        className={`rounded-lg border px-2 py-1.5 text-[11px] font-medium ${
                          coverAccent === t.id
                            ? 'border-teal-700 bg-teal-50 text-teal-900'
                            : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Text Fields */}
                <div>
                  <label className="block text-xs font-medium text-slate-700">ชื่อชุดใบงานบนหน้าปก</label>
                  <input
                    type="text"
                    value={coverTitle}
                    onChange={(e) => setCoverTitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">คำโปรยรายละเอียด</label>
                  <input
                    type="text"
                    value={coverSubtitle}
                    onChange={(e) => setCoverSubtitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-700">แถบจุดเด่น</label>
                    <input
                      type="text"
                      value={coverRibbon}
                      onChange={(e) => setCoverRibbon(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-2 py-1.5 text-[11px] text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-700">ระดับชั้น / อายุ</label>
                    <input
                      type="text"
                      value={coverAgeLabel}
                      onChange={(e) => setCoverAgeLabel(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-2 py-1.5 text-[11px] text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-700">จำนวนหน้า</label>
                    <input
                      type="text"
                      value={coverPageCount}
                      onChange={(e) => setCoverPageCount(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-2 py-1.5 text-[11px] text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    หัวข้อ &ldquo;สิ่งที่ได้ในชุดนี้&rdquo; (1 บรรทัด/ข้อ)
                  </label>
                  <textarea
                    rows={3}
                    value={coverWhatsInsideText}
                    onChange={(e) => setCoverWhatsInsideText(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={coverShowBelongsTo}
                    onChange={(e) => setCoverShowBelongsTo(e.target.checked)}
                    className="h-3.5 w-3.5 rounded text-teal-700"
                  />
                  <span>ใส่ช่องเขียนชื่อเจ้าของสมุด (This Book Belongs To)</span>
                </label>

                <div>
                  <label className="block text-xs font-medium text-slate-700">เลือกการ์ตูนโชว์หน้าปก 4 ตัว</label>
                  <select
                    value={pickerCategory}
                    onChange={(e) => setPickerCategory(e.target.value as 'ทั้งหมด' | ClipartCategory)}
                    className="mt-1.5 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                  >
                    <option value="ทั้งหมด">ทุกหมวดหมู่ ({CLIPART_LIBRARY.length} ตัว)</option>
                    {CLIPART_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <div className="mt-2 grid max-h-44 grid-cols-4 gap-1.5 overflow-y-auto pr-1">
                    {CLIPART_LIBRARY.filter((c) => pickerCategory === 'ทั้งหมด' || c.category === pickerCategory).map((c) => {
                      const active = coverFeatured.includes(c.id);
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => toggleCoverFeatured(c.id)}
                          className={`flex flex-col items-center rounded-lg border p-1.5 ${
                            active ? 'border-teal-700 bg-teal-50' : 'border-slate-200 bg-white'
                          }`}
                        >
                          <ClipartSvg id={c.id} mode={coverClipartMode} className="h-7 w-7" />
                          <span className="mt-0.5 text-[10px] text-slate-700 truncate w-full text-center">
                            {c.nameTh}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* 2. FREEFORM CANVAS TOOLBOX */}
            {activeTemplate === 'freeform' && (
              <FreeformToolboxControls
                config={freeformConfig}
                onChangeConfig={(patch) => setFreeformConfig((prev) => ({ ...prev, ...patch }))}
                selectedElement={selectedElement}
                onAddElement={handleAddFreeformElement}
                onUpdateElement={handleUpdateFreeformElement}
                onDuplicateElement={handleDuplicateFreeformElement}
                onDeleteElement={handleDeleteFreeformElement}
              />
            )}

            {/* 4. COLOR BY NUMBER (ENGLISH) */}
            {activeTemplate === 'colorbynumber' && (
              <div className="space-y-4 border-t border-slate-100 pt-4">
                {/* Non-Repeating Random Scene Button */}
                <div className="rounded-lg border border-teal-200 bg-teal-50/70 p-3 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-teal-950">สุ่มภาพแบบไม่ซ้ำกัน</span>
                    <span className="font-mono-num text-[11px] font-semibold text-teal-800">
                      เหลือ {cbnRemainingPool.length}/{COLOR_BY_NUMBER_SCENES.length} ภาพในรอบนี้
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleRandomizeCbnScene}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-700 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800"
                  >
                    <Shuffle className="h-3.5 w-3.5" />
                    <span>สุ่มภาพระบายสีใหม่ (ไม่ซ้ำ)</span>
                  </button>
                  <label className="flex items-center gap-2 text-[11px] text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={cbnRandomAlsoMode}
                      onChange={(e) => setCbnRandomAlsoMode(e.target.checked)}
                      className="h-3.5 w-3.5 rounded border-slate-300 text-teal-700"
                    />
                    <span>สุ่มสลับโหมด ตัวเลข / บวกเลข ไปด้วย</span>
                  </label>
                  <div className="border-t border-teal-200/70 pt-2">
                    <div className="text-[11px] font-semibold text-slate-700 mb-1.5">
                      สร้างชุดสุ่มหลายหน้าแบบไม่ซ้ำเข้า Packet ทันที:
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { count: 5, label: 'สุ่ม 5 หน้า' },
                        { count: 10, label: 'สุ่ม 10 หน้า' },
                        { count: COLOR_BY_NUMBER_SCENES.length, label: `สุ่มครบ ${COLOR_BY_NUMBER_SCENES.length} ภาพ` },
                      ].map((batch) => (
                        <button
                          key={batch.count}
                          type="button"
                          onClick={() => handleGenerateRandomCbnBatch(batch.count)}
                          className="rounded-md border border-teal-300 bg-white px-2 py-1.5 text-[11px] font-semibold text-teal-900 hover:bg-teal-100/60"
                        >
                          {batch.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    เลือกภาพระบายสีตามตัวเลข ({COLOR_BY_NUMBER_SCENES.length} ภาพ: สัตว์ อวกาศ หุ่นยนต์ ปราสาท ขนม ยานพาหนะ)
                  </label>
                  <div className="grid grid-cols-2 gap-1.5 max-h-56 overflow-y-auto pr-1">
                    {COLOR_BY_NUMBER_SCENES.map((scene) => {
                      const active = cbnSceneId === scene.id;
                      const alreadyDrawn = !cbnRemainingPool.includes(scene.id) && !active;
                      return (
                        <button
                          key={scene.id}
                          type="button"
                          onClick={() => {
                            setCbnSceneId(scene.id);
                            setCbnRemainingPool((prev) => prev.filter((id) => id !== scene.id));
                            setCbnTitle(
                              cbnMode === 'addition'
                                ? scene.titleEn.replace('Color by Number:', 'Color by Sum:')
                                : scene.titleEn
                            );
                          }}
                          className={`flex items-center justify-between gap-1 rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                            active
                              ? 'border-teal-700 bg-teal-50 text-teal-900'
                              : alreadyDrawn
                              ? 'border-slate-200 bg-slate-50/70 text-slate-500 hover:bg-slate-100'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span className="truncate">{scene.labelTh}</span>
                          {alreadyDrawn && <Check className="h-3 w-3 shrink-0 text-teal-600" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    รูปแบบโจทย์ในช่องระบายสี
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCbnMode('numbers');
                        const meta = COLOR_BY_NUMBER_SCENES.find((s) => s.id === cbnSceneId);
                        if (meta) setCbnTitle(meta.titleEn);
                        setCbnDirections('Directions: Color the picture by number using the color key below.');
                      }}
                      className={`rounded-lg border px-2.5 py-2 text-xs font-medium ${
                        cbnMode === 'numbers'
                          ? 'border-teal-700 bg-teal-50 text-teal-900'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      ตัวเลข 1–7 (อนุบาล)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCbnMode('addition');
                        const meta = COLOR_BY_NUMBER_SCENES.find((s) => s.id === cbnSceneId);
                        if (meta) setCbnTitle(meta.titleEn.replace('Color by Number:', 'Color by Sum:'));
                        setCbnDirections('Directions: Add the numbers and color each space using the color key below.');
                      }}
                      className={`rounded-lg border px-2.5 py-2 text-xs font-medium ${
                        cbnMode === 'addition'
                          ? 'border-teal-700 bg-teal-50 text-teal-900'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      บวกเลขง่าย (Color by Sum)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">หัวข้อใบงาน (ภาษาอังกฤษ)</label>
                  <input
                    type="text"
                    value={cbnTitle}
                    onChange={(e) => setCbnTitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">คำชี้แจง (Directions)</label>
                  <input
                    type="text"
                    value={cbnDirections}
                    onChange={(e) => setCbnDirections(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900"
                  />
                </div>

                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={cbnIncludeKey}
                    onChange={(e) => setCbnIncludeKey(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-teal-700"
                  />
                  <span>สร้างหน้าเฉลยแบบลงสีแล้ว (Answer Key)</span>
                </label>
              </div>
            )}

            {/* 4. MATH CONTROLS */}
            {activeTemplate === 'math' && (
              <div className="space-y-4 border-t border-slate-100 pt-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700">หัวข้อใบงาน (ภาษาอังกฤษ)</label>
                  <input
                    type="text"
                    value={mathTitle}
                    onChange={(e) => setMathTitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">คำชี้แจงด้านบน</label>
                  <input
                    type="text"
                    value={mathSubtitle}
                    onChange={(e) => setMathSubtitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700">ประเภทโจทย์</label>
                    <select
                      value={mathOp}
                      onChange={(e) => setMathOp(e.target.value as MathOp)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900"
                    >
                      <option value="addition">การบวก (+)</option>
                      <option value="subtraction">การลบ (-)</option>
                      <option value="multiplication">การคูณ (×)</option>
                      <option value="mixed">บวกและลบผสม (+ / -)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700">จำนวนหลักตัวเลข</label>
                    <select
                      value={mathDigits}
                      onChange={(e) => setMathDigits(Number(e.target.value) as MathDigits)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900"
                    >
                      <option value={1}>1 หลัก (อนุบาล-ป.1)</option>
                      <option value={2}>2 หลัก (ป.1-ป.3)</option>
                      <option value={3}>3 หลัก (ป.3-ป.4)</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {([12, 20, 24] as const).map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setMathCount(cnt)}
                      className={`rounded-lg border px-2 py-1.5 text-xs font-medium font-mono-num ${
                        mathCount === cnt
                          ? 'border-teal-700 bg-teal-50 text-teal-900'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      {cnt} ข้อ
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setMathSeed((s) => s + 1)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>สุ่มโจทย์ชุดใหม่</span>
                </button>
                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={mathIncludeKey}
                    onChange={(e) => setMathIncludeKey(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-teal-700"
                  />
                  <span>สร้างหน้าเฉลย (Answer Key)</span>
                </label>
                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={mathShowDecor}
                    onChange={(e) => setMathShowDecor(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-teal-700"
                  />
                  <span>ใส่ภาพการ์ตูนและดาวรางวัลตกแต่งเล็กน้อย (น่ารัก ไม่รก)</span>
                </label>
              </div>
            )}

            {/* 5. WORD SEARCH CONTROLS */}
            {activeTemplate === 'wordsearch' && (
              <div className="space-y-4 border-t border-slate-100 pt-4">
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(WORD_PRESETS).map(([key, preset]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setWsTitle(preset.title);
                        setWsWordsText(preset.words.join('\n'));
                        setWsSeed((s) => s + 1);
                      }}
                      className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      {preset.title.replace(' Word Search', '')}
                    </button>
                  ))}
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">ชื่อใบงาน (ภาษาอังกฤษ)</label>
                  <input
                    type="text"
                    value={wsTitle}
                    onChange={(e) => setWsTitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">รายการคำศัพท์ (1 บรรทัด/คำ)</label>
                  <textarea
                    rows={5}
                    value={wsWordsText}
                    onChange={(e) => setWsWordsText(e.target.value)}
                    className="font-mono-num mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 uppercase"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {([10, 12] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setWsSize(sz)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium font-mono-num ${
                        wsSize === sz ? 'border-teal-700 bg-teal-50 text-teal-900' : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      ตาราง {sz}×{sz}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setWsSeed((s) => s + 1)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>จัดเรียงตารางใหม่</span>
                </button>
                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={wsIncludeKey}
                    onChange={(e) => setWsIncludeKey(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-teal-700"
                  />
                  <span>สร้างหน้าเฉลย</span>
                </label>
              </div>
            )}

            {/* 6. PLANNER CONTROLS */}
            {activeTemplate === 'planner' && (
              <div className="space-y-4 border-t border-slate-100 pt-4">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPlannerMode('daily');
                      setPlannerTitle('DAILY FOCUS PLANNER');
                    }}
                    className={`rounded-lg border px-3 py-2 text-xs font-medium ${
                      plannerMode === 'daily' ? 'border-teal-700 bg-teal-50 text-teal-900' : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    รายวัน (Daily)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPlannerMode('weekly');
                      setPlannerTitle('WEEKLY OVERVIEW');
                    }}
                    className={`rounded-lg border px-3 py-2 text-xs font-medium ${
                      plannerMode === 'weekly' ? 'border-teal-700 bg-teal-50 text-teal-900' : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    รายสัปดาห์ (Weekly)
                  </button>
                </div>
                <input
                  type="text"
                  value={plannerTitle}
                  onChange={(e) => setPlannerTitle(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                />
                <select
                  value={plannerTheme}
                  onChange={(e) => setPlannerTheme(e.target.value as ThemeColor)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
                >
                  {Object.entries(THEME_STYLES).map(([key, val]) => (
                    <option key={key} value={key}>
                      {val.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* 7. BUDGET CONTROLS */}
            {activeTemplate === 'budget' && (
              <div className="space-y-4 border-t border-slate-100 pt-4">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setBudgetMode('savings');
                      setBudgetTitle('$1,000 SAVINGS CHALLENGE');
                    }}
                    className={`rounded-lg border px-3 py-2 text-xs font-medium ${
                      budgetMode === 'savings' ? 'border-teal-700 bg-teal-50 text-teal-900' : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    ตารางออมเงิน
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBudgetMode('ledger');
                      setBudgetTitle('MONTHLY BUDGET TRACKER');
                    }}
                    className={`rounded-lg border px-3 py-2 text-xs font-medium ${
                      budgetMode === 'ledger' ? 'border-teal-700 bg-teal-50 text-teal-900' : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    รายรับ-รายจ่าย
                  </button>
                </div>
                <input
                  type="text"
                  value={budgetTitle}
                  onChange={(e) => setBudgetTitle(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={budgetCurrency}
                    onChange={(e) => setBudgetCurrency(e.target.value)}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900"
                  >
                    <option value="$">$ (USD)</option>
                    <option value="£">£ (GBP)</option>
                    <option value="€">€ (EUR)</option>
                    <option value="฿">฿ (THB)</option>
                  </select>
                  {budgetMode === 'savings' && (
                    <input
                      type="number"
                      min={100}
                      step={100}
                      value={budgetTarget}
                      onChange={(e) => setBudgetTarget(Math.max(100, Number(e.target.value) || 1000))}
                      className="font-mono-num rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900"
                    />
                  )}
                </div>
                {budgetMode === 'savings' && (
                  <div className="grid grid-cols-2 gap-2">
                    {([25, 50] as const).map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => setBudgetBoxCount(cnt)}
                        className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium font-mono-num ${
                          budgetBoxCount === cnt ? 'border-teal-700 bg-teal-50 text-teal-900' : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        {cnt} ช่องออม
                      </button>
                    ))}
                  </div>
                )}
                <select
                  value={budgetTheme}
                  onChange={(e) => setBudgetTheme(e.target.value as ThemeColor)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
                >
                  {Object.entries(THEME_STYLES).map(([key, val]) => (
                    <option key={key} value={key}>
                      {val.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Add to Packet Button (for Preschool & Cover templates) */}
            {canAddToPacket && (
              <button
                type="button"
                onClick={handleAddCurrentPageToPacket}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
              >
                <Plus className="h-4 w-4" />
                <span>เพิ่มหน้านี้เข้าชุดขาย (Packet)</span>
              </button>
            )}

            {/* Shop Name & TOU Compliance Footer */}
            <div className="space-y-3 border-t border-slate-100 pt-4">
              <div>
                <label className="block text-xs font-medium text-slate-700">ชื่อร้านของคุณ (แสดงท้ายหน้าและหน้า TOU)</label>
                <input
                  type="text"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeTouPage}
                  onChange={(e) => setIncludeTouPage(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700"
                />
                <span>
                  <span className="font-semibold text-slate-900">แนบหน้า Terms of Use (TOU) ปิดท้ายไฟล์</span>
                  <span className="block text-slate-500 mt-0.5">
                    ถูกต้องตามมาตรฐาน TPT และป้องกันการนำไปขายต่อ
                  </span>
                </span>
              </label>
            </div>
          </div>
        </aside>

        {/* Right Panel: Live Print-Ready Preview Canvas */}
        <div className="xl:col-span-8 overflow-x-auto pb-6">
          <div ref={printAreaRef} className="print-only-container flex flex-col items-center gap-6">
            {studioPages.map((page) => (
              <div key={page.id} className="contents">
                {page.node}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full-Screen Preview & PDF Export Modal */}
      <PdfPreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        pages={modalPages}
        paperSize={paperSize}
        onDownloadPdf={handleDownloadPdf}
        isExporting={isExportingPdf}
        exportProgress={exportProgress}
        exportError={exportError}
        onBrowserPrint={handlePrintPdf}
        printHintVisible={printBlockedHint}
        onOpenViewPreviewHelper={() => setIsViewPreviewHelperOpen(true)}
      />

      {/* View Preview Helper Modal for TPT / Etsy Listing Images & Preview PDF */}
      <ViewPreviewHelperModal
        isOpen={isViewPreviewHelperOpen}
        onClose={() => setIsViewPreviewHelperOpen(false)}
        pages={viewPreviewModalPages}
        paperSize={paperSize}
        defaultTitle={viewPreviewDefaults.title}
        defaultSubtitle={viewPreviewDefaults.subtitle}
        shopName={shopName}
        defaultHighlights={viewPreviewDefaults.highlights}
      />

      {/* TPT Compliant Description & Trademark-Safe Copy Modal */}
      <TptListingCopyModal
        isOpen={isTptCopyOpen}
        onClose={() => setIsTptCopyOpen(false)}
        listingInput={{
          activeTemplate,
          packetPages,
          previewScope,
          autoSkillFocus,
          autoThemeId,
          totalPageCount,
          customTitle: viewPreviewDefaults.title,
          customSubtitle: viewPreviewDefaults.subtitle,
          includeAnswerKey:
            (activeTemplate === 'math' && mathIncludeKey) ||
            (activeTemplate === 'wordsearch' && wsIncludeKey) ||
            (activeTemplate === 'colorbynumber' && cbnIncludeKey),
          includeTouPage,
        }}
      />
    </div>
  );
}
