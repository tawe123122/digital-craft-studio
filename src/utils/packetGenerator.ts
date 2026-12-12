import type { ClipartMode } from '../data/clipartLibrary';
import type { FineMotorMode, StrokeThickness, TracingStyle } from '../components/FineMotorPreview';
import type {
  CoverAccentTheme,
  CoverLayoutStyle,
  CoverTopicCategory,
  MiniPreviewType,
} from '../components/PreschoolExtrasPreview';
import type { CanvasElement, CanvasElementKind, FreeformPageConfig } from '../components/FreeformCanvas';
import {
  COLOR_BY_NUMBER_SCENES,
  type ColorByNumberMode,
  type ColorByNumberSceneId,
} from '../components/ColorByNumberPreview';
import {
  ALPHABET_ENTRIES,
  type AlphabetLayoutMode,
} from '../components/AlphabetPreview';
import {
  FOLDING_TEMPLATES,
  type PaperFoldingTemplateId,
} from '../components/PaperFoldingPreview';

export type PacketPageSnapshot =
  | {
      id: string;
      label: string;
      kind: 'finemotor';
      fmMode: FineMotorMode;
      fmTracingStyle: TracingStyle;
      fmThickness: StrokeThickness;
      fmTitle: string;
      fmSubtitle: string;
      fmSeed: number;
      startClipartId: string;
      endClipartId: string;
      clipartMode: ClipartMode;
      showClipart: boolean;
    }
  | {
      id: string;
      label: string;
      kind: 'matching';
      activityType: 'matching' | 'counting';
      title: string;
      subtitle: string;
      clipartMode: ClipartMode;
      selectedCliparts: string[];
      seed: number;
    }
  | {
      id: string;
      label: string;
      kind: 'cover';
      title: string;
      subtitle: string;
      ageLabel: string;
      pageCountLabel: string;
      featuredIds: string[];
      accentTheme: CoverAccentTheme;
      layout: CoverLayoutStyle;
      ribbonText: string;
      whatsInside: string[];
      showBelongsTo: boolean;
      clipartMode: ClipartMode;
      miniPreviewTypes: MiniPreviewType[];
      topicCategory?: CoverTopicCategory;
    }
  | {
      id: string;
      label: string;
      kind: 'freeform';
      config: FreeformPageConfig;
    }
  | {
      id: string;
      label: string;
      kind: 'colorbynumber';
      sceneId: ColorByNumberSceneId;
      title: string;
      directions: string;
      mode: ColorByNumberMode;
      showFilledAnswer?: boolean;
    }
  | {
      id: string;
      label: string;
      kind: 'math';
      title: string;
      subtitle: string;
      problems: { id: number; a: number; b: number; op: '+' | '-' | '×'; answer: number }[];
      count: 12 | 20 | 24;
      showDecorations: boolean;
      decorPair: [string, string];
      isAnswerKey?: boolean;
    }
  | {
      id: string;
      label: string;
      kind: 'alphabet';
      letter: string;
      layoutMode: AlphabetLayoutMode;
      title?: string;
      subtitle?: string;
      clipartMode: ClipartMode;
    }
  | {
      id: string;
      label: string;
      kind: 'folding';
      templateId: PaperFoldingTemplateId;
      title: string;
      subtitle: string;
      clipartId: string;
      clipartMode: ClipartMode;
      showCutGuides: boolean;
      showStepNumbers: boolean;
    };

export type PacketSkillFocus =
  | 'finemotor_all'
  | 'tracing_only'
  | 'cutting_only'
  | 'folding_only'
  | 'shapes_only'
  | 'counting_only'
  | 'matching_only'
  | 'alphabet_only'
  | 'handwriting_only'
  | 'colorbynumber_only'
  | 'math_only'
  | 'mixed_all';

export interface SkillFocusConfig {
  id: PacketSkillFocus;
  labelTh: string;
  shortDescTh: string;
  titleSuffixEn: string;
  subtitleEn: string;
  ribbonEn: string;
  listingKeywordsEn: string;
  whatsInside: string[];
  miniPreviews: MiniPreviewType[];
}

