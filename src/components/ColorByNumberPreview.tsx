import caterpillarImg from '../assets/images/cbn_caterpillar_1796963721887.jpg';
import bunnyImg from '../assets/images/cbn_bunny_1796963720354.jpg';
import puppyImg from '../assets/images/cbn_puppy_1796963721223.jpg';
import dinoImg from '../assets/images/cbn_dino_1796963722432.jpg';
import beeImg from '../assets/images/cbn_bee_1796963804151.jpg';
import whaleImg from '../assets/images/cbn_whale_1796963804562.jpg';
import unicornImg from '../assets/images/cbn_unicorn_1796963803562.jpg';
import elephantImg from '../assets/images/cbn_elephant_1796963820156.jpg';
import catImg from '../assets/images/cbn_cat_1796963820393.jpg';
import frogImg from '../assets/images/cbn_frog_1796963820131.jpg';
import rocketImg from '../assets/images/cbn_rocket_1796978608091.jpg';
import robotImg from '../assets/images/cbn_robot_1796978608789.jpg';
import castleImg from '../assets/images/cbn_castle_1796978608709.jpg';
import cupcakeImg from '../assets/images/cbn_cupcake_1796978608787.jpg';
import trainImg from '../assets/images/cbn_train_1796978609472.jpg';
import sailboatImg from '../assets/images/cbn_sailboat_1796978611236.jpg';

export type ColorByNumberSceneId =
  | 'caterpillar'
  | 'bunny'
  | 'puppy'
  | 'dino'
  | 'bee'
  | 'whale'
  | 'unicorn'
  | 'elephant'
  | 'cat'
  | 'frog'
  | 'rocket'
  | 'robot'
  | 'castle'
  | 'cupcake'
  | 'train'
  | 'sailboat';

export type ColorByNumberMode = 'numbers' | 'addition';

export interface ColorKeyItem {
  num: number;
  nameEn: string;
  hex: string;
}

export interface ColorRegionTag {
  /** X coordinate on normalized 800x600 reference canvas */
  x: number;
  /** Y coordinate on normalized 800x600 reference canvas */
  y: number;
  num: number;
  size?: number;
}

export interface ColorByNumberSceneMeta {
  id: ColorByNumberSceneId;
  labelTh: string;
  titleEn: string;
  wordEn: string;
  imageSrc: string;
  palette: ColorKeyItem[];
  tags: ColorRegionTag[];
}

