import { CLIPART_STROKE as S, type ClipartItem } from './types';

export const TREES_AND_BUILDINGS_CLIPARTS: ClipartItem[] = [
  // TREES & PLANTS (6 items)
  {
    id: 'pinetree',
    nameEn: 'Pine Tree',
    nameTh: 'ต้นสน',
    category: 'ต้นไม้ & สิ่งปลูกสร้าง',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="44" y="68" width="12" height="16" fill={c ? '#b47b52' : '#fff'} />
          <polygon points="50,16 74,42 26,42" fill={c ? '#4ade80' : '#fff'} />
          <polygon points="50,30 78,56 22,56" fill={c ? '#4ade80' : '#fff'} />
          <polygon points="50,44 82,70 18,70" fill={c ? '#22c55e' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'palmtree',
    nameEn: 'Palm Tree',
    nameTh: 'ต้นมะพร้าว',
    category: 'ต้นไม้ & สิ่งปลูกสร้าง',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 46 84 Q 44 56 54 34 L 60 36 Q 52 56 56 84 Z" fill={c ? '#d6a87c' : '#fff'} />
          <path d="M 55 34 Q 32 22 20 36 Q 38 34 55 34 Z" fill={c ? '#4ade80' : '#fff'} />
          <path d="M 55 34 Q 78 20 84 36 Q 68 34 55 34 Z" fill={c ? '#4ade80' : '#fff'} />
          <path d="M 55 34 Q 36 10 26 20 Q 42 22 55 34 Z" fill={c ? '#86efac' : '#fff'} />
          <path d="M 55 34 Q 72 10 80 22 Q 66 24 55 34 Z" fill={c ? '#86efac' : '#fff'} />
          <circle cx="51" cy="39" r="4" fill={c ? '#92400e' : '#fff'} />
          <circle cx="59" cy="39" r="4" fill={c ? '#92400e' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'cactus',
    nameEn: 'Cute Cactus',
    nameTh: 'กระบองเพชร',
    category: 'ต้นไม้ & สิ่งปลูกสร้าง',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 24 44 A 6 6 0 0 1 36 44 L 36 52 L 42 52 L 42 26 A 8 8 0 0 1 58 26 L 58 46 L 64 46 L 64 38 A 6 6 0 0 1 76 38 L 76 52 Q 76 60 66 60 L 58 60 L 58 68 L 42 68 L 42 62 L 32 62 Q 24 62 24 52 Z" fill={c ? '#86efac' : '#fff'} />
          <polygon points="32,68 68,68 62,84 38,84" fill={c ? '#fdba74' : '#fff'} />
          <circle cx="47" cy="34" r="1.8" fill={S} stroke="none" />
          <circle cx="53" cy="34" r="1.8" fill={S} stroke="none" />
        </g>
      );
    },
  },
  {
    id: 'sunflower',
    nameEn: 'Sunflower',
    nameTh: 'ดอกทานตะวัน',
    category: 'ต้นไม้ & สิ่งปลูกสร้าง',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <line x1="50" y1="54" x2="50" y2="86" />
          <ellipse cx="38" cy="70" rx="9" ry="4" transform="rotate(-25 38 70)" fill={c ? '#86efac' : '#fff'} />
          {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
            <ellipse
              key={deg}
              cx="50"
              cy="22"
              rx="6"
              ry="12"
              transform={`rotate(${deg} 50 40)`}
              fill={c ? '#fde047' : '#fff'}
            />
          ))}
          <circle cx="50" cy="40" r="14" fill={c ? '#92400e' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'bush',
    nameEn: 'Garden Bush',
    nameTh: 'พุ่มไม้ดอกไม้',
    category: 'ต้นไม้ & สิ่งปลูกสร้าง',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 20 72 L 80 72 A 14 14 0 0 0 76 44 A 18 18 0 0 0 50 32 A 18 18 0 0 0 24 44 A 14 14 0 0 0 20 72 Z" fill={c ? '#86efac' : '#fff'} />
          <circle cx="36" cy="54" r="4.5" fill={c ? '#fda4af' : '#fff'} />
          <circle cx="54" cy="44" r="4.5" fill={c ? '#fde047' : '#fff'} />
          <circle cx="66" cy="58" r="4.5" fill={c ? '#fda4af' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'acorn',
    nameEn: 'Acorn',
    nameTh: 'ลูกโอ๊ก',
    category: 'ต้นไม้ & สิ่งปลูกสร้าง',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 30 44 C 30 70, 44 82, 50 84 C 56 82, 70 70, 70 44 Z" fill={c ? '#e2b88f' : '#fff'} />
          <path d="M 24 44 A 26 20 0 0 1 76 44 Z" fill={c ? '#92400e' : '#fff'} />
          <path d="M 50 24 L 50 14" fill="none" strokeWidth="4" />
        </g>
      );
    },
  },

  // BUILDINGS & PLACES (10 items)
  {
    id: 'house',
    nameEn: 'Cozy House',
    nameTh: 'บ้านน้อย',
    category: 'ต้นไม้ & สิ่งปลูกสร้าง',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="62" y="22" width="10" height="18" fill={c ? '#cbd5e1' : '#fff'} />
          <rect x="24" y="46" width="52" height="36" fill={c ? '#fef3c7' : '#fff'} />
          <polygon points="16,48 50,18 84,48" fill={c ? '#f87171' : '#fff'} />
          <rect x="42" y="58" width="16" height="24" fill={c ? '#d6a87c' : '#fff'} />
          <rect x="29" y="54" width="9" height="9" fill={c ? '#bae6fd' : '#fff'} />
          <rect x="62" y="54" width="9" height="9" fill={c ? '#bae6fd' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'school',
    nameEn: 'School Building',
    nameTh: 'โรงเรียน',
    category: 'ต้นไม้ & สิ่งปลูกสร้าง',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <line x1="50" y1="12" x2="50" y2="26" />
          <polygon points="50,12 64,16 50,20" fill={c ? '#f87171' : '#fff'} />
          <rect x="18" y="48" width="64" height="34" fill={c ? '#fed7aa' : '#fff'} />
          <rect x="36" y="32" width="28" height="50" fill={c ? '#fdba74' : '#fff'} />
          <polygon points="32,34 50,20 68,34" fill={c ? '#ef4444' : '#fff'} />
          <circle cx="50" cy="44" r="6" fill="#fff" />
          <rect x="44" y="60" width="12" height="22" fill={c ? '#92400e' : '#fff'} />
          <rect x="23" y="56" width="8" height="10" fill={c ? '#bae6fd' : '#fff'} />
          <rect x="69" y="56" width="8" height="10" fill={c ? '#bae6fd' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'castle',
    nameEn: 'Fairy Castle',
    nameTh: 'ปราสาท',
    category: 'ต้นไม้ & สิ่งปลูกสร้าง',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="38" width="16" height="44" fill={c ? '#e2e8f0' : '#fff'} />
          <rect x="64" y="38" width="16" height="44" fill={c ? '#e2e8f0' : '#fff'} />
          <rect x="36" y="46" width="28" height="36" fill={c ? '#f1f5f9' : '#fff'} />
          <polygon points="18,38 28,20 38,38" fill={c ? '#c4b5fd' : '#fff'} />
          <polygon points="62,38 72,20 82,38" fill={c ? '#c4b5fd' : '#fff'} />
          <polygon points="40,46 50,24 60,46" fill={c ? '#f9a8d4' : '#fff'} />
          <path d="M 43 82 L 43 66 A 7 7 0 0 1 57 66 L 57 82 Z" fill={c ? '#94a3b8' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'barn',
    nameEn: 'Farm Barn',
    nameTh: 'โรงนาฟาร์ม',
    category: 'ต้นไม้ & สิ่งปลูกสร้าง',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="20,46 32,26 50,18 68,26 80,46 80,82 20,82" fill={c ? '#f87171' : '#fff'} />
          <rect x="36" y="54" width="28" height="28" fill="#fff" />
          <line x1="36" y1="54" x2="64" y2="82" strokeWidth="2.2" />
          <line x1="64" y1="54" x2="36" y2="82" strokeWidth="2.2" />
          <rect x="44" y="32" width="12" height="12" fill="#fff" />
        </g>
      );
    },
  },
  {
    id: 'tent',
    nameEn: 'Camping Tent',
    nameTh: 'เต็นท์แคมป์ปิ้ง',
    category: 'ต้นไม้ & สิ่งปลูกสร้าง',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="16,78 50,24 84,78" fill={c ? '#fde047' : '#fff'} />
          <polygon points="38,78 50,50 62,78" fill={c ? '#475569' : '#fff'} />
          <line x1="44" y1="18" x2="56" y2="32" />
          <line x1="56" y1="18" x2="44" y2="32" />
        </g>
      );
    },
  },
  {
    id: 'lighthouse',
    nameEn: 'Lighthouse',
    nameTh: 'ประภาคาร',
    category: 'ต้นไม้ & สิ่งปลูกสร้าง',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="38,34 62,34 68,82 32,82" fill={c ? '#f8fafc' : '#fff'} />
          <polygon points="37,48 63,48 65,60 35,60" fill={c ? '#f87171' : '#cbd5e1'} />
          <rect x="40" y="22" width="20" height="12" fill={c ? '#fde047' : '#fff'} />
          <polygon points="36,22 50,12 64,22" fill={c ? '#f87171' : '#fff'} />
          <line x1="20" y1="82" x2="80" y2="82" />
        </g>
      );
    },
  },
  {
    id: 'windmill',
    nameEn: 'Windmill',
    nameTh: 'กังหันลม',
    category: 'ต้นไม้ & สิ่งปลูกสร้าง',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="36,42 64,42 70,84 30,84" fill={c ? '#fed7aa' : '#fff'} />
          <polygon points="34,42 50,24 66,42" fill={c ? '#93c5fd' : '#fff'} />
          <rect x="44" y="64" width="12" height="20" fill={c ? '#92400e' : '#fff'} />
          <line x1="26" y1="18" x2="74" y2="66" strokeWidth="3.5" />
          <line x1="74" y1="18" x2="26" y2="66" strokeWidth="3.5" />
          <circle cx="50" cy="42" r="5" fill={c ? '#fde047' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'igloo',
    nameEn: 'Snow Igloo',
    nameTh: 'บ้านน้ำแข็งอิกลู',
    category: 'ต้นไม้ & สิ่งปลูกสร้าง',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 18 76 A 32 32 0 0 1 82 76 Z" fill={c ? '#e0f2fe' : '#fff'} />
          <path d="M 24 58 L 76 58 M 34 44 L 66 44 M 50 38 L 50 58" fill="none" strokeWidth="2" />
          <path d="M 38 76 L 38 62 A 12 12 0 0 1 62 62 L 62 76 Z" fill={c ? '#7dd3fc' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'hospital',
    nameEn: 'Clinic / Hospital',
    nameTh: 'โรงพยาบาล',
    category: 'ต้นไม้ & สิ่งปลูกสร้าง',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="22" y="26" width="56" height="56" rx="4" fill={c ? '#f8fafc' : '#fff'} />
          <rect x="46" y="34" width="8" height="20" fill={c ? '#ef4444' : '#fff'} strokeWidth="2" />
          <rect x="40" y="40" width="20" height="8" fill={c ? '#ef4444' : '#fff'} strokeWidth="2" />
          <rect x="42" y="62" width="16" height="20" fill={c ? '#93c5fd' : '#fff'} />
          <rect x="28" y="62" width="8" height="10" fill={c ? '#bae6fd' : '#fff'} />
          <rect x="64" y="62" width="8" height="10" fill={c ? '#bae6fd' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'bakery',
    nameEn: 'Bakery Shop',
    nameTh: 'ร้านขนมเบเกอรี่',
    category: 'ต้นไม้ & สิ่งปลูกสร้าง',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="22" y="42" width="56" height="40" fill={c ? '#fef3c7' : '#fff'} />
          <polygon points="16,42 22,26 78,26 84,42" fill={c ? '#fda4af' : '#fff'} />
          <line x1="36" y1="26" x2="34" y2="42" strokeWidth="2" />
          <line x1="50" y1="26" x2="50" y2="42" strokeWidth="2" />
          <line x1="64" y1="26" x2="66" y2="42" strokeWidth="2" />
          <rect x="29" y="54" width="20" height="16" fill={c ? '#bae6fd' : '#fff'} />
          <rect x="56" y="54" width="15" height="28" fill={c ? '#d6a87c' : '#fff'} />
        </g>
      );
    },
  },
];
