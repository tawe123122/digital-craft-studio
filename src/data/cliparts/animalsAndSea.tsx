import { CLIPART_STROKE as S, type ClipartItem } from './types';

export const ANIMALS_AND_SEA_CLIPARTS: ClipartItem[] = [
  {
    id: 'bee',
    nameEn: 'Happy Bee',
    nameTh: 'ผึ้งน้อย',
    category: 'สัตว์น่ารัก',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="38" cy="30" rx="12" ry="16" transform="rotate(-25 38 30)" fill={c ? '#e0f2fe' : '#fff'} />
          <ellipse cx="62" cy="30" rx="12" ry="16" transform="rotate(25 62 30)" fill={c ? '#e0f2fe' : '#fff'} />
          <ellipse cx="50" cy="58" rx="24" ry="20" fill={c ? '#fde047' : '#fff'} />
          <path d="M 42 40 Q 45 58 42 76 M 55 39 Q 58 58 55 77" fill="none" strokeWidth="4" />
          <path d="M 74 58 L 83 58" fill="none" />
          <circle cx="34" cy="54" r="2.5" fill={S} stroke="none" />
          <path d="M 31 62 Q 35 66 39 62" fill="none" />
          <path d="M 34 40 Q 28 28 23 30" fill="none" />
          <circle cx="22" cy="30" r="2.5" fill={S} />
        </g>
      );
    },
  },
  {
    id: 'bunny',
    nameEn: 'Cute Bunny',
    nameTh: 'กระต่ายน้อย',
    category: 'สัตว์น่ารัก',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="38" cy="28" rx="8" ry="20" transform="rotate(-8 38 28)" fill={c ? '#f8fafc' : '#fff'} />
          <ellipse cx="62" cy="28" rx="8" ry="20" transform="rotate(8 62 28)" fill={c ? '#f8fafc' : '#fff'} />
          {c && (
            <>
              <ellipse cx="38" cy="29" rx="4" ry="12" transform="rotate(-8 38 29)" fill="#fbcfe8" stroke="none" />
              <ellipse cx="62" cy="29" rx="4" ry="12" transform="rotate(8 62 29)" fill="#fbcfe8" stroke="none" />
            </>
          )}
          <ellipse cx="50" cy="62" rx="25" ry="22" fill={c ? '#f8fafc' : '#fff'} />
          <circle cx="40" cy="58" r="2.8" fill={S} stroke="none" />
          <circle cx="60" cy="58" r="2.8" fill={S} stroke="none" />
          <polygon points="47,64 53,64 50,68" fill={c ? '#f472b6' : S} stroke="none" />
          <path d="M 44 71 Q 50 75 56 71" fill="none" />
        </g>
      );
    },
  },
  {
    id: 'bear',
    nameEn: 'Teddy Bear',
    nameTh: 'หมีน้อย',
    category: 'สัตว์น่ารัก',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="28" cy="34" r="10" fill={c ? '#d6a87c' : '#fff'} />
          <circle cx="72" cy="34" r="10" fill={c ? '#d6a87c' : '#fff'} />
          <circle cx="50" cy="56" r="26" fill={c ? '#e2b88f' : '#fff'} />
          <ellipse cx="50" cy="63" rx="12" ry="9" fill={c ? '#fef3c7' : '#fff'} strokeWidth="2" />
          <circle cx="40" cy="49" r="2.8" fill={S} stroke="none" />
          <circle cx="60" cy="49" r="2.8" fill={S} stroke="none" />
          <ellipse cx="50" cy="60" rx="4" ry="3" fill={S} stroke="none" />
          <path d="M 45 66 Q 50 70 55 66" fill="none" />
        </g>
      );
    },
  },
  {
    id: 'cat',
    nameEn: 'Kitty Cat',
    nameTh: 'แมวเหมียว',
    category: 'สัตว์น่ารัก',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="26,48 30,22 46,38" fill={c ? '#fed7aa' : '#fff'} />
          <polygon points="74,48 70,22 54,38" fill={c ? '#fed7aa' : '#fff'} />
          <ellipse cx="50" cy="58" rx="25" ry="22" fill={c ? '#ffedd5' : '#fff'} />
          <circle cx="40" cy="54" r="2.8" fill={S} stroke="none" />
          <circle cx="60" cy="54" r="2.8" fill={S} stroke="none" />
          <polygon points="47,60 53,60 50,64" fill={c ? '#fb7185' : S} stroke="none" />
          <path d="M 44 67 Q 50 71 56 67" fill="none" />
          <path d="M 20 56 L 31 58 M 20 63 L 31 62 M 80 56 L 69 58 M 80 63 L 69 62" fill="none" strokeWidth="2.2" />
        </g>
      );
    },
  },
  {
    id: 'dog',
    nameEn: 'Puppy Dog',
    nameTh: 'ลูกสุนัข',
    category: 'สัตว์น่ารัก',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="24" cy="50" rx="9" ry="18" transform="rotate(14 24 50)" fill={c ? '#b47b52' : '#fff'} />
          <ellipse cx="76" cy="50" rx="9" ry="18" transform="rotate(-14 76 50)" fill={c ? '#b47b52' : '#fff'} />
          <ellipse cx="50" cy="56" rx="24" ry="22" fill={c ? '#f3d5b5' : '#fff'} />
          <circle cx="40" cy="51" r="2.8" fill={S} stroke="none" />
          <circle cx="60" cy="51" r="2.8" fill={S} stroke="none" />
          <ellipse cx="50" cy="60" rx="5" ry="3.5" fill={S} stroke="none" />
          <path d="M 44 67 Q 50 72 56 67" fill="none" />
        </g>
      );
    },
  },
  {
    id: 'frog',
    nameEn: 'Smiling Frog',
    nameTh: 'กบน้อย',
    category: 'สัตว์น่ารัก',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="34" cy="36" r="11" fill={c ? '#86efac' : '#fff'} />
          <circle cx="66" cy="36" r="11" fill={c ? '#86efac' : '#fff'} />
          <ellipse cx="50" cy="60" rx="28" ry="20" fill={c ? '#86efac' : '#fff'} />
          <circle cx="34" cy="36" r="5" fill="#fff" strokeWidth="2" />
          <circle cx="66" cy="36" r="5" fill="#fff" strokeWidth="2" />
          <circle cx="34" cy="36" r="2.2" fill={S} stroke="none" />
          <circle cx="66" cy="36" r="2.2" fill={S} stroke="none" />
          <path d="M 36 62 Q 50 72 64 62" fill="none" />
        </g>
      );
    },
  },
  {
    id: 'owl',
    nameEn: 'Wise Owl',
    nameTh: 'นกฮูก',
    category: 'สัตว์น่ารัก',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 28 32 L 36 22 L 42 30" fill={c ? '#c4b5fd' : '#fff'} />
          <path d="M 72 32 L 64 22 L 58 30" fill={c ? '#c4b5fd' : '#fff'} />
          <ellipse cx="50" cy="56" rx="24" ry="26" fill={c ? '#ddd6fe' : '#fff'} />
          <circle cx="40" cy="46" r="9" fill="#fff" />
          <circle cx="60" cy="46" r="9" fill="#fff" />
          <circle cx="40" cy="46" r="3" fill={S} stroke="none" />
          <circle cx="60" cy="46" r="3" fill={S} stroke="none" />
          <polygon points="46,53 54,53 50,60" fill={c ? '#fbbf24' : '#fff'} />
          <path d="M 38 70 Q 50 64 62 70" fill="none" strokeWidth="2" />
        </g>
      );
    },
  },
  {
    id: 'butterfly',
    nameEn: 'Butterfly',
    nameTh: 'ผีเสื้อ',
    category: 'สัตว์น่ารัก',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="40" r="16" fill={c ? '#fbcfe8' : '#fff'} />
          <circle cx="68" cy="40" r="16" fill={c ? '#fbcfe8' : '#fff'} />
          <circle cx="35" cy="64" r="12" fill={c ? '#f9a8d4' : '#fff'} />
          <circle cx="65" cy="64" r="12" fill={c ? '#f9a8d4' : '#fff'} />
          <rect x="46" y="34" width="8" height="42" rx="4" fill={c ? '#fef08a' : '#fff'} />
          <path d="M 48 34 Q 40 20 34 22 M 52 34 Q 60 20 66 22" fill="none" />
        </g>
      );
    },
  },
  {
    id: 'ladybug',
    nameEn: 'Ladybug',
    nameTh: 'เต่าทอง',
    category: 'สัตว์น่ารัก',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="50" cy="30" r="11" fill={c ? '#334155' : '#fff'} />
          <circle cx="50" cy="56" r="24" fill={c ? '#f87171' : '#fff'} />
          <line x1="50" y1="32" x2="50" y2="80" />
          <circle cx="38" cy="48" r="3.5" fill={S} stroke="none" />
          <circle cx="62" cy="48" r="3.5" fill={S} stroke="none" />
          <circle cx="40" cy="64" r="3.5" fill={S} stroke="none" />
          <circle cx="60" cy="64" r="3.5" fill={S} stroke="none" />
          <path d="M 44 21 L 38 14 M 56 21 L 62 14" fill="none" />
        </g>
      );
    },
  },
  {
    id: 'chick',
    nameEn: 'Little Chick',
    nameTh: 'ลูกเจี๊ยบ',
    category: 'สัตว์น่ารัก',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="50" cy="54" r="24" fill={c ? '#fef08a' : '#fff'} />
          <path d="M 26 52 Q 16 54 24 64" fill={c ? '#fde047' : '#fff'} />
          <path d="M 74 52 Q 84 54 76 64" fill={c ? '#fde047' : '#fff'} />
          <circle cx="42" cy="48" r="2.6" fill={S} stroke="none" />
          <circle cx="58" cy="48" r="2.6" fill={S} stroke="none" />
          <polygon points="46,55 54,55 50,62" fill={c ? '#fb923c' : '#fff'} />
          <path d="M 44 78 L 44 86 M 56 78 L 56 86" fill="none" />
        </g>
      );
    },
  },
  {
    id: 'pig',
    nameEn: 'Piggy',
    nameTh: 'หมูน้อย',
    category: 'สัตว์น่ารัก',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="26,42 26,22 44,34" fill={c ? '#f9a8d4' : '#fff'} />
          <polygon points="74,42 74,22 56,34" fill={c ? '#f9a8d4' : '#fff'} />
          <circle cx="50" cy="56" r="25" fill={c ? '#fbcfe8' : '#fff'} />
          <ellipse cx="50" cy="61" rx="11" ry="8" fill={c ? '#f472b6' : '#fff'} />
          <circle cx="46" cy="61" r="2" fill={S} stroke="none" />
          <circle cx="54" cy="61" r="2" fill={S} stroke="none" />
          <circle cx="39" cy="48" r="2.5" fill={S} stroke="none" />
          <circle cx="61" cy="48" r="2.5" fill={S} stroke="none" />
        </g>
      );
    },
  },
  {
    id: 'elephant',
    nameEn: 'Baby Elephant',
    nameTh: 'ช้างน้อย',
    category: 'สัตว์น่ารัก',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="24" cy="50" rx="12" ry="18" fill={c ? '#cbd5e1' : '#fff'} />
          <ellipse cx="76" cy="50" rx="12" ry="18" fill={c ? '#cbd5e1' : '#fff'} />
          <circle cx="50" cy="52" r="21" fill={c ? '#e2e8f0' : '#fff'} />
          <path d="M 46 58 Q 46 78 60 76 Q 63 75 61 70 Q 53 71 54 58" fill={c ? '#e2e8f0' : '#fff'} />
          <circle cx="42" cy="46" r="2.5" fill={S} stroke="none" />
          <circle cx="58" cy="46" r="2.5" fill={S} stroke="none" />
        </g>
      );
    },
  },
  {
    id: 'fox',
    nameEn: 'Little Fox',
    nameTh: 'จิ้งจอกน้อย',
    category: 'สัตว์น่ารัก',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="24,48 28,20 46,38" fill={c ? '#fb923c' : '#fff'} />
          <polygon points="76,48 72,20 54,38" fill={c ? '#fb923c' : '#fff'} />
          <polygon points="22,48 78,48 50,80" fill={c ? '#fdba74' : '#fff'} />
          <polygon points="34,62 66,62 50,80" fill="#fff" strokeWidth="2" />
          <circle cx="40" cy="53" r="2.5" fill={S} stroke="none" />
          <circle cx="60" cy="53" r="2.5" fill={S} stroke="none" />
          <circle cx="50" cy="76" r="3.5" fill={S} stroke="none" />
        </g>
      );
    },
  },
  {
    id: 'panda',
    nameEn: 'Cute Panda',
    nameTh: 'แพนด้า',
    category: 'สัตว์น่ารัก',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="28" cy="34" r="10" fill={c ? '#334155' : '#fff'} />
          <circle cx="72" cy="34" r="10" fill={c ? '#334155' : '#fff'} />
          <circle cx="50" cy="56" r="25" fill="#fff" />
          <ellipse cx="40" cy="52" rx="6" ry="7" fill={c ? '#334155' : '#cbd5e1'} />
          <ellipse cx="60" cy="52" rx="6" ry="7" fill={c ? '#334155' : '#cbd5e1'} />
          <circle cx="40" cy="52" r="2.2" fill="#fff" stroke="none" />
          <circle cx="60" cy="52" r="2.2" fill="#fff" stroke="none" />
          <ellipse cx="50" cy="61" rx="4" ry="2.5" fill={S} stroke="none" />
          <path d="M 45 67 Q 50 71 55 67" fill="none" />
        </g>
      );
    },
  },
  {
    id: 'ant',
    nameEn: 'Happy Ant',
    nameTh: 'มดน้อย',
    category: 'สัตว์น่ารัก',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Legs (6 legs from thorax) */}
          <path d="M 43 52 L 26 42 L 22 50" fill="none" />
          <path d="M 42 58 L 22 58 L 18 68" fill="none" />
          <path d="M 44 63 L 28 74 L 24 83" fill="none" />
          <path d="M 55 56 L 72 48 L 78 56" fill="none" />
          <path d="M 56 62 L 76 64 L 82 74" fill="none" />
          {/* Antennae */}
          <path d="M 32 28 Q 22 16 15 20" fill="none" />
          <path d="M 42 25 Q 40 12 48 14" fill="none" />
          <circle cx="15" cy="20" r="2.2" fill={S} stroke="none" />
          <circle cx="48" cy="14" r="2.2" fill={S} stroke="none" />
          {/* Abdomen (back), Thorax (middle), Head (front) */}
          <ellipse cx="66" cy="68" rx="16" ry="13" transform="rotate(-18 66 68)" fill={c ? '#fca5a5' : '#fff'} />
          <ellipse cx="48" cy="56" rx="10" ry="9" fill={c ? '#f87171' : '#fff'} />
          <circle cx="35" cy="38" r="14" fill={c ? '#fca5a5' : '#fff'} />
          {/* Face */}
          <circle cx="30" cy="36" r="2.3" fill={S} stroke="none" />
          <circle cx="40" cy="36" r="2.3" fill={S} stroke="none" />
          <path d="M 31 43 Q 35 47 39 43" fill="none" strokeWidth="2.2" />
          {/* Cute abdomen stripe */}
          <path d="M 60 57 Q 68 67 64 79" fill="none" strokeWidth="2.2" />
        </g>
      );
    },
  },
  {
    id: 'giraffe',
    nameEn: 'Tall Giraffe',
    nameTh: 'ยีราฟน้อย',
    category: 'สัตว์น่ารัก',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Horns & Ears */}
          <line x1="42" y1="24" x2="39" y2="14" />
          <line x1="58" y1="24" x2="61" y2="14" />
          <circle cx="39" cy="14" r="3" fill={c ? '#b47b52' : '#fff'} />
          <circle cx="61" cy="14" r="3" fill={c ? '#b47b52' : '#fff'} />
          <ellipse cx="29" cy="33" rx="7" ry="4" transform="rotate(-20 29 33)" fill={c ? '#fde047' : '#fff'} />
          <ellipse cx="71" cy="33" rx="7" ry="4" transform="rotate(20 71 33)" fill={c ? '#fde047' : '#fff'} />
          {/* Neck */}
          <path d="M 41 52 L 38 86 L 62 86 L 59 52 Z" fill={c ? '#fef08a' : '#fff'} />
          <circle cx="48" cy="67" r="4" fill={c ? '#d97706' : '#cbd5e1'} strokeWidth="2" />
          <circle cx="54" cy="78" r="3.5" fill={c ? '#d97706' : '#cbd5e1'} strokeWidth="2" />
          {/* Head */}
          <ellipse cx="50" cy="39" rx="17" ry="16" fill={c ? '#fef08a' : '#fff'} />
          <ellipse cx="50" cy="46" rx="11" ry="8" fill={c ? '#fed7aa' : '#fff'} strokeWidth="2.2" />
          <circle cx="42" cy="33" r="2.5" fill={S} stroke="none" />
          <circle cx="58" cy="33" r="2.5" fill={S} stroke="none" />
          <circle cx="46" cy="45" r="1.8" fill={S} stroke="none" />
          <circle cx="54" cy="45" r="1.8" fill={S} stroke="none" />
          <path d="M 46 50 Q 50 53 54 50" fill="none" strokeWidth="2" />
        </g>
      );
    },
  },
  {
    id: 'lion',
    nameEn: 'Friendly Lion',
    nameTh: 'สิงโตน้อย',
    category: 'สัตว์น่ารัก',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Fluffy Mane */}
          <path
            d="M 50 18 Q 59 18 63 25 Q 73 24 75 34 Q 84 40 80 50 Q 84 60 75 66 Q 73 76 63 75 Q 59 82 50 82 Q 41 82 37 75 Q 27 76 25 66 Q 16 60 20 50 Q 16 40 25 34 Q 27 24 37 25 Q 41 18 50 18 Z"
            fill={c ? '#fb923c' : '#fff'}
          />
          <circle cx="33" cy="30" r="6" fill={c ? '#fde047' : '#fff'} />
          <circle cx="67" cy="30" r="6" fill={c ? '#fde047' : '#fff'} />
          <circle cx="50" cy="51" r="20" fill={c ? '#fef08a' : '#fff'} />
          <circle cx="42" cy="47" r="2.5" fill={S} stroke="none" />
          <circle cx="58" cy="47" r="2.5" fill={S} stroke="none" />
          <polygon points="46,53 54,53 50,58" fill={S} stroke="none" />
          <path d="M 44 62 Q 50 66 56 62" fill="none" strokeWidth="2.2" />
        </g>
      );
    },
  },
  {
    id: 'zebra',
    nameEn: 'Striped Zebra',
    nameTh: 'ม้าลาย',
    category: 'สัตว์น่ารัก',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Ears & Mane */}
          <polygon points="31,34 26,18 40,26" fill="#fff" />
          <polygon points="69,34 74,18 60,26" fill="#fff" />
          <path d="M 44 22 L 50 14 L 56 22" fill={S} />
          {/* Neck */}
          <path d="M 38 60 L 34 86 L 66 86 L 62 60 Z" fill="#fff" />
          <path d="M 37 70 L 49 70 M 52 78 L 65 78" fill="none" strokeWidth="3.5" />
          {/* Head */}
          <ellipse cx="50" cy="48" rx="22" ry="24" fill="#fff" />
          {/* Zebra stripes */}
          <path d="M 32 38 L 43 42 M 68 38 L 57 42 M 29 48 L 39 50 M 71 48 L 61 50" fill="none" strokeWidth="3.2" />
          {/* Muzzle */}
          <ellipse cx="50" cy="61" rx="14" ry="10" fill={c ? '#e2e8f0' : '#f1f5f9'} />
          <circle cx="42" cy="46" r="2.5" fill={S} stroke="none" />
          <circle cx="58" cy="46" r="2.5" fill={S} stroke="none" />
          <circle cx="45" cy="59" r="1.8" fill={S} stroke="none" />
          <circle cx="55" cy="59" r="1.8" fill={S} stroke="none" />
          <path d="M 45 65 Q 50 68 55 65" fill="none" strokeWidth="2" />
        </g>
      );
    },
  },
  // SEA & DINO (10 items)
  {
    id: 'fish',
    nameEn: 'Happy Fish',
    nameTh: 'ปลาน้อย',
    category: 'สัตว์ทะเล & ไดโนเสาร์',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="68,50 86,34 86,66" fill={c ? '#fdba74' : '#fff'} />
          <ellipse cx="45" cy="50" rx="26" ry="18" fill={c ? '#93c5fd' : '#fff'} />
          <circle cx="32" cy="46" r="2.8" fill={S} stroke="none" />
          <path d="M 29 55 Q 34 59 39 55" fill="none" />
          <path d="M 46 38 Q 52 50 46 62" fill="none" strokeWidth="2" />
        </g>
      );
    },
  },
  {
    id: 'whale',
    nameEn: 'Blue Whale',
    nameTh: 'วาฬน้อย',
    category: 'สัตว์ทะเล & ไดโนเสาร์',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 20 56 C 20 34, 62 34, 68 56 L 80 44 L 84 56 L 76 64 C 66 72, 20 72, 20 56 Z" fill={c ? '#7dd3fc' : '#fff'} />
          <path d="M 44 36 Q 44 22 36 22 M 46 36 Q 48 22 56 22" fill="none" strokeWidth="2.5" />
          <circle cx="32" cy="52" r="2.5" fill={S} stroke="none" />
          <path d="M 28 60 Q 35 64 42 60" fill="none" strokeWidth="2" />
        </g>
      );
    },
  },
  {
    id: 'octopus',
    nameEn: 'Octopus',
    nameTh: 'หมึกน้อย',
    category: 'สัตว์ทะเล & ไดโนเสาร์',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="50" cy="44" r="22" fill={c ? '#f9a8d4' : '#fff'} />
          <path d="M 28 58 Q 20 74 28 78 M 38 62 Q 36 78 42 80 M 50 64 Q 50 80 54 80 M 62 62 Q 64 78 70 78 M 72 58 Q 80 74 74 78" fill="none" />
          <circle cx="42" cy="43" r="2.6" fill={S} stroke="none" />
          <circle cx="58" cy="43" r="2.6" fill={S} stroke="none" />
          <path d="M 45 50 Q 50 54 55 50" fill="none" />
        </g>
      );
    },
  },
  {
    id: 'crab',
    nameEn: 'Little Crab',
    nameTh: 'ปูน้อย',
    category: 'สัตว์ทะเล & ไดโนเสาร์',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 28 48 L 22 34 M 72 48 L 78 34" fill="none" />
          <circle cx="22" cy="28" r="8" fill={c ? '#fca5a5' : '#fff'} />
          <circle cx="78" cy="28" r="8" fill={c ? '#fca5a5' : '#fff'} />
          <ellipse cx="50" cy="58" rx="24" ry="16" fill={c ? '#f87171' : '#fff'} />
          <path d="M 28 64 L 18 72 M 34 70 L 24 80 M 72 64 L 82 72 M 66 70 L 76 80" fill="none" />
          <circle cx="42" cy="54" r="2.4" fill={S} stroke="none" />
          <circle cx="58" cy="54" r="2.4" fill={S} stroke="none" />
          <path d="M 44 62 Q 50 66 56 62" fill="none" />
        </g>
      );
    },
  },
  {
    id: 'turtle',
    nameEn: 'Sea Turtle',
    nameTh: 'เต่าน้อย',
    category: 'สัตว์ทะเล & ไดโนเสาร์',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="76" cy="50" r="10" fill={c ? '#86efac' : '#fff'} />
          <ellipse cx="38" cy="68" rx="6" ry="9" fill={c ? '#86efac' : '#fff'} />
          <ellipse cx="58" cy="68" rx="6" ry="9" fill={c ? '#86efac' : '#fff'} />
          <path d="M 22 58 A 24 24 0 0 1 70 58 Z" fill={c ? '#4ade80' : '#fff'} />
          <circle cx="79" cy="48" r="2" fill={S} stroke="none" />
          <path d="M 46 34 L 46 58 M 34 44 L 58 44" fill="none" strokeWidth="2" />
        </g>
      );
    },
  },
  {
    id: 'jellyfish',
    nameEn: 'Jellyfish',
    nameTh: 'แมงกะพรุน',
    category: 'สัตว์ทะเล & ไดโนเสาร์',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 24 52 A 26 26 0 0 1 76 52 Z" fill={c ? '#c4b5fd' : '#fff'} />
          <path d="M 32 52 Q 28 66 34 78 M 44 52 Q 48 66 44 82 M 56 52 Q 52 66 58 82 M 68 52 Q 72 66 66 78" fill="none" />
          <circle cx="42" cy="40" r="2.2" fill={S} stroke="none" />
          <circle cx="58" cy="40" r="2.2" fill={S} stroke="none" />
          <path d="M 46 45 Q 50 48 54 45" fill="none" strokeWidth="2" />
        </g>
      );
    },
  },
  {
    id: 'starfish',
    nameEn: 'Starfish',
    nameTh: 'ปลาดาว',
    category: 'สัตว์ทะเล & ไดโนเสาร์',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M 50 18 Q 56 36 78 38 Q 64 52 70 76 Q 50 64 30 76 Q 36 52 22 38 Q 44 36 50 18 Z"
            fill={c ? '#fdba74' : '#fff'}
          />
          <circle cx="44" cy="48" r="2.2" fill={S} stroke="none" />
          <circle cx="56" cy="48" r="2.2" fill={S} stroke="none" />
          <path d="M 46 54 Q 50 58 54 54" fill="none" strokeWidth="2" />
        </g>
      );
    },
  },
  {
    id: 'dino',
    nameEn: 'Baby Dino',
    nameTh: 'ไดโนเสาร์น้อย',
    category: 'สัตว์ทะเล & ไดโนเสาร์',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 32 76 L 32 58 Q 32 36 50 34 Q 54 20 68 22 Q 78 24 76 34 Q 72 40 62 38 L 62 76 L 52 76 L 52 64 L 42 64 L 42 76 Z" fill={c ? '#86efac' : '#fff'} />
          <polygon points="38,38 42,30 47,36" fill={c ? '#fbbf24' : '#fff'} />
          <polygon points="28,48 34,40 38,46" fill={c ? '#fbbf24' : '#fff'} />
          <circle cx="67" cy="28" r="2.2" fill={S} stroke="none" />
        </g>
      );
    },
  },
  {
    id: 'snail',
    nameEn: 'Happy Snail',
    nameTh: 'หอยทาก',
    category: 'สัตว์ทะเล & ไดโนเสาร์',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 20 70 L 76 70 Q 82 58 72 52 Q 66 52 64 62 L 24 62 Z" fill={c ? '#fef08a' : '#fff'} />
          <circle cx="42" cy="50" r="19" fill={c ? '#fdba74' : '#fff'} />
          <path d="M 42 50 A 5 5 0 1 1 48 52 A 9 9 0 1 1 36 44" fill="none" strokeWidth="2.5" />
          <path d="M 70 52 L 70 40 M 76 52 L 78 40" fill="none" strokeWidth="2.2" />
          <circle cx="70" cy="39" r="2" fill={S} />
          <circle cx="78" cy="39" r="2" fill={S} />
        </g>
      );
    },
  },
  {
    id: 'penguin',
    nameEn: 'Penguin',
    nameTh: 'เพนกวิน',
    category: 'สัตว์ทะเล & ไดโนเสาร์',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="50" cy="54" rx="22" ry="28" fill={c ? '#334155' : '#cbd5e1'} />
          <ellipse cx="50" cy="60" rx="15" ry="20" fill="#fff" />
          <circle cx="42" cy="42" r="2.5" fill={c ? '#fff' : S} stroke="none" />
          <circle cx="58" cy="42" r="2.5" fill={c ? '#fff' : S} stroke="none" />
          <polygon points="46,48 54,48 50,55" fill={c ? '#fb923c' : '#fff'} />
        </g>
      );
    },
  },
];