export const COLOR_BY_NUMBER_SCENES: ColorByNumberSceneMeta[] = [
  {
    id: 'caterpillar',
    labelTh: 'หนอนน้อยในสวนดอกไม้ (worm)',
    titleEn: 'Color by Number: Happy Worm',
    wordEn: 'worm',
    imageSrc: caterpillarImg,
    palette: [
      { num: 1, nameEn: 'Red', hex: '#ef4444' },
      { num: 2, nameEn: 'Dark Green', hex: '#15803d' },
      { num: 3, nameEn: 'Yellow', hex: '#facc15' },
      { num: 4, nameEn: 'Light Green', hex: '#84cc16' },
      { num: 5, nameEn: 'Sky Blue', hex: '#38bdf8' },
      { num: 6, nameEn: 'Gray', hex: '#9ca3af' },
      { num: 7, nameEn: 'Brown', hex: '#78350f' },
    ],
    tags: [
      { x: 350, y: 48, num: 5, size: 18 },
      { x: 42, y: 44, num: 5, size: 17 },
      { x: 572, y: 46, num: 5, size: 16 },
      { x: 752, y: 44, num: 5, size: 17 },
      { x: 256, y: 332, num: 5, size: 15 },
      { x: 162, y: 138, num: 3, size: 17 },
      { x: 158, y: 72, num: 1, size: 14 },
      { x: 98, y: 146, num: 1, size: 14 },
      { x: 186, y: 192, num: 1, size: 13 },
      { x: 454, y: 110, num: 3, size: 17 },
      { x: 455, y: 50, num: 1, size: 12 },
      { x: 426, y: 158, num: 1, size: 13 },
      { x: 662, y: 144, num: 3, size: 17 },
      { x: 668, y: 74, num: 1, size: 14 },
      { x: 734, y: 146, num: 1, size: 14 },
      { x: 86, y: 256, num: 2, size: 10 },
      { x: 206, y: 282, num: 2, size: 10 },
      { x: 422, y: 214, num: 2, size: 10 },
      { x: 524, y: 216, num: 2, size: 10 },
      { x: 622, y: 256, num: 2, size: 11 },
      { x: 722, y: 274, num: 2, size: 10 },
      { x: 326, y: 238, num: 4, size: 15 },
      { x: 326, y: 358, num: 2, size: 15 },
      { x: 382, y: 378, num: 4, size: 15 },
      { x: 458, y: 342, num: 2, size: 14 },
      { x: 498, y: 348, num: 4, size: 14 },
      { x: 546, y: 360, num: 2, size: 14 },
      { x: 238, y: 454, num: 4, size: 16 },
      { x: 360, y: 464, num: 4, size: 16 },
      { x: 520, y: 444, num: 4, size: 16 },
      { x: 92, y: 442, num: 6, size: 15 },
      { x: 158, y: 556, num: 6, size: 14 },
      { x: 684, y: 436, num: 6, size: 15 },
      { x: 662, y: 518, num: 6, size: 15 },
      { x: 294, y: 556, num: 7, size: 18 },
      { x: 435, y: 558, num: 7, size: 16 },
      { x: 612, y: 466, num: 7, size: 14 },
      { x: 546, y: 556, num: 7, size: 18 },
    ],
  },
  {
    id: 'bunny',
    labelTh: 'กระต่ายน้อยถือแครอท (bunny)',
    titleEn: 'Color by Number: Happy Bunny',
    wordEn: 'bunny',
    imageSrc: bunnyImg,
    palette: [
      { num: 1, nameEn: 'Orange', hex: '#fb923c' },
      { num: 2, nameEn: 'Pink', hex: '#f472b6' },
      { num: 3, nameEn: 'Yellow', hex: '#facc15' },
      { num: 4, nameEn: 'Green', hex: '#22c55e' },
      { num: 5, nameEn: 'Sky Blue', hex: '#38bdf8' },
      { num: 6, nameEn: 'Light Gray', hex: '#cbd5e1' },
      { num: 7, nameEn: 'Purple', hex: '#a855f7' },
    ],
    tags: [
      { x: 342, y: 44, num: 5, size: 18 },
      { x: 46, y: 46, num: 5, size: 17 },
      { x: 562, y: 46, num: 5, size: 17 },
      { x: 758, y: 46, num: 5, size: 16 },
      { x: 185, y: 210, num: 5, size: 16 },
      { x: 735, y: 215, num: 5, size: 16 },
      { x: 158, y: 118, num: 6, size: 17 },
      { x: 448, y: 78, num: 6, size: 15 },
      { x: 676, y: 74, num: 3, size: 16 },
      { x: 106, y: 314, num: 4, size: 17 },
      { x: 726, y: 326, num: 4, size: 17 },
      { x: 270, y: 184, num: 2, size: 16 },
      { x: 522, y: 182, num: 2, size: 16 },
      { x: 396, y: 222, num: 6, size: 17 },
      { x: 358, y: 392, num: 6, size: 16 },
      { x: 292, y: 466, num: 6, size: 11 },
      { x: 394, y: 506, num: 2, size: 12 },
      { x: 460, y: 374, num: 1, size: 15 },
      { x: 440, y: 422, num: 1, size: 15 },
      { x: 554, y: 280, num: 4, size: 10 },
      { x: 90, y: 401, num: 3, size: 10 },
      { x: 68, y: 398, num: 7, size: 11 },
      { x: 729, y: 402, num: 3, size: 10 },
      { x: 749, y: 401, num: 7, size: 11 },
      { x: 162, y: 506, num: 4, size: 18 },
      { x: 326, y: 560, num: 4, size: 17 },
      { x: 520, y: 540, num: 4, size: 17 },
      { x: 646, y: 506, num: 4, size: 18 },
    ],
  },
  {
    id: 'puppy',
    labelTh: 'ลูกหมาน้อยกับบ้านแสนสุข (puppy)',
    titleEn: 'Color by Number: Happy Puppy',
    wordEn: 'puppy',
    imageSrc: puppyImg,
    palette: [
      { num: 1, nameEn: 'Brown', hex: '#92400e' },
      { num: 2, nameEn: 'Tan', hex: '#fbbf24' },
      { num: 3, nameEn: 'Red', hex: '#ef4444' },
      { num: 4, nameEn: 'Green', hex: '#22c55e' },
      { num: 5, nameEn: 'Sky Blue', hex: '#38bdf8' },
      { num: 6, nameEn: 'Yellow', hex: '#facc15' },
      { num: 7, nameEn: 'Gray', hex: '#9ca3af' },
    ],
    tags: [
      { x: 296, y: 46, num: 5, size: 18 },
      { x: 48, y: 46, num: 5, size: 17 },
      { x: 556, y: 46, num: 5, size: 17 },
      { x: 425, y: 175, num: 5, size: 16 },
      { x: 416, y: 248, num: 5, size: 16 },
      { x: 175, y: 122, num: 7, size: 18 },
      { x: 392, y: 90, num: 7, size: 11 },
      { x: 615, y: 146, num: 7, size: 14 },
      { x: 468, y: 72, num: 6, size: 13 },
      { x: 688, y: 76, num: 6, size: 13 },
      { x: 86, y: 280, num: 4, size: 14 },
      { x: 768, y: 276, num: 4, size: 14 },
      { x: 80, y: 370, num: 6, size: 10 },
      { x: 134, y: 392, num: 3, size: 10 },
      { x: 264, y: 256, num: 2, size: 16 },
      { x: 174, y: 312, num: 1, size: 14 },
      { x: 342, y: 288, num: 1, size: 14 },
      { x: 288, y: 424, num: 6, size: 11 },
      { x: 244, y: 424, num: 2, size: 14 },
      { x: 246, y: 478, num: 2, size: 16 },
      { x: 616, y: 206, num: 3, size: 14 },
      { x: 636, y: 268, num: 3, size: 13 },
      { x: 424, y: 376, num: 1, size: 14 },
      { x: 678, y: 376, num: 1, size: 13 },
      { x: 504, y: 418, num: 7, size: 18 },
      { x: 610, y: 526, num: 3, size: 15 },
      { x: 718, y: 464, num: 7, size: 10 },
      { x: 64, y: 462, num: 4, size: 16 },
      { x: 112, y: 548, num: 4, size: 16 },
      { x: 404, y: 530, num: 4, size: 18 },
      { x: 562, y: 548, num: 4, size: 17 },
      { x: 770, y: 560, num: 4, size: 16 },
    ],
  },
  {
    id: 'dino',
    labelTh: 'ไดโนเสาร์น้อยและภูเขาไฟ (dino)',
    titleEn: 'Color by Number: Friendly Dinosaur',
    wordEn: 'dino',
    imageSrc: dinoImg,
    palette: [
      { num: 1, nameEn: 'Green', hex: '#22c55e' },
      { num: 2, nameEn: 'Yellow', hex: '#facc15' },
      { num: 3, nameEn: 'Brown', hex: '#78350f' },
      { num: 4, nameEn: 'Orange', hex: '#fb923c' },
      { num: 5, nameEn: 'Sky Blue', hex: '#38bdf8' },
      { num: 6, nameEn: 'Gray', hex: '#9ca3af' },
      { num: 7, nameEn: 'Light Green', hex: '#a3e635' },
    ],
    tags: [
      { x: 330, y: 48, num: 5, size: 18 },
      { x: 46, y: 42, num: 5, size: 17 },
      { x: 465, y: 256, num: 5, size: 16 },
      { x: 752, y: 225, num: 5, size: 17 },
      { x: 242, y: 315, num: 5, size: 16 },
      { x: 682, y: 74, num: 2, size: 15 },
      { x: 515, y: 120, num: 6, size: 18 },
      { x: 616, y: 224, num: 4, size: 13 },
      { x: 616, y: 300, num: 3, size: 16 },
      { x: 96, y: 128, num: 7, size: 10 },
      { x: 210, y: 86, num: 7, size: 11 },
      { x: 208, y: 196, num: 7, size: 10 },
      { x: 118, y: 290, num: 3, size: 15 },
      { x: 52, y: 360, num: 7, size: 14 },
      { x: 270, y: 376, num: 7, size: 14 },
      { x: 745, y: 326, num: 7, size: 15 },
      { x: 396, y: 358, num: 1, size: 15 },
      { x: 416, y: 408, num: 1, size: 18 },
      { x: 582, y: 422, num: 1, size: 15 },
      { x: 468, y: 334, num: 2, size: 13 },
      { x: 200, y: 462, num: 7, size: 16 },
      { x: 296, y: 496, num: 7, size: 16 },
      { x: 480, y: 515, num: 7, size: 16 },
      { x: 672, y: 474, num: 7, size: 17 },
      { x: 74, y: 438, num: 6, size: 11 },
      { x: 582, y: 502, num: 6, size: 13 },
    ],
  },
  {
    id: 'bee',
    labelTh: 'ผึ้งน้อยและรังผึ้งแสนหวาน (bee)',
    titleEn: 'Color by Number: Busy Bee',
    wordEn: 'bee',
    imageSrc: beeImg,
    palette: [
      { num: 1, nameEn: 'Yellow', hex: '#facc15' },
      { num: 2, nameEn: 'Brown', hex: '#78350f' },
      { num: 3, nameEn: 'Orange', hex: '#fb923c' },
      { num: 4, nameEn: 'Green', hex: '#22c55e' },
      { num: 5, nameEn: 'Sky Blue', hex: '#38bdf8' },
      { num: 6, nameEn: 'Pink', hex: '#ec4899' },
      { num: 7, nameEn: 'Light Blue', hex: '#bae6fd' },
    ],
    tags: [
      { x: 270, y: 42, num: 5, size: 18 },
      { x: 472, y: 36, num: 5, size: 18 },
      { x: 42, y: 44, num: 5, size: 17 },
      { x: 192, y: 212, num: 5, size: 17 },
      { x: 495, y: 232, num: 5, size: 16 },
      { x: 726, y: 356, num: 5, size: 15 },
      { x: 496, y: 396, num: 5, size: 16 },
      { x: 170, y: 112, num: 7, size: 17 },
      { x: 376, y: 68, num: 7, size: 15 },
      { x: 52, y: 220, num: 7, size: 15 },
      { x: 772, y: 288, num: 7, size: 12 },
      { x: 726, y: 128, num: 2, size: 11 },
      { x: 348, y: 556, num: 4, size: 17 },
      { x: 632, y: 200, num: 3, size: 13 },
      { x: 632, y: 234, num: 3, size: 15 },
      { x: 632, y: 272, num: 3, size: 15 },
      { x: 666, y: 318, num: 3, size: 15 },
      { x: 632, y: 356, num: 3, size: 15 },
      { x: 316, y: 202, num: 7, size: 14 },
      { x: 268, y: 228, num: 7, size: 12 },
      { x: 418, y: 248, num: 1, size: 16 },
      { x: 354, y: 348, num: 2, size: 11 },
      { x: 326, y: 342, num: 1, size: 13 },
      { x: 300, y: 348, num: 2, size: 12 },
      { x: 102, y: 344, num: 1, size: 15 },
      { x: 102, y: 296, num: 6, size: 12 },
      { x: 60, y: 340, num: 6, size: 12 },
      { x: 206, y: 412, num: 1, size: 12 },
      { x: 238, y: 418, num: 6, size: 9 },
      { x: 400, y: 552, num: 4, size: 18 },
      { x: 452, y: 562, num: 4, size: 16 },
      { x: 572, y: 554, num: 4, size: 18 },
      { x: 544, y: 562, num: 4, size: 16 },
    ],
  },
  {
    id: 'whale',
    labelTh: 'ปลาวาฬน้อยใต้ท้องทะเล (whale)',
    titleEn: 'Color by Number: Ocean Whale',
    wordEn: 'whale',
    imageSrc: whaleImg,
    palette: [
      { num: 1, nameEn: 'Blue', hex: '#3b82f6' },
      { num: 2, nameEn: 'Light Blue', hex: '#7dd3fc' },
      { num: 3, nameEn: 'Yellow', hex: '#fde047' },
      { num: 4, nameEn: 'Green', hex: '#22c55e' },
      { num: 5, nameEn: 'Orange', hex: '#fb923c' },
      { num: 6, nameEn: 'Pink', hex: '#f472b6' },
      { num: 7, nameEn: 'Tan', hex: '#d97706' },
    ],
    tags: [
      { x: 56, y: 48, num: 2, size: 18 },
      { x: 310, y: 48, num: 2, size: 18 },
      { x: 690, y: 48, num: 2, size: 18 },
      { x: 64, y: 235, num: 2, size: 17 },
      { x: 164, y: 318, num: 2, size: 16 },
      { x: 344, y: 435, num: 2, size: 17 },
      { x: 745, y: 118, num: 2, size: 17 },
      { x: 600, y: 358, num: 2, size: 16 },
      { x: 620, y: 138, num: 2, size: 11 },
      { x: 396, y: 222, num: 1, size: 20 },
      { x: 204, y: 248, num: 1, size: 17 },
      { x: 468, y: 372, num: 3, size: 12 },
      { x: 168, y: 132, num: 5, size: 10 },
      { x: 734, y: 204, num: 5, size: 10 },
      { x: 690, y: 292, num: 5, size: 9 },
      { x: 214, y: 376, num: 5, size: 10 },
      { x: 54, y: 376, num: 4, size: 8 },
      { x: 714, y: 424, num: 4, size: 9 },
      { x: 174, y: 434, num: 6, size: 10 },
      { x: 604, y: 430, num: 6, size: 10 },
      { x: 108, y: 558, num: 3, size: 9 },
      { x: 660, y: 562, num: 3, size: 10 },
      { x: 44, y: 558, num: 7, size: 15 },
      { x: 256, y: 552, num: 7, size: 18 },
      { x: 456, y: 564, num: 7, size: 15 },
      { x: 526, y: 552, num: 7, size: 18 },
      { x: 756, y: 562, num: 7, size: 15 },
    ],
  },
  {
    id: 'unicorn',
    labelTh: 'ยูนิคอร์นและสายรุ้งมหัศจรรย์ (unicorn)',
    titleEn: 'Color by Number: Magical Unicorn',
    wordEn: 'unicorn',
    imageSrc: unicornImg,
    palette: [
      { num: 1, nameEn: 'Pink', hex: '#f472b6' },
      { num: 2, nameEn: 'Purple', hex: '#a855f7' },
      { num: 3, nameEn: 'Yellow', hex: '#facc15' },
      { num: 4, nameEn: 'Sky Blue', hex: '#38bdf8' },
      { num: 5, nameEn: 'Green', hex: '#22c55e' },
      { num: 6, nameEn: 'Orange', hex: '#fb923c' },
      { num: 7, nameEn: 'Light Blue', hex: '#bae6fd' },
    ],
    tags: [
      { x: 44, y: 44, num: 4, size: 17 },
      { x: 220, y: 30, num: 4, size: 17 },
      { x: 580, y: 30, num: 4, size: 17 },
      { x: 756, y: 44, num: 4, size: 17 },
      { x: 36, y: 152, num: 4, size: 16 },
      { x: 764, y: 152, num: 4, size: 16 },
      { x: 276, y: 206, num: 4, size: 16 },
      { x: 540, y: 212, num: 4, size: 16 },
      { x: 88, y: 98, num: 7, size: 16 },
      { x: 688, y: 100, num: 7, size: 16 },
      { x: 128, y: 324, num: 7, size: 17 },
      { x: 670, y: 324, num: 7, size: 17 },
      { x: 400, y: 32, num: 1, size: 13 },
      { x: 400, y: 58, num: 2, size: 13 },
      { x: 400, y: 85, num: 3, size: 13 },
      { x: 400, y: 112, num: 4, size: 13 },
      { x: 400, y: 140, num: 6, size: 12 },
      { x: 180, y: 46, num: 3, size: 10 },
      { x: 616, y: 46, num: 3, size: 11 },
      { x: 65, y: 188, num: 3, size: 12 },
      { x: 50, y: 250, num: 3, size: 10 },
      { x: 734, y: 188, num: 3, size: 12 },
      { x: 750, y: 250, num: 3, size: 10 },
      { x: 276, y: 282, num: 3, size: 11 },
      { x: 530, y: 280, num: 3, size: 11 },
      { x: 486, y: 340, num: 1, size: 12 },
      { x: 388, y: 268, num: 7, size: 16 },
      { x: 406, y: 388, num: 7, size: 16 },
      { x: 526, y: 446, num: 1, size: 15 },
      { x: 320, y: 452, num: 2, size: 11 },
      { x: 424, y: 456, num: 2, size: 12 },
      { x: 114, y: 492, num: 5, size: 15 },
      { x: 246, y: 492, num: 5, size: 18 },
      { x: 405, y: 530, num: 5, size: 18 },
      { x: 604, y: 494, num: 5, size: 18 },
      { x: 676, y: 488, num: 5, size: 15 },
    ],
  },
  {
    id: 'elephant',
    labelTh: 'ช้างน้อยพ่นน้ำในสวนดอกไม้ (elephant)',
    titleEn: 'Color by Number: Baby Elephant',
    wordEn: 'elephant',
    imageSrc: elephantImg,
    palette: [
      { num: 1, nameEn: 'Gray', hex: '#9ca3af' },
      { num: 2, nameEn: 'Sky Blue', hex: '#38bdf8' },
      { num: 3, nameEn: 'Yellow', hex: '#facc15' },
      { num: 4, nameEn: 'Green', hex: '#22c55e' },
      { num: 5, nameEn: 'Pink', hex: '#f472b6' },
      { num: 6, nameEn: 'Red', hex: '#ef4444' },
      { num: 7, nameEn: 'Light Gray', hex: '#e2e8f0' },
    ],
    tags: [
      { x: 48, y: 44, num: 2, size: 17 },
      { x: 382, y: 36, num: 2, size: 18 },
      { x: 632, y: 38, num: 2, size: 18 },
      { x: 752, y: 44, num: 2, size: 17 },
      { x: 58, y: 222, num: 2, size: 16 },
      { x: 742, y: 232, num: 2, size: 16 },
      { x: 224, y: 58, num: 3, size: 16 },
      { x: 110, y: 132, num: 7, size: 16 },
      { x: 694, y: 148, num: 7, size: 15 },
      { x: 466, y: 93, num: 2, size: 10 },
      { x: 555, y: 98, num: 2, size: 11 },
      { x: 406, y: 202, num: 1, size: 18 },
      { x: 266, y: 282, num: 5, size: 17 },
      { x: 406, y: 422, num: 1, size: 18 },
      { x: 48, y: 272, num: 4, size: 14 },
      { x: 88, y: 326, num: 4, size: 14 },
      { x: 652, y: 342, num: 4, size: 15 },
      { x: 726, y: 374, num: 4, size: 13 },
      { x: 188, y: 438, num: 4, size: 16 },
      { x: 65, y: 426, num: 3, size: 11 },
      { x: 40, y: 426, num: 6, size: 10 },
      { x: 152, y: 478, num: 5, size: 13 },
      { x: 735, y: 424, num: 3, size: 11 },
      { x: 710, y: 424, num: 6, size: 10 },
      { x: 648, y: 478, num: 5, size: 13 },
      { x: 240, y: 566, num: 4, size: 15 },
      { x: 294, y: 552, num: 4, size: 15 },
      { x: 562, y: 556, num: 4, size: 17 },
      { x: 624, y: 566, num: 4, size: 15 },
    ],
  },
  {
    id: 'cat',
    labelTh: 'ลูกแมวเหมียวกับไหมพรม (cat)',
    titleEn: 'Color by Number: Playful Kitten',
    wordEn: 'cat',
    imageSrc: catImg,
    palette: [
      { num: 1, nameEn: 'Orange', hex: '#fb923c' },
      { num: 2, nameEn: 'Pink', hex: '#ec4899' },
      { num: 3, nameEn: 'Yellow', hex: '#facc15' },
      { num: 4, nameEn: 'Green', hex: '#22c55e' },
      { num: 5, nameEn: 'Sky Blue', hex: '#38bdf8' },
      { num: 6, nameEn: 'Brown', hex: '#92400e' },
      { num: 7, nameEn: 'Purple', hex: '#a855f7' },
    ],
    tags: [
      { x: 44, y: 44, num: 5, size: 17 },
      { x: 276, y: 44, num: 5, size: 18 },
      { x: 528, y: 44, num: 5, size: 18 },
      { x: 754, y: 44, num: 5, size: 17 },
      { x: 168, y: 98, num: 5, size: 16 },
      { x: 658, y: 78, num: 5, size: 15 },
      { x: 204, y: 172, num: 5, size: 16 },
      { x: 578, y: 122, num: 5, size: 16 },
      { x: 648, y: 200, num: 5, size: 15 },
      { x: 402, y: 58, num: 3, size: 15 },
      { x: 568, y: 172, num: 7, size: 10 },
      { x: 392, y: 218, num: 1, size: 18 },
      { x: 288, y: 426, num: 1, size: 18 },
      { x: 232, y: 318, num: 1, size: 14 },
      { x: 456, y: 416, num: 2, size: 12 },
      { x: 90, y: 274, num: 7, size: 11 },
      { x: 148, y: 248, num: 4, size: 15 },
      { x: 632, y: 264, num: 4, size: 15 },
      { x: 726, y: 202, num: 4, size: 15 },
      { x: 42, y: 300, num: 7, size: 11 },
      { x: 676, y: 224, num: 3, size: 10 },
      { x: 750, y: 226, num: 3, size: 10 },
      { x: 708, y: 336, num: 6, size: 13 },
      { x: 708, y: 368, num: 6, size: 13 },
      { x: 62, y: 458, num: 4, size: 16 },
      { x: 162, y: 462, num: 4, size: 18 },
      { x: 292, y: 562, num: 4, size: 17 },
      { x: 470, y: 566, num: 4, size: 16 },
      { x: 586, y: 454, num: 4, size: 16 },
      { x: 616, y: 426, num: 4, size: 18 },
    ],
  },
  {
    id: 'frog',
    labelTh: 'กบน้อยบนใบบัวแสนสุข (frog)',
    titleEn: 'Color by Number: Happy Pond Frog',
    wordEn: 'frog',
    imageSrc: frogImg,
    palette: [
      { num: 1, nameEn: 'Green', hex: '#22c55e' },
      { num: 2, nameEn: 'Light Green', hex: '#84cc16' },
      { num: 3, nameEn: 'Yellow', hex: '#facc15' },
      { num: 4, nameEn: 'Pink', hex: '#f472b6' },
      { num: 5, nameEn: 'Sky Blue', hex: '#38bdf8' },
      { num: 6, nameEn: 'Blue', hex: '#2563eb' },
      { num: 7, nameEn: 'Brown', hex: '#78350f' },
    ],
    tags: [
      { x: 46, y: 44, num: 5, size: 17 },
      { x: 240, y: 44, num: 5, size: 18 },
      { x: 470, y: 44, num: 5, size: 18 },
      { x: 590, y: 48, num: 5, size: 17 },
      { x: 154, y: 82, num: 5, size: 15 },
      { x: 516, y: 84, num: 5, size: 14 },
      { x: 185, y: 156, num: 5, size: 15 },
      { x: 430, y: 134, num: 5, size: 16 },
      { x: 356, y: 54, num: 3, size: 15 },
      { x: 46, y: 148, num: 7, size: 13 },
      { x: 124, y: 184, num: 7, size: 12 },
      { x: 626, y: 112, num: 7, size: 14 },
      { x: 712, y: 114, num: 7, size: 13 },
      { x: 256, y: 152, num: 6, size: 11 },
      { x: 212, y: 268, num: 4, size: 12 },
      { x: 210, y: 346, num: 4, size: 14 },
      { x: 166, y: 332, num: 4, size: 12 },
      { x: 516, y: 316, num: 1, size: 14 },
      { x: 520, y: 404, num: 3, size: 16 },
      { x: 400, y: 396, num: 1, size: 13 },
      { x: 638, y: 394, num: 1, size: 13 },
      { x: 472, y: 512, num: 2, size: 18 },
      { x: 186, y: 544, num: 2, size: 15 },
      { x: 44, y: 354, num: 6, size: 15 },
      { x: 342, y: 354, num: 6, size: 16 },
      { x: 742, y: 362, num: 6, size: 17 },
      { x: 42, y: 536, num: 6, size: 15 },
      { x: 318, y: 562, num: 6, size: 16 },
      { x: 680, y: 562, num: 6, size: 16 },
    ],
  },
  {
    id: 'rocket',
    labelTh: 'จรวดอวกาศสู่ดวงดาว (rocket)',
    titleEn: 'Color by Number: Space Rocket',
    wordEn: 'rocket',
    imageSrc: rocketImg,
    palette: [
      { num: 1, nameEn: 'Red', hex: '#ef4444' },
      { num: 2, nameEn: 'Blue', hex: '#2563eb' },
      { num: 3, nameEn: 'Yellow', hex: '#facc15' },
      { num: 4, nameEn: 'Orange', hex: '#fb923c' },
      { num: 5, nameEn: 'Purple', hex: '#a855f7' },
      { num: 6, nameEn: 'Gray', hex: '#9ca3af' },
      { num: 7, nameEn: 'Light Blue', hex: '#bae6fd' },
    ],
    tags: [
      { x: 258, y: 206, num: 2, size: 15 },
      { x: 320, y: 46, num: 2, size: 18 },
      { x: 594, y: 186, num: 2, size: 16 },
      { x: 36, y: 156, num: 2, size: 15 },
      { x: 696, y: 274, num: 2, size: 16 },
      { x: 120, y: 368, num: 2, size: 16 },
      { x: 676, y: 366, num: 2, size: 16 },
      { x: 516, y: 120, num: 1, size: 15 },
      { x: 414, y: 152, num: 6, size: 15 },
      { x: 300, y: 238, num: 1, size: 14 },
      { x: 448, y: 360, num: 1, size: 14 },
      { x: 372, y: 344, num: 6, size: 12 },
      { x: 272, y: 434, num: 4, size: 13 },
      { x: 242, y: 496, num: 3, size: 14 },
      { x: 166, y: 84, num: 5, size: 15 },
      { x: 176, y: 176, num: 4, size: 13 },
      { x: 696, y: 76, num: 3, size: 15 },
      { x: 52, y: 56, num: 3, size: 13 },
      { x: 444, y: 52, num: 3, size: 11 },
      { x: 358, y: 80, num: 3, size: 14 },
      { x: 60, y: 266, num: 3, size: 13 },
      { x: 180, y: 274, num: 3, size: 12 },
      { x: 168, y: 346, num: 3, size: 12 },
      { x: 604, y: 274, num: 3, size: 14 },
      { x: 744, y: 246, num: 3, size: 12 },
      { x: 534, y: 386, num: 3, size: 11 },
      { x: 100, y: 540, num: 7, size: 18 },
      { x: 334, y: 562, num: 7, size: 16 },
      { x: 492, y: 528, num: 7, size: 18 },
      { x: 746, y: 550, num: 7, size: 18 },
    ],
  },
  {
    id: 'robot',
    labelTh: 'หุ่นยนต์เพื่อนรัก (robot)',
    titleEn: 'Color by Number: Friendly Robot',
    wordEn: 'robot',
    imageSrc: robotImg,
    palette: [
      { num: 1, nameEn: 'Gray', hex: '#9ca3af' },
      { num: 2, nameEn: 'Blue', hex: '#3b82f6' },
      { num: 3, nameEn: 'Red', hex: '#ef4444' },
      { num: 4, nameEn: 'Yellow', hex: '#facc15' },
      { num: 5, nameEn: 'Sky Blue', hex: '#38bdf8' },
      { num: 6, nameEn: 'Green', hex: '#22c55e' },
      { num: 7, nameEn: 'Pink', hex: '#f472b6' },
    ],
    tags: [
      { x: 52, y: 48, num: 5, size: 17 },
      { x: 312, y: 48, num: 5, size: 18 },
      { x: 494, y: 54, num: 5, size: 17 },
      { x: 756, y: 46, num: 5, size: 17 },
      { x: 266, y: 166, num: 5, size: 16 },
      { x: 690, y: 196, num: 5, size: 17 },
      { x: 192, y: 90, num: 4, size: 17 },
      { x: 654, y: 86, num: 2, size: 16 },
      { x: 116, y: 232, num: 2, size: 15 },
      { x: 396, y: 134, num: 1, size: 15 },
      { x: 416, y: 320, num: 3, size: 16 },
      { x: 416, y: 248, num: 1, size: 13 },
      { x: 474, y: 318, num: 1, size: 13 },
      { x: 592, y: 184, num: 1, size: 13 },
      { x: 242, y: 412, num: 1, size: 13 },
      { x: 344, y: 526, num: 2, size: 14 },
      { x: 460, y: 526, num: 2, size: 14 },
      { x: 64, y: 386, num: 6, size: 15 },
      { x: 164, y: 444, num: 6, size: 15 },
      { x: 682, y: 318, num: 6, size: 16 },
      { x: 102, y: 472, num: 6, size: 17 },
      { x: 236, y: 488, num: 6, size: 15 },
      { x: 684, y: 500, num: 6, size: 17 },
      { x: 626, y: 368, num: 4, size: 10 },
      { x: 734, y: 400, num: 4, size: 10 },
      { x: 626, y: 340, num: 7, size: 9 },
      { x: 734, y: 364, num: 7, size: 9 },
      { x: 248, y: 562, num: 4, size: 16 },
      { x: 554, y: 542, num: 4, size: 15 },
      { x: 604, y: 536, num: 6, size: 16 },
    ],
  },
  {
    id: 'castle',
    labelTh: 'ปราสาทสายรุ้งแสนสวย (castle)',
    titleEn: 'Color by Number: Storybook Castle',
    wordEn: 'castle',
    imageSrc: castleImg,
    palette: [
      { num: 1, nameEn: 'Pink', hex: '#f472b6' },
      { num: 2, nameEn: 'Purple', hex: '#a855f7' },
      { num: 3, nameEn: 'Yellow', hex: '#facc15' },
      { num: 4, nameEn: 'Green', hex: '#22c55e' },
      { num: 5, nameEn: 'Sky Blue', hex: '#38bdf8' },
      { num: 6, nameEn: 'Brown', hex: '#92400e' },
      { num: 7, nameEn: 'Light Gray', hex: '#e2e8f0' },
    ],
    tags: [
      { x: 46, y: 44, num: 5, size: 17 },
      { x: 266, y: 44, num: 5, size: 18 },
      { x: 516, y: 48, num: 5, size: 16 },
      { x: 756, y: 44, num: 5, size: 17 },
      { x: 44, y: 274, num: 5, size: 15 },
      { x: 764, y: 256, num: 5, size: 15 },
      { x: 640, y: 72, num: 3, size: 16 },
      { x: 122, y: 78, num: 7, size: 15 },
      { x: 96, y: 204, num: 7, size: 15 },
      { x: 716, y: 212, num: 7, size: 15 },
      { x: 158, y: 148, num: 1, size: 11 },
      { x: 174, y: 156, num: 3, size: 11 },
      { x: 192, y: 170, num: 5, size: 11 },
      { x: 406, y: 150, num: 2, size: 15 },
      { x: 480, y: 186, num: 2, size: 14 },
      { x: 332, y: 196, num: 2, size: 13 },
      { x: 368, y: 372, num: 7, size: 14 },
      { x: 318, y: 344, num: 1, size: 13 },
      { x: 492, y: 344, num: 1, size: 13 },
      { x: 318, y: 422, num: 7, size: 14 },
      { x: 492, y: 422, num: 7, size: 14 },
      { x: 402, y: 412, num: 6, size: 14 },
      { x: 402, y: 494, num: 6, size: 14 },
      { x: 346, y: 546, num: 6, size: 15 },
      { x: 168, y: 426, num: 4, size: 16 },
      { x: 242, y: 434, num: 4, size: 16 },
      { x: 734, y: 396, num: 4, size: 16 },
      { x: 442, y: 564, num: 4, size: 16 },
      { x: 500, y: 560, num: 4, size: 17 },
      { x: 742, y: 556, num: 4, size: 16 },
      { x: 218, y: 514, num: 3, size: 11 },
      { x: 690, y: 476, num: 1, size: 12 },
    ],
  },
  {
    id: 'cupcake',
    labelTh: 'คัพเค้กเชอร์รีแสนอร่อย (cupcake)',
    titleEn: 'Color by Number: Sweet Cupcake',
    wordEn: 'cupcake',
    imageSrc: cupcakeImg,
    palette: [
      { num: 1, nameEn: 'Pink', hex: '#f472b6' },
      { num: 2, nameEn: 'Red', hex: '#ef4444' },
      { num: 3, nameEn: 'Yellow', hex: '#facc15' },
      { num: 4, nameEn: 'Purple', hex: '#a855f7' },
      { num: 5, nameEn: 'Sky Blue', hex: '#38bdf8' },
      { num: 6, nameEn: 'Brown', hex: '#92400e' },
      { num: 7, nameEn: 'Green', hex: '#22c55e' },
    ],
    tags: [
      { x: 214, y: 48, num: 5, size: 18 },
      { x: 562, y: 46, num: 5, size: 17 },
      { x: 168, y: 236, num: 5, size: 17 },
      { x: 750, y: 200, num: 5, size: 16 },
      { x: 124, y: 444, num: 5, size: 16 },
      { x: 682, y: 416, num: 5, size: 16 },
      { x: 176, y: 560, num: 5, size: 16 },
      { x: 636, y: 560, num: 5, size: 16 },
      { x: 458, y: 142, num: 2, size: 16 },
      { x: 514, y: 78, num: 7, size: 10 },
      { x: 364, y: 142, num: 1, size: 15 },
      { x: 376, y: 214, num: 1, size: 15 },
      { x: 392, y: 250, num: 1, size: 15 },
      { x: 438, y: 276, num: 1, size: 15 },
      { x: 380, y: 368, num: 6, size: 16 },
      { x: 254, y: 486, num: 4, size: 15 },
      { x: 586, y: 486, num: 4, size: 15 },
      { x: 76, y: 66, num: 3, size: 12 },
      { x: 74, y: 268, num: 3, size: 12 },
      { x: 78, y: 536, num: 3, size: 12 },
      { x: 626, y: 74, num: 3, size: 11 },
      { x: 640, y: 172, num: 3, size: 11 },
      { x: 734, y: 300, num: 3, size: 12 },
      { x: 736, y: 442, num: 3, size: 11 },
      { x: 306, y: 58, num: 2, size: 12 },
      { x: 158, y: 350, num: 2, size: 12 },
      { x: 64, y: 408, num: 2, size: 11 },
      { x: 722, y: 76, num: 2, size: 12 },
      { x: 724, y: 534, num: 2, size: 12 },
      { x: 184, y: 132, num: 4, size: 13 },
      { x: 656, y: 354, num: 7, size: 12 },
    ],
  },
  {
    id: 'train',
    labelTh: 'รถไฟปู๊นๆ ชมธรรมชาติ (train)',
    titleEn: 'Color by Number: Happy Train',
    wordEn: 'train',
    imageSrc: trainImg,
    palette: [
      { num: 1, nameEn: 'Red', hex: '#ef4444' },
      { num: 2, nameEn: 'Blue', hex: '#2563eb' },
      { num: 3, nameEn: 'Yellow', hex: '#facc15' },
      { num: 4, nameEn: 'Green', hex: '#22c55e' },
      { num: 5, nameEn: 'Sky Blue', hex: '#38bdf8' },
      { num: 6, nameEn: 'Gray', hex: '#9ca3af' },
      { num: 7, nameEn: 'Brown', hex: '#78350f' },
    ],
    tags: [
      { x: 44, y: 42, num: 5, size: 17 },
      { x: 208, y: 30, num: 5, size: 16 },
      { x: 422, y: 46, num: 5, size: 18 },
      { x: 756, y: 42, num: 5, size: 17 },
      { x: 696, y: 68, num: 3, size: 15 },
      { x: 112, y: 80, num: 6, size: 14 },
      { x: 256, y: 60, num: 6, size: 13 },
      { x: 548, y: 64, num: 6, size: 13 },
      { x: 524, y: 120, num: 6, size: 9 },
      { x: 572, y: 144, num: 6, size: 9 },
      { x: 376, y: 128, num: 6, size: 15 },
      { x: 118, y: 176, num: 4, size: 17 },
      { x: 462, y: 234, num: 4, size: 17 },
      { x: 716, y: 212, num: 4, size: 16 },
      { x: 288, y: 244, num: 1, size: 13 },
      { x: 256, y: 382, num: 2, size: 15 },
      { x: 352, y: 344, num: 1, size: 15 },
      { x: 464, y: 304, num: 3, size: 13 },
      { x: 518, y: 354, num: 1, size: 14 },
      { x: 344, y: 272, num: 6, size: 12 },
      { x: 76, y: 242, num: 4, size: 15 },
      { x: 140, y: 264, num: 4, size: 14 },
      { x: 750, y: 226, num: 4, size: 14 },
      { x: 48, y: 392, num: 4, size: 16 },
      { x: 140, y: 390, num: 4, size: 17 },
      { x: 426, y: 548, num: 4, size: 17 },
      { x: 594, y: 554, num: 4, size: 17 },
      { x: 676, y: 446, num: 4, size: 17 },
      { x: 148, y: 548, num: 7, size: 13 },
      { x: 216, y: 518, num: 7, size: 12 },
      { x: 714, y: 494, num: 3, size: 8 },
    ],
  },
  {
    id: 'sailboat',
    labelTh: 'เรือใบล่องทะเลแสนสุข (boat)',
    titleEn: 'Color by Number: Happy Sailboat',
    wordEn: 'boat',
    imageSrc: sailboatImg,
    palette: [
      { num: 1, nameEn: 'Red', hex: '#ef4444' },
      { num: 2, nameEn: 'Yellow', hex: '#facc15' },
      { num: 3, nameEn: 'Blue', hex: '#2563eb' },
      { num: 4, nameEn: 'Sky Blue', hex: '#38bdf8' },
      { num: 5, nameEn: 'Light Blue', hex: '#bae6fd' },
      { num: 6, nameEn: 'Brown', hex: '#92400e' },
      { num: 7, nameEn: 'Green', hex: '#22c55e' },
    ],
    tags: [
      { x: 52, y: 46, num: 4, size: 17 },
      { x: 342, y: 44, num: 4, size: 18 },
      { x: 556, y: 68, num: 4, size: 17 },
      { x: 640, y: 200, num: 4, size: 16 },
      { x: 174, y: 248, num: 4, size: 17 },
      { x: 616, y: 248, num: 4, size: 17 },
      { x: 180, y: 96, num: 2, size: 16 },
      { x: 54, y: 204, num: 5, size: 15 },
      { x: 644, y: 126, num: 5, size: 16 },
      { x: 774, y: 74, num: 5, size: 12 },
      { x: 776, y: 190, num: 5, size: 12 },
      { x: 462, y: 62, num: 1, size: 11 },
      { x: 316, y: 184, num: 1, size: 13 },
      { x: 298, y: 224, num: 2, size: 13 },
      { x: 282, y: 268, num: 1, size: 14 },
      { x: 274, y: 318, num: 2, size: 14 },
      { x: 484, y: 226, num: 3, size: 14 },
      { x: 496, y: 266, num: 2, size: 14 },
      { x: 514, y: 310, num: 3, size: 14 },
      { x: 356, y: 444, num: 6, size: 13 },
      { x: 416, y: 472, num: 6, size: 14 },
      { x: 700, y: 268, num: 7, size: 11 },
      { x: 736, y: 368, num: 2, size: 14 },
      { x: 52, y: 438, num: 3, size: 16 },
      { x: 124, y: 488, num: 3, size: 17 },
      { x: 242, y: 548, num: 3, size: 17 },
      { x: 468, y: 548, num: 3, size: 17 },
      { x: 662, y: 502, num: 3, size: 17 },
      { x: 746, y: 452, num: 3, size: 16 },
    ],
  },
];

