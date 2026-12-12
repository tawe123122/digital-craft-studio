import { CLIPART_STROKE as S, type ClipartItem } from './types';

export const NATURE_FOOD_SCHOOL_CLIPARTS: ClipartItem[] = [
  // NATURE & SPACE (12 items)
  {
    id: 'flower',
    nameEn: 'Flower',
    nameTh: 'ดอกไม้',
    category: 'ธรรมชาติ & อวกาศ',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="50"
              cy="28"
              rx="10"
              ry="15"
              transform={`rotate(${deg} 50 50)`}
              fill={c ? '#fda4af' : '#fff'}
            />
          ))}
          <circle cx="50" cy="50" r="13" fill={c ? '#fde047' : '#fff'} />
          <circle cx="46" cy="48" r="1.8" fill={S} stroke="none" />
          <circle cx="54" cy="48" r="1.8" fill={S} stroke="none" />
          <path d="M 46 53 Q 50 56 54 53" fill="none" strokeWidth="2" />
        </g>
      );
    },
  },
  {
    id: 'tulip',
    nameEn: 'Tulip',
    nameTh: 'ดอกทิวลิป',
    category: 'ธรรมชาติ & อวกาศ',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <line x1="50" y1="54" x2="50" y2="86" />
          <ellipse cx="40" cy="70" rx="10" ry="5" transform="rotate(-30 40 70)" fill={c ? '#86efac' : '#fff'} />
          <path d="M 32 34 C 32 56, 68 56, 68 34 L 68 20 L 57 30 L 50 18 L 43 30 L 32 20 Z" fill={c ? '#f472b6' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'tree',
    nameEn: 'Happy Tree',
    nameTh: 'ต้นไม้',
    category: 'ธรรมชาติ & อวกาศ',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="43" y="58" width="14" height="26" fill={c ? '#d6a87c' : '#fff'} />
          <circle cx="50" cy="36" r="20" fill={c ? '#86efac' : '#fff'} />
          <circle cx="35" cy="48" r="14" fill={c ? '#86efac' : '#fff'} />
          <circle cx="65" cy="48" r="14" fill={c ? '#86efac' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'leaf',
    nameEn: 'Green Leaf',
    nameTh: 'ใบไม้',
    category: 'ธรรมชาติ & อวกาศ',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 24 76 Q 24 24 78 22 Q 76 76 24 76 Z" fill={c ? '#86efac' : '#fff'} />
          <path d="M 20 80 L 62 38 M 44 56 L 44 40 M 54 46 L 68 46" fill="none" strokeWidth="2.5" />
        </g>
      );
    },
  },
  {
    id: 'mushroom',
    nameEn: 'Mushroom',
    nameTh: 'เห็ดน้อย',
    category: 'ธรรมชาติ & อวกาศ',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="40" y="50" width="20" height="28" rx="6" fill={c ? '#fef3c7' : '#fff'} />
          <path d="M 20 52 A 30 28 0 0 1 80 52 Z" fill={c ? '#f87171' : '#fff'} />
          <circle cx="38" cy="38" r="4.5" fill="#fff" strokeWidth="2" />
          <circle cx="58" cy="34" r="3.5" fill="#fff" strokeWidth="2" />
          <circle cx="64" cy="45" r="3" fill="#fff" strokeWidth="2" />
        </g>
      );
    },
  },
  {
    id: 'sun',
    nameEn: 'Sunny',
    nameTh: 'พระอาทิตย์',
    category: 'ธรรมชาติ & อวกาศ',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line key={deg} x1="50" y1="14" x2="50" y2="23" transform={`rotate(${deg} 50 50)`} />
          ))}
          <circle cx="50" cy="50" r="20" fill={c ? '#fde047' : '#fff'} />
          <circle cx="43" cy="47" r="2.2" fill={S} stroke="none" />
          <circle cx="57" cy="47" r="2.2" fill={S} stroke="none" />
          <path d="M 43 54 Q 50 60 57 54" fill="none" strokeWidth="2.4" />
        </g>
      );
    },
  },
  {
    id: 'cloud',
    nameEn: 'Fluffy Cloud',
    nameTh: 'ก้อนเมฆ',
    category: 'ธรรมชาติ & อวกาศ',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M 28 68 L 72 68 A 14 14 0 0 0 74 41 A 18 18 0 0 0 40 35 A 15 15 0 0 0 28 68 Z"
            fill={c ? '#e0f2fe' : '#fff'}
          />
          <circle cx="44" cy="52" r="2" fill={S} stroke="none" />
          <circle cx="58" cy="52" r="2" fill={S} stroke="none" />
          <path d="M 47 57 Q 51 60 55 57" fill="none" strokeWidth="2" />
        </g>
      );
    },
  },
  {
    id: 'rainbow',
    nameEn: 'Rainbow',
    nameTh: 'สายรุ้ง',
    category: 'ธรรมชาติ & อวกาศ',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 18 68 A 32 32 0 0 1 82 68" fill="none" stroke={c ? '#f87171' : S} strokeWidth="7" />
          <path d="M 26 68 A 24 24 0 0 1 74 68" fill="none" stroke={c ? '#fde047' : '#94a3b8'} strokeWidth="6" />
          <path d="M 34 68 A 16 16 0 0 1 66 68" fill="none" stroke={c ? '#93c5fd' : S} strokeWidth="5" />
          <circle cx="22" cy="68" r="9" fill="#fff" />
          <circle cx="78" cy="68" r="9" fill="#fff" />
        </g>
      );
    },
  },
  {
    id: 'raindrop',
    nameEn: 'Raindrop',
    nameTh: 'หยดน้ำฝน',
    category: 'ธรรมชาติ & อวกาศ',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 50 16 Q 76 48 72 64 A 22 22 0 0 1 28 64 Q 24 48 50 16 Z" fill={c ? '#bae6fd' : '#fff'} />
          <circle cx="43" cy="58" r="2.2" fill={S} stroke="none" />
          <circle cx="57" cy="58" r="2.2" fill={S} stroke="none" />
          <path d="M 46 65 Q 50 69 54 65" fill="none" strokeWidth="2.2" />
        </g>
      );
    },
  },
  {
    id: 'star',
    nameEn: 'Happy Star',
    nameTh: 'ดวงดาว',
    category: 'ธรรมชาติ & อวกาศ',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon
            points="50,14 60,36 84,39 66,56 71,80 50,68 29,80 34,56 16,39 40,36"
            fill={c ? '#fef08a' : '#fff'}
          />
          <circle cx="43" cy="48" r="2.2" fill={S} stroke="none" />
          <circle cx="57" cy="48" r="2.2" fill={S} stroke="none" />
          <path d="M 45 55 Q 50 59 55 55" fill="none" strokeWidth="2.2" />
        </g>
      );
    },
  },
  {
    id: 'moon',
    nameEn: 'Crescent Moon',
    nameTh: 'พระจันทร์',
    category: 'ธรรมชาติ & อวกาศ',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 60 20 A 30 30 0 1 0 76 68 A 22 22 0 1 1 60 20 Z" fill={c ? '#fef08a' : '#fff'} />
          <circle cx="42" cy="50" r="2" fill={S} stroke="none" />
          <path d="M 41 58 Q 45 61 48 58" fill="none" strokeWidth="2" />
        </g>
      );
    },
  },
  {
    id: 'rocket',
    nameEn: 'Space Rocket',
    nameTh: 'จรวดอวกาศ',
    category: 'ธรรมชาติ & อวกาศ',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="34,58 22,74 36,72" fill={c ? '#f87171' : '#fff'} />
          <polygon points="66,58 78,74 64,72" fill={c ? '#f87171' : '#fff'} />
          <path d="M 50 14 Q 68 34 64 72 L 36 72 Q 32 34 50 14 Z" fill={c ? '#f1f5f9' : '#fff'} />
          <circle cx="50" cy="44" r="9" fill={c ? '#bae6fd' : '#fff'} />
          <path d="M 42 72 L 50 86 L 58 72" fill={c ? '#fbbf24' : '#fff'} />
        </g>
      );
    },
  },

  // FRUITS & YUMMY FOOD (12 items)
  {
    id: 'apple',
    nameEn: 'Fresh Apple',
    nameTh: 'แอปเปิล',
    category: 'ผลไม้ & ขนม',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 50 30 Q 50 18 58 16" fill="none" />
          <ellipse cx="60" cy="24" rx="8" ry="4" transform="rotate(-20 60 24)" fill={c ? '#86efac' : '#fff'} />
          <path
            d="M 50 32 C 30 26, 20 46, 26 66 C 32 82, 46 82, 50 76 C 54 82, 68 82, 74 66 C 80 46, 70 26, 50 32 Z"
            fill={c ? '#fca5a5' : '#fff'}
          />
          <circle cx="42" cy="52" r="2.2" fill={S} stroke="none" />
          <circle cx="58" cy="52" r="2.2" fill={S} stroke="none" />
          <path d="M 45 59 Q 50 63 55 59" fill="none" strokeWidth="2.2" />
        </g>
      );
    },
  },
  {
    id: 'banana',
    nameEn: 'Banana',
    nameTh: 'กล้วยหอม',
    category: 'ผลไม้ & ขนม',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 24 68 Q 52 78 76 30 Q 78 24 72 22 Q 66 24 64 30 Q 48 60 24 58 Q 18 62 24 68 Z" fill={c ? '#fef08a' : '#fff'} />
          <rect x="69" y="18" width="6" height="6" rx="1" fill={c ? '#92400e' : S} />
        </g>
      );
    },
  },
  {
    id: 'strawberry',
    nameEn: 'Strawberry',
    nameTh: 'สตรอว์เบอร์รี',
    category: 'ผลไม้ & ขนม',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 30 34 C 24 56, 40 82, 50 82 C 60 82, 76 56, 70 34 Z" fill={c ? '#fca5a5' : '#fff'} />
          <path d="M 28 34 Q 38 22 50 30 Q 62 22 72 34 Q 60 38 50 34 Q 40 38 28 34 Z" fill={c ? '#86efac' : '#fff'} />
          <circle cx="42" cy="50" r="1.8" fill={S} stroke="none" />
          <circle cx="58" cy="50" r="1.8" fill={S} stroke="none" />
          <circle cx="50" cy="64" r="1.8" fill={S} stroke="none" />
        </g>
      );
    },
  },
  {
    id: 'orange',
    nameEn: 'Sweet Orange',
    nameTh: 'ผลส้ม',
    category: 'ผลไม้ & ขนม',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="50" cy="54" r="24" fill={c ? '#fdba74' : '#fff'} />
          <ellipse cx="56" cy="24" rx="9" ry="5" transform="rotate(-20 56 24)" fill={c ? '#86efac' : '#fff'} />
          <circle cx="43" cy="52" r="2" fill={S} stroke="none" />
          <circle cx="57" cy="52" r="2" fill={S} stroke="none" />
          <path d="M 46 58 Q 50 62 54 58" fill="none" strokeWidth="2" />
        </g>
      );
    },
  },
  {
    id: 'watermelon',
    nameEn: 'Watermelon',
    nameTh: 'แตงโม',
    category: 'ผลไม้ & ขนม',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 18 40 A 32 32 0 0 0 82 40 Z" fill={c ? '#86efac' : '#fff'} />
          <path d="M 24 40 A 26 26 0 0 0 76 40 Z" fill={c ? '#f87171' : '#fff'} />
          <circle cx="40" cy="50" r="2" fill={S} stroke="none" />
          <circle cx="50" cy="56" r="2" fill={S} stroke="none" />
          <circle cx="60" cy="50" r="2" fill={S} stroke="none" />
        </g>
      );
    },
  },
  {
    id: 'carrot',
    nameEn: 'Carrot',
    nameTh: 'แครอท',
    category: 'ผลไม้ & ขนม',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 42 30 Q 34 16 44 18 M 50 28 L 50 14 M 58 30 Q 66 16 56 18" fill="none" stroke={c ? '#22c55e' : S} />
          <path d="M 34 32 Q 50 28 66 32 L 50 86 Z" fill={c ? '#fb923c' : '#fff'} />
          <line x1="40" y1="44" x2="50" y2="44" strokeWidth="2" />
          <line x1="46" y1="58" x2="56" y2="58" strokeWidth="2" />
        </g>
      );
    },
  },
  {
    id: 'pineapple',
    nameEn: 'Pineapple',
    nameTh: 'สับปะรด',
    category: 'ผลไม้ & ขนม',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="36,34 42,16 50,28 58,16 64,34" fill={c ? '#86efac' : '#fff'} />
          <ellipse cx="50" cy="58" rx="18" ry="24" fill={c ? '#fde047' : '#fff'} />
          <path d="M 36 48 L 62 68 M 36 68 L 62 48" fill="none" strokeWidth="2" />
        </g>
      );
    },
  },
  {
    id: 'cupcake',
    nameEn: 'Sweet Cupcake',
    nameTh: 'คัพเค้ก',
    category: 'ผลไม้ & ขนม',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="30,54 70,54 64,82 36,82" fill={c ? '#fde68a' : '#fff'} />
          <path d="M 24 54 C 22 40, 34 36, 36 30 C 40 22, 60 22, 64 30 C 66 36, 78 40, 76 54 Z" fill={c ? '#fbcfe8' : '#fff'} />
          <circle cx="50" cy="20" r="6" fill={c ? '#f87171' : '#fff'} />
          <line x1="42" y1="54" x2="44" y2="82" strokeWidth="2" />
          <line x1="58" y1="54" x2="56" y2="82" strokeWidth="2" />
        </g>
      );
    },
  },
  {
    id: 'icecream',
    nameEn: 'Ice Cream Cone',
    nameTh: 'ไอศกรีมโคน',
    category: 'ผลไม้ & ขนม',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="34,48 66,48 50,86" fill={c ? '#fde68a' : '#fff'} />
          <circle cx="50" cy="36" r="17" fill={c ? '#fbcfe8' : '#fff'} />
          <circle cx="50" cy="18" r="5" fill={c ? '#f87171' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'donut',
    nameEn: 'Donut',
    nameTh: 'โดนัท',
    category: 'ผลไม้ & ขนม',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="50" cy="50" r="28" fill={c ? '#fbcfe8' : '#fff'} />
          <circle cx="50" cy="50" r="10" fill="#fff" />
          <line x1="36" y1="34" x2="42" y2="38" strokeWidth="2.5" />
          <line x1="60" y1="32" x2="64" y2="38" strokeWidth="2.5" />
          <line x1="64" y1="62" x2="58" y2="66" strokeWidth="2.5" />
        </g>
      );
    },
  },
  {
    id: 'cookie',
    nameEn: 'Choco Cookie',
    nameTh: 'คุกกี้',
    category: 'ผลไม้ & ขนม',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="50" cy="50" r="26" fill={c ? '#e2b88f' : '#fff'} />
          <circle cx="40" cy="40" r="3.5" fill={S} stroke="none" />
          <circle cx="58" cy="38" r="3" fill={S} stroke="none" />
          <circle cx="48" cy="56" r="3.5" fill={S} stroke="none" />
          <circle cx="62" cy="58" r="2.8" fill={S} stroke="none" />
          <circle cx="36" cy="60" r="2.5" fill={S} stroke="none" />
        </g>
      );
    },
  },
  {
    id: 'cheese',
    nameEn: 'Cheese Wedge',
    nameTh: 'ชีส',
    category: 'ผลไม้ & ขนม',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="20,66 80,66 64,30" fill={c ? '#fde047' : '#fff'} />
          <circle cx="46" cy="56" r="4.5" fill="#fff" strokeWidth="2" />
          <circle cx="62" cy="52" r="3.5" fill="#fff" strokeWidth="2" />
          <circle cx="66" cy="60" r="2.5" fill="#fff" strokeWidth="2" />
        </g>
      );
    },
  },

  // SCHOOL & TOYS (10 items)
  {
    id: 'pencil',
    nameEn: 'Happy Pencil',
    nameTh: 'ดินสอ',
    category: 'การเรียน & ของเล่น',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-35 50 50)">
            <rect x="42" y="20" width="16" height="10" rx="2" fill={c ? '#fbcfe8' : '#fff'} />
            <rect x="42" y="30" width="16" height="36" fill={c ? '#fde047' : '#fff'} />
            <polygon points="42,66 58,66 50,82" fill={c ? '#fed7aa' : '#fff'} />
            <polygon points="47,76 53,76 50,82" fill={S} />
          </g>
        </g>
      );
    },
  },
  {
    id: 'crayon',
    nameEn: 'Crayon',
    nameTh: 'สีเทียน',
    category: 'การเรียน & ของเล่น',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(25 50 50)">
            <polygon points="42,32 58,32 52,16 48,16" fill={c ? '#60a5fa' : '#fff'} />
            <rect x="41" y="32" width="18" height="48" rx="2" fill={c ? '#93c5fd' : '#fff'} />
            <line x1="41" y1="42" x2="59" y2="42" />
            <line x1="41" y1="70" x2="59" y2="70" />
          </g>
        </g>
      );
    },
  },
  {
    id: 'book',
    nameEn: 'Story Book',
    nameTh: 'หนังสือ',
    category: 'การเรียน & ของเล่น',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="26" y="20" width="48" height="60" rx="4" fill={c ? '#93c5fd' : '#fff'} />
          <line x1="36" y1="20" x2="36" y2="80" />
          <rect x="44" y="32" width="22" height="14" rx="2" fill="#fff" strokeWidth="2" />
        </g>
      );
    },
  },
  {
    id: 'backpack',
    nameEn: 'School Bag',
    nameTh: 'กระเป๋านักเรียน',
    category: 'การเรียน & ของเล่น',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 42 26 A 8 8 0 0 1 58 26" fill="none" />
          <rect x="26" y="28" width="48" height="52" rx="14" fill={c ? '#fca5a5' : '#fff'} />
          <rect x="34" y="50" width="32" height="20" rx="5" fill={c ? '#fef08a' : '#fff'} />
          <line x1="42" y1="56" x2="58" y2="56" strokeWidth="2" />
        </g>
      );
    },
  },
  {
    id: 'scissors',
    nameEn: 'Scissors',
    nameTh: 'กรรไกร',
    category: 'การเรียน & ของเล่น',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="34" cy="70" r="10" fill={c ? '#fda4af' : '#fff'} />
          <circle cx="66" cy="70" r="10" fill={c ? '#fda4af' : '#fff'} />
          <line x1="40" y1="62" x2="64" y2="20" strokeWidth="4" />
          <line x1="60" y1="62" x2="36" y2="20" strokeWidth="4" />
          <circle cx="50" cy="45" r="3" fill={S} />
        </g>
      );
    },
  },
  {
    id: 'ruler',
    nameEn: 'Ruler',
    nameTh: 'ไม้บรรทัด',
    category: 'การเรียน & ของเล่น',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="16" y="38" width="68" height="24" rx="3" fill={c ? '#fde047' : '#fff'} />
          {[26, 36, 46, 56, 66, 76].map((x, idx) => (
            <line key={x} x1={x} y1="38" x2={x} y2={idx % 2 === 0 ? 49 : 45} strokeWidth="2" />
          ))}
        </g>
      );
    },
  },
  {
    id: 'ball',
    nameEn: 'Beach Ball',
    nameTh: 'ลูกบอล',
    category: 'การเรียน & ของเล่น',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="50" cy="50" r="28" fill={c ? '#bae6fd' : '#fff'} />
          <path d="M 50 22 Q 34 50 50 78 M 50 22 Q 66 50 50 78" fill="none" />
          <circle cx="50" cy="50" r="5" fill={c ? '#fde047' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'kite',
    nameEn: 'Flying Kite',
    nameTh: 'ว่าว',
    category: 'การเรียน & ของเล่น',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="50,16 74,42 50,70 26,42" fill={c ? '#c4b5fd' : '#fff'} />
          <line x1="50" y1="16" x2="50" y2="70" strokeWidth="2" />
          <line x1="26" y1="42" x2="74" y2="42" strokeWidth="2" />
          <path d="M 50 70 Q 44 80 54 88" fill="none" />
        </g>
      );
    },
  },
  {
    id: 'balloon',
    nameEn: 'Balloon',
    nameTh: 'ลูกโป่ง',
    category: 'การเรียน & ของเล่น',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="50" cy="40" rx="22" ry="26" fill={c ? '#fda4af' : '#fff'} />
          <polygon points="46,66 54,66 50,72" fill={c ? '#fda4af' : '#fff'} />
          <path d="M 50 72 Q 44 80 54 88" fill="none" />
          <path d="M 38 30 Q 40 22 46 22" fill="none" stroke="#fff" strokeWidth="2.5" />
        </g>
      );
    },
  },
  {
    id: 'gift',
    nameEn: 'Gift Box',
    nameTh: 'กล่องของขวัญ',
    category: 'การเรียน & ของเล่น',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="24" y="42" width="52" height="38" rx="3" fill={c ? '#bae6fd' : '#fff'} />
          <rect x="20" y="32" width="60" height="12" rx="2" fill={c ? '#7dd3fc' : '#fff'} />
          <line x1="50" y1="32" x2="50" y2="80" stroke={c ? '#f43f5e' : S} strokeWidth="4" />
          <ellipse cx="42" cy="26" rx="8" ry="5" fill={c ? '#fda4af' : '#fff'} />
          <ellipse cx="58" cy="26" rx="8" ry="5" fill={c ? '#fda4af' : '#fff'} />
        </g>
      );
    },
  },

  // VEHICLES & FUN (6 items)
  {
    id: 'car',
    nameEn: 'Little Car',
    nameTh: 'รถยนต์',
    category: 'ยานพาหนะ & เทศกาล',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 22 52 L 32 34 L 64 34 L 74 52 L 82 54 L 82 68 L 18 68 L 18 54 Z" fill={c ? '#93c5fd' : '#fff'} />
          <polygon points="35,38 48,38 48,50 28,50" fill="#fff" strokeWidth="2" />
          <polygon points="52,38 62,38 68,50 52,50" fill="#fff" strokeWidth="2" />
          <circle cx="33" cy="68" r="8" fill={c ? '#475569' : '#fff'} />
          <circle cx="67" cy="68" r="8" fill={c ? '#475569' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'bus',
    nameEn: 'School Bus',
    nameTh: 'รถโรงเรียน',
    category: 'ยานพาหนะ & เทศกาล',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="16" y="32" width="68" height="36" rx="6" fill={c ? '#fde047' : '#fff'} />
          <rect x="22" y="38" width="14" height="12" rx="2" fill="#fff" strokeWidth="2" />
          <rect x="42" y="38" width="14" height="12" rx="2" fill="#fff" strokeWidth="2" />
          <rect x="62" y="38" width="14" height="12" rx="2" fill="#fff" strokeWidth="2" />
          <circle cx="32" cy="68" r="8" fill={c ? '#475569' : '#fff'} />
          <circle cx="68" cy="68" r="8" fill={c ? '#475569' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'train',
    nameEn: 'Choo-Choo Train',
    nameTh: 'รถไฟ',
    category: 'ยานพาหนะ & เทศกาล',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="24" y="28" width="22" height="38" rx="2" fill={c ? '#fca5a5' : '#fff'} />
          <rect x="46" y="42" width="32" height="24" rx="2" fill={c ? '#93c5fd' : '#fff'} />
          <rect x="62" y="28" width="10" height="14" fill={c ? '#fde047' : '#fff'} />
          <rect x="30" y="34" width="10" height="12" fill="#fff" strokeWidth="2" />
          <circle cx="34" cy="68" r="8" fill={c ? '#475569' : '#fff'} />
          <circle cx="56" cy="68" r="7" fill={c ? '#475569' : '#fff'} />
          <circle cx="72" cy="68" r="7" fill={c ? '#475569' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'boat',
    nameEn: 'Sailboat',
    nameTh: 'เรือใบ',
    category: 'ยานพาหนะ & เทศกาล',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <line x1="50" y1="18" x2="50" y2="62" />
          <polygon points="50,20 76,54 50,54" fill={c ? '#fca5a5' : '#fff'} />
          <polygon points="48,26 28,54 48,54" fill={c ? '#fde047' : '#fff'} />
          <polygon points="18,62 82,62 72,78 28,78" fill={c ? '#93c5fd' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'airplane',
    nameEn: 'Airplane',
    nameTh: 'เครื่องบิน',
    category: 'ยานพาหนะ & เทศกาล',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="36,44 54,20 62,44" fill={c ? '#7dd3fc' : '#fff'} />
          <path d="M 18 46 Q 22 36 32 44 L 74 44 Q 84 44 82 54 Q 80 60 70 60 L 24 60 Z" fill={c ? '#e0f2fe' : '#fff'} />
          <polygon points="38,54 56,54 48,74" fill={c ? '#7dd3fc' : '#fff'} />
          <circle cx="48" cy="52" r="3" fill="#fff" strokeWidth="2" />
          <circle cx="62" cy="52" r="3" fill="#fff" strokeWidth="2" />
        </g>
      );
    },
  },
  {
    id: 'snowman',
    nameEn: 'Snowman',
    nameTh: 'ตุ๊กตาหิมะ',
    category: 'ยานพาหนะ & เทศกาล',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="50" cy="64" r="18" fill="#fff" />
          <circle cx="50" cy="38" r="13" fill="#fff" />
          <rect x="38" y="22" width="24" height="5" fill={c ? '#334155' : '#fff'} />
          <rect x="42" y="12" width="16" height="10" fill={c ? '#334155' : '#fff'} />
          <circle cx="45" cy="36" r="2" fill={S} stroke="none" />
          <circle cx="55" cy="36" r="2" fill={S} stroke="none" />
          <polygon points="50,39 60,41 50,43" fill={c ? '#fb923c' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'nest',
    nameEn: 'Bird Nest',
    nameTh: 'รังนก',
    category: 'ธรรมชาติ & อวกาศ',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="38" cy="46" rx="8" ry="11" fill={c ? '#bae6fd' : '#fff'} />
          <ellipse cx="50" cy="44" rx="8" ry="11" fill={c ? '#fef08a' : '#fff'} />
          <ellipse cx="62" cy="46" rx="8" ry="11" fill={c ? '#fbcfe8' : '#fff'} />
          <path d="M 18 50 Q 50 56 82 50 Q 78 78 50 78 Q 22 78 18 50 Z" fill={c ? '#d6a87c' : '#fff'} />
          <path d="M 24 60 Q 50 66 76 60 M 30 70 Q 50 74 70 70" fill="none" strokeWidth="2.2" />
        </g>
      );
    },
  },
  {
    id: 'umbrella',
    nameEn: 'Umbrella',
    nameTh: 'ร่มกันฝน',
    category: 'ธรรมชาติ & อวกาศ',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 50 18 L 50 76 A 7 7 0 0 1 36 76" fill="none" strokeWidth="3.2" />
          <path
            d="M 18 52 A 32 28 0 0 1 82 52 Q 71 46 61 52 Q 50 46 39 52 Q 28 46 18 52 Z"
            fill={c ? '#93c5fd' : '#fff'}
          />
          <path d="M 50 24 Q 39 38 39 52 M 50 24 Q 61 38 61 52" fill="none" strokeWidth="2.2" />
        </g>
      );
    },
  },
  {
    id: 'queen',
    nameEn: 'Queen',
    nameTh: 'ราชินี',
    category: 'การเรียน & ของเล่น',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Hair */}
          <path d="M 28 52 Q 24 72 34 78 L 66 78 Q 76 72 72 52 Q 70 34 50 34 Q 30 34 28 52 Z" fill={c ? '#d97706' : '#fff'} />
          {/* Crown */}
          <polygon points="32,36 30,18 42,27 50,14 58,27 70,18 68,36" fill={c ? '#fde047' : '#fff'} />
          <circle cx="50" cy="27" r="2.8" fill={c ? '#f43f5e' : '#fff'} strokeWidth="2" />
          {/* Face */}
          <circle cx="50" cy="56" r="18" fill={c ? '#ffedd5' : '#fff'} />
          <circle cx="43" cy="54" r="2.2" fill={S} stroke="none" />
          <circle cx="57" cy="54" r="2.2" fill={S} stroke="none" />
          <path d="M 45 62 Q 50 66 55 62" fill="none" strokeWidth="2.2" />
        </g>
      );
    },
  },
  {
    id: 'xylophone',
    nameEn: 'Xylophone',
    nameTh: 'ระนาดเด็ก',
    category: 'การเรียน & ของเล่น',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <line x1="20" y1="42" x2="82" y2="46" strokeWidth="2.5" />
          <line x1="20" y1="68" x2="82" y2="64" strokeWidth="2.5" />
          <rect x="18" y="28" width="11" height="52" rx="4" fill={c ? '#f87171' : '#fff'} />
          <rect x="33" y="31" width="11" height="46" rx="4" fill={c ? '#fb923c' : '#fff'} />
          <rect x="48" y="34" width="11" height="40" rx="4" fill={c ? '#fde047' : '#fff'} />
          <rect x="63" y="37" width="11" height="34" rx="4" fill={c ? '#86efac' : '#fff'} />
          <rect x="78" y="40" width="10" height="28" rx="4" fill={c ? '#93c5fd' : '#fff'} />
          <line x1="28" y1="16" x2="48" y2="26" strokeWidth="2.5" />
          <circle cx="26" cy="15" r="4" fill={c ? '#c4b5fd' : '#fff'} />
        </g>
      );
    },
  },
  {
    id: 'yarn',
    nameEn: 'Yarn Ball',
    nameTh: 'ไหมพรม',
    category: 'การเรียน & ของเล่น',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 68 68 Q 84 74 80 84 Q 76 88 88 86" fill="none" />
          <circle cx="50" cy="48" r="26" fill={c ? '#fbcfe8' : '#fff'} />
          <path d="M 28 38 Q 50 50 72 36" fill="none" strokeWidth="2.4" />
          <path d="M 26 52 Q 50 64 74 50" fill="none" strokeWidth="2.4" />
          <path d="M 42 23 Q 56 46 42 73" fill="none" strokeWidth="2.4" />
          <path d="M 58 24 Q 68 48 56 72" fill="none" strokeWidth="2.4" />
        </g>
      );
    },
  },
  {
    id: 'van',
    nameEn: 'Mini Van',
    nameTh: 'รถตู้',
    category: 'ยานพาหนะ & เทศกาล',
    render: (m) => {
      const c = m === 'color';
      return (
        <g stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 16 42 Q 16 30 28 30 L 66 30 Q 74 30 78 46 L 84 48 L 84 68 L 16 68 Z" fill={c ? '#86efac' : '#fff'} />
          <rect x="24" y="36" width="16" height="14" rx="2" fill="#fff" strokeWidth="2.2" />
          <rect x="44" y="36" width="14" height="14" rx="2" fill="#fff" strokeWidth="2.2" />
          <polygon points="62,36 72,36 76,50 62,50" fill="#fff" strokeWidth="2.2" />
          <circle cx="32" cy="68" r="8.5" fill={c ? '#475569' : '#fff'} />
          <circle cx="68" cy="68" r="8.5" fill={c ? '#475569' : '#fff'} />
          <circle cx="32" cy="68" r="3" fill="#fff" strokeWidth="1.8" />
          <circle cx="68" cy="68" r="3" fill="#fff" strokeWidth="1.8" />
        </g>
      );
    },
  },
];
