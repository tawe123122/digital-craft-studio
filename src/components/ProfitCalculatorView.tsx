import { useState } from 'react';
import { AlertTriangle, Calculator, CheckCircle2, Tag } from 'lucide-react';

type PricingTier = 'tpt-basic' | 'tpt-premium' | 'etsy';
type ProductComplexity = 'simple' | 'bundle' | 'color';

function calcEtsyNetUsd(priceUsd: number, includeOffsiteAds: boolean): number {
  const listingFee = 0.20;
  const transactionFee = priceUsd * 0.065;
  const paymentProcessing = priceUsd * 0.035 + 0.25;
  const currencyFee = priceUsd * 0.025;
  const offsiteAds = includeOffsiteAds ? priceUsd * 0.15 : 0;
  return Math.max(0, priceUsd - listingFee - transactionFee - paymentProcessing - currencyFee - offsiteAds);
}

function calcTptBasicNetUsd(priceUsd: number): number {
  return Math.max(0, priceUsd * 0.55 - 0.30);
}

function calcTptPremiumNetUsd(priceUsd: number): number {
  return Math.max(0, priceUsd * 0.80 - 0.15);
}

function roundToFriendlyUsd(raw: number): number {
  const clamped = Math.max(2.5, Math.min(12.0, raw));
  return Math.round(clamped * 2) / 2; // Steps of $0.50 (e.g., 3.50, 4.00, 4.50)
}

