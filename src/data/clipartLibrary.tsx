import { ANIMALS_AND_SEA_CLIPARTS } from './cliparts/animalsAndSea';
import { TREES_AND_BUILDINGS_CLIPARTS } from './cliparts/treesAndBuildings';
import { NATURE_FOOD_SCHOOL_CLIPARTS } from './cliparts/natureFoodSchool';
import type { ClipartCategory, ClipartItem, ClipartMode } from './cliparts/types';

export type { ClipartCategory, ClipartItem, ClipartMode };

export const CLIPART_CATEGORIES: ClipartCategory[] = [
  'สัตว์น่ารัก',
  'สัตว์ทะเล & ไดโนเสาร์',
  'ต้นไม้ & สิ่งปลูกสร้าง',
  'ธรรมชาติ & อวกาศ',
  'ผลไม้ & ขนม',
  'การเรียน & ของเล่น',
  'ยานพาหนะ & เทศกาล',
];

export const CLIPART_LIBRARY: ClipartItem[] = [
  ...ANIMALS_AND_SEA_CLIPARTS,
  ...TREES_AND_BUILDINGS_CLIPARTS,
  ...NATURE_FOOD_SCHOOL_CLIPARTS,
];

export function ClipartSvg({
  id,
  mode = 'bw',
  className = 'h-12 w-12',
}: {
  id: string;
  mode?: ClipartMode;
  className?: string;
}) {
  const item = CLIPART_LIBRARY.find((c) => c.id === id) ?? CLIPART_LIBRARY[0];
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label={item.nameEn}>
      {item.render(mode)}
    </svg>
  );
}