const ADDITION_LABELS: Record<number, string> = {
  1: '1+0',
  2: '1+1',
  3: '2+1',
  4: '2+2',
  5: '3+2',
  6: '4+2',
  7: '4+3',
};

function getRegionLabel(num: number, mode: ColorByNumberMode): string {
  return mode === 'addition' ? ADDITION_LABELS[num] ?? String(num) : String(num);
}

function isLightHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.68;
}

function ColoredPencilSvg({ hex }: { hex: string }) {
  return (
    <svg viewBox="0 0 180 34" className="h-6 w-36 shrink-0" aria-hidden="true">
      <rect x="4" y="4" width="134" height="26" rx="5" fill={hex} />
      <rect x="8" y="8" width="126" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.25" />
      <polygon points="138,4 166,17 138,30" fill="#fde68a" />
      <path d="M138 4 Q143 10.5 138 17 Q143 23.5 138 30" fill="none" stroke={hex} strokeWidth="2.5" />
      <polygon points="159,13.6 174,17 159,20.4" fill={hex} />
    </svg>
  );
}

export interface ColorByNumberPreviewProps {
  sceneId: ColorByNumberSceneId;
  title: string;
  directions: string;
  mode: ColorByNumberMode;
  paperDimensionsClass: string;
  shopName: string;
  showFilledAnswer?: boolean;
}

