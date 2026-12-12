import { useState } from 'react';
import {
  BookOpen,
  Calculator,
  FileSpreadsheet,
  Menu,
  Palette,
  ShieldCheck,
  X,
} from 'lucide-react';
import RoadmapIdeasView from './components/RoadmapIdeasView';
import ProductStudioView from './components/ProductStudioView';
import ClipartBrowserView from './components/ClipartBrowserView';
import ProfitCalculatorView from './components/ProfitCalculatorView';
import RulesComplianceView from './components/RulesComplianceView';
import type { StudioTemplateId } from './data/playbookData';
import { CLIPART_LIBRARY } from './data/clipartLibrary';

type WorkspaceTab = 'studio' | 'clipart' | 'ideas' | 'calculator' | 'rules';

const NAV_ITEMS: { id: WorkspaceTab; label: string; icon: typeof BookOpen }[] = [
  { id: 'studio', label: 'สตูดิโอทำใบงาน PDF', icon: FileSpreadsheet },
  { id: 'clipart', label: 'คลังการ์ตูนปลอดลิขสิทธิ์', icon: Palette },
  { id: 'ideas', label: 'ไอเดีย & แผนจับมือทำ', icon: BookOpen },
  { id: 'calculator', label: 'คำนวณเป้า 5,000 บาท', icon: Calculator },
  { id: 'rules', label: 'กฎ TPT / Etsy & ลิขสิทธิ์', icon: ShieldCheck },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('studio');
  const [studioTemplate, setStudioTemplate] = useState<StudioTemplateId>('finemotor');
  const [incomingClipartId, setIncomingClipartId] = useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleOpenStudioTemplate = (template: StudioTemplateId) => {
    setStudioTemplate(template);
    setActiveTab('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUseClipartInWorksheet = (clipartId: string) => {
    setIncomingClipartId(clipartId);
    setStudioTemplate('finemotor');
    setActiveTab('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTab = (tab: WorkspaceTab) => {
    setActiveTab(tab);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentTabLabel = NAV_ITEMS.find((n) => n.id === activeTab)?.label ?? '';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Header (Hidden when printing PDF) */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single text element wordmark + mobile toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="เปิดเมนูนำทาง"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
            >
              {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab('studio')}
              className="font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
            >
              Digital Craft Studio
            </button>
          </div>

          {/* Zone 2: Clean single-line text nav links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === item.id
                    ? 'text-teal-700 underline underline-offset-8 decoration-2'
                    : 'hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => handleSelectTab('clipart')}
              className="rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0"
            >
              ดูคลังการ์ตูนฟรี {CLIPART_LIBRARY.length} ตัว
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileNavOpen && (
          <nav className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectTab(item.id)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      activeTab === item.id
                        ? 'bg-teal-50 text-teal-800'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Main Viewport */}
      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
          <div className="no-print mb-4 flex items-center justify-between text-xs text-slate-500">
            <div>
              <span>Digital Craft Studio</span>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="font-medium text-slate-800">{currentTabLabel}</span>
            </div>
            <span className="hidden sm:inline text-slate-500">
              ชุดใบงานพร้อมขาย TPT / Etsy · ส่งออก PDF มาตรฐาน US Letter &amp; A4
            </span>
          </div>

          {activeTab === 'studio' && (
            <ProductStudioView
              activeTemplate={studioTemplate}
              onChangeTemplate={setStudioTemplate}
              incomingClipartId={incomingClipartId}
              onClearIncomingClipart={() => setIncomingClipartId(null)}
            />
          )}

          {activeTab === 'clipart' && (
            <ClipartBrowserView onUseInWorksheet={handleUseClipartInWorksheet} />
          )}

          {activeTab === 'ideas' && (
            <RoadmapIdeasView
              onOpenStudioTemplate={handleOpenStudioTemplate}
              onNavigateCalculator={() => handleSelectTab('calculator')}
            />
          )}

          {activeTab === 'calculator' && <ProfitCalculatorView />}

          {activeTab === 'rules' && <RulesComplianceView />}
      </main>
    </div>
  );
}
