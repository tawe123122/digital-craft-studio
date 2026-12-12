import type { ReactNode } from 'react';

export type ClipartMode = 'bw' | 'color';

export type ClipartCategory =
  | 'สัตว์น่ารัก'
  | 'สัตว์ทะเล & ไดโนเสาร์'
  | 'ต้นไม้ & สิ่งปลูกสร้าง'
  | 'ธรรมชาติ & อวกาศ'
  | 'ผลไม้ & ขนม'
  | 'การเรียน & ของเล่น'
  | 'ยานพาหนะ & เทศกาล';

export interface ClipartItem {
  id: string;
  nameEn: string;
  nameTh: string;
  category: ClipartCategory;
  render: (mode: ClipartMode) => ReactNode;
}

export const CLIPART_STROKE = '#0f172a';
