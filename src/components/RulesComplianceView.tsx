import { useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert, ShieldCheck } from 'lucide-react';
import { COMMERCIAL_SAFE_FONTS, COMPLIANCE_RULES } from '../data/playbookData';

const SAFETY_CHECKS = [
  {
    id: 'chk-1',
    text: 'ไม่ได้นำภาพการ์ตูนมีลิขสิทธิ์ โลโก้แบรนด์ หรือรูปจาก Google / Pinterest มาใช้ในสินค้า',
  },
  {
    id: 'chk-2',
    text: 'ไม่ได้ใช้คำที่มีเครื่องหมายการค้า (เช่น Q-Tip ให้ใช้ Cotton Swab, Play-Doh ให้ใช้ Modeling Dough, Velcro ให้ใช้ Hook-and-Loop, รวมถึง Disney / Onesie)',
  },
  {
    id: 'chk-3',
    text: 'ใช้เฉพาะฟอนต์ฟรีเชิงพาณิชย์ (เช่น Google Fonts OFL) หรือฟอนต์ที่ซื้อสิทธิ์ Commercial Use แล้ว',
  },
  {
    id: 'chk-4',
    text: 'ส่งออกไฟล์ขายเป็น Flattened PDF เพื่อป้องกันผู้อื่นแกะข้อความหรือรูปภาพออกไปขายซ้ำ (สำคัญมากบน TPT)',
  },
  {
    id: 'chk-5',
    text: 'แนบหน้า Terms of Use (TOU) ระบุสิทธิ์การใช้ส่วนตัว/ห้องเรียนเดียว และหากลง TPT ชิ้นแรกได้ตั้งราคาเป็น "ฟรี" แล้ว',
  },
];

export default function RulesComplianceView() {
  const [filter, setFilter] = useState<'ทั้งหมด' | 'Etsy' | 'TPT' | 'ลิขสิทธิ์และฟอนต์'>('ทั้งหมด');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const filteredRules =
    filter === 'ทั้งหมด'
      ? COMPLIANCE_RULES
      : COMPLIANCE_RULES.filter((r) => r.platform === filter);

  const toggleCheck = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allChecked = SAFETY_CHECKS.every((c) => checkedItems[c.id]);

  return (
    <div className="space-y-10">
      <section className="border-b border-slate-200 pb-6">
        <div className="flex items-center gap-2 text-xs font-medium text-teal-700">
          <ShieldCheck className="h-4 w-4" />
          <span>ขายอย่างปลอดภัย ไม่เสี่ยงโดนระงับร้าน</span>
        </div>
        <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-900">
          กฎเหล็กของ Etsy, TPT และลิขสิทธิ์สำหรับผู้เริ่มต้น
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          บัญชีร้านค้าบน Etsy และ TPT เปิดใหม่มีระบบตรวจจับลิขสิทธิ์ที่เข้มงวดมาก การทำตามกฎเหล่านี้ตั้งแต่ชิ้นแรกจะช่วยให้ร้านของคุณเติบโตอย่างยั่งยืน
        </p>
      </section>

      {/* Rules List with Filter */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            01. กฎสำคัญที่ต้องรู้ก่อนลงสินค้า
          </h2>
          <div className="flex flex-wrap items-center gap-1 self-start rounded-lg bg-slate-100 p-1">
            {(['ทั้งหมด', 'Etsy', 'TPT', 'ลิขสิทธิ์และฟอนต์'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredRules.map((rule) => (
            <article key={rule.id} className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-slate-700">{rule.platform}</span>
                <span aria-hidden="true">·</span>
                {rule.severity === 'ห้ามทำเด็ดขาด' ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-red-700">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    {rule.severity}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    {rule.severity}
                  </span>
                )}
              </div>

              <h3 className="font-display mt-2 text-base font-semibold text-slate-900">
                {rule.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{rule.detail}</p>

              <div className="mt-4 rounded-lg bg-teal-50/70 border border-teal-200/70 p-3 text-xs leading-relaxed text-teal-950">
                <span className="font-semibold">วิธีทำที่ถูกต้อง 100%: </span>
                {rule.safeAlternative}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Safe Commercial Fonts Table */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-slate-900">
            02. รายชื่อฟอนต์ฟรีเชิงพาณิชย์ (นำไปใช้ทำไฟล์ขายได้เลยโดยไม่ต้องซื้อ)
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            ฟอนต์จาก Google Fonts เหล่านี้อยู่ภายใต้สัญญาอนุญาต SIL Open Font License (OFL) ซึ่งอนุญาตให้นำไปสร้างสินค้าดิจิทัลขายได้ฟรีและถูกกฎหมาย
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                <th className="px-4 py-3">ชื่อฟอนต์</th>
                <th className="px-4 py-3">ลักษณะตัวอักษร</th>
                <th className="px-4 py-3">เหมาะกับสินค้าประเภท</th>
                <th className="px-4 py-3">สิทธิ์การใช้งาน</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {COMMERCIAL_SAFE_FONTS.map((font) => (
                <tr key={font.name} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">{font.name}</td>
                  <td className="px-4 py-3 text-slate-600">{font.style}</td>
                  <td className="px-4 py-3 text-slate-600">{font.bestFor}</td>
                  <td className="px-4 py-3 font-mono-num text-xs text-teal-700 font-medium">
                    {font.license}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Pre-Listing Compliance Check */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-slate-900">
            03. เช็กความพร้อมก่อนกดปุ่มวางขายจริง (Pre-Listing Safety Check)
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            ติ๊กตรวจสอบทุกครั้งก่อนอัปโหลดไฟล์สินค้าขึ้น Etsy หรือ TPT
          </p>
        </div>

        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {SAFETY_CHECKS.map((item) => {
            const isChecked = !!checkedItems[item.id];
            return (
              <label
                key={item.id}
                className="flex cursor-pointer items-start gap-3.5 p-4 hover:bg-slate-50/70"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleCheck(item.id)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700"
                />
                <span className={`text-sm ${isChecked ? 'text-slate-900 font-medium' : 'text-slate-700'}`}>
                  {item.text}
                </span>
              </label>
            );
          })}
        </div>

        {allChecked && (
          <div className="flex items-center gap-2.5 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm font-medium text-teal-900">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-700" />
            <span>ยอดเยี่ยม! ไฟล์สินค้าของคุณผ่านเกณฑ์ความปลอดภัยเบื้องต้นของทั้ง Etsy และ TPT แล้ว พร้อมอัปโหลดวางขายได้เลย</span>
          </div>
        )}
      </section>
    </div>
  );
}
