import {
  PACKET_SKILL_CATEGORIES,
  PACKET_THEMES,
  type PacketPageSnapshot,
  type PacketSkillFocus,
  type PacketThemeId,
} from './packetGenerator';
import type { StudioTemplateId } from '../data/playbookData';

export type TptCopyTone = 'natural-teacher' | 'concise-bullets' | 'homeschool-ot';

export interface TptComplianceIssue {
  id: string;
  severity: 'error' | 'warning';
  foundTerm: string;
  reasonTh: string;
  safeReplacement?: string;
}

export interface TptComplianceReport {
  isSafe: boolean;
  issues: TptComplianceIssue[];
  wordCount: number;
}

interface TrademarkRule {
  pattern: RegExp;
  label: string;
  replacement?: string;
  severity: 'error' | 'warning';
  reasonTh: string;
}

const TRADEMARK_AND_POLICY_RULES: TrademarkRule[] = [
  {
    pattern: /\bq[-\s]?tips?\b/gi,
    label: 'Q-Tip',
    replacement: 'Cotton Swab',
    severity: 'error',
    reasonTh: 'คำว่า "Q-Tip" เป็นเครื่องหมายการค้าจดทะเบียน เสี่ยงโดนระบบตรวจจับอัตโนมัติ ให้ใช้คำว่า "Cotton Swab" แทน',
  },
  {
    pattern: /\bvelcro\b/gi,
    label: 'Velcro',
    replacement: 'Hook-and-Loop',
    severity: 'error',
    reasonTh: 'คำว่า "Velcro" เป็นเครื่องหมายการค้าจดทะเบียน ให้ใช้ "Hook-and-Loop" หรือ "Fastener Dots" แทน',
  },
  {
    pattern: /\bplay[-\s]?doh\b/gi,
    label: 'Play-Doh',
    replacement: 'Modeling Dough',
    severity: 'error',
    reasonTh: 'คำว่า "Play-Doh" เป็นเครื่องหมายการค้าจดทะเบียน ให้ใช้ "Modeling Dough" หรือ "Play Clay" แทน',
  },
  {
    pattern: /\bband[-\s]?aid\b/gi,
    label: 'Band-Aid',
    replacement: 'Adhesive Bandage',
    severity: 'error',
    reasonTh: 'คำว่า "Band-Aid" เป็นเครื่องหมายการค้าจดทะเบียน ให้ใช้ "Adhesive Bandage" แทน',
  },
  {
    pattern: /\bkleenex\b/gi,
    label: 'Kleenex',
    replacement: 'Facial Tissue',
    severity: 'error',
    reasonTh: 'คำว่า "Kleenex" เป็นเครื่องหมายการค้าจดทะเบียน ให้ใช้ "Facial Tissue" แทน',
  },
  {
    pattern: /\bonesies?\b/gi,
    label: 'Onesie',
    replacement: 'Baby Bodysuit',
    severity: 'error',
    reasonTh: 'คำว่า "Onesie" เป็นเครื่องหมายการค้าจดทะเบียน (Gerber) ให้ใช้ "Baby Bodysuit" แทน',
  },
  {
    pattern: /\b(disney|marvel|pixar|minecraft|roblox|pokemon|pikachu|sanrio|hello kitty|bluey|cocomelon|paw patrol|peppa pig|barbie)\b/gi,
    label: 'Brand / Character IP',
    severity: 'error',
    reasonTh: 'พบชื่อการ์ตูนหรือแบรนด์ที่มีลิขสิทธิ์ ห้ามใส่ในชื่อหรือคำอธิบายสินค้าโดยเด็ดขาด',
  },
  {
    pattern: /\b(etsy\.com|amazon\.com|paypal|venmo|cashapp|teacherspayteachers\.com\/store)\b/gi,
    label: 'External Link',
    severity: 'warning',
    reasonTh: 'หลีกเลี่ยงการใส่ลิงก์เว็บขายของภายนอกหรือช่องทางรับเงินส่วนตัวในคำอธิบายสินค้า TPT',
  },
  {
    pattern: /\b(free shipping|mailed to you|physical book|shipped)\b/gi,
    label: 'Physical Shipping Claim',
    severity: 'warning',
    reasonTh: 'ควรระบุให้ชัดเจนว่าเป็นไฟล์ PDF ดาวน์โหลด (Digital Download) ไม่ใช่สินค้าจัดส่งทางไปรษณีย์',
  },
];

