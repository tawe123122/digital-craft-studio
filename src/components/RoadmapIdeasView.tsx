import { useEffect, useState } from 'react';
import { ArrowRight, Check, CheckSquare, Square, Sparkles } from 'lucide-react';
import {
  HANDHOLDING_CHECKLIST,
  PLATFORM_COMPARISON,
  PRODUCT_IDEAS,
  type PlatformTarget,
  type StudioTemplateId,
} from '../data/playbookData';

interface RoadmapIdeasViewProps {
  onOpenStudioTemplate: (template: StudioTemplateId) => void;
  onNavigateCalculator: () => void;
}

const STORAGE_KEY = 'digital_craft_checklist_v1';

export default function RoadmapIdeasView({
  onOpenStudioTemplate,
  onNavigateCalculator,
}: RoadmapIdeasViewProps) {
  const [platformFilter, setPlatformFilter] = useState<'ทั้งหมด' | PlatformTarget>('ทั้งหมด');
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedSteps));
    } catch {
      // Ignore storage errors
    }
  }, [completedSteps]);

  const toggleStep = (id: string) => {
    setCompletedSteps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = HANDHOLDING_CHECKLIST.filter((step) => completedSteps[step.id]).length;
  const filteredIdeas =
    platformFilter === 'ทั้งหมด'
      ? PRODUCT_IDEAS
      : PRODUCT_IDEAS.filter((idea) => idea.platform === platformFilter || idea.platform === 'ทั้งคู่');

  return (
    <div className="space-y-10">
      {/* Intro Hero Summary */}
      <section className="border-b border-slate-200 pb-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium tracking-wide text-teal-700">
              แผนสร้างรายได้เสริม 5,000 บาท/เดือน · ไม่ต้องมีพื้นฐานวาดรูป
            </p>
            <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
              เริ่มขายไฟล์ดิจิทัลบน Etsy และ TPT ด้วยงานตาราง ตัวเลข และตัวอักษร
            </h1>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-600">
              ผู้ซื้อบน Etsy และ Teachers Pay Teachers ไม่ได้ซื้อแค่ภาพวาดสวยๆ แต่ยอมจ่ายเงินเพื่อ{' '}
              <span className="font-semibold text-slate-900">“ความสะดวกและเวลาที่ประหยัดได้”</span>{' '}
              คุณสามารถเริ่มจากสินค้าประเภทแบบฝึกหัดคณิตศาสตร์ เกมคำศัพท์ แพลนเนอร์ และตารางออมเงิน ซึ่งสร้างได้ 100% โดยไม่ต้องวาดรูปเอง
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
            <button
              type="button"
              onClick={() => onOpenStudioTemplate('math')}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0"
            >
              <span>ทดลองสร้างไฟล์แรกทันที</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNavigateCalculator}
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              คำนวณเป้ายอดขาย
            </button>
          </div>
        </div>
      </section>

      {/* Section 1: 6 Zero-Art Product Ideas */}
      <section className="space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              01. 6 ไอเดียสินค้าดิจิทัลที่ไม่ต้องใช้ฝีมือศิลปะ (ขายดีจริงและทำซ้ำได้ไว)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              เลือกดูตามแพลตฟอร์มที่คุณสนใจ แล้วกดสร้างต้นแบบจริงได้ทันทีในสตูดิโอ
            </p>
          </div>
          <div className="flex items-center gap-1 self-start rounded-lg bg-slate-100 p-1">
            {(['ทั้งหมด', 'Etsy', 'TPT'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setPlatformFilter(tab)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  platformFilter === tab
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab === 'ทั้งหมด' ? 'ทุกแพลตฟอร์ม' : `เหมาะกับ ${tab}`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredIdeas.map((idea) => (
            <article
              key={idea.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-teal-700">
                    {idea.platform === 'ทั้งคู่' ? 'ขายได้ทั้ง Etsy & TPT' : `แนะนำ: ${idea.platform}`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">{idea.priceRangeUsd}</span>
                  <span aria-hidden="true">·</span>
                  <span>ระดับ: {idea.difficulty}</span>
                </div>

                <h3 className="font-display mt-2 text-base font-semibold text-slate-900">
                  {idea.title}
                </h3>
                <p className="font-mono-num mt-1 text-xs text-slate-500">
                  คำค้นหาภาษาอังกฤษ: {idea.englishKeyword}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  <span className="font-medium text-slate-900">ทำไมไม่ต้องเก่งศิลปะ: </span>
                  {idea.whyNoArtNeeded}
                </p>

                <div className="mt-4 border-t border-slate-100 pt-3">
                  <p className="text-xs font-semibold text-slate-800">วิธีทำแบบย่อ:</p>
                  <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-600">
                    {idea.howToMake.map((step, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="font-mono-num text-slate-400">{idx + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4">
                <p className="text-xs text-amber-800">
                  <span className="font-semibold">ข้อควรระวังตามกฎ: </span>
                  {idea.platformRuleNote}
                </p>
                {idea.studioTemplate && (
                  <button
                    type="button"
                    onClick={() => onOpenStudioTemplate(idea.studioTemplate!)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>เปิดสร้างสินค้านี้ในสตูดิโอเลย</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 2: Etsy vs TPT Comparison Table */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-slate-900">
            02. เปรียบเทียบ Etsy กับ TPT (Teachers Pay Teachers) เลือกเว็บไหนดี?
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            สรุปความแตกต่างที่คนเริ่มต้นต้องรู้ก่อนเปิดร้าน เพื่อเลือกให้ตรงกับสินค้าของคุณ
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                <th className="px-4 py-3 w-48">หัวข้อเปรียบเทียบ</th>
                <th className="px-4 py-3">Etsy (ตลาดสินค้าดิจิทัลทั่วไป)</th>
                <th className="px-4 py-3">TPT (ตลาดสื่อการสอนสำหรับครู)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PLATFORM_COMPARISON.map((row) => (
                <tr key={row.aspect} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3.5 font-medium text-slate-900 align-top">{row.aspect}</td>
                  <td className="px-4 py-3.5 text-slate-600 align-top leading-relaxed">{row.etsy}</td>
                  <td className="px-4 py-3.5 text-slate-600 align-top leading-relaxed">{row.tpt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: Hand-Holding 5-Step Checklist */}
      <section className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              03. เช็กลิสต์จับมือทำทีละขั้น (จาก 0 สู่การวางขายชิ้นแรก)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              ทำตามลำดับทีละข้อ ระบบจะบันทึกความคืบหน้าไว้ในเบราว์เซอร์ของคุณอัตโนมัติ
            </p>
          </div>
          <div className="font-mono-num text-sm font-semibold text-teal-700">
            ทำสำเร็จแล้ว {completedCount} / {HANDHOLDING_CHECKLIST.length} ขั้นตอน
          </div>
        </div>

        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {HANDHOLDING_CHECKLIST.map((item) => {
            const done = !!completedSteps[item.id];
            return (
              <div
                key={item.id}
                onClick={() => toggleStep(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleStep(item.id);
                  }
                }}
                className="flex cursor-pointer gap-4 p-5 transition-colors hover:bg-slate-50/70 focus-visible:outline-2 focus-visible:outline-teal-700"
              >
                <div className="pt-0.5 shrink-0 text-teal-700">
                  {done ? (
                    <CheckSquare className="h-5 w-5" />
                  ) : (
                    <Square className="h-5 w-5 text-slate-400" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{item.phase}</span>
                    {done && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-medium text-teal-700">
                          <Check className="h-3.5 w-3.5" /> เสร็จแล้ว
                        </span>
                      </>
                    )}
                  </div>
                  <h3
                    className={`mt-1 text-sm font-semibold ${
                      done ? 'text-slate-500 line-through' : 'text-slate-900'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
                  <p className="mt-2 rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-700 border border-slate-200/70">
                    <span className="font-semibold text-slate-900">วิธีลงมือทำทันที: </span>
                    {item.actionTip}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
