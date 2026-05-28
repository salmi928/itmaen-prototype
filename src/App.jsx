import { useState, useEffect } from 'react';
import {
  LayoutDashboard, FileText, AlertTriangle, Grid3x3, BarChart3,
  Bell, Search, Plus, ChevronLeft, Shield, Award, Clock,
  CheckCircle2, AlertCircle, Activity, Eye,
  HardHat, ClipboardCheck, Leaf, Heart, Scale, Package,
  X, Save, MapPin, Calendar, User
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';

// ============ BRAND CONSTANTS ============
const C = {
  navy:    '#0F2042',
  navyDk:  '#08213D',
  navy2:   '#1A3055',
  amber:   '#D89B3F',
  amberLt: '#E8B765',
  amberBg: '#FBE8CC',
  sage:    '#5B8E7D',
  sageLt:  '#A8C5BB',
  cream:   '#FAF7F2',
  paper:   '#FFFFFF',
  ink:     '#1F2937',
  muted:   '#6B7280',
  mutedLt: '#9CA3AF',
  rule:    '#E5E7EB',
  ruleLt:  '#F3F4F6',
  green:   '#10B981',
  greenBg: '#D1FAE5',
  red:     '#EF4444',
  redBg:   '#FEE2E2',
  amberAlert: '#F59E0B',
  amberAlertBg: '#FEF3C7',
};

const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';

// ============ MOCK DATA ============
const SEED_PERMITS = [
  { id: 'PTW-2026-047', type: 'hot_work', typeLabel: 'عمل ساخن', location: 'محطة المعالجة - منطقة 3', project: 'PDO يبال', contractor: 'الشركة المتقدمة للخدمات', requestedBy: 'احمد البلوشي', startDate: '2026-05-28', endDate: '2026-05-30', status: 'active', riskLevel: 'عالي', description: 'عمليات لحام لاصلاح خط الانابيب الرئيسي' },
  { id: 'PTW-2026-046', type: 'confined_space', typeLabel: 'حيز محصور', location: 'صهريج التخزين T-204', project: 'OQ صحار', contractor: 'مقاولات الخليج', requestedBy: 'سالم الكندي', startDate: '2026-05-28', endDate: '2026-05-28', status: 'active', riskLevel: 'عالي', description: 'تفتيش وتنظيف الصهريج الداخلي' },
  { id: 'PTW-2026-045', type: 'excavation', typeLabel: 'حفر وردم', location: 'شارع السيب - K12', project: 'بلدية مسقط', contractor: 'البناء المتين', requestedBy: 'يوسف المعمري', startDate: '2026-05-27', endDate: '2026-05-31', status: 'pending', riskLevel: 'متوسط', description: 'حفر لمد كابلات الالياف الضوئية' },
  { id: 'PTW-2026-044', type: 'heights', typeLabel: 'عمل على ارتفاع', location: 'مبنى الادارة - السطح', project: 'OQ صحار', contractor: 'مقاولات الخليج', requestedBy: 'خالد الزدجالي', startDate: '2026-05-26', endDate: '2026-05-26', status: 'active', riskLevel: 'متوسط', description: 'صيانة وحدات التبريد على السطح' },
  { id: 'PTW-2026-043', type: 'electrical', typeLabel: 'كهربائي', location: 'لوحة التوزيع الرئيسية', project: 'PDO يبال', contractor: 'الشركة المتقدمة للخدمات', requestedBy: 'احمد البلوشي', startDate: '2026-05-25', endDate: '2026-05-25', status: 'closed', riskLevel: 'عالي', description: 'استبدال قواطع الدوائر الكهربائية' },
  { id: 'PTW-2026-042', type: 'hot_work', typeLabel: 'عمل ساخن', location: 'ورشة الصيانة', project: 'Asyad صلالة', contractor: 'الخدمات المتكاملة', requestedBy: 'ناصر الحبسي', startDate: '2026-05-24', endDate: '2026-05-24', status: 'expired', riskLevel: 'متوسط', description: 'لحام قطع الغيار' },
];

const SEED_INCIDENTS = [
  { id: 'INC-2026-018', type: 'near_miss', typeLabel: 'حادث وشيك', severity: 'medium', severityLabel: 'متوسط', location: 'محطة الضخ - منطقة 2', reportedBy: 'محمد الراشدي', date: '2026-05-27', status: 'investigating', statusLabel: 'قيد التحقيق', description: 'سقوط اداة من ارتفاع 3 متر بدون اصابات' },
  { id: 'INC-2026-017', type: 'first_aid', typeLabel: 'اسعاف اولي', severity: 'low', severityLabel: 'منخفض', location: 'ورشة الصيانة', reportedBy: 'احمد البلوشي', date: '2026-05-26', status: 'closed', statusLabel: 'مغلق', description: 'جرح بسيط في الاصبع اثناء استخدام السكين' },
  { id: 'INC-2026-016', type: 'property_damage', typeLabel: 'ضرر ممتلكات', severity: 'medium', severityLabel: 'متوسط', location: 'موقف السيارات', reportedBy: 'فاطمة الحسني', date: '2026-05-25', status: 'closed', statusLabel: 'مغلق', description: 'احتكاك خفيف بين شاحنتين اثناء المناورة' },
  { id: 'INC-2026-015', type: 'near_miss', typeLabel: 'حادث وشيك', severity: 'high', severityLabel: 'عالي', location: 'منطقة التحميل', reportedBy: 'سالم الكندي', date: '2026-05-22', status: 'open', statusLabel: 'مفتوح', description: 'كاد رافعة شوكية ان تصطدم بعامل، تم ايقاف العمل' },
  { id: 'INC-2026-014', type: 'environmental', typeLabel: 'بيئي', severity: 'low', severityLabel: 'منخفض', location: 'منطقة التخزين', reportedBy: 'يوسف المعمري', date: '2026-05-20', status: 'closed', statusLabel: 'مغلق', description: 'تسرب زيت طفيف من حاوية - تم احتواؤه فورا' },
];

const COMPLIANCE_DATA = [
  { module: 'تصاريح العمل', score: 94, status: 'green', items: 47 },
  { module: 'ادارة الحوادث', score: 88, status: 'green', items: 18 },
  { module: 'معدات الوقاية', score: 76, status: 'amber', items: 142 },
  { module: 'تحليل المخاطر', score: 82, status: 'amber', items: 35 },
  { module: 'الامتثال البيئي', score: 91, status: 'green', items: 12 },
  { module: 'ادارة التدقيق', score: 68, status: 'red', items: 8 },
];

const TREND_DATA = [
  { month: 'يناير', incidents: 3, nearMiss: 8, permits: 35 },
  { month: 'فبراير', incidents: 2, nearMiss: 12, permits: 41 },
  { month: 'مارس', incidents: 4, nearMiss: 9, permits: 38 },
  { month: 'ابريل', incidents: 1, nearMiss: 14, permits: 44 },
  { month: 'مايو', incidents: 2, nearMiss: 11, permits: 47 },
];

const MODULES = [
  { category: 'الصحة والسلامة', color: C.red, icon: Heart, items: ['تصاريح العمل', 'ادارة الحوادث', 'الاصابات والمطالبات', 'المخاطر والاخطار', 'معدات الوقاية', 'تحليل سلامة الوظيفة', 'تنبيهات السلامة', 'اجتماعات السلامة', 'Take 5', 'فحوصات المخدرات'], activeCount: 8 },
  { category: 'البيئة والاستدامة', color: C.green, icon: Leaf, items: ['الامتثال البيئي', 'تقارير الاستدامة', 'تتبع الانبعاثات', 'ادارة النفايات', 'جودة الهواء والمياه', 'ادارة المواد الخطرة'], activeCount: 4 },
  { category: 'المخاطر والامتثال', color: C.navy, icon: Scale, items: ['ادارة المخاطر', 'ادارة التدقيق', 'الاجراءات التصحيحية', 'ادارة الوثائق', 'ادارة الشهادات', 'ادارة الالتزامات', 'ادارة التغيير', 'ادارة الاصول'], activeCount: 7 },
  { category: 'الجودة والموردون', color: C.sage, icon: ClipboardCheck, items: ['ادارة الجودة', 'ادارة الموردين', 'ادارة المقاولين', 'عدم المطابقة (NCR)', 'سلسلة المسؤولية', 'ادارة المخزون'], activeCount: 5 },
  { category: 'العمليات الميدانية', color: C.amber, icon: HardHat, items: ['قوائم التفتيش', 'ادارة الملاحظات', 'ادارة الاسطول', 'ادارة المشاريع', 'يومية الموقع', 'تعويضات العمال', 'العمل عن بعد'], activeCount: 6 },
  { category: 'وحدات مخصصة', color: '#7E22CE', icon: Package, items: ['Build Your Own', 'تكامل ERP', 'تخصيص سير العمل', 'قوالب تقارير مخصصة'], activeCount: 2 },
];

// ============ STORAGE HELPERS (localStorage) ============
function loadFromStorage(key, fallback) {
  try {
    const item = localStorage.getItem(key);
    if (item) return JSON.parse(item);
  } catch (e) {}
  return fallback;
}
function saveToStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch (e) { console.error('Storage error:', e); }
}