export function analyzeTptCompliance(title: string, description: string): TptComplianceReport {
  const combined = `${title}\n${description}`;
  const issues: TptComplianceIssue[] = [];
  const seenLabels = new Set<string>();

  for (const rule of TRADEMARK_AND_POLICY_RULES) {
    const match = combined.match(rule.pattern);
    if (match && match.length > 0 && !seenLabels.has(rule.label)) {
      seenLabels.add(rule.label);
      issues.push({
        id: `rule-${rule.label}`,
        severity: rule.severity,
        foundTerm: match[0],
        reasonTh: rule.reasonTh,
        safeReplacement: rule.replacement,
      });
    }
  }

  // Check for excessive keyword stuffing / repetitive tags
  const commaCount = (description.match(/,/g) || []).length;
  const pipeCount = (title.match(/\|/g) || []).length;
  if (pipeCount > 2) {
    issues.push({
      id: 'rule-title-pipes',
      severity: 'warning',
      foundTerm: 'เครื่องหมาย | เยอะเกินไปในชื่อ',
      reasonTh: 'ชื่อสินค้ามีเครื่องหมาย "|" หลายตัวเกินไป แนะนำให้ใช้ไม่เกิน 1–2 ส่วน เพื่อไม่ให้ดูเหมือนสแปมคำค้นหา (Keyword Stuffing)',
    });
  }

  if (commaCount > 28) {
    issues.push({
      id: 'rule-comma-stuffing',
      severity: 'warning',
      foundTerm: `มีเครื่องหมายจุลภาค (,) ${commaCount} จุด`,
      reasonTh: 'คำอธิบายมีรายการคำคั่นด้วยจุลภาคเยอะผิดปกติ อาจถูกมองว่าเป็นการยัดคีย์เวิร์ด (Keyword Stuffing) ควรเขียนเป็นประโยคธรรมชาติแทน',
    });
  }

  // Check for ALL CAPS shouting lines (> 40% uppercase letters in description)
  const letters = description.replace(/[^a-zA-Z]/g, '');
  const upperLetters = description.replace(/[^A-Z]/g, '');
  if (letters.length > 40 && upperLetters.length / letters.length > 0.45) {
    issues.push({
      id: 'rule-all-caps',
      severity: 'warning',
      foundTerm: 'ตัวพิมพ์ใหญ่ทั้งหมดเยอะเกินไป',
      reasonTh: 'หลีกเลี่ยงการใช้ตัวพิมพ์ใหญ่ล้วน (ALL CAPS) ทั้งย่อหน้า เพราะดูเหมือนสแปมและอ่านยากบนมือถือ',
    });
  }

  const words = combined
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  return {
    isSafe: issues.length === 0,
    issues,
    wordCount: words.length,
  };
}

export function sanitizeTptComplianceText(text: string): string {
  let clean = text;
  for (const rule of TRADEMARK_AND_POLICY_RULES) {
    if (rule.replacement) {
      clean = clean.replace(rule.pattern, rule.replacement);
    }
  }
  return clean;
}

export interface TptListingInput {
  activeTemplate: StudioTemplateId;
  packetPages: PacketPageSnapshot[];
  previewScope: 'current' | 'packet';
  autoSkillFocus: PacketSkillFocus;
  autoThemeId: PacketThemeId;
  totalPageCount: number;
  tone: TptCopyTone;
  customTitle?: string;
  customSubtitle?: string;
  includeAnswerKey?: boolean;
  includeTouPage: boolean;
}

export interface GeneratedTptListing {
  title: string;
  description: string;
  safeTags: string[];
}