export const PACKET_SKILL_CATEGORIES: SkillFocusConfig[] = [
  {
    id: 'finemotor_all',
    labelTh: 'กล้ามเนื้อมัดเล็กล้วน',
    shortDescTh: 'เฉพาะลากเส้น ตัดกรรไกร วนลูป จิ้มสี (ไม่ปนนับเลข/จับคู่)',
    titleSuffixEn: 'Fine Motor Skills Practice Packet',
    subtitleEn: 'Pre-Writing Line Tracing, Scissor Cutting, Loops & Dot Marker Activities',
    ribbonEn: 'FINE MOTOR SKILLS ONLY',
    listingKeywordsEn: 'Fine Motor Skills Packet | Line Tracing, Scissor Cutting & Dot Markers',
    whatsInside: [
      'Pre-Writing Line Tracing Paths',
      'Scissor Cutting Skills Practice',
      'Loops & Step Pencil Control',
      'Cotton Swab & Dot Marker Activities',
    ],
    miniPreviews: ['tracing', 'cutting', 'dots'],
  },
  {
    id: 'tracing_only',
    labelTh: 'ลากเส้นตามรอยประล้วน',
    shortDescTh: 'เฉพาะลากเส้นตรง คลื่น ซิกแซก วนลูป ขั้นบันได ทุกหน้า',
    titleSuffixEn: 'Pre-Writing Line Tracing Packet',
    subtitleEn: 'Straight, Curved, Wave, Zig-Zag & Loop Tracing Paths for Beginners',
    ribbonEn: 'LINE TRACING ONLY',
    listingKeywordsEn: 'Pre-Writing Line Tracing Worksheets | Fine Motor Tracing Paths PreK',
    whatsInside: [
      'Straight & Step Tracing Paths',
      'Curved & Ocean Wave Lines',
      'Zig-Zag & Mountain Paths',
      'Continuous Loop Pencil Control',
    ],
    miniPreviews: ['tracing', 'tracing', 'freeform'],
  },
  {
    id: 'cutting_only',
    labelTh: 'ฝึกตัดกรรไกรล้วน',
    shortDescTh: 'แถบตัดเส้นตรง/คลื่น + ตัดรูปหัวใจ ดาว รูปทรง และภาพน่ารักสำหรับเด็กเล็ก',
    titleSuffixEn: 'Scissor Skills & Cutting Practice Pack',
    subtitleEn: 'Line Cutting Strips plus Toddler-Friendly Hearts, Stars, Shapes & Cute Cut-Outs',
    ribbonEn: 'SCISSOR SKILLS ONLY',
    listingKeywordsEn: 'Scissor Cutting Practice Worksheets | Hearts, Stars, Shapes & Lines PreK',
    whatsInside: [
      'Straight, Wave & Zig-Zag Strips',
      'Hearts & Stars Cut-Out Practice',
      'Big Basic Shapes (Circle, Square, Triangle)',
      'Cute Cloud, Crown, House & Flower Cut-Outs',
    ],
    miniPreviews: ['cutting', 'cutting', 'shapes'],
  },
  {
    id: 'folding_only',
    labelTh: 'พับกระดาษตามเส้นประล้วน',
    shortDescTh: 'เฉพาะใบงานพับครึ่ง พับพัด พับประตู และสมุดพับ 4 หน้า สำหรับเด็กเล็ก',
    titleSuffixEn: 'Paper Folding Along the Line Pack',
    subtitleEn: 'Half-Fold, Accordion Fan, Gate Fold & Symmetry Crafts for Little Hands',
    ribbonEn: 'PAPER FOLDING ONLY',
    listingKeywordsEn: 'Paper Folding Worksheets | Preschool Fold Along the Line Fine Motor Pack',
    whatsInside: [
      'Half-Fold & Symmetry Crafts',
      'Accordion Zig-Zag Fan Folding',
      'Two-Side Gate Fold Cards',
      'Mini Fold Booklets & Corner Folds',
    ],
    miniPreviews: ['folding', 'folding', 'folding'],
  },
  {
    id: 'shapes_only',
    labelTh: 'ลากเส้นรูปทรง & คำศัพท์',
    shortDescTh: 'เฉพาะฝึกลากเส้นรูปทรงเรขาคณิตและเขียนชื่อรูปทรงเส้นประ',
    titleSuffixEn: 'Shapes Tracing & Geometry Packet',
    subtitleEn: 'Trace Dashed Geometric Shapes and Single-Stroke Shape Names',
    ribbonEn: 'SHAPES TRACING ONLY',
    listingKeywordsEn: '2D Shapes Tracing Worksheets | Dashed Shapes & Word Tracing PreK - K',
    whatsInside: [
      'Circle, Square, Triangle & Star',
      'Diamond, Heart, Oval & Hexagon',
      'Single-Stroke Dashed Shape Words',
      '3-Line Handwriting Guides',
    ],
    miniPreviews: ['shapes', 'shapes', 'freeform'],
  },
  {
    id: 'counting_only',
    labelTh: 'นับจำนวน & ระบายสีเลขล้วน',
    shortDescTh: 'เฉพาะฝึกนับภาพการ์ตูนและระบายสีตัวเลขขอบโปร่ง ทุกหน้า',
    titleSuffixEn: 'Count & Color Numbers Workbook',
    subtitleEn: 'Count the Cute Pictures and Color the Matching Hollow Bubble Number',
    ribbonEn: 'COUNT & COLOR ONLY',
    listingKeywordsEn: 'Count and Color Numbers 1-10 Worksheets | Preschool Math Packet',
    whatsInside: [
      'Count Pictures & Color Numbers',
      'Large Hollow Bubble Numerals',
      'Early Number Sense Practice',
      'Ink-Friendly Kid-Safe Layout',
    ],
    miniPreviews: ['counting', 'counting', 'counting'],
  },
  {
    id: 'matching_only',
    labelTh: 'จับคู่ภาพล้วน',
    shortDescTh: 'เฉพาะฝึกลากเส้นจับคู่ภาพเหมือนกัน เสริมสังเกตและสมาธิ',
    titleSuffixEn: 'Picture Matching & Visual Skills Pack',
    subtitleEn: 'Draw a Line to Match Each Cute Picture with Its Identical Pair',
    ribbonEn: 'VISUAL MATCHING ONLY',
    listingKeywordsEn: 'Picture Matching Worksheets | Visual Discrimination Preschool Packet',
    whatsInside: [
      'Left-to-Right Picture Matching',
      'Visual Discrimination Practice',
      'Hand-Eye Coordination Paths',
      'Themed Preschool Illustrations',
    ],
    miniPreviews: ['matching', 'matching', 'matching'],
  },
  {
    id: 'alphabet_only',
    labelTh: 'คัด A–Z ตัวใหญ่-เล็ก + รูปภาพ',
    shortDescTh: 'เฉพาะคัด A–Z ตัวพิมพ์ใหญ่และเล็ก พร้อมรูปภาพและคำศัพท์ (เช่น A ant รูปมด)',
    titleSuffixEn: 'Alphabet A–Z Tracing & Coloring Workbook',
    subtitleEn: 'Uppercase & Lowercase Letter Tracing A–Z with Matching Picture & Word',
    ribbonEn: 'ALPHABET A–Z ONLY',
    listingKeywordsEn: 'Alphabet A-Z Uppercase & Lowercase Tracing Worksheets | Picture Words PreK-K',
    whatsInside: [
      'Uppercase & Lowercase A–Z Letters',
      'Illustrated Word on Every Page (A ant)',
      '3-Line Single-Stroke Tracing Guides',
      'Find & Circle Letter Recognition Hunt',
    ],
    miniPreviews: ['alphabet', 'alphabet', 'alphabet'],
  },
  {
    id: 'handwriting_only',
    labelTh: 'คัดคำศัพท์เส้นประล้วน',
    shortDescTh: 'เฉพาะฝึกคัดตัวอักษรและคำศัพท์เส้นประเส้นเดียวพร้อมบรรทัด 3 เส้น',
    titleSuffixEn: 'Single-Stroke Word & Letter Tracing Pack',
    subtitleEn: 'Trace Single-Line Dashed Words & Letters on 3-Line Handwriting Guides',
    ribbonEn: 'HANDWRITING PRACTICE',
    listingKeywordsEn: 'Preschool Word & Letter Tracing Worksheets | 3-Line Dashed Handwriting',
    whatsInside: [
      'Single-Stroke Dashed Letters',
      '3-Line Handwriting Guide Strips',
      'Themed Early Vocabulary Words',
      'Uppercase & Lowercase Drills',
    ],
    miniPreviews: ['handwriting', 'handwriting', 'handwriting'],
  },
  {
    id: 'colorbynumber_only',
    labelTh: 'ระบายสีตามตัวเลขล้วน (EN)',
    shortDescTh: 'เฉพาะใบงานระบายสีตามตัวเลขภาษาอังกฤษ พร้อมคำศัพท์ขอบโปร่งระบายสีด้านล่าง',
    titleSuffixEn: 'Color by Number Worksheets Pack',
    subtitleEn: 'Fun English Color-by-Number Picture Pages with Colorable Word & Pencil Legend',
    ribbonEn: 'COLOR BY NUMBER ONLY',
    listingKeywordsEn: 'Color by Number Worksheets | Preschool & Kindergarten Coloring Pages',
    whatsInside: [
      'Numbers 1–7 Color Key Legend',
      'Colorable English Vocabulary Word',
      'Animals, Space, Food & Vehicles',
      'Kid-Friendly Bold Line Art',
    ],
    miniPreviews: ['colorbynumber', 'colorbynumber', 'colorbynumber'],
  },
  {
    id: 'math_only',
    labelTh: 'คณิตศาสตร์ (+ / − / ×) ล้วน',
    shortDescTh: 'เฉพาะใบงานบวก ลบ คูณ พร้อมภาพตกแต่งน่ารักเบาๆ ไม่รกตา',
    titleSuffixEn: 'Math Fluency Practice Workbook',
    subtitleEn: 'Addition, Subtraction & Multiplication Drills with Clean Kid-Friendly Layout',
    ribbonEn: 'MATH PRACTICE ONLY',
    listingKeywordsEn: 'Elementary Math Fluency Worksheets | Addition, Subtraction & Multiplication',
    whatsInside: [
      'Addition & Subtraction Drills',
      '1-Digit & 2-Digit Vertical Math',
      'Beginner Multiplication Practice',
      'Clean Layout with Cute Accents',
    ],
    miniPreviews: ['math', 'math', 'math'],
  },
  {
    id: 'mixed_all',
    labelTh: 'ผสมทุกทักษะ (All-in-One)',
    shortDescTh: 'รวมทั้งกล้ามเนื้อมัดเล็ก รูปทรง คัดคำ จับคู่ และนับเลขในชุดเดียว',
    titleSuffixEn: 'Complete Preschool Activity Bundle',
    subtitleEn: 'Tracing, Cutting, Shapes, Handwriting, Matching & Counting Worksheets',
    ribbonEn: 'ALL-IN-ONE BUNDLE',
    listingKeywordsEn: 'Complete Preschool Activity Packet | Tracing, Cutting, Shapes & Counting',
    whatsInside: [
      'Pre-Writing Line Tracing & Loops',
      'Scissor Cutting Skills Practice',
      'Shapes & Single-Stroke Words',
      'Picture Matching & Count & Color',
    ],
    miniPreviews: ['tracing', 'shapes', 'counting'],
  },
];

export type PacketThemeId =
  | 'farm'
  | 'ocean'
  | 'nature'
  | 'space_dino'
  | 'food'
  | 'school'
  | 'bundle';

export type PacketDifficultyMode = 'progressive' | 'toddler' | 'prek';

export interface PacketThemeConfig {
  id: PacketThemeId;
  labelTh: string;
  shortDescTh: string;
  themeTitleEn: string;
  ageLabel: string;
  coverAccent: CoverAccentTheme;
  coverLayout: CoverLayoutStyle;
  featuredIds: string[];
  storyPairs: { start: string; end: string; desc: string }[];
  clipartPool: string[];
  traceWords: string[];
  wordPairs: { word: string; clipartId: string }[];
}