// ============ LOGO MARK ============
function LogoMark({ size = 40, lightMode = false }) {
  const lineColor = lightMode ? '#FFFFFF' : C.navy;
  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      <div className="absolute rounded-full" style={{
        backgroundColor: C.amber,
        width: size * 0.36, height: size * 0.36,
        top: size * 0.10, left: '50%', transform: 'translateX(-50%)'
      }} />
      <div className="absolute" style={{
        backgroundColor: lineColor,
        width: size * 0.78, height: size * 0.05,
        bottom: size * 0.30, left: size * 0.11
      }} />
      <div className="absolute" style={{
        backgroundColor: lineColor,
        width: size * 0.52, height: size * 0.04,
        bottom: size * 0.18, left: size * 0.24
      }} />
    </div>
  );
}

// ============ SIDEBAR ============
function Sidebar({ page, setPage }) {
  const items = [
    { id: 'dashboard', label: 'لوحة المعلومات', icon: LayoutDashboard },
    { id: 'permits',   label: 'تصاريح العمل',   icon: FileText },
    { id: 'incidents', label: 'ادارة الحوادث',  icon: AlertTriangle },
    { id: 'modules',   label: 'الوحدات',         icon: Grid3x3 },
    { id: 'reports',   label: 'التقارير',        icon: BarChart3 },
  ];
  return (
    <aside className="w-64 flex flex-col text-white" style={{ backgroundColor: C.navy }}>
      <div className="p-6 border-b" style={{ borderColor: C.navy2 }}>
        <div className="flex items-center gap-3 justify-end">
          <div className="text-right">
            <div className="font-bold text-xl">اطمئن</div>
            <div className="text-xs" style={{ color: C.amberLt, letterSpacing: '0.05em' }}>DESERT COAST</div>
          </div>
          <LogoMark size={42} lightMode />
        </div>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {items.map(item => {
          const Icon = item.icon;
          const active = page === item.id;
          return (
            <button key={item.id} onClick={() => setPage(item.id)}
              className="w-full flex items-center justify-end gap-3 px-4 py-3 rounded-lg transition-all"
              style={{
                backgroundColor: active ? 'rgba(216,155,63,0.15)' : 'transparent',
                color: active ? C.amberLt : '#CBD5E1'
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.backgroundColor = 'transparent'; }}>
              <span className="flex-1 text-right text-sm font-medium">{item.label}</span>
              <Icon size={18} />
              {active && <div className="w-1 h-6 rounded-full" style={{ backgroundColor: C.amber }} />}
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t" style={{ borderColor: C.navy2 }}>
        <div className="text-xs space-y-1.5" style={{ fontFamily: MONO, color: C.mutedLt }}>
          <div className="flex justify-between"><span>v.0.1</span><span>[ PROTOTYPE ]</span></div>
          <div className="flex justify-between items-center">
            <span style={{ color: C.green }}>● ACTIVE</span>
            <span>DEMO MODE</span>
          </div>
        </div>
        <div className="flex items-center gap-3 justify-end mt-3 pt-3 border-t" style={{ borderColor: C.navy2 }}>
          <div className="text-right">
            <div className="text-sm font-medium">مدير HSE</div>
            <div className="text-xs" style={{ color: C.mutedLt }}>الشركة المتقدمة</div>
          </div>
          <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm"
               style={{ backgroundColor: 'rgba(216,155,63,0.2)', color: C.amberLt }}>م</div>
        </div>
      </div>
    </aside>
  );
}

// ============ TOP BAR ============
function TopBar({ page }) {
  const titles = {
    dashboard: 'لوحة المعلومات', permits: 'تصاريح العمل',
    incidents: 'ادارة الحوادث', modules: 'الوحدات والوحدات المعيارية', reports: 'التقارير والتحليلات'
  };
  const subtitles = {
    dashboard: 'نظرة شاملة على اداء HSE', permits: 'ادارة تصاريح العمل عبر المواقع',
    incidents: 'تتبع الحوادث والتحقيقات', modules: 'الوحدات المتاحة والمفعلة', reports: 'تقارير الامتثال والاداء'
  };
  return (
    <header className="bg-white border-b px-8 py-5 flex items-center justify-between" style={{ borderColor: C.rule }}>
      <div className="flex items-center gap-6">
        <div style={{ fontFamily: MONO, fontSize: 11, color: C.muted, letterSpacing: '0.05em' }}>
          [ v.0.1 / PROTOTYPE ]
        </div>
        <div className="flex items-center gap-2 text-xs" style={{ fontFamily: MONO, color: C.green }}>
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: C.green }} />
          <span style={{ letterSpacing: '0.1em' }}>LIVE</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border" style={{ borderColor: C.rule }}>
          <Search size={14} style={{ color: C.muted }} />
          <input type="text" placeholder="بحث..." className="text-sm w-48 outline-none text-right bg-transparent" dir="rtl" />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative">
          <Bell size={20} style={{ color: C.muted }} />
          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-white text-xs flex items-center justify-center font-bold"
               style={{ backgroundColor: C.red }}>3</div>
        </div>
        <div className="text-right">
          <h1 className="text-xl font-bold" style={{ color: C.navy }}>{titles[page]}</h1>
          <p className="text-xs" style={{ color: C.muted }}>{subtitles[page]}</p>
        </div>
      </div>
    </header>
  );
}

// ============ CORNER BRACKETS ============
function CornerBrackets({ color = C.ink, opacity = 0.3 }) {
  const style = { position: 'absolute', backgroundColor: color, opacity };
  const len = 12, thick = 1.5;
  return (
    <>
      <div style={{ ...style, top: 6, right: 6, width: len, height: thick }} />
      <div style={{ ...style, top: 6, right: 6, width: thick, height: len }} />
      <div style={{ ...style, top: 6, left: 6, width: len, height: thick }} />
      <div style={{ ...style, top: 6, left: 6, width: thick, height: len }} />
      <div style={{ ...style, bottom: 6, right: 6, width: len, height: thick }} />
      <div style={{ ...style, bottom: 6, right: 6, width: thick, height: len }} />
      <div style={{ ...style, bottom: 6, left: 6, width: len, height: thick }} />
      <div style={{ ...style, bottom: 6, left: 6, width: thick, height: len }} />
    </>
  );
}

// ============ METRIC TILE ============
function MetricTile({ index, label, value, sub, color, statusColor, Icon, trend }) {
  return (
    <div className="bg-white rounded-xl border p-5 relative transition-all hover:shadow-md"
         style={{ borderColor: C.rule }}>
      <CornerBrackets color={C.ink} />
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span style={{ fontFamily: MONO, fontSize: 10, color: C.muted, letterSpacing: '0.05em' }}>
            [ {index} ]
          </span>
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: statusColor }} />
        </div>
        <div className="w-9 h-9 rounded-lg flex items-center justify-center"
             style={{ backgroundColor: color + '15', color }}>
          <Icon size={18} />
        </div>
      </div>
      <div className="text-right">
        <div className="text-4xl font-bold mb-1" style={{ color: C.navy }}>{value}</div>
        <div className="text-sm font-bold" style={{ color: C.ink }}>{label}</div>
        <div className="text-xs mt-1" style={{ color: C.muted }}>{sub}</div>
      </div>
      {trend && (
        <div className="mt-3 pt-3 border-t flex items-center justify-between" style={{ borderColor: C.ruleLt }}>
          <span className="text-xs" style={{ color: C.muted }}>{trend.label}</span>
          <span className="text-xs font-bold" style={{ color: trend.up ? C.green : C.red }}>
            {trend.up ? '↑' : '↓'} {trend.value}
          </span>
        </div>
      )}
    </div>
  );
}