export default function ProfitCalculatorView() {
  const [targetThb, setTargetThb] = useState(5000);
  const [exchangeRate, setExchangeRate] = useState(34);
  const [priceUsd, setPriceUsd] = useState(4.5);
  const [includeOffsiteAds, setIncludeOffsiteAds] = useState(false);

  // Smart Pricing Advisor state
  const [advisorPages, setAdvisorPages] = useState(20);
  const [advisorComplexity, setAdvisorComplexity] = useState<ProductComplexity>('bundle');
  const [advisorPlatform, setAdvisorPlatform] = useState<PricingTier>('tpt-basic');

  const ratePerPage =
    advisorComplexity === 'simple' ? 0.18 : advisorComplexity === 'bundle' ? 0.22 : 0.26;
  const isStarterFree = advisorPages <= 4 && advisorPlatform !== 'etsy';
  const rawSuggested = advisorPages * ratePerPage;
  const recommendedUsd = isStarterFree ? 0 : roundToFriendlyUsd(rawSuggested);
  const minSafeUsd = advisorPlatform === 'tpt-basic' ? 3.0 : 2.5;
  const maxSweetSpotUsd = isStarterFree ? 0 : Math.min(12.0, recommendedUsd + 1.0);

  const recommendedNetUsd =
    recommendedUsd === 0
      ? 0
      : advisorPlatform === 'tpt-basic'
      ? calcTptBasicNetUsd(recommendedUsd)
      : advisorPlatform === 'tpt-premium'
      ? calcTptPremiumNetUsd(recommendedUsd)
      : calcEtsyNetUsd(recommendedUsd, includeOffsiteAds);

  const recommendedNetThb = recommendedNetUsd * exchangeRate;
  const recommendedOrders = recommendedNetThb > 0 ? Math.ceil(targetThb / recommendedNetThb) : 0;

  // Comparison cards state
  const etsyNetUsd = calcEtsyNetUsd(priceUsd, includeOffsiteAds);
  const tptBasicNetUsd = calcTptBasicNetUsd(priceUsd);
  const tptPremNetUsd = calcTptPremiumNetUsd(priceUsd);

  const etsyNetThb = etsyNetUsd * exchangeRate;
  const tptBasicNetThb = tptBasicNetUsd * exchangeRate;
  const tptPremNetThb = tptPremNetUsd * exchangeRate;

  const etsyOrdersNeeded = etsyNetThb > 0 ? Math.ceil(targetThb / etsyNetThb) : 0;
  const tptBasicOrdersNeeded = tptBasicNetThb > 0 ? Math.ceil(targetThb / tptBasicNetThb) : 0;
  const tptPremOrdersNeeded = tptPremNetThb > 0 ? Math.ceil(targetThb / tptPremNetThb) : 0;

  const samplePrices = [2.0, 3.5, 4.5, 6.0, 8.0];

  return (
    <div className="space-y-9">
      <section className="border-b border-slate-200 pb-6">
        <div className="flex items-center gap-2 text-xs font-medium text-teal-700">
          <Calculator className="h-4 w-4" />
          <span>ตั้งราคาให้คุ้มค่าธรรมเนียมและขายออกง่าย</span>
        </div>
        <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-900">
          เครื่องช่วยคิดราคาขายที่เหมาะสม &amp; คำนวณเป้ารายได้ 5,000 บาท/เดือน
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          ใส่จำนวนหน้าของชุดใบงานที่คุณทำ ระบบจะคำนวณช่วงราคาที่ตลาด TPT และ Etsy ยอมรับได้ง่ายที่สุด
          โดยไม่โดนค่าธรรมเนียมขั้นต่ำกินกำไรหมด
        </p>
      </section>

      {/* SECTION 1: SMART PRICING ADVISOR */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <Tag className="h-4 w-4 text-teal-700" />
            <h2 className="font-display text-base font-semibold text-slate-900">
              01. ตัวช่วยแนะนำราคาขาย: ชุดใบงานของฉันควรขายกี่ดอลลาร์?
            </h2>
          </div>
          <span className="text-xs text-slate-500">เกณฑ์ตลาด TPT: ประมาณ $0.18 – $0.25 ต่อหน้า</span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          {/* Left Inputs */}
          <div className="space-y-4 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                <span>จำนวนหน้าในชุดใบงานของคุณ (ไม่รวมหน้า TOU)</span>
                <span className="font-mono-num text-sm font-bold text-teal-700">{advisorPages} หน้า</span>
              </div>
              <input
                type="range"
                min={1}
                max={60}
                step={1}
                value={advisorPages}
                onChange={(e) => setAdvisorPages(Number(e.target.value))}
                className="mt-2 w-full accent-teal-700"
              />
              <div className="font-mono-num mt-1 flex justify-between text-[11px] text-slate-400">
                <span>1 หน้า</span>
                <span>15 หน้า</span>
                <span>30 หน้า</span>
                <span>60 หน้า</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-700">ประเภทชุดใบงาน</label>
                <select
                  value={advisorComplexity}
                  onChange={(e) => setAdvisorComplexity(e.target.value as ProductComplexity)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
                >
                  <option value="simple">ใบงานขาว-ดำพื้นฐาน (ลากเส้น / คณิตศาสตร์)</option>
                  <option value="bundle">ชุดรวมหลายทักษะ + หน้าปก + การ์ตูน (แนะนำ)</option>
                  <option value="color">ชุดภาพสี / บัตรคำ / เกมจับคู่ครบชุด</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">แพลตฟอร์มที่จะวางขาย</label>
                <select
                  value={advisorPlatform}
                  onChange={(e) => setAdvisorPlatform(e.target.value as PricingTier)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
                >
                  <option value="tpt-basic">TPT Basic (สมัครฟรี · ส่วนแบ่ง 55%)</option>
                  <option value="tpt-premium">TPT Premium (ส่วนแบ่ง 80%)</option>
                  <option value="etsy">Etsy Digital Download</option>
                </select>
              </div>
            </div>
          </div>

          {/* Right Recommendation Box */}
          <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-5 lg:col-span-5 space-y-3">
            {isStarterFree ? (
              <>
                <p className="text-xs font-semibold text-teal-800">คำแนะนำสำหรับชุด 1–4 หน้าบน TPT</p>
                <div className="font-mono-num text-2xl font-bold text-slate-900">แนะนำลงเป็น “ฟรี ($0)”</div>
                <p className="text-xs leading-relaxed text-slate-700">
                  จำนวน {advisorPages} หน้าเหมาะสำหรับใช้เป็น <strong>สินค้าฟรีชิ้นแรกตามกฎ TPT</strong> เพื่อดึงครูเข้าดูร้าน
                  หากต้องการตั้งราคาขายให้คุ้มค่าธรรมเนียม $0.30 แนะนำทำเพิ่มให้ครบ 12–20 หน้าขึ้นไปครับ
                </p>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-teal-900">ราคาแนะนำที่เหมาะสม</span>
                  <span className="font-mono-num text-xs text-teal-700">
                    ช่วงตลาด ${recommendedUsd.toFixed(2)} – ${maxSweetSpotUsd.toFixed(2)}
                  </span>
                </div>
                <div className="font-mono-num text-3xl font-bold text-slate-900">
                  ${recommendedUsd.toFixed(2)}{' '}
                  <span className="text-sm font-medium text-slate-600">
                    (ประมาณ {Math.round(recommendedUsd * exchangeRate)} บาท)
                  </span>
                </div>
                <div className="space-y-1 border-t border-teal-200/70 pt-2.5 text-xs text-slate-700">
                  <div className="flex justify-between">
                    <span>กำไรสุทธิเข้ากระเป๋าต่อชิ้น</span>
                    <span className="font-mono-num font-bold text-slate-900">
                      ${recommendedNetUsd.toFixed(2)} ({Math.round(recommendedNetThb)} บาท)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>ยอดขายที่ต้องทำเพื่อถึง {targetThb.toLocaleString()} บาท</span>
                    <span className="font-mono-num font-bold text-teal-800">
                      {recommendedOrders} ชิ้น/เดือน ({(recommendedOrders / 30).toFixed(1)} ชิ้น/วัน)
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPriceUsd(recommendedUsd)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-teal-700 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>นำราคา ${recommendedUsd.toFixed(2)} ไปเปรียบเทียบด้านล่าง</span>
                </button>
              </>
            )}
          </div>
        </div>

        {!isStarterFree && recommendedUsd < minSafeUsd && (
          <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" />
            <span>
              หมายเหตุ: บัญชี TPT Basic หักค่าธรรมเนียมคงที่ $0.30 ต่อออเดอร์ จึงไม่ควรตั้งราคาขายต่ำกว่า $3.00 (ควรรวมให้ได้ 15–20 หน้า)
            </span>
          </div>
        )}
      </section>

      {/* SECTION 2: MONTHLY TARGET SIMULATOR */}
      <section className="space-y-5">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900">
            02. จำลองเปรียบเทียบรายได้หลังหักค่าธรรมเนียมระหว่าง Etsy และ TPT
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 rounded-xl border border-slate-200 bg-white p-5 md:grid-cols-4">
          <div>
            <label className="block text-xs font-medium text-slate-700">เป้ารายได้สุทธิ (บาท/เดือน)</label>
            <input
              type="number"
              min={1000}
              step={500}
              value={targetThb}
              onChange={(e) => setTargetThb(Math.max(500, Number(e.target.value) || 5000))}
              className="font-mono-num mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700">
              ราคาตั้งขาย (USD): <span className="font-mono-num font-bold text-teal-700">${priceUsd.toFixed(2)}</span>
            </label>
            <input
              type="range"
              min={1.5}
              max={12}
              step={0.5}
              value={priceUsd}
              onChange={(e) => setPriceUsd(Number(e.target.value))}
              className="mt-3 w-full accent-teal-700"
            />
            <div className="font-mono-num mt-1 flex justify-between text-[11px] text-slate-400">
              <span>$1.50</span>
              <span>$6.00</span>
              <span>$12.00</span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700">อัตราแลกเปลี่ยน (บาท / 1 USD)</label>
            <input
              type="number"
              min={25}
              max={45}
              step={0.5}
              value={exchangeRate}
              onChange={(e) => setExchangeRate(Math.max(20, Number(e.target.value) || 34))}
              className="font-mono-num mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900"
            />
          </div>

          <div className="flex items-center">
            <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={includeOffsiteAds}
                onChange={(e) => setIncludeOffsiteAds(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700"
              />
              <span>
                <span className="font-semibold text-slate-900">จำลอง Etsy Offsite Ads (15%)</span>
                <span className="block text-slate-500 mt-0.5">
                  กรณีออเดอร์มาจากโฆษณาภายนอกของ Etsy
                </span>
              </span>
            </label>
          </div>
        </div>

        {priceUsd < 2.5 && (
          <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" />
            <span>
              ราคา ${priceUsd.toFixed(2)} ค่อนข้างต่ำสำหรับสินค้าดิจิทัล บน TPT Basic จะโดนค่าธรรมเนียม $0.30 + 45% กินสัดส่วนเยอะมาก แนะนำจัดชุดเพิ่มเป็น $3.50–$4.50 ครับ
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-medium text-slate-500">TPT Basic (ฟรี) · ได้ส่วนแบ่ง 55% หัก $0.30</div>
            <div className="font-mono-num mt-2 text-2xl font-bold text-slate-900">
              {tptBasicOrdersNeeded > 0 ? `${tptBasicOrdersNeeded} ออเดอร์/เดือน` : 'ไม่คุ้มทุน'}
            </div>
            <div className="font-mono-num mt-1 text-xs text-teal-700 font-medium">
              เฉลี่ย {(tptBasicOrdersNeeded / 30).toFixed(1)} ออเดอร์/วัน
            </div>
            <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>รับสุทธิต่อชิ้น (USD)</span>
                <span className="font-mono-num font-semibold text-slate-900">${tptBasicNetUsd.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>รับสุทธิต่อชิ้น (THB)</span>
                <span className="font-mono-num font-semibold text-slate-900">{Math.round(tptBasicNetThb)} บาท</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-medium text-slate-500">TPT Premium ($59.95/ปี) · ได้ 80% หัก $0.15</div>
            <div className="font-mono-num mt-2 text-2xl font-bold text-slate-900">
              {tptPremOrdersNeeded > 0 ? `${tptPremOrdersNeeded} ออเดอร์/เดือน` : 'ไม่คุ้มทุน'}
            </div>
            <div className="font-mono-num mt-1 text-xs text-teal-700 font-medium">
              เฉลี่ย {(tptPremOrdersNeeded / 30).toFixed(1)} ออเดอร์/วัน
            </div>
            <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>รับสุทธิต่อชิ้น (USD)</span>
                <span className="font-mono-num font-semibold text-slate-900">${tptPremNetUsd.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>รับสุทธิต่อชิ้น (THB)</span>
                <span className="font-mono-num font-semibold text-slate-900">{Math.round(tptPremNetThb)} บาท</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-medium text-slate-500">Etsy · หักค่าธรรมเนียม ~12.5% + $0.45</div>
            <div className="font-mono-num mt-2 text-2xl font-bold text-slate-900">
              {etsyOrdersNeeded > 0 ? `${etsyOrdersNeeded} ออเดอร์/เดือน` : 'ไม่คุ้มทุน'}
            </div>
            <div className="font-mono-num mt-1 text-xs text-teal-700 font-medium">
              เฉลี่ย {(etsyOrdersNeeded / 30).toFixed(1)} ออเดอร์/วัน
            </div>
            <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>รับสุทธิต่อชิ้น (USD)</span>
                <span className="font-mono-num font-semibold text-slate-900">${etsyNetUsd.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>รับสุทธิต่อชิ้น (THB)</span>
                <span className="font-mono-num font-semibold text-slate-900">{Math.round(etsyNetThb)} บาท</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: MATRIX */}
      <section className="space-y-3">
        <h2 className="font-display text-base font-semibold text-slate-900">
          03. ตารางเทียบจำนวนยอดขายที่ต้องทำเพื่อถึงเป้า {targetThb.toLocaleString()} บาท/เดือน
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                <th className="px-4 py-3">ราคาตั้งขาย</th>
                <th className="px-4 py-3 text-right">กำไร/ชิ้น (TPT Basic)</th>
                <th className="px-4 py-3 text-right">ยอดขาย/เดือน (TPT Basic)</th>
                <th className="px-4 py-3 text-right">กำไร/ชิ้น (Etsy)</th>
                <th className="px-4 py-3 text-right">ยอดขาย/เดือน (Etsy)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono-num">
              {samplePrices.map((p) => {
                const eNet = calcEtsyNetUsd(p, includeOffsiteAds) * exchangeRate;
                const tNet = calcTptBasicNetUsd(p) * exchangeRate;
                const eCount = eNet > 0 ? Math.ceil(targetThb / eNet) : 0;
                const tCount = tNet > 0 ? Math.ceil(targetThb / tNet) : 0;
                return (
                  <tr key={p} className={p === 4.5 ? 'bg-teal-50/50' : 'hover:bg-slate-50'}>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      ${p.toFixed(2)}{p === 4.5 ? ' (แนะนำสำหรับชุด 20 หน้า)' : ''}
                    </td>
                    <td className="px-4 py-3 text-right text-slate-700">{Math.round(tNet)} บาท</td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-900">{tCount} ชิ้น</td>
                    <td className="px-4 py-3 text-right text-slate-700">{Math.round(eNet)} บาท</td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-900">{eCount} ชิ้น</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