export const PACKET_THEMES: PacketThemeConfig[] = [
  {
    id: 'farm',
    labelTh: 'ฟาร์มและสัตว์น่ารัก',
    shortDescTh: 'ลูกเจี๊ยบ หมู กระต่าย สุนัขจิ้งจอก โรงนา',
    themeTitleEn: 'Farm & Woodland Animals',
    ageLabel: 'Ages 2–5 · PreK - K',
    coverAccent: 'sunshine',
    coverLayout: 'showcase',
    featuredIds: ['chick', 'bunny', 'barn', 'pig'],
    storyPairs: [
      { start: 'chick', end: 'barn', desc: 'Help the little chick walk to the farm barn!' },
      { start: 'bunny', end: 'carrot', desc: 'Help the bunny hop to the crunchy carrot!' },
      { start: 'pig', end: 'windmill', desc: 'Help the happy pig find the farm windmill!' },
      { start: 'fox', end: 'pinetree', desc: 'Help the clever fox reach the pine forest!' },
      { start: 'bear', end: 'acorn', desc: 'Help the little bear collect the oak acorn!' },
      { start: 'cat', end: 'house', desc: 'Help the cute kitty find its cozy home!' },
      { start: 'dog', end: 'ball', desc: 'Help the puppy chase its bouncy ball!' },
      { start: 'owl', end: 'tree', desc: 'Help the wise owl fly back to its tree!' },
    ],
    clipartPool: ['chick', 'bunny', 'pig', 'fox', 'bear', 'cat', 'dog', 'owl', 'barn', 'carrot', 'windmill', 'acorn'],
    traceWords: ['RABBIT', 'PIG', 'FOX', 'BEAR', 'CAT', 'DOG', 'OWL', 'BARN'],
    wordPairs: [
      { word: 'RABBIT', clipartId: 'bunny' },
      { word: 'PIG', clipartId: 'pig' },
      { word: 'FOX', clipartId: 'fox' },
      { word: 'BEAR', clipartId: 'bear' },
      { word: 'CAT', clipartId: 'cat' },
      { word: 'DOG', clipartId: 'dog' },
      { word: 'OWL', clipartId: 'owl' },
      { word: 'CHICK', clipartId: 'chick' },
      { word: 'BARN', clipartId: 'barn' },
      { word: 'CARROT', clipartId: 'carrot' },
    ],
  },
  {
    id: 'ocean',
    labelTh: 'ท้องทะเลและสัตว์น้ำ',
    shortDescTh: 'ปลาวาฬ ปลาหมึก เต่าทะเล ปู ประภาคาร',
    themeTitleEn: 'Ocean & Sea Creatures',
    ageLabel: 'Ages 2–5 · PreK - K',
    coverAccent: 'teal',
    coverLayout: 'showcase',
    featuredIds: ['whale', 'octopus', 'crab', 'lighthouse'],
    storyPairs: [
      { start: 'whale', end: 'lighthouse', desc: 'Help the friendly whale swim past the lighthouse!' },
      { start: 'fish', end: 'starfish', desc: 'Help the little fish swim to the starfish!' },
      { start: 'crab', end: 'palmtree', desc: 'Help the beach crab scuttle to the palm tree!' },
      { start: 'boat', end: 'lighthouse', desc: 'Guide the sailboat safely to the lighthouse!' },
      { start: 'turtle', end: 'starfish', desc: 'Help the sea turtle swim across the waves!' },
      { start: 'octopus', end: 'fish', desc: 'Help the octopus swim to its fish friend!' },
      { start: 'jellyfish', end: 'whale', desc: 'Follow the glowing jellyfish to the big whale!' },
      { start: 'penguin', end: 'igloo', desc: 'Help the little penguin waddle to the snow igloo!' },
    ],
    clipartPool: ['whale', 'fish', 'octopus', 'crab', 'turtle', 'jellyfish', 'starfish', 'boat', 'lighthouse', 'palmtree', 'penguin', 'igloo'],
    traceWords: ['FISH', 'CRAB', 'WHALE', 'BOAT', 'TURTLE', 'STAR', 'IGLOO', 'PALM'],
    wordPairs: [
      { word: 'FISH', clipartId: 'fish' },
      { word: 'CRAB', clipartId: 'crab' },
      { word: 'WHALE', clipartId: 'whale' },
      { word: 'BOAT', clipartId: 'boat' },
      { word: 'TURTLE', clipartId: 'turtle' },
      { word: 'STAR', clipartId: 'starfish' },
      { word: 'IGLOO', clipartId: 'igloo' },
      { word: 'PALM', clipartId: 'palmtree' },
    ],
  },
  {
    id: 'nature',
    labelTh: 'สวนดอกไม้และธรรมชาติ',
    shortDescTh: 'ผึ้ง ผีเสื้อ ดอกไม้ เห็ด สายรุ้ง กบ',
    themeTitleEn: 'Spring Garden & Nature',
    ageLabel: 'Ages 2–5 · PreK - K',
    coverAccent: 'sage',
    coverLayout: 'playful',
    featuredIds: ['bee', 'butterfly', 'flower', 'rainbow'],
    storyPairs: [
      { start: 'bee', end: 'flower', desc: 'Help the busy bee fly to the sweet flower!' },
      { start: 'butterfly', end: 'sunflower', desc: 'Guide the butterfly to the tall sunflower!' },
      { start: 'ladybug', end: 'leaf', desc: 'Help the spotted ladybug crawl to the green leaf!' },
      { start: 'snail', end: 'mushroom', desc: 'Help the slow snail reach the forest mushroom!' },
      { start: 'frog', end: 'tulip', desc: 'Help the happy frog hop to the blooming tulip!' },
      { start: 'sun', end: 'rainbow', desc: 'Trace the sunny rays toward the bright rainbow!' },
      { start: 'cloud', end: 'raindrop', desc: 'Trace the raindrops falling from the fluffy cloud!' },
      { start: 'tent', end: 'pinetree', desc: 'Trace the trail from the campsite to the pine tree!' },
    ],
    clipartPool: ['bee', 'butterfly', 'ladybug', 'snail', 'frog', 'flower', 'sunflower', 'tulip', 'mushroom', 'rainbow', 'sun', 'leaf'],
    traceWords: ['BEE', 'FROG', 'SUN', 'LEAF', 'SNAIL', 'TREE', 'TULIP', 'FLOWER'],
    wordPairs: [
      { word: 'BEE', clipartId: 'bee' },
      { word: 'FROG', clipartId: 'frog' },
      { word: 'SUN', clipartId: 'sun' },
      { word: 'LEAF', clipartId: 'leaf' },
      { word: 'SNAIL', clipartId: 'snail' },
      { word: 'TREE', clipartId: 'tree' },
      { word: 'TULIP', clipartId: 'tulip' },
      { word: 'FLOWER', clipartId: 'flower' },
    ],
  },
  {
    id: 'space_dino',
    labelTh: 'ไดโนเสาร์และอวกาศ',
    shortDescTh: 'ไดโนเสาร์ จรวด ดวงดาว พระจันทร์ ปราสาท',
    themeTitleEn: 'Dinosaurs & Space',
    ageLabel: 'Ages 3–6 · PreK - K',
    coverAccent: 'berry',
    coverLayout: 'showcase',
    featuredIds: ['dino', 'rocket', 'star', 'moon'],
    storyPairs: [
      { start: 'rocket', end: 'star', desc: 'Blast the rocket ship straight to the shining star!' },
      { start: 'rocket', end: 'moon', desc: 'Fly the space rocket up to the crescent moon!' },
      { start: 'dino', end: 'pinetree', desc: 'Help the friendly dinosaur walk to the tall tree!' },
      { start: 'dino', end: 'sun', desc: 'Follow the dinosaur footprints under the bright sun!' },
      { start: 'airplane', end: 'cloud', desc: 'Fly the little airplane high above the clouds!' },
      { start: 'castle', end: 'rainbow', desc: 'Trace the magical path from the castle to the rainbow!' },
      { start: 'kite', end: 'cloud', desc: 'Fly the colorful kite up into the windy sky!' },
      { start: 'balloon', end: 'star', desc: 'Float the party balloon up to the twinkling star!' },
    ],
    clipartPool: ['dino', 'rocket', 'star', 'moon', 'sun', 'cloud', 'rainbow', 'castle', 'airplane', 'kite', 'balloon', 'pinetree'],
    traceWords: ['DINO', 'STAR', 'MOON', 'ROCKET', 'CLOUD', 'PLANE', 'KITE', 'CASTLE'],
    wordPairs: [
      { word: 'DINO', clipartId: 'dino' },
      { word: 'STAR', clipartId: 'star' },
      { word: 'MOON', clipartId: 'moon' },
      { word: 'ROCKET', clipartId: 'rocket' },
      { word: 'CLOUD', clipartId: 'cloud' },
      { word: 'PLANE', clipartId: 'airplane' },
      { word: 'KITE', clipartId: 'kite' },
      { word: 'CASTLE', clipartId: 'castle' },
    ],
  },
  {
    id: 'food',
    labelTh: 'ขนมหวานและผลไม้',
    shortDescTh: 'คัพเค้ก โดนัท ไอศกรีม แอปเปิล สตรอว์เบอร์รี',
    themeTitleEn: 'Sweet Treats & Fruits',
    ageLabel: 'Ages 2–5 · Toddler & PreK',
    coverAccent: 'coral',
    coverLayout: 'playful',
    featuredIds: ['cupcake', 'strawberry', 'donut', 'icecream'],
    storyPairs: [
      { start: 'bear', end: 'cupcake', desc: 'Help the hungry bear reach the yummy cupcake!' },
      { start: 'bee', end: 'strawberry', desc: 'Help the bee fly to the sweet red strawberry!' },
      { start: 'bunny', end: 'carrot', desc: 'Help the bunny hop to its favorite carrot!' },
      { start: 'chick', end: 'apple', desc: 'Help the little chick walk to the fresh apple!' },
      { start: 'dog', end: 'cookie', desc: 'Help the puppy find the crunchy cookie treat!' },
      { start: 'penguin', end: 'icecream', desc: 'Help the penguin chill with a sweet ice cream!' },
      { start: 'cat', end: 'cheese', desc: 'Help the playful kitty find the slice of cheese!' },
      { start: 'pig', end: 'watermelon', desc: 'Help the piglet reach the juicy watermelon!' },
    ],
    clipartPool: ['apple', 'banana', 'strawberry', 'orange', 'watermelon', 'pineapple', 'carrot', 'cupcake', 'icecream', 'donut', 'cookie', 'bakery'],
    traceWords: ['APPLE', 'DONUT', 'CAKE', 'CARROT', 'BANANA', 'COOKIE', 'CHEESE', 'ORANGE'],
    wordPairs: [
      { word: 'APPLE', clipartId: 'apple' },
      { word: 'DONUT', clipartId: 'donut' },
      { word: 'CAKE', clipartId: 'cupcake' },
      { word: 'CARROT', clipartId: 'carrot' },
      { word: 'BANANA', clipartId: 'banana' },
      { word: 'COOKIE', clipartId: 'cookie' },
      { word: 'CHEESE', clipartId: 'cheese' },
      { word: 'ORANGE', clipartId: 'orange' },
    ],
  },
  {
    id: 'school',
    labelTh: 'โรงเรียนและยานพาหนะ',
    shortDescTh: 'รถโรงเรียน รถไฟ เครื่องบิน โรงเรียน ดินสอ',
    themeTitleEn: 'Back to School & Vehicles',
    ageLabel: 'Ages 3–6 · PreK - K',
    coverAccent: 'teal',
    coverLayout: 'showcase',
    featuredIds: ['bus', 'school', 'pencil', 'train'],
    storyPairs: [
      { start: 'bus', end: 'school', desc: 'Drive the school bus safely to the school building!' },
      { start: 'car', end: 'house', desc: 'Drive the little car home along the road!' },
      { start: 'train', end: 'windmill', desc: 'Ride the choo-choo train across the countryside!' },
      { start: 'airplane', end: 'cloud', desc: 'Fly the airplane smoothly through the clouds!' },
      { start: 'pencil', end: 'book', desc: 'Trace from the sharp pencil to the open notebook!' },
      { start: 'crayon', end: 'backpack', desc: 'Pack the colorful crayon into the school backpack!' },
      { start: 'scissors', end: 'ruler', desc: 'Trace carefully from the scissors to the classroom ruler!' },
      { start: 'gift', end: 'balloon', desc: 'Trace the party ribbon from the gift to the balloon!' },
    ],
    clipartPool: ['bus', 'car', 'train', 'airplane', 'school', 'pencil', 'crayon', 'book', 'backpack', 'scissors', 'ruler', 'house'],
    traceWords: ['BUS', 'CAR', 'BOOK', 'TRAIN', 'PENCIL', 'CRAYON', 'RULER', 'HOUSE'],
    wordPairs: [
      { word: 'BUS', clipartId: 'bus' },
      { word: 'CAR', clipartId: 'car' },
      { word: 'BOOK', clipartId: 'book' },
      { word: 'TRAIN', clipartId: 'train' },
      { word: 'PENCIL', clipartId: 'pencil' },
      { word: 'CRAYON', clipartId: 'crayon' },
      { word: 'RULER', clipartId: 'ruler' },
      { word: 'HOUSE', clipartId: 'house' },
    ],
  },
  {
    id: 'bundle',
    labelTh: 'รวมภาพทุกแนว',
    shortDescTh: 'คละตัวการ์ตูนสัตว์ ทะเล อวกาศ ขนม โรงเรียน',
    themeTitleEn: 'Preschool Variety',
    ageLabel: 'Ages 2–6 · Toddler - K',
    coverAccent: 'teal',
    coverLayout: 'showcase',
    featuredIds: ['bee', 'whale', 'rocket', 'bus'],
    storyPairs: [
      { start: 'bee', end: 'flower', desc: 'Help the busy bee fly to the sweet flower!' },
      { start: 'bus', end: 'school', desc: 'Drive the school bus safely to the school!' },
      { start: 'whale', end: 'lighthouse', desc: 'Help the whale swim past the coastal lighthouse!' },
      { start: 'rocket', end: 'star', desc: 'Blast the space rocket up to the shining star!' },
      { start: 'bunny', end: 'carrot', desc: 'Help the bunny hop to its crunchy carrot!' },
      { start: 'bear', end: 'cupcake', desc: 'Help the bear reach the tasty cupcake!' },
      { start: 'dino', end: 'pinetree', desc: 'Help the dinosaur walk to the tall pine tree!' },
      { start: 'boat', end: 'palmtree', desc: 'Sail the boat over to the sunny island!' },
    ],
    clipartPool: ['bee', 'bunny', 'whale', 'rocket', 'bus', 'dino', 'cupcake', 'owl', 'star', 'flower', 'apple', 'house'],
    traceWords: ['RABBIT', 'CAT', 'FISH', 'STAR', 'APPLE', 'BUS', 'BEE', 'ROCKET'],
    wordPairs: [
      { word: 'RABBIT', clipartId: 'bunny' },
      { word: 'CAT', clipartId: 'cat' },
      { word: 'FISH', clipartId: 'fish' },
      { word: 'STAR', clipartId: 'star' },
      { word: 'APPLE', clipartId: 'apple' },
      { word: 'BUS', clipartId: 'bus' },
      { word: 'BEE', clipartId: 'bee' },
      { word: 'ROCKET', clipartId: 'rocket' },
      { word: 'FROG', clipartId: 'frog' },
      { word: 'BOAT', clipartId: 'boat' },
    ],
  },
];