// ============ DASHBOARD PAGE ============
function DashboardPage({ permits, incidents }) {
  const activePermits = permits.filter(p => p.status === 'active').length;
  const openIncidents = incidents.filter(i => i.status !== 'closed').length;

  const metrics = [
    { index: '01', label: 'تصاريح نشطة', value: activePermits, sub: 'قيد التنفيذ', color: C.amber, statusColor: C.green, Icon: FileText, trend: { label: 'مقارنة الاسبوع الماضي', up: true, value: '12٪' } },
    { index: '02', label: 'حوادث مفتوحة', value: openIncidents, sub: 'تحتاج متابعة', color: C.red, statusColor: C.amberAlert, Icon: AlertTriangle, trend: { label: 'مقارنة الشهر الماضي', up: false, value: '8٪' } },
    { index: '03', label: 'نسبة الامتثال', value: '87٪', sub: 'متوسط الوحدات', color: C.green, statusColor: C.green, Icon: Shield, trend: { label: 'تحسن مستمر', up: true, value: '3٪' } },
    { index: '04', label: 'يوم بدون حادث', value: '42', sub: 'سجل ايجابي', color: C.sage, statusColor: C.green, Icon: Award, trend: { label: 'الهدف 90 يوم', up: true, value: '47٪' } },
  ];

  const recentActivity = [
    { time: 'الان', text: 'تصريح PTW-2026-047 تم اعتماده', user: 'سالم الكندي', type: 'success' },
    { time: 'منذ 12 دقيقة', text: 'حادث وشيك مُسجل في محطة الضخ', user: 'محمد الراشدي', type: 'warning' },
    { time: 'منذ ساعة', text: 'انتهاء صلاحية شهادة معدات قريبا', user: 'النظام', type: 'alert' },
    { time: 'منذ 3 ساعات', text: 'تم اغلاق تصريح PTW-2026-043', user: 'احمد البلوشي', type: 'info' },
    { time: 'منذ 5 ساعات', text: 'اجتماع سلامة اسبوعي - 24 مشارك', user: 'يوسف المعمري', type: 'info' },
  ];

  return (
    <div className="p-8 space-y-6" style={{ backgroundColor: C.cream }}>
      <div className="grid grid-cols-4 gap-4">
        {metrics.map((m, i) => <MetricTile key={i} {...m} />)}
      </div>

      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 bg-white rounded-xl border p-6 relative" style={{ borderColor: C.rule }}>
          <CornerBrackets opacity={0.2} />
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2" style={{ fontFamily: MONO, fontSize: 10, color: C.muted }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: C.green }} />
              <span>[ ANALYTICS · LIVE ]</span>
            </div>
            <div className="text-right">
              <h3 className="font-bold text-lg" style={{ color: C.navy }}>اتجاهات الحوادث والتصاريح</h3>
              <p className="text-xs" style={{ color: C.muted }}>آخر 5 اشهر</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={TREND_DATA}>
              <defs>
                <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.red} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={C.red} stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="nmGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.amber} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={C.amber} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid stroke={C.ruleLt} vertical={false} />
              <XAxis dataKey="month" stroke={C.muted} fontSize={11} reversed />
              <YAxis stroke={C.muted} fontSize={11} orientation="right" />
              <Tooltip contentStyle={{ backgroundColor: C.paper, border: `1px solid ${C.rule}`, borderRadius: 8, textAlign: 'right' }} />
              <Area type="monotone" dataKey="nearMiss" stroke={C.amber} fill="url(#nmGrad)" strokeWidth={2} name="ملاحظات وشيكة" />
              <Area type="monotone" dataKey="incidents" stroke={C.red} fill="url(#incGrad)" strokeWidth={2} name="حوادث" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border p-6 relative" style={{ borderColor: C.rule }}>
          <CornerBrackets opacity={0.2} />
          <div className="flex items-center justify-between mb-5">
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted }}>[ STATUS ]</div>
            <h3 className="font-bold text-lg" style={{ color: C.navy }}>الامتثال حسب الوحدة</h3>
          </div>
          <div className="space-y-3">
            {COMPLIANCE_DATA.map((c, i) => {
              const color = c.status === 'green' ? C.green : c.status === 'amber' ? C.amberAlert : C.red;
              return (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold" style={{ color }}>{c.score}٪</span>
                    <span className="text-sm font-medium" style={{ color: C.ink }}>{c.module}</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: C.ruleLt }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${c.score}%`, backgroundColor: color }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border p-6 relative" style={{ borderColor: C.rule }}>
        <CornerBrackets opacity={0.2} />
        <div className="flex items-center justify-between mb-5">
          <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted }}>[ FEED · LIVE ]</div>
          <h3 className="font-bold text-lg" style={{ color: C.navy }}>النشاط الحديث</h3>
        </div>
        <div className="space-y-3">
          {recentActivity.map((a, i) => {
            const dotColor = a.type === 'success' ? C.green : a.type === 'warning' ? C.amberAlert : a.type === 'alert' ? C.red : C.muted;
            return (
              <div key={i} className="flex items-center gap-4 py-2 border-b last:border-0" style={{ borderColor: C.ruleLt }}>
                <div className="text-xs flex-shrink-0 w-32 text-left" style={{ color: C.muted, fontFamily: MONO }}>{a.time}</div>
                <div className="flex-1 text-right">
                  <div className="text-sm" style={{ color: C.ink }}>{a.text}</div>
                  <div className="text-xs mt-0.5" style={{ color: C.muted }}>{a.user}</div>
                </div>
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: dotColor }} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============ PERMITS PAGE ============
function PermitsPage({ permits, addPermit }) {
  const [filter, setFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);

  const counts = {
    all: permits.length,
    active: permits.filter(p => p.status === 'active').length,
    pending: permits.filter(p => p.status === 'pending').length,
    expired: permits.filter(p => p.status === 'expired').length,
    closed: permits.filter(p => p.status === 'closed').length,
  };

  const filtered = filter === 'all' ? permits : permits.filter(p => p.status === filter);

  const statusConfig = {
    active:  { label: 'نشط',    color: C.green,      bg: C.greenBg },
    pending: { label: 'منتظر',  color: C.amberAlert, bg: C.amberAlertBg },
    expired: { label: 'منتهي',  color: C.red,        bg: C.redBg },
    closed:  { label: 'مغلق',   color: C.muted,      bg: C.ruleLt },
  };

  const filters = [
    { id: 'all', label: 'الكل' },
    { id: 'active', label: 'نشطة' },
    { id: 'pending', label: 'منتظرة' },
    { id: 'expired', label: 'منتهية' },
    { id: 'closed', label: 'مغلقة' },
  ];

  return (
    <div className="p-8 space-y-5" style={{ backgroundColor: C.cream }}>
      <div className="flex items-center justify-between">
        <button onClick={() => setShowModal(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-white text-sm font-bold transition-all hover:opacity-90"
                style={{ backgroundColor: C.navy }}>
          <Plus size={16} />
          <span>اصدار تصريح جديد</span>
        </button>
        <div className="flex items-center gap-2 flex-wrap" dir="rtl">
          {filters.map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)}
                    className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
                    style={{
                      backgroundColor: filter === f.id ? C.navy : C.paper,
                      color: filter === f.id ? C.paper : C.muted,
                      border: `1px solid ${filter === f.id ? C.navy : C.rule}`
                    }}>
              {f.label} ({counts[f.id]})
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden" style={{ borderColor: C.rule }}>
        <div className="grid grid-cols-12 gap-3 px-6 py-3 text-xs font-bold border-b"
             style={{ backgroundColor: C.ruleLt, color: C.muted, borderColor: C.rule, fontFamily: MONO, letterSpacing: '0.05em' }}>
          <div className="col-span-2 text-right">رقم التصريح</div>
          <div className="col-span-2 text-right">النوع</div>
          <div className="col-span-3 text-right">الموقع</div>
          <div className="col-span-2 text-right">المقاول</div>
          <div className="col-span-1 text-right">المخاطر</div>
          <div className="col-span-1 text-center">الحالة</div>
          <div className="col-span-1 text-left"></div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center" style={{ color: C.muted }}>
            <FileText size={40} className="mx-auto mb-3 opacity-30" />
            <p className="text-sm">لا توجد تصاريح تطابق الفلتر</p>
          </div>
        ) : (
          filtered.map(p => {
            const sc = statusConfig[p.status];
            const riskColor = p.riskLevel === 'عالي' ? C.red : p.riskLevel === 'متوسط' ? C.amberAlert : C.green;
            return (
              <div key={p.id} className="grid grid-cols-12 gap-3 px-6 py-4 border-b last:border-0 hover:bg-stone-50 transition-colors"
                   style={{ borderColor: C.ruleLt }}>
                <div className="col-span-2 text-right">
                  <div className="font-bold text-sm" style={{ color: C.navy, fontFamily: MONO }}>{p.id}</div>
                  <div className="text-xs mt-0.5" style={{ color: C.muted }}>{p.startDate}</div>
                </div>
                <div className="col-span-2 text-right text-sm font-medium" style={{ color: C.ink }}>{p.typeLabel}</div>
                <div className="col-span-3 text-right">
                  <div className="text-sm" style={{ color: C.ink }}>{p.location}</div>
                  <div className="text-xs mt-0.5" style={{ color: C.muted }}>{p.project}</div>
                </div>
                <div className="col-span-2 text-right text-sm" style={{ color: C.ink }}>{p.contractor}</div>
                <div className="col-span-1 text-right">
                  <span className="text-xs font-bold px-2 py-1 rounded"
                        style={{ color: riskColor, backgroundColor: riskColor + '15' }}>
                    {p.riskLevel}
                  </span>
                </div>
                <div className="col-span-1 flex items-center justify-center">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                        style={{ color: sc.color, backgroundColor: sc.bg }}>
                    {sc.label}
                  </span>
                </div>
                <div className="col-span-1 flex items-center justify-start">
                  <button className="p-1.5 rounded hover:bg-stone-100 transition-colors">
                    <Eye size={16} style={{ color: C.muted }} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {showModal && <NewPermitModal onClose={() => setShowModal(false)} onSave={(data) => { addPermit(data); setShowModal(false); }} />}
    </div>
  );
}

// ============ NEW PERMIT MODAL ============
function NewPermitModal({ onClose, onSave }) {
  const [type, setType] = useState('hot_work');
  const [location, setLocation] = useState('');
  const [project, setProject] = useState('');
  const [contractor, setContractor] = useState('');
  const [startDate, setStartDate] = useState('2026-05-29');
  const [endDate, setEndDate] = useState('2026-05-30');
  const [riskLevel, setRiskLevel] = useState('متوسط');
  const [description, setDescription] = useState('');

  const types = [
    { id: 'hot_work', label: 'عمل ساخن' },
    { id: 'confined_space', label: 'حيز محصور' },
    { id: 'heights', label: 'عمل على ارتفاع' },
    { id: 'excavation', label: 'حفر وردم' },
    { id: 'electrical', label: 'كهربائي' },
  ];

  const handleSave = () => {
    if (!location.trim() || !contractor.trim()) return;
    const typeLabel = types.find(t => t.id === type).label;
    const newId = 'PTW-2026-' + String(Math.floor(Math.random() * 900) + 100).padStart(3, '0');
    onSave({
      id: newId, type, typeLabel, location, project: project || 'غير محدد',
      contractor, requestedBy: 'مدير HSE', startDate, endDate,
      status: 'pending', riskLevel, description
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6"
         style={{ backgroundColor: 'rgba(15,32,66,0.5)' }} onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden"
           onClick={e => e.stopPropagation()}>
        <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: C.rule, backgroundColor: C.navy }}>
          <button onClick={onClose} className="text-white opacity-70 hover:opacity-100">
            <X size={20} />
          </button>
          <div className="text-right">
            <div className="text-xs" style={{ fontFamily: MONO, color: C.amberLt, letterSpacing: '0.05em' }}>[ NEW PERMIT ]</div>
            <h2 className="text-lg font-bold text-white">اصدار تصريح عمل جديد</h2>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="نوع التصريح">
              <select value={type} onChange={e => setType(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border text-sm text-right outline-none"
                      style={{ borderColor: C.rule, color: C.ink }} dir="rtl">
                {types.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
              </select>
            </Field>
            <Field label="مستوى المخاطر">
              <select value={riskLevel} onChange={e => setRiskLevel(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border text-sm text-right outline-none"
                      style={{ borderColor: C.rule, color: C.ink }} dir="rtl">
                <option>منخفض</option><option>متوسط</option><option>عالي</option>
              </select>
            </Field>
          </div>

          <Field label="الموقع">
            <input value={location} onChange={e => setLocation(e.target.value)}
                   placeholder="مثال: محطة المعالجة - منطقة 3"
                   className="w-full px-3 py-2 rounded-lg border text-sm text-right outline-none"
                   style={{ borderColor: C.rule, color: C.ink }} dir="rtl" />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="المشروع">
              <input value={project} onChange={e => setProject(e.target.value)}
                     placeholder="مثال: PDO يبال"
                     className="w-full px-3 py-2 rounded-lg border text-sm text-right outline-none"
                     style={{ borderColor: C.rule, color: C.ink }} dir="rtl" />
            </Field>
            <Field label="المقاول">
              <input value={contractor} onChange={e => setContractor(e.target.value)}
                     placeholder="اسم الشركة"
                     className="w-full px-3 py-2 rounded-lg border text-sm text-right outline-none"
                     style={{ borderColor: C.rule, color: C.ink }} dir="rtl" />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="تاريخ البدء">
              <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)}
                     className="w-full px-3 py-2 rounded-lg border text-sm outline-none"
                     style={{ borderColor: C.rule, color: C.ink }} />
            </Field>
            <Field label="تاريخ الانتهاء">
              <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)}
                     className="w-full px-3 py-2 rounded-lg border text-sm outline-none"
                     style={{ borderColor: C.rule, color: C.ink }} />
            </Field>
          </div>

          <Field label="وصف العمل">
            <textarea value={description} onChange={e => setDescription(e.target.value)}
                      placeholder="وصف مختصر للعمل المطلوب..." rows={3}
                      className="w-full px-3 py-2 rounded-lg border text-sm text-right outline-none resize-none"
                      style={{ borderColor: C.rule, color: C.ink }} dir="rtl" />
          </Field>
        </div>

        <div className="px-6 py-4 border-t flex items-center justify-between"
             style={{ borderColor: C.rule, backgroundColor: C.cream }}>
          <button onClick={handleSave}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-white text-sm font-bold transition-all hover:opacity-90"
                  style={{ backgroundColor: C.navy }}>
            <Save size={16} />
            <span>حفظ التصريح</span>
          </button>
          <button onClick={onClose}
                  className="px-4 py-2.5 rounded-lg text-sm font-medium transition-all"
                  style={{ color: C.muted, border: `1px solid ${C.rule}` }}>
            الغاء
          </button>
        </div>
      </div>
    </div>
  );
}
function Field({ label, children }) {
  return (
    <div className="text-right">
      <label className="block text-xs font-bold mb-1.5" style={{ color: C.ink }}>{label}</label>
      {children}
    </div>
  );
}

// ============ INCIDENTS PAGE ============
function IncidentsPage({ incidents }) {
  const [filter, setFilter] = useState('all');

  const severityConfig = {
    low:    { label: 'منخفض',  color: C.green,      bg: C.greenBg },
    medium: { label: 'متوسط',  color: C.amberAlert, bg: C.amberAlertBg },
    high:   { label: 'عالي',   color: C.red,        bg: C.redBg },
  };
  const statusConfig = {
    open:          { label: 'مفتوح',         color: C.red },
    investigating: { label: 'قيد التحقيق',   color: C.amberAlert },
    closed:        { label: 'مغلق',          color: C.muted },
  };

  const counts = {
    all: incidents.length,
    open: incidents.filter(i => i.status === 'open').length,
    investigating: incidents.filter(i => i.status === 'investigating').length,
    closed: incidents.filter(i => i.status === 'closed').length,
  };

  const filtered = filter === 'all' ? incidents : incidents.filter(i => i.status === filter);

  const filters = [
    { id: 'all', label: 'الكل' },
    { id: 'open', label: 'مفتوحة' },
    { id: 'investigating', label: 'تحقيق' },
    { id: 'closed', label: 'مغلقة' },
  ];

  const severityDist = [
    { name: 'منخفض', value: incidents.filter(i => i.severity === 'low').length, color: C.green },
    { name: 'متوسط', value: incidents.filter(i => i.severity === 'medium').length, color: C.amberAlert },
    { name: 'عالي', value: incidents.filter(i => i.severity === 'high').length, color: C.red },
  ];

  return (
    <div className="p-8 space-y-5" style={{ backgroundColor: C.cream }}>
      <div className="grid grid-cols-4 gap-4">
        <MetricTile index="01" label="اجمالي الحوادث" value={incidents.length} sub="الشهر الحالي" color={C.navy} statusColor={C.green} Icon={Activity} />
        <MetricTile index="02" label="حوادث مفتوحة" value={counts.open} sub="تحتاج اجراء فوري" color={C.red} statusColor={C.red} Icon={AlertCircle} />
        <MetricTile index="03" label="قيد التحقيق" value={counts.investigating} sub="جاري المراجعة" color={C.amberAlert} statusColor={C.amberAlert} Icon={Clock} />
        <MetricTile index="04" label="مغلقة" value={counts.closed} sub="تم اتخاذ الاجراءات" color={C.green} statusColor={C.green} Icon={CheckCircle2} />
      </div>

      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 bg-white rounded-xl border overflow-hidden" style={{ borderColor: C.rule }}>
          <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: C.rule }}>
            <div className="flex items-center gap-2" dir="rtl">
              {filters.map(f => (
                <button key={f.id} onClick={() => setFilter(f.id)}
                        className="px-3 py-1 rounded-md text-sm font-medium transition-all"
                        style={{
                          backgroundColor: filter === f.id ? C.navy : 'transparent',
                          color: filter === f.id ? C.paper : C.muted
                        }}>
                  {f.label} ({counts[f.id]})
                </button>
              ))}
            </div>
            <h3 className="font-bold" style={{ color: C.navy }}>قائمة الحوادث</h3>
          </div>
          <div className="divide-y" style={{ borderColor: C.ruleLt }}>
            {filtered.map(inc => {
              const sev = severityConfig[inc.severity];
              const stat = statusConfig[inc.status];
              return (
                <div key={inc.id} className="px-6 py-4 hover:bg-stone-50 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <button className="p-1.5 rounded hover:bg-stone-200">
                        <ChevronLeft size={16} style={{ color: C.muted }} />
                      </button>
                      <span className="text-xs font-bold px-2 py-1 rounded-full"
                            style={{ color: stat.color, backgroundColor: stat.color + '15' }}>
                        {stat.label}
                      </span>
                    </div>
                    <div className="flex-1 text-right">
                      <div className="flex items-center justify-end gap-2 mb-1">
                        <span className="text-xs font-bold" style={{ color: sev.color, backgroundColor: sev.bg, padding: '2px 8px', borderRadius: 4 }}>
                          {sev.label}
                        </span>
                        <span className="text-sm font-bold" style={{ color: C.navy }}>{inc.typeLabel}</span>
                        <span className="text-xs" style={{ fontFamily: MONO, color: C.muted }}>{inc.id}</span>
                      </div>
                      <p className="text-sm mb-1.5" style={{ color: C.ink }}>{inc.description}</p>
                      <div className="flex items-center justify-end gap-4 text-xs" style={{ color: C.muted }}>
                        <span className="flex items-center gap-1"><Calendar size={12} />{inc.date}</span>
                        <span className="flex items-center gap-1"><MapPin size={12} />{inc.location}</span>
                        <span className="flex items-center gap-1"><User size={12} />{inc.reportedBy}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl border p-6 relative" style={{ borderColor: C.rule }}>
          <CornerBrackets opacity={0.2} />
          <div className="flex items-center justify-between mb-4">
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted }}>[ DISTRIBUTION ]</div>
            <h3 className="font-bold" style={{ color: C.navy }}>توزيع الشدة</h3>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={severityDist} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                {severityDist.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {severityDist.map((s, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <span className="font-bold" style={{ color: s.color }}>{s.value}</span>
                <div className="flex items-center gap-2">
                  <span style={{ color: C.ink }}>{s.name}</span>
                  <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: s.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============ MODULES PAGE ============
function ModulesPage() {
  return (
    <div className="p-8 space-y-5" style={{ backgroundColor: C.cream }}>
      <div className="bg-white rounded-xl border p-6 relative" style={{ borderColor: C.rule }}>
        <CornerBrackets opacity={0.2} />
        <div className="grid grid-cols-3 gap-6 text-right">
          <div>
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted, marginBottom: 4 }}>[ TOTAL ]</div>
            <div className="text-3xl font-bold" style={{ color: C.navy }}>{MODULES.reduce((s, m) => s + m.items.length, 0)}</div>
            <div className="text-sm" style={{ color: C.muted }}>وحدة متاحة في المنصة</div>
          </div>
          <div>
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted, marginBottom: 4 }}>[ ACTIVE ]</div>
            <div className="text-3xl font-bold" style={{ color: C.green }}>{MODULES.reduce((s, m) => s + m.activeCount, 0)}</div>
            <div className="text-sm" style={{ color: C.muted }}>وحدة مفعلة لمنشاتك</div>
          </div>
          <div>
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted, marginBottom: 4 }}>[ CATEGORIES ]</div>
            <div className="text-3xl font-bold" style={{ color: C.amber }}>{MODULES.length}</div>
            <div className="text-sm" style={{ color: C.muted }}>فئات وظيفية</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {MODULES.map((cat, i) => {
          const Icon = cat.icon;
          const activeRatio = (cat.activeCount / cat.items.length) * 100;
          return (
            <div key={i} className="bg-white rounded-xl border overflow-hidden relative transition-all hover:shadow-md"
                 style={{ borderColor: C.rule }}>
              <CornerBrackets opacity={0.15} />
              <div className="px-5 py-4 flex items-center justify-between" style={{ backgroundColor: cat.color }}>
                <div className="text-white text-xs font-bold" style={{ fontFamily: MONO }}>
                  {cat.activeCount} / {cat.items.length}
                </div>
                <div className="flex items-center gap-2">
                  <h3 className="text-white font-bold">{cat.category}</h3>
                  <Icon size={20} className="text-white" />
                </div>
              </div>
              <div className="px-5 py-4 space-y-2">
                {cat.items.slice(0, 6).map((item, j) => {
                  const isActive = j < cat.activeCount;
                  return (
                    <div key={j} className="flex items-center justify-between text-sm py-1">
                      {isActive
                        ? <CheckCircle2 size={14} style={{ color: C.green }} />
                        : <div className="w-3.5 h-3.5 rounded-full border-2" style={{ borderColor: C.ruleLt }} />}
                      <span style={{ color: isActive ? C.ink : C.muted, fontWeight: isActive ? 500 : 400 }}>
                        {item}
                      </span>
                    </div>
                  );
                })}
                {cat.items.length > 6 && (
                  <div className="text-xs pt-1 text-right" style={{ color: C.muted }}>
                    + {cat.items.length - 6} وحدة اضافية
                  </div>
                )}
              </div>
              <div className="px-5 py-3 border-t flex items-center justify-between" style={{ borderColor: C.ruleLt }}>
                <button className="text-xs font-bold" style={{ color: cat.color }}>تفاصيل ←</button>
                <div className="flex items-center gap-2 text-xs" style={{ color: C.muted }}>
                  <span>{activeRatio.toFixed(0)}٪ مفعل</span>
                  <div className="w-16 h-1 rounded-full overflow-hidden" style={{ backgroundColor: C.ruleLt }}>
                    <div className="h-full" style={{ width: `${activeRatio}%`, backgroundColor: cat.color }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============ REPORTS PAGE ============
function ReportsPage() {
  return (
    <div className="p-8" style={{ backgroundColor: C.cream }}>
      <div className="bg-white rounded-xl border p-12 text-center relative" style={{ borderColor: C.rule }}>
        <CornerBrackets opacity={0.2} />
        <BarChart3 size={48} className="mx-auto mb-4" style={{ color: C.amber }} />
        <div style={{ fontFamily: MONO, fontSize: 11, color: C.muted, letterSpacing: '0.1em', marginBottom: 8 }}>
          [ MODULE · COMING SOON ]
        </div>
        <h2 className="text-2xl font-bold mb-2" style={{ color: C.navy }}>التقارير والتحليلات</h2>
        <p className="text-sm max-w-md mx-auto" style={{ color: C.muted }}>
          سيتم اطلاق وحدة التقارير المتقدمة قريبا - تقارير الامتثال، تحليل الاتجاهات،
          مقارنات قطاعية، وتقارير مخصصة لكل مشغل.
        </p>
      </div>
    </div>
  );
}

// ============ MAIN APP ============
export default function App() {
  const [page, setPage] = useState('dashboard');
  const [permits, setPermits] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let p = loadFromStorage('itmaen_permits', null);
    let i = loadFromStorage('itmaen_incidents', null);

    if (!p) {
      p = SEED_PERMITS;
      saveToStorage('itmaen_permits', p);
    }
    if (!i) {
      i = SEED_INCIDENTS;
      saveToStorage('itmaen_incidents', i);
    }

    setPermits(p);
    setIncidents(i);
    setLoading(false);
  }, []);

  const addPermit = (data) => {
    const newPermits = [data, ...permits];
    setPermits(newPermits);
    saveToStorage('itmaen_permits', newPermits);
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center" style={{ backgroundColor: C.cream }}>
        <div className="text-center">
          <LogoMark size={60} />
          <div className="mt-4 text-sm" style={{ color: C.muted, fontFamily: MONO }}>تحميل ...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-row-reverse h-screen overflow-hidden" dir="rtl">
      <Sidebar page={page} setPage={setPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar page={page} />
        <div className="flex-1 overflow-y-auto">
          {page === 'dashboard' && <DashboardPage permits={permits} incidents={incidents} />}
          {page === 'permits'   && <PermitsPage permits={permits} addPermit={addPermit} />}
          {page === 'incidents' && <IncidentsPage incidents={incidents} />}
          {page === 'modules'   && <ModulesPage />}
          {page === 'reports'   && <ReportsPage />}
        </div>
      </div>
    </div>
  );
}