export function buildTptListingCopy(input: TptListingInput): GeneratedTptListing {
  const {
    activeTemplate,
    packetPages,
    previewScope,
    autoSkillFocus,
    autoThemeId,
    totalPageCount,
    tone,
    customTitle,
    includeAnswerKey,
    includeTouPage,
  } = input;

  const isPacket = previewScope === 'packet' && packetPages.length > 0;
  const theme = PACKET_THEMES.find((t) => t.id === autoThemeId) ?? PACKET_THEMES[0];
  const skill = PACKET_SKILL_CATEGORIES.find((s) => s.id === autoSkillFocus) ?? PACKET_SKILL_CATEGORIES[0];

  const activityPagesCount = isPacket
    ? packetPages.filter((p) => p.kind !== 'cover').length || packetPages.length
    : includeAnswerKey
    ? 1
    : totalPageCount - (includeTouPage ? 1 : 0);

  const safeActivityCount = Math.max(1, activityPagesCount);

  // Determine exact topic details cleanly
  let topicTitle = '';
  let audience = 'Preschool, Pre-K, and Kindergarten learners';
  let introHook = '';
  let bullets: string[] = [];
  let useCases = [
    'Morning work and table-top warm-ups',
    'Independent fine motor or learning centers',
    'Early finishers and quiet-time binders',
    'Homeschool daily practice and substitute teacher folders',
  ];
  let safeTags: string[] = [];

  if (isPacket) {
    const cleanSkillTitle = sanitizeTptComplianceText(skill.titleSuffixEn);
    const usesTheme =
      autoSkillFocus !== 'math_only' &&
      autoSkillFocus !== 'shapes_only' &&
      autoSkillFocus !== 'alphabet_only';

    topicTitle = usesTheme
      ? `${theme.themeTitleEn} ${cleanSkillTitle} | Print & Go Activities`
      : `${cleanSkillTitle} | Print & Go Classroom Worksheets`;

    if (autoSkillFocus === 'math_only') {
      audience = 'Kindergarten, 1st Grade, and 2nd Grade students';
      introHook =
        'Give your students focused, distraction-free math practice with this clean, no-prep printable packet. Each worksheet features crisp vertical equations with generous space for young learners to calculate and show their work neatly.';
      bullets = [
        `${safeActivityCount} no-prep printable math practice pages`,
        'Clear vertical addition, subtraction, and beginner multiplication drills',
        'Clean, high-contrast black-and-white layout to save classroom ink',
        'Minimal student-friendly star reward footer on each sheet',
      ];
      useCases = [
        'Daily math warm-ups and fluency checks',
        'Small-group intervention and homework packets',
        'Independent seatwork and early finishers',
        'Review folders and homeschool math routines',
      ];
      safeTags = [
        'math fluency worksheets',
        'addition and subtraction drills',
        'no prep math packet',
        'elementary math practice',
        'printable math worksheets',
      ];
    } else if (autoSkillFocus === 'alphabet_only') {
      audience = 'Preschool, Pre-K, and Kindergarten learners';
      introHook =
        'Support letter recognition and early phonics with this structured A–Z Alphabet Tracing and Coloring packet. Each page pairs uppercase and lowercase letters with a matching illustrated vocabulary word so learners connect letter shapes to real sounds.';
      bullets = [
        `${safeActivityCount} printable A–Z letter tracing and coloring sheets`,
        'Uppercase and lowercase letter practice with 3-line handwriting guides',
        'Matching bold line-art illustration and traceable word on every page (e.g., A ant, B bear)',
        'Ink-friendly black-and-white design ready for crayons or pencils',
      ];
      useCases = [
        'Letter of the Week literacy routines',
        'Morning work and phonics centers',
        'Preschool and Kindergarten handwriting folders',
        'Homeschool alphabet notebooks',
      ];
      safeTags = [
        'alphabet tracing worksheets',
        'uppercase and lowercase letters',
        'letter of the week packet',
        'preschool phonics printables',
        'kindergarten handwriting practice',
      ];
    } else if (autoSkillFocus === 'folding_only') {
      audience = 'Preschool, Pre-K, Kindergarten, and 1st Grade learners';
      introHook =
        'Build bilateral hand coordination, spatial awareness, and careful listening with these Paper Folding Along the Line activity sheets. Each page features high-contrast dashed fold lines, solid cutting borders, and clear step arrows made specifically for young hands.';
      bullets = [
        `${safeActivityCount} beginner paper folding craft and practice sheets`,
        'Includes half-fold symmetry shapes, accordion strips, gate-fold cards, and mini booklets',
        'Clear visual legend showing solid cut lines vs. dashed fold lines',
        'Numbered fold steps and arrow guides to build student confidence',
      ];
      useCases = [
        'Fine motor stations and occupational therapy sessions',
        'Rainy-day indoor craft centers',
        'Pre-writing hand strength and bilateral coordination practice',
        'Sub plans and hands-on art centers',
      ];
      safeTags = [
        'paper folding worksheets',
        'preschool fine motor crafts',
        'fold along the line',
        'bilateral coordination activities',
        'kindergarten paper crafts',
      ];
    } else if (autoSkillFocus === 'colorbynumber_only') {
      audience = 'Preschool, Pre-K, Kindergarten, and 1st Grade learners';
      introHook =
        'Make number recognition and early mental addition engaging with these Color by Number printable pages. Each illustration features bold sections, a visual color-key pencil guide, and a colorable English vocabulary word at the bottom.';
      bullets = [
        `${safeActivityCount} unique color-by-number and color-by-sum scenes`,
        'Easy-to-read number key (1–7) with visual crayon/pencil indicators',
        'Every space clearly labeled so young learners can work independently',
        'Colorable English vocabulary word included on each sheet',
      ];
      safeTags = [
        'color by number worksheets',
        'preschool number recognition',
        'color by sum activities',
        'no prep morning work',
        'kindergarten coloring math',
      ];
    } else {
      introHook = `Help young learners strengthen early hand control and foundational skills with this ${theme.themeTitleEn.toLowerCase()} themed ${cleanSkillTitle.toLowerCase()}. Designed with generous spacing and kid-friendly illustrations so students can practice independently with minimal teacher prep.`;
      bullets = [
        `${safeActivityCount} themed printable activity pages`,
        ...skill.whatsInside.map((line) => sanitizeTptComplianceText(line)),
        'Clean high-contrast layout ready for black-and-white or pastel printing',
      ];
      safeTags = [
        'preschool fine motor worksheets',
        'pre writing line tracing',
        'scissor cutting practice',
        'kindergarten morning work',
        'no prep printable packet',
      ];
    }
  } else {
    // Single current template copy
    switch (activeTemplate) {
      case 'folding':
        topicTitle = `${sanitizeTptComplianceText(customTitle || 'Fold Along the Line Activity Sheet')} | Fine Motor Craft`;
        introHook =
          'Help young learners practice careful paper folding and bilateral coordination with this beginner-friendly Fold Along the Line worksheet. Students follow clear dashed fold lines and solid cutting guides step by step.';
        bullets = [
          'Clear visual fold legend (dashed fold line vs. solid cut border)',
          'Step-by-step numbered fold arrows designed for little hands',
          'Ready-to-print US Letter / A4 black-and-white layout',
        ];
        safeTags = [
          'paper folding worksheet',
          'fine motor paper craft',
          'fold along the line',
          'preschool hand strength',
        ];
        break;
      case 'alphabet':
        topicTitle = `${sanitizeTptComplianceText(customTitle || 'Alphabet A–Z Tracing & Coloring Sheet')} | Phonics & Handwriting`;
        introHook =
          'Reinforce letter recognition and proper letter formation with this printable Alphabet Tracing & Coloring worksheet. Includes uppercase and lowercase letter practice on 3-line guides paired with a matching vocabulary illustration.';
        bullets = [
          'Uppercase and lowercase letter tracing on beginner 3-line guides',
          'Matching line-art picture and traceable vocabulary word',
          'Letter hunt activity to build visual letter discrimination',
        ];
        safeTags = [
          'alphabet tracing sheet',
          'letter of the day printable',
          'preschool handwriting',
          'phonics coloring page',
        ];
        break;
      case 'colorbynumber':
        topicTitle = `${sanitizeTptComplianceText(customTitle || 'Color by Number Practice Sheet')} | Number Recognition`;
        introHook =
          'Keep early learners engaged with this clean Color by Number printable activity. Students match each numbered space to the color key and color the vocabulary word at the bottom.';
        bullets = [
          'Large, clear spaces with easy-to-read number labels',
          'Visual color key legend for independent classroom work',
          'Includes colorable English vocabulary word',
        ];
        safeTags = [
          'color by number printable',
          'number recognition worksheet',
          'kindergarten morning work',
        ];
        break;
      case 'math':
        topicTitle = `${sanitizeTptComplianceText(customTitle || 'Math Fluency Practice Worksheet')} | Addition & Subtraction`;
        audience = 'Kindergarten through 3rd Grade students';
        introHook =
          'Provide structured vertical math practice with this clean, easy-to-read worksheet. Ample spacing below each problem gives students room to calculate clearly.';
        bullets = [
          'Crisp vertical math problems for daily fluency practice',
          includeAnswerKey ? 'Matching Answer Key page included for quick grading' : 'Clean ink-saving black-and-white layout',
          'Bonus 3-star self-reflection footer for student motivation',
        ];
        safeTags = [
          'math fluency worksheet',
          'vertical addition subtraction',
          'elementary math drill',
        ];
        break;
      case 'wordsearch':
        topicTitle = `${sanitizeTptComplianceText(customTitle || 'Vocabulary Word Search Puzzle')} | Literacy Center`;
        audience = '1st through 4th Grade students';
        introHook =
          'Build spelling recognition and visual scanning skills with this clean, easy-to-read Word Search puzzle. Words are hidden across, down, and diagonally alongside a clear checkbox word bank.';
        bullets = [
          'Clear uppercase letter grid with generous spacing',
          'Checklist word bank so students can track found vocabulary',
          includeAnswerKey ? 'Highlighted Answer Key included for fast checking' : 'Print-and-go classroom puzzle',
        ];
        safeTags = [
          'word search printable',
          'vocabulary literacy center',
          'early finisher puzzle',
        ];
        break;
      case 'matching':
        topicTitle = `${sanitizeTptComplianceText(customTitle || 'Preschool Picture Matching & Counting Sheet')} | Early Learning`;
        introHook =
          'Strengthen visual discrimination and early counting skills with this kid-friendly printable sheet. Designed with bold, clear illustrations for independent toddler and Pre-K practice.';
        bullets = [
          'Large, friendly illustrations suited for young learners',
          'Supports visual scanning, counting, and pencil control',
          'Zero-prep printable format for home or classroom',
        ];
        safeTags = [
          'preschool counting worksheet',
          'picture matching printable',
          'pre-k math center',
        ];
        break;
      default:
        topicTitle = `${sanitizeTptComplianceText(customTitle || 'Fine Motor Skills Practice Worksheet')} | Pre-K & Kindergarten`;
        introHook =
          'Give young learners structured fine motor practice with this clean, no-prep printable worksheet. Bold guides and generous workspace help build pencil control, hand strength, and classroom confidence.';
        bullets = [
          'Wide, beginner-friendly tracing and cutting paths',
          'Clean black-and-white ink-saving layout',
          'Ready for crayons, markers, cotton swabs, or safety scissors',
        ];
        safeTags = [
          'fine motor skills worksheet',
          'pre writing tracing lines',
          'preschool scissor practice',
          'cotton swab dot activity',
        ];
        break;
    }
  }

  if (includeTouPage) {
    bullets.push('Terms of Use (Single-Classroom / Personal License) page included');
  }

  const fileNote =
    'Please Note: This resource is a digital PDF download only. No physical items will be shipped. All illustrations, geometric layouts, and typography are original printable designs licensed for single-classroom or personal homeschool use.';

  let description = '';

  if (tone === 'natural-teacher') {
    description = [
      introHook,
      '',
      `Designed for ${audience}, this resource prints cleanly on standard paper with zero prep required—just print and go!`,
      '',
      "What's Included:",
      ...bullets.map((b) => `• ${b}`),
      '',
      'Great Ways to Use This Resource:',
      ...useCases.map((u) => `• ${u}`),
      '',
      fileNote,
    ].join('\n');
  } else if (tone === 'concise-bullets') {
    description = [
      `Save prep time with this ready-to-print ${sanitizeTptComplianceText(topicTitle.split('|')[0].trim())} for ${audience}.`,
      '',
      'Included Inside:',
      ...bullets.map((b) => `- ${b}`),
      '',
      'Ideal For:',
      ...useCases.slice(0, 3).map((u) => `- ${u}`),
      '',
      fileNote,
    ].join('\n');
  } else {
    description = [
      `Support foundational hand strength, visual focus, and independent learning with this calm, structured printable resource for ${audience}.`,
      '',
      introHook,
      '',
      'Packet Contents:',
      ...bullets.map((b) => `• ${b}`),
      '',
      'Recommended Settings:',
      '• Occupational therapy and fine motor skill stations',
      '• Homeschool morning baskets and quiet independent practice',
      '• Early intervention and small-group skill support',
      '',
      fileNote,
    ].join('\n');
  }

  return {
    title: sanitizeTptComplianceText(topicTitle),
    description: sanitizeTptComplianceText(description),
    safeTags,
  };
}