export const PAGE_COUNT_PRICING_GUIDE: Record<number, { priceLabel: string; tipTh: string }> = {
  5: {
    priceLabel: 'แจกฟรี ($0.00 Lead Magnet)',
    tipTh: 'เหมาะสำหรับแจกฟรีบน TPT เพื่อดึงลูกค้ามากดติดตามร้านก่อนซื้อชุดใหญ่',
  },
  10: {
    priceLabel: 'แนะนำขาย $2.00 – $2.50',
    tipTh: 'ชุดมินิเฉพาะหมวด ตัดสินใจซื้อง่ายสำหรับครูและผู้ปกครอง',
  },
  15: {
    priceLabel: 'แนะนำขาย $3.00',
    tipTh: 'ราคามาตรฐานยอดฮิตบน TPT กำไรดีต่อออเดอร์และคุ้มค่าสำหรับผู้ซื้อ',
  },
  20: {
    priceLabel: 'แนะนำขาย $3.50 – $4.50 (ขายดีสุด)',
    tipTh: 'ความหนา 20 หน้าคือจุดขายดีอันดับ 1 สำหรับชุดแบบฝึกเฉพาะหมวดหมู่',
  },
  26: {
    priceLabel: 'แนะนำขาย $4.50 – $5.50 (ครบชุด A–Z)',
    tipTh: 'ครบทั้ง 26 ตัวอักษร A–Z (หรือ 26 หน้ากิจกรรม) ขายได้ราคาดีและคุ้มค่ามาก',
  },
  30: {
    priceLabel: 'แนะนำขาย $5.00 – $6.00 (Mega Pack)',
    tipTh: 'ชุดใหญ่ครบเดือน (1 หน้า/วัน) ตั้งราคาสูงขึ้นได้มากและมีคุณค่าสูง',
  },
};

export function buildListingTitle(skillId: PacketSkillFocus, themeId: PacketThemeId): string {
  const skill = PACKET_SKILL_CATEGORIES.find((s) => s.id === skillId) ?? PACKET_SKILL_CATEGORIES[0];
  if (skillId === 'math_only' || skillId === 'shapes_only' || skillId === 'alphabet_only') {
    return skill.listingKeywordsEn;
  }
  const theme = PACKET_THEMES.find((t) => t.id === themeId) ?? PACKET_THEMES[0];
  return `${theme.themeTitleEn} ${skill.listingKeywordsEn}`;
}