export default function ColorByNumberPreview({
  sceneId,
  title,
  directions,
  mode,
  paperDimensionsClass,
  shopName,
  showFilledAnswer = false,
}: ColorByNumberPreviewProps) {
  const sceneMeta =
    COLOR_BY_NUMBER_SCENES.find((s) => s.id === sceneId) ?? COLOR_BY_NUMBER_SCENES[0];
  const leftCol = sceneMeta.palette.slice(0, 4);
  const rightCol = sceneMeta.palette.slice(4);

  const colorHexOf = (num: number) =>
    sceneMeta.palette.find((p) => p.num === num)?.hex ?? '#ffffff';

  return (
    <div
      className={`print-page ${paperDimensionsClass} flex flex-col justify-between bg-white p-[0.55in] shadow-sm border border-slate-200 text-slate-900`}
    >
      <div>
        {/* Top English Student Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-800 pb-2.5 border-b border-slate-200">
          <span>Name: ______________________________</span>
          <div className="flex items-center gap-4">
            <span>Class: __________</span>
            <span>No: ______</span>
          </div>
        </div>

        <div className="mt-2.5 flex items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold tracking-tight text-slate-900">
              {showFilledAnswer ? `${title} (Answer Key)` : title}
            </h2>
            <p className="text-xs text-slate-700 mt-0.5">{directions}</p>
          </div>
          {showFilledAnswer && (
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 shrink-0">
              Teacher Answer Key
            </span>
          )}
        </div>

        {/* Framed Cute Cartoon Coloring Canvas with HTML <img> + Exact Percentage Pin Overlays */}
        <div className="relative mt-2.5 w-full aspect-[1200/896] overflow-hidden border-[3px] border-slate-900 bg-white">
          <img
            src={sceneMeta.imageSrc}
            alt={sceneMeta.titleEn}
            className="block h-full w-full object-fill select-none"
            draggable={false}
          />
          {sceneMeta.tags.map((tag, idx) => {
            const label = getRegionLabel(tag.num, mode);
            const leftPct = `${(tag.x / 800) * 100}%`;
            const topPct = `${(tag.y / 600) * 100}%`;
            const baseSize = tag.size ?? 16;
            const fontSizePx = mode === 'addition' ? Math.max(8, baseSize - 4) : baseSize;

            if (showFilledAnswer) {
              const hex = colorHexOf(tag.num);
              const textColor = isLightHex(hex) ? '#0f172a' : '#ffffff';
              const badgeSizePx = mode === 'addition' ? 30 : 25;
              return (
                <span
                  key={`${tag.x}-${tag.y}-${idx}`}
                  style={{
                    left: leftPct,
                    top: topPct,
                    width: `${badgeSizePx}px`,
                    height: `${badgeSizePx}px`,
                    backgroundColor: hex,
                    color: textColor,
                    fontSize: mode === 'addition' ? '10px' : '12px',
                  }}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border-2 border-slate-900 font-sans font-extrabold leading-none shadow-xs"
                >
                  {label}
                </span>
              );
            }

            return (
              <span
                key={`${tag.x}-${tag.y}-${idx}`}
                style={{
                  left: leftPct,
                  top: topPct,
                  fontSize: `${fontSizePx}px`,
                  textShadow:
                    '-1.5px -1.5px 0 #ffffff, 1.5px -1.5px 0 #ffffff, -1.5px 1.5px 0 #ffffff, 1.5px 1.5px 0 #ffffff, 0 0 4px #ffffff',
                }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 font-sans font-extrabold leading-none tracking-tight text-slate-900 select-none whitespace-nowrap"
              >
                {label}
              </span>
            );
          })}
        </div>

        {/* Colorable Hollow English Word Underneath the Picture */}
        <div className="mt-2.5 flex items-center justify-between gap-3 rounded-lg border-2 border-dashed border-slate-300 bg-white px-4 py-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 shrink-0">
            Color the word:
          </span>
          <svg
            viewBox="0 0 640 70"
            className="h-12 flex-1 overflow-visible"
            aria-label={`Colorable word ${sceneMeta.wordEn}`}
          >
            <text
              x="320"
              y="53"
              textAnchor="middle"
              fill={showFilledAnswer ? '#fde047' : '#ffffff'}
              stroke="#0f172a"
              strokeWidth="5.5"
              strokeLinejoin="round"
              paintOrder="stroke"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize={sceneMeta.wordEn.length > 6 ? '48' : '54'}
              letterSpacing={sceneMeta.wordEn.length > 6 ? '8' : '11'}
            >
              {sceneMeta.wordEn}
            </text>
          </svg>
          <span className="text-[11px] font-semibold text-slate-400 shrink-0 uppercase">
            {sceneMeta.wordEn.length} letters
          </span>
        </div>

        {/* Bottom Colored Pencil Key Legend */}
        <div className="mt-3 grid grid-cols-2 gap-x-8 gap-y-1.5 px-4">
          <div className="space-y-1.5">
            {leftCol.map((item) => (
              <div key={item.num} className="flex items-center gap-3">
                <span className="font-mono-num w-9 text-right text-sm font-bold text-slate-900">
                  {getRegionLabel(item.num, mode)}
                </span>
                <ColoredPencilSvg hex={item.hex} />
                <span className="text-xs font-semibold text-slate-700">{item.nameEn}</span>
              </div>
            ))}
          </div>
          <div className="space-y-1.5">
            {rightCol.map((item) => (
              <div key={item.num} className="flex items-center gap-3">
                <span className="font-mono-num w-9 text-right text-sm font-bold text-slate-900">
                  {getRegionLabel(item.num, mode)}
                </span>
                <ColoredPencilSvg hex={item.hex} />
                <span className="text-xs font-semibold text-slate-700">{item.nameEn}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="flex items-center justify-between border-t border-slate-200 pt-2 text-[10px] text-slate-500">
        <span>
          © {new Date().getFullYear()} {shopName || 'Your Shop Name'} · Single Classroom &amp; Personal Use Only
        </span>
        <span>Color by Number · English Edition</span>
      </footer>
    </div>
  );
}