function seededRandom(seed: number): () => number {
  let state = (seed >>> 0) || 1;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithSeed<T>(arr: readonly T[], seed: number): T[] {
  const copy = [...arr];
  const rand = seededRandom(seed);
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function rotatedSlice<T>(arr: T[], startIdx: number, count: number): T[] {
  if (arr.length === 0) return [];
  const res: T[] = [];
  for (let i = 0; i < count; i++) {
    res.push(arr[(startIdx + i) % arr.length]);
  }
  return res;
}

// 1. Custom Freeform: Tracing Paths Only (Loops, Steps, Waves, Zigzags)
function buildFreeformTracingPathsPage(
  uid: string,
  theme: PacketThemeConfig,
  variantIdx: number,
  clipartMode: ClipartMode,
  thickness: StrokeThickness
): PacketPageSnapshot {
  const sw = thickness === 'toddler' ? 4.5 : 3.2;
  const p1 = theme.storyPairs[(variantIdx + 1) % theme.storyPairs.length];
  const p2 = theme.storyPairs[(variantIdx + 3) % theme.storyPairs.length];
  const p3 = theme.storyPairs[(variantIdx + 5) % theme.storyPairs.length];
  const p4 = theme.storyPairs[(variantIdx + 7) % theme.storyPairs.length];

  const lineKinds: CanvasElementKind[] =
    variantIdx % 2 === 0
      ? ['line-loop', 'line-step', 'line-wave', 'line-zigzag']
      : ['line-step', 'line-zigzag', 'line-loop', 'line-straight'];

  const pairs = [p1, p2, p3, p4];
  const elements: CanvasElement[] = [];

  pairs.forEach((pair, idx) => {
    const y = 135 + idx * 145;
    elements.push(
      {
        id: `${uid}-s-${idx}`,
        kind: 'clipart',
        x: 34,
        y: y + 10,
        w: 68,
        h: 68,
        dashed: false,
        strokeWidth: 3,
        strokeColor: '#0f172a',
        fillColor: 'none',
        rotation: 0,
        clipartId: pair.start,
        clipartMode,
      },
      {
        id: `${uid}-l-${idx}`,
        kind: lineKinds[idx],
        x: 120,
        y,
        w: 440,
        h: 88,
        dashed: true,
        strokeWidth: sw,
        strokeColor: '#334155',
        fillColor: 'none',
        rotation: 0,
      },
      {
        id: `${uid}-e-${idx}`,
        kind: 'clipart',
        x: 576,
        y: y + 10,
        w: 68,
        h: 68,
        dashed: false,
        strokeWidth: 3,
        strokeColor: '#0f172a',
        fillColor: 'none',
        rotation: 0,
        clipartId: pair.end,
        clipartMode,
      }
    );
  });

  return {
    id: uid,
    label: `ลากเส้นวนลูป & ขั้นบันได (${variantIdx + 1})`,
    kind: 'freeform',
    config: {
      title: 'Loops, Steps & Path Tracing Practice',
      subtitle: 'Trace carefully from left to right along each dashed line without lifting your pencil!',
      showHeader: true,
      showGrid: false,
      elements,
    },
  };
}

// 2. Custom Freeform: Varied Scissor Cutting Strips & Character Cut-Out Badges
function buildFreeformCuttingPage(
  uid: string,
  theme: PacketThemeConfig,
  variantIdx: number,
  clipartMode: ClipartMode
): PacketPageSnapshot {
  const mascot1 = theme.clipartPool[variantIdx % theme.clipartPool.length];
  const mascot2 = theme.clipartPool[(variantIdx + 2) % theme.clipartPool.length];
  const mascot3 = theme.clipartPool[(variantIdx + 4) % theme.clipartPool.length];
  const mascot4 = theme.clipartPool[(variantIdx + 1) % theme.clipartPool.length];
  const mascot5 = theme.clipartPool[(variantIdx + 3) % theme.clipartPool.length];
  const cutShapes: CanvasElementKind[] = ['shape-circle', 'shape-triangle', 'shape-square', 'shape-heart', 'shape-star'];
  const s1 = cutShapes[variantIdx % cutShapes.length];
  const s2 = cutShapes[(variantIdx + 2) % cutShapes.length];

  const lineKinds: CanvasElementKind[] =
    variantIdx % 2 === 0
      ? ['line-wave', 'line-zigzag', 'line-step']
      : ['line-zigzag', 'line-step', 'line-wave'];

  const elements: CanvasElement[] = [
    {
      id: `${uid}-sc1`,
      kind: 'clipart',
      x: 34,
      y: 132,
      w: 50,
      h: 50,
      dashed: false,
      strokeWidth: 2.5,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
      clipartId: 'scissors',
      clipartMode: 'bw',
    },
    {
      id: `${uid}-c1`,
      kind: lineKinds[0],
      x: 98,
      y: 128,
      w: 445,
      h: 60,
      dashed: true,
      strokeWidth: 3.5,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: `${uid}-m1`,
      kind: 'clipart',
      x: 562,
      y: 122,
      w: 76,
      h: 76,
      dashed: false,
      strokeWidth: 3,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
      clipartId: mascot1,
      clipartMode,
    },
    {
      id: `${uid}-sc2`,
      kind: 'clipart',
      x: 34,
      y: 252,
      w: 50,
      h: 50,
      dashed: false,
      strokeWidth: 2.5,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
      clipartId: 'scissors',
      clipartMode: 'bw',
    },
    {
      id: `${uid}-c2`,
      kind: lineKinds[1],
      x: 98,
      y: 248,
      w: 445,
      h: 60,
      dashed: true,
      strokeWidth: 3.5,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: `${uid}-m2`,
      kind: 'clipart',
      x: 562,
      y: 242,
      w: 76,
      h: 76,
      dashed: false,
      strokeWidth: 3,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
      clipartId: mascot2,
      clipartMode,
    },
    {
      id: `${uid}-sc3`,
      kind: 'clipart',
      x: 34,
      y: 372,
      w: 50,
      h: 50,
      dashed: false,
      strokeWidth: 2.5,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
      clipartId: 'scissors',
      clipartMode: 'bw',
    },
    {
      id: `${uid}-c3`,
      kind: lineKinds[2],
      x: 98,
      y: 368,
      w: 445,
      h: 60,
      dashed: true,
      strokeWidth: 3.5,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: `${uid}-m3`,
      kind: 'clipart',
      x: 562,
      y: 362,
      w: 76,
      h: 76,
      dashed: false,
      strokeWidth: 3,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
      clipartId: mascot3,
      clipartMode,
    },
    {
      id: `${uid}-lbl`,
      kind: 'text-solid',
      x: 40,
      y: 472,
      w: 560,
      h: 36,
      dashed: false,
      strokeWidth: 2,
      strokeColor: '#334155',
      fillColor: 'none',
      rotation: 0,
      text: 'Bonus: Cut out the cute picture badges along the dashed shapes below!',
      fontSize: 17,
    },
    {
      id: `${uid}-sh1`,
      kind: s1,
      x: 88,
      y: 522,
      w: 205,
      h: 190,
      dashed: true,
      strokeWidth: 3.5,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: `${uid}-badge1`,
      kind: 'clipart',
      x: 152,
      y: 578,
      w: 76,
      h: 76,
      dashed: false,
      strokeWidth: 2.5,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
      clipartId: mascot4,
      clipartMode,
    },
    {
      id: `${uid}-sh2`,
      kind: s2,
      x: 388,
      y: 522,
      w: 205,
      h: 190,
      dashed: true,
      strokeWidth: 3.5,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: `${uid}-badge2`,
      kind: 'clipart',
      x: 452,
      y: 578,
      w: 76,
      h: 76,
      dashed: false,
      strokeWidth: 2.5,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
      clipartId: mascot5,
      clipartMode,
    },
  ];

  return {
    id: uid,
    label: `ฝึกตัดกรรไกร & ตัดเข็มกลัดรูปทรง (${variantIdx + 1})`,
    kind: 'freeform',
    config: {
      title: 'Cut Along the Fun Paths & Shape Badges',
      subtitle: 'Snip along each wavy, zig-zag, and step path, then cut out the picture badges!',
      showHeader: true,
      showGrid: false,
      elements,
    },
  };
}

// 3. Custom Freeform: Focus Shapes + Single-Stroke Dashed Shape Word Tracing
function buildFreeformShapeFocusPage(
  uid: string,
  theme: PacketThemeConfig,
  variantIdx: number,
  clipartMode: ClipartMode,
  thickness: StrokeThickness
): PacketPageSnapshot {
  const shapeCatalog: { kind: CanvasElementKind; name: string }[] = [
    { kind: 'shape-circle', name: 'CIRCLE' },
    { kind: 'shape-triangle', name: 'TRIANGLE' },
    { kind: 'shape-square', name: 'SQUARE' },
    { kind: 'shape-star', name: 'STAR' },
    { kind: 'shape-heart', name: 'HEART' },
    { kind: 'shape-diamond', name: 'DIAMOND' },
    { kind: 'shape-hexagon', name: 'HEXAGON' },
    { kind: 'shape-oval', name: 'OVAL' },
    { kind: 'shape-rect', name: 'RECTANGLE' },
  ];
  const pairA = shapeCatalog[variantIdx % shapeCatalog.length];
  const pairB = shapeCatalog[(variantIdx + 3) % shapeCatalog.length];
  const mascot = theme.clipartPool[variantIdx % theme.clipartPool.length];
  const sw = thickness === 'toddler' ? 4.2 : 3.2;

  const elements: CanvasElement[] = [
    {
      id: `${uid}-shA`,
      kind: pairA.kind,
      x: 65,
      y: 135,
      w: 220,
      h: 200,
      dashed: true,
      strokeWidth: sw,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: `${uid}-shB`,
      kind: pairB.kind,
      x: 395,
      y: 135,
      w: 220,
      h: 200,
      dashed: true,
      strokeWidth: sw,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: `${uid}-hwA`,
      kind: 'line-handwriting',
      x: 45,
      y: 375,
      w: 270,
      h: 72,
      dashed: true,
      strokeWidth: 2,
      strokeColor: '#64748b',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: `${uid}-txtA`,
      kind: 'text-trace',
      x: 55,
      y: 382,
      w: 250,
      h: 58,
      dashed: true,
      strokeWidth: 2.1,
      strokeColor: '#334155',
      fillColor: 'none',
      rotation: 0,
      text: pairA.name,
      fontSize: 34,
    },
    {
      id: `${uid}-hwB`,
      kind: 'line-handwriting',
      x: 365,
      y: 375,
      w: 270,
      h: 72,
      dashed: true,
      strokeWidth: 2,
      strokeColor: '#64748b',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: `${uid}-txtB`,
      kind: 'text-trace',
      x: 375,
      y: 382,
      w: 250,
      h: 58,
      dashed: true,
      strokeWidth: 2.1,
      strokeColor: '#334155',
      fillColor: 'none',
      rotation: 0,
      text: pairB.name,
      fontSize: 34,
    },
    // Smaller practice shapes row
    {
      id: `${uid}-sm1`,
      kind: pairA.kind,
      x: 65,
      y: 515,
      w: 110,
      h: 100,
      dashed: true,
      strokeWidth: 3,
      strokeColor: '#334155',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: `${uid}-sm2`,
      kind: pairB.kind,
      x: 215,
      y: 515,
      w: 110,
      h: 100,
      dashed: true,
      strokeWidth: 3,
      strokeColor: '#334155',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: `${uid}-sm3`,
      kind: pairA.kind,
      x: 365,
      y: 515,
      w: 110,
      h: 100,
      dashed: true,
      strokeWidth: 3,
      strokeColor: '#334155',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: `${uid}-mascot`,
      kind: 'clipart',
      x: 525,
      y: 515,
      w: 96,
      h: 96,
      dashed: false,
      strokeWidth: 3,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
      clipartId: mascot,
      clipartMode,
    },
  ];

  return {
    id: uid,
    label: `รูปทรง ${pairA.name} & ${pairB.name}`,
    kind: 'freeform',
    config: {
      title: `Trace Shapes: ${pairA.name} & ${pairB.name}`,
      subtitle: 'Trace the big shapes, trace their dashed names below, and trace the small shapes!',
      showHeader: true,
      showGrid: false,
      elements,
    },
  };
}

// 4. Custom Freeform: Single-Stroke Dashed Handwriting & Word Tracing Only (1-to-1 Picture-Word Match)
function buildFreeformHandwritingOnlyPage(
  uid: string,
  theme: PacketThemeConfig,
  variantIdx: number,
  clipartMode: ClipartMode
): PacketPageSnapshot {
  const pairs = theme.wordPairs;
  const pair1 = pairs[variantIdx % pairs.length];
  const pair2 = pairs[(variantIdx + 3) % pairs.length === variantIdx % pairs.length ? (variantIdx + 1) % pairs.length : (variantIdx + 3) % pairs.length];

  const word1 = pair1.word;
  const word2 = pair2.word;
  const mascot1 = pair1.clipartId;
  const mascot2 = pair2.clipartId;

  const line1FontSize = word1.length >= 6 ? 38 : 42;
  const line3FontSize = word2.length >= 6 ? 38 : 42;

  const elements: CanvasElement[] = [
    {
      id: `${uid}-m1`,
      kind: 'clipart',
      x: 40,
      y: 132,
      w: 84,
      h: 84,
      dashed: false,
      strokeWidth: 3,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
      clipartId: mascot1,
      clipartMode,
    },
    {
      id: `${uid}-hw1`,
      kind: 'line-handwriting',
      x: 145,
      y: 135,
      w: 495,
      h: 84,
      dashed: true,
      strokeWidth: 2,
      strokeColor: '#475569',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: `${uid}-tw1`,
      kind: 'text-trace',
      x: 158,
      y: 142,
      w: 470,
      h: 70,
      dashed: true,
      strokeWidth: 2.2,
      strokeColor: '#334155',
      fillColor: 'none',
      rotation: 0,
      text: `${word1}  ${word1.toLowerCase()}`,
      fontSize: line1FontSize,
    },
    {
      id: `${uid}-hw2`,
      kind: 'line-handwriting',
      x: 40,
      y: 265,
      w: 600,
      h: 84,
      dashed: true,
      strokeWidth: 2,
      strokeColor: '#475569',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: `${uid}-tw2`,
      kind: 'text-trace',
      x: 55,
      y: 272,
      w: 570,
      h: 70,
      dashed: true,
      strokeWidth: 2.2,
      strokeColor: '#334155',
      fillColor: 'none',
      rotation: 0,
      text: `${word1[0]}  ${word1[0].toLowerCase()}   ${word1}`,
      fontSize: 42,
    },
    {
      id: `${uid}-m2`,
      kind: 'clipart',
      x: 40,
      y: 395,
      w: 84,
      h: 84,
      dashed: false,
      strokeWidth: 3,
      strokeColor: '#0f172a',
      fillColor: 'none',
      rotation: 0,
      clipartId: mascot2,
      clipartMode,
    },
    {
      id: `${uid}-hw3`,
      kind: 'line-handwriting',
      x: 145,
      y: 398,
      w: 495,
      h: 84,
      dashed: true,
      strokeWidth: 2,
      strokeColor: '#475569',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: `${uid}-tw3`,
      kind: 'text-trace',
      x: 158,
      y: 405,
      w: 470,
      h: 70,
      dashed: true,
      strokeWidth: 2.2,
      strokeColor: '#334155',
      fillColor: 'none',
      rotation: 0,
      text: `${word2}  ${word2.toLowerCase()}`,
      fontSize: line3FontSize,
    },
    {
      id: `${uid}-hw4`,
      kind: 'line-handwriting',
      x: 40,
      y: 530,
      w: 600,
      h: 84,
      dashed: true,
      strokeWidth: 2,
      strokeColor: '#475569',
      fillColor: 'none',
      rotation: 0,
    },
    {
      id: `${uid}-tw4`,
      kind: 'text-trace',
      x: 55,
      y: 537,
      w: 570,
      h: 70,
      dashed: true,
      strokeWidth: 2.2,
      strokeColor: '#334155',
      fillColor: 'none',
      rotation: 0,
      text: `${word2[0]}  ${word2[0].toLowerCase()}   ${word2}`,
      fontSize: 42,
    },
  ];

  return {
    id: uid,
    label: `คัดคำศัพท์ "${word1}" & "${word2}"`,
    kind: 'freeform',
    config: {
      title: `Word Tracing: ${word1} & ${word2}`,
      subtitle: 'Look at each picture and trace its matching single-stroke word along the 3-line guide!',
      showHeader: true,
      showGrid: false,
      elements,
    },
  };
}

export interface GeneratePacketOptions {
  skillFocus: PacketSkillFocus;
  themeId: PacketThemeId;
  totalPages: number;
  includeCover: boolean;
  clipartMode: ClipartMode;
  difficulty: PacketDifficultyMode;
  variationSeed: number;
  includeTouNoticeOnCover: boolean;
}

export function generateThemedPacket(options: GeneratePacketOptions): PacketPageSnapshot[] {
  const theme = PACKET_THEMES.find((t) => t.id === options.themeId) ?? PACKET_THEMES[0];
  const skill =
    PACKET_SKILL_CATEGORIES.find((s) => s.id === options.skillFocus) ?? PACKET_SKILL_CATEGORIES[0];
  const activityCount = Math.max(1, options.includeCover ? options.totalPages - 1 : options.totalPages);
  const seedBase = options.variationSeed;

  const generatedActivities: PacketPageSnapshot[] = [];

  // Strict per-category archetype cycles so ONLY the requested category is generated!
  const cycleBySkill: Record<PacketSkillFocus, string[]> = {
    finemotor_all: [
      'trace-straight',
      'cutting-fm',
      'trace-waves',
      'freeform-loops',
      'dots-fm',
      'trace-zigzag',
      'cutting-freeform',
      'trace-mixed',
      'dots-fm',
    ],
    tracing_only: [
      'trace-straight',
      'trace-waves',
      'freeform-loops',
      'trace-zigzag',
      'trace-mixed',
      'freeform-loops',
    ],
    cutting_only: [
      'cutting-fm',
      'cutting-fm',
      'cutting-fm',
      'cutting-fm',
      'cutting-fm',
      'cutting-freeform',
      'cutting-fm',
      'cutting-fm',
      'cutting-fm',
      'cutting-fm',
    ],
    folding_only: ['folding'],
    shapes_only: ['shapes-grid', 'shapes-focus'],
    counting_only: ['counting'],
    matching_only: ['matching'],
    alphabet_only: ['alphabet'],
    handwriting_only: ['handwriting'],
    colorbynumber_only: ['colorbynumber'],
    math_only: ['math'],
    mixed_all: [
      'trace-straight',
      'alphabet',
      'cutting-fm',
      'counting',
      'colorbynumber',
      'shapes-grid',
      'trace-waves',
      'matching',
      'freeform-loops',
      'dots-fm',
      'handwriting',
      'trace-zigzag',
      'shapes-focus',
    ],
  };

  const themeScenePriority: Record<PacketThemeId, ColorByNumberSceneId[]> = {
    farm: [
      'bunny',
      'puppy',
      'cat',
      'bee',
      'caterpillar',
      'frog',
      'train',
      'castle',
      'cupcake',
      'elephant',
      'dino',
      'whale',
      'unicorn',
      'robot',
      'rocket',
      'sailboat',
    ],
    ocean: [
      'whale',
      'sailboat',
      'frog',
      'caterpillar',
      'bee',
      'castle',
      'cupcake',
      'rocket',
      'robot',
      'train',
      'unicorn',
      'bunny',
      'puppy',
      'elephant',
      'cat',
      'dino',
    ],
    nature: [
      'caterpillar',
      'bee',
      'frog',
      'castle',
      'train',
      'bunny',
      'sailboat',
      'cat',
      'unicorn',
      'cupcake',
      'elephant',
      'robot',
      'rocket',
      'puppy',
      'whale',
      'dino',
    ],
    space_dino: [
      'rocket',
      'robot',
      'dino',
      'castle',
      'unicorn',
      'train',
      'sailboat',
      'whale',
      'cupcake',
      'elephant',
      'frog',
      'caterpillar',
      'bee',
      'bunny',
      'cat',
      'puppy',
    ],
    food: [
      'cupcake',
      'bunny',
      'caterpillar',
      'cat',
      'bee',
      'train',
      'sailboat',
      'castle',
      'robot',
      'rocket',
      'elephant',
      'unicorn',
      'frog',
      'whale',
      'dino',
      'puppy',
    ],
    school: [
      'train',
      'robot',
      'castle',
      'rocket',
      'cupcake',
      'sailboat',
      'cat',
      'elephant',
      'dino',
      'unicorn',
      'bunny',
      'bee',
      'caterpillar',
      'frog',
      'whale',
      'puppy',
    ],
    bundle: [
      'caterpillar',
      'rocket',
      'cupcake',
      'train',
      'castle',
      'robot',
      'sailboat',
      'bunny',
      'bee',
      'whale',
      'dino',
      'unicorn',
      'elephant',
      'cat',
      'frog',
      'puppy',
    ],
  };

  const cycle = cycleBySkill[options.skillFocus];

  // Build non-repeating randomized Color-by-Number decks (Cycle 1 = numbers 1-7, Cycle 2 = addition sums)
  const themeHash = Array.from(options.themeId).reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7);
  const allSceneIds = themeScenePriority[options.themeId] ?? COLOR_BY_NUMBER_SCENES.map((s) => s.id);
  const cbnDeckCycle1 = shuffleWithSeed(allSceneIds, seedBase * 7919 + themeHash + 1337);
  const cbnDeckCycle2 = shuffleWithSeed(allSceneIds, seedBase * 7919 + themeHash + 9973);
  if (cbnDeckCycle2.length > 1 && cbnDeckCycle2[0] === cbnDeckCycle1[cbnDeckCycle1.length - 1]) {
    [cbnDeckCycle2[0], cbnDeckCycle2[1]] = [cbnDeckCycle2[1], cbnDeckCycle2[0]];
  }
  let cbnCursor = 0;

  // Build non-repeating Alphabet A-Z deck (sequential A->Z on seed 0, shuffled non-repeating on subsequent seeds)
  const alphabetDeck =
    seedBase === 0
      ? [...ALPHABET_ENTRIES]
      : shuffleWithSeed(ALPHABET_ENTRIES, seedBase * 3571 + 42);
  let alphabetCursor = 0;

  for (let i = 0; i < activityCount; i++) {
    const uid = `auto-${options.skillFocus}-${options.themeId}-${seedBase}-${i}-${Math.random()
      .toString(36)
      .slice(2, 5)}`;
    const archetype = cycle[i % cycle.length];
    const progressRatio = activityCount <= 1 ? 0 : i / (activityCount - 1);
    const thickness: StrokeThickness =
      options.difficulty === 'toddler'
        ? 'toddler'
        : options.difficulty === 'prek'
        ? 'prek'
        : progressRatio < 0.45
        ? 'toddler'
        : 'prek';

    const pair = theme.storyPairs[(i + seedBase) % theme.storyPairs.length];
    const altClipart = theme.clipartPool[(i + seedBase * 2) % theme.clipartPool.length];
    const setOf4 = rotatedSlice(theme.clipartPool, i * 2 + seedBase, 4);

    if (
      archetype === 'trace-straight' ||
      archetype === 'trace-waves' ||
      archetype === 'trace-zigzag' ||
      archetype === 'trace-mixed'
    ) {
      const styleMap: Record<string, TracingStyle> = {
        'trace-straight': 'straight',
        'trace-waves': 'waves',
        'trace-zigzag': 'zigzag',
        'trace-mixed': 'mixed',
      };
      const titleMap: Record<string, string> = {
        'trace-straight': 'Straight & Step Line Tracing',
        'trace-waves': 'Curved & Wave Line Tracing',
        'trace-zigzag': 'Zig-Zag Mountain Line Tracing',
        'trace-mixed': 'Pre-Writing Mixed Paths Practice',
      };
      const tracingStyle = styleMap[archetype];
      generatedActivities.push({
        id: uid,
        label: `ลากเส้น (${tracingStyle}) · หน้า ${i + 1}`,
        kind: 'finemotor',
        fmMode: 'tracing',
        fmTracingStyle: tracingStyle,
        fmThickness: thickness,
        fmTitle: titleMap[archetype],
        fmSubtitle: pair.desc,
        fmSeed: i + seedBase,
        startClipartId: pair.start,
        endClipartId: pair.end,
        clipartMode: options.clipartMode,
        showClipart: true,
      });
    } else if (archetype === 'freeform-loops') {
      generatedActivities.push(
        buildFreeformTracingPathsPage(uid, theme, i + seedBase, options.clipartMode, thickness)
      );
    } else if (archetype === 'cutting-fm') {
      // Interleave classic line cutting with Hearts, Stars, Shapes, and Cute Toddler Objects
      const cuttingVariantOrder = [0, 5, 1, 6, 7, 2, 8, 3, 4];
      const chosenCutSeed =
        cuttingVariantOrder[(i + seedBase) % cuttingVariantOrder.length];
      const cuttingMetaByVariant: Record<
        number,
        { label: string; title: string; subtitle: string }
      > = {
        0: {
          label: 'ฝึกตัดกรรไกร · แถบเส้นตรง/คลื่น/ซิกแซก',
          title: 'Scissor Cutting Skills Practice',
          subtitle: 'Hold scissors safely and cut carefully along each dashed line to the picture!',
        },
        1: {
          label: 'ฝึกตัดกรรไกร · แถบตัดแนวตั้งขึ้นข้างบน',
          title: 'Vertical Snip Strips Practice',
          subtitle: 'Start at the scissors on the bottom and snip UP to the stop line!',
        },
        2: {
          label: 'ฝึกตัดกรรไกร · แถบเส้น + เข็มกลัดรูปทรง',
          title: 'Cut Lines & Picture Badges',
          subtitle: 'Snip along the dashed tracks, then carefully cut out each picture badge!',
        },
        3: {
          label: 'ฝึกตัดกรรไกร · ก้นหอย & เพชร',
          title: 'Spiral & Diamond Scissor Practice',
          subtitle: 'Turn the paper slowly as you cut along the spiral and diamond!',
        },
        4: {
          label: 'ฝึกตัดกรรไกร · แฉกพระอาทิตย์ & จิ๊กซอว์',
          title: 'Sunburst Fringe & Puzzle Cuts',
          subtitle: 'Snip each ray to the center circle and cut out the shape puzzles!',
        },
        5: {
          label: 'ฝึกตัดกรรไกร · หัวใจ & ดาวหลายขนาด',
          title: 'Hearts & Stars Scissor Cut-Outs',
          subtitle: 'Color the big Hearts and Stars, then cut carefully along each dashed outline!',
        },
        6: {
          label: 'ฝึกตัดกรรไกร · รูปทรงพื้นฐานขนาดใหญ่',
          title: 'Cut Out Basic Shapes Practice',
          subtitle: 'Cut out the Circle, Triangle, Square, and Heart along the thick dashed lines!',
        },
        7: {
          label: 'ฝึกตัดกรรไกร · เมฆ มงกุฎ บ้าน และดอกไม้',
          title: 'Cute Shapes Scissor Cut-Outs',
          subtitle: 'Color each cute picture first, then carefully cut around the dashed outline!',
        },
        8: {
          label: 'ฝึกตัดกรรไกร · จับคู่ขนาดใหญ่-เล็ก',
          title: 'Big & Small Shapes Cut-Outs',
          subtitle: 'Cut out the BIG and SMALL hearts, stars, and shapes along the dashed lines!',
        },
      };
      const meta = cuttingMetaByVariant[chosenCutSeed] ?? cuttingMetaByVariant[0];
      generatedActivities.push({
        id: uid,
        label: meta.label,
        kind: 'finemotor',
        fmMode: 'cutting',
        fmTracingStyle: 'mixed',
        fmThickness: thickness,
        fmTitle: meta.title,
        fmSubtitle: meta.subtitle,
        fmSeed: chosenCutSeed,
        startClipartId: pair.start,
        endClipartId: pair.end,
        clipartMode: options.clipartMode,
        showClipart: true,
      });
    } else if (archetype === 'cutting-freeform') {
      generatedActivities.push(buildFreeformCuttingPage(uid, theme, i + seedBase, options.clipartMode));
    } else if (archetype === 'dots-fm') {
      generatedActivities.push({
        id: uid,
        label: `จิ้มสี / สติกเกอร์วงกลม · ${altClipart}`,
        kind: 'finemotor',
        fmMode: 'dots',
        fmTracingStyle: 'mixed',
        fmThickness: thickness,
        fmTitle: i % 2 === 0 ? 'Cotton Swab & Dot Marker Fine Motor' : 'Dot-a-Dot Path Practice',
        fmSubtitle: 'Use a cotton swab, dot marker, or round sticker to fill every circle!',
        fmSeed: i + seedBase,
        startClipartId: altClipart,
        endClipartId: altClipart,
        clipartMode: options.clipartMode,
        showClipart: true,
      });
    } else if (archetype === 'shapes-grid') {
      generatedActivities.push({
        id: uid,
        label: `ลากเส้น 6 รูปทรง + คำศัพท์เส้นประ`,
        kind: 'finemotor',
        fmMode: 'shapes',
        fmTracingStyle: 'mixed',
        fmThickness: thickness,
        fmTitle: 'Trace & Color Basic Shapes',
        fmSubtitle: 'Trace each dashed shape and its single-stroke word carefully, then color it!',
        fmSeed: i + seedBase,
        startClipartId: altClipart,
        endClipartId: altClipart,
        clipartMode: options.clipartMode,
        showClipart: true,
      });
    } else if (archetype === 'shapes-focus') {
      generatedActivities.push(
        buildFreeformShapeFocusPage(uid, theme, i + seedBase, options.clipartMode, thickness)
      );
    } else if (archetype === 'counting') {
      const titles = [
        'Count and Color the Number!',
        'How Many? Count & Color!',
        'Count the Pictures & Color!',
      ];
      generatedActivities.push({
        id: uid,
        label: `นับจำนวน & ระบายสีตัวเลข · ชุดที่ ${i + 1}`,
        kind: 'matching',
        activityType: 'counting',
        title: titles[i % titles.length],
        subtitle: 'Count how many cute pictures are in each box and color the matching number.',
        clipartMode: options.clipartMode,
        selectedCliparts: setOf4,
        seed: i + seedBase + 1,
      });
    } else if (archetype === 'matching') {
      const titles = [
        'Match the Cute Pictures!',
        'Draw a Line to Match!',
        'Find the Matching Picture!',
      ];
      generatedActivities.push({
        id: uid,
        label: `จับคู่ภาพ · ชุดที่ ${i + 1}`,
        kind: 'matching',
        activityType: 'matching',
        title: titles[i % titles.length],
        subtitle: 'Draw a line from each picture on the left to its matching picture on the right.',
        clipartMode: options.clipartMode,
        selectedCliparts: setOf4,
        seed: i + seedBase + 2,
      });
    } else if (archetype === 'alphabet') {
      const idxInDeck = alphabetCursor;
      alphabetCursor += 1;
      if (idxInDeck < alphabetDeck.length) {
        const entry = alphabetDeck[idxInDeck];
        generatedActivities.push({
          id: uid,
          label: `ตัวอักษร ${entry.letter}${entry.lower} · ${entry.word} (${entry.wordTh})`,
          kind: 'alphabet',
          letter: entry.letter,
          layoutMode: 'single',
          clipartMode: options.clipartMode,
        });
      } else {
        // Pages beyond 26 use 2-letter review sheets (e.g. Aa & Bb) so there are zero identical pages
        const pairStartIdx = ((idxInDeck - alphabetDeck.length) * 2) % ALPHABET_ENTRIES.length;
        const e1 = ALPHABET_ENTRIES[pairStartIdx];
        const e2 = ALPHABET_ENTRIES[(pairStartIdx + 1) % ALPHABET_ENTRIES.length];
        generatedActivities.push({
          id: uid,
          label: `ทบทวนคู่ ${e1.letter}${e1.lower} & ${e2.letter}${e2.lower}`,
          kind: 'alphabet',
          letter: e1.letter,
          layoutMode: 'pair',
          clipartMode: options.clipartMode,
        });
      }
    } else if (archetype === 'colorbynumber') {
      const idxInDeck = cbnCursor;
      cbnCursor += 1;
      const cycleSize = cbnDeckCycle1.length;
      const inSecondCycle = idxInDeck >= cycleSize;
      const sceneId = inSecondCycle
        ? cbnDeckCycle2[idxInDeck % cycleSize]
        : cbnDeckCycle1[idxInDeck];
      const sceneMeta =
        COLOR_BY_NUMBER_SCENES.find((s) => s.id === sceneId) ?? COLOR_BY_NUMBER_SCENES[0];
      const useAddition = options.skillFocus === 'colorbynumber_only' && inSecondCycle;
      generatedActivities.push({
        id: uid,
        label: `ระบายสีตามตัวเลข · ${sceneMeta.labelTh}${useAddition ? ' (บวกเลข)' : ''}`,
        kind: 'colorbynumber',
        sceneId: sceneMeta.id,
        title: useAddition
          ? sceneMeta.titleEn.replace('Color by Number:', 'Color by Sum:')
          : sceneMeta.titleEn,
        directions: useAddition
          ? 'Directions: Add the numbers and color each space using the color key below.'
          : 'Directions: Color the picture by number using the color key below.',
        mode: useAddition ? 'addition' : 'numbers',
      });
    } else if (archetype === 'math') {
      const mathModes: { op: '+' | '-' | '×' | 'mixed'; digits: 1 | 2; title: string; count: 12 | 20 }[] =
        options.difficulty === 'toddler'
          ? [
              { op: '+', digits: 1, title: '1-Digit Addition Practice', count: 12 },
              { op: '-', digits: 1, title: '1-Digit Subtraction Practice', count: 12 },
              { op: 'mixed', digits: 1, title: '1-Digit Addition & Subtraction', count: 12 },
            ]
          : options.difficulty === 'prek'
          ? [
              { op: '+', digits: 2, title: '2-Digit Addition Fluency', count: 20 },
              { op: '-', digits: 2, title: '2-Digit Subtraction Fluency', count: 20 },
              { op: 'mixed', digits: 2, title: '2-Digit Mixed Math Practice', count: 20 },
              { op: '×', digits: 1, title: 'Multiplication Practice Drills', count: 20 },
            ]
          : [
              { op: '+', digits: 1, title: '1-Digit Addition Practice', count: 12 },
              { op: '-', digits: 1, title: '1-Digit Subtraction Practice', count: 12 },
              { op: 'mixed', digits: 1, title: '1-Digit Mixed Addition & Subtraction', count: 20 },
              { op: '+', digits: 2, title: '2-Digit Addition Practice', count: 20 },
              { op: '-', digits: 2, title: '2-Digit Subtraction Practice', count: 20 },
              { op: '×', digits: 1, title: 'Multiplication Facts Practice', count: 20 },
            ];
      const spec = mathModes[(i + seedBase) % mathModes.length];
      const min = spec.digits === 1 ? 1 : 10;
      const max = spec.digits === 1 ? 9 : 99;
      const problems: { id: number; a: number; b: number; op: '+' | '-' | '×'; answer: number }[] = [];
      for (let p = 0; p < spec.count; p++) {
        const actualOp: '+' | '-' | '×' =
          spec.op === 'mixed' ? (p % 2 === 0 ? '+' : '-') : spec.op;
        const rawA = min + ((p * 7 + i * 5 + seedBase * 3) % (max - min + 1));
        const rawB = min + ((p * 11 + i * 3 + seedBase * 5 + 2) % (max - min + 1));
        let a = rawA;
        let b = rawB;
        if (actualOp === '-' && b > a) [a, b] = [b, a];
        const answer = actualOp === '+' ? a + b : actualOp === '-' ? a - b : a * b;
        problems.push({ id: p + 1, a, b, op: actualOp, answer });
      }
      const mathDecorPairs: [string, string][] = [
        ['pencil', 'star'],
        ['ruler', 'apple'],
        ['book', 'sun'],
        ['crayon', 'star'],
      ];
      generatedActivities.push({
        id: uid,
        label: `คณิตศาสตร์ · ${spec.title}`,
        kind: 'math',
        title: spec.title,
        subtitle: 'Solve each problem carefully. Show your work!',
        problems,
        count: spec.count,
        showDecorations: true,
        decorPair: mathDecorPairs[(i + seedBase) % mathDecorPairs.length],
      });
    } else if (archetype === 'folding') {
      const fMeta = FOLDING_TEMPLATES[(i + seedBase) % FOLDING_TEMPLATES.length];
      generatedActivities.push({
        id: uid,
        label: `พับกระดาษ · ${fMeta.labelTh}`,
        kind: 'folding',
        templateId: fMeta.id,
        title: fMeta.titleEn,
        subtitle: fMeta.subtitleEn,
        clipartId: altClipart,
        clipartMode: options.clipartMode,
        showCutGuides: true,
        showStepNumbers: true,
      });
    } else {
      generatedActivities.push(
        buildFreeformHandwritingOnlyPage(uid, theme, i + seedBase, options.clipartMode)
      );
    }
  }

  if (!options.includeCover) {
    return generatedActivities;
  }

  const skillToTopicMap: Record<PacketSkillFocus, CoverTopicCategory> = {
    finemotor_all: 'finemotor',
    tracing_only: 'tracing',
    cutting_only: 'cutting',
    folding_only: 'folding',
    shapes_only: 'shapes',
    counting_only: 'counting',
    matching_only: 'matching',
    alphabet_only: 'alphabet',
    handwriting_only: 'handwriting',
    colorbynumber_only: 'colorbynumber',
    math_only: 'math',
    mixed_all: 'mixed',
  };
  const topicCategory = skillToTopicMap[options.skillFocus];

  // Ensure cover featured visuals & titles NEVER lump unrelated themes/animals together
  let coverTitle = `${theme.themeTitleEn} ${skill.titleSuffixEn}`;
  let coverFeatured = [...theme.featuredIds];
  let coverAgeLabel = theme.ageLabel;

  if (options.skillFocus === 'math_only') {
    coverTitle = skill.titleSuffixEn;
    coverFeatured = ['pencil', 'ruler', 'book', 'star'];
    coverAgeLabel = options.difficulty === 'toddler' ? 'Grades K–1 · Ages 5–7' : 'Grades 1–3 · Ages 6–9';
  } else if (options.skillFocus === 'alphabet_only') {
    coverTitle = skill.titleSuffixEn;
    coverFeatured = ['ant', 'bear', 'cat', 'zebra'];
    coverAgeLabel = 'Ages 3–6 · PreK – K';
  } else if (options.skillFocus === 'shapes_only') {
    coverTitle = '2D Shapes Tracing & Geometry Workbook';
    coverFeatured = ['star', 'pencil', 'ruler', 'sun'];
  } else if (options.skillFocus === 'handwriting_only') {
    if (options.themeId === 'bundle') {
      coverTitle = skill.titleSuffixEn;
      coverFeatured = ['pencil', 'book', 'crayon', 'star'];
    } else {
      coverFeatured = ['pencil', ...theme.featuredIds.slice(0, 2), 'book'];
    }
  } else if (options.skillFocus === 'cutting_only') {
    coverFeatured =
      options.themeId === 'bundle'
        ? ['scissors', 'star', 'flower', 'apple']
        : ['scissors', ...theme.featuredIds.slice(0, 3)];
  } else if (options.skillFocus === 'colorbynumber_only' && options.themeId === 'bundle') {
    coverFeatured = ['rocket', 'cupcake', 'rainbow', 'castle'];
  }

  const coverSnapshot: PacketPageSnapshot = {
    id: `auto-cover-${options.skillFocus}-${options.themeId}-${seedBase}-${Date.now()}`,
    label: `หน้าปก · ${skill.labelTh}${
      options.skillFocus === 'math_only' || options.skillFocus === 'alphabet_only'
        ? ''
        : ` (${theme.labelTh})`
    }`,
    kind: 'cover',
    title: coverTitle,
    subtitle: skill.subtitleEn,
    ageLabel: coverAgeLabel,
    pageCountLabel: `${activityCount} Activity ${activityCount === 1 ? 'Page' : 'Pages'}${
      options.includeTouNoticeOnCover ? ' + TOU' : ''
    }`,
    featuredIds: coverFeatured,
    accentTheme:
      options.clipartMode === 'bw' && theme.coverLayout === 'coloring' ? 'bw' : theme.coverAccent,
    layout: theme.coverLayout,
    ribbonText: skill.ribbonEn,
    whatsInside: skill.whatsInside,
    showBelongsTo: true,
    clipartMode: options.clipartMode,
    miniPreviewTypes: skill.miniPreviews,
    topicCategory,
  };

  return [coverSnapshot, ...generatedActivities];
}
