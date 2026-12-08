import { useEffect, useMemo, useState } from 'react';
import { Plus, Trash2, Save, ExternalLink } from 'lucide-react';
import { useAuth } from '../lib/AuthContext.tsx';
import { servicesData } from '../data/servicesData.ts';
import { AR_LANDINGS, getPortfolio, landingPath, ServiceOverride } from '../lib/content.ts';
import { EMPTY_SITE_DATA } from '../lib/siteData.tsx';
import type { ServiceFAQ } from '../data/types.ts';

type Entry = { slug: string; label: string; kind: 'service' | 'landing'; publicPath: string };

const ENTRIES: Entry[] = [
  ...Object.values(servicesData).map(s => ({ slug: s.slug, label: s.titleAr, kind: 'service' as const, publicPath: `/ar/services/${s.slug}` })),
  ...AR_LANDINGS.map(l => ({ slug: l.slug, label: `${l.titleAr} (صفحة هبوط)`, kind: 'landing' as const, publicPath: landingPath(l.slug) })),
];

const wordCount = (s?: string) => (s || '').trim().split(/\s+/).filter(Boolean).length;

function Field({ label, value, onChange, dir, placeholder, area, hint }: {
  label: string; value?: string; onChange: (v: string) => void; dir: 'ltr' | 'rtl'; placeholder?: string; area?: boolean; hint?: string;
}) {
  const cls = 'w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm';
  return (
    <div>
      <label className="block text-xs font-bold text-slate-700 mb-1">{label}</label>
      {area ? (
        <textarea rows={4} className={cls} dir={dir} value={value || ''} placeholder={placeholder} onChange={e => onChange(e.target.value)} />
      ) : (
        <input type="text" className={cls} dir={dir} value={value || ''} placeholder={placeholder} onChange={e => onChange(e.target.value)} />
      )}
      {hint && <div className="text-[11px] text-slate-400 mt-1">{hint}</div>}
    </div>
  );
}

export default function AdminServices() {
  const { token } = useAuth();
  const [rows, setRows] = useState<any[]>([]);
  const [portfolioRows, setPortfolioRows] = useState<any[]>([]);
  const [selected, setSelected] = useState<string>(ENTRIES[0].slug);
  const [form, setForm] = useState<ServiceOverride>({});
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    fetch('/api/services').then(r => r.json()).then(d => setRows(Array.isArray(d) ? d : [])).catch(() => setRows([]));
    fetch('/api/portfolio').then(r => r.json()).then(d => setPortfolioRows(Array.isArray(d) ? d : [])).catch(() => {});
  }, []);

  const entry = ENTRIES.find(e => e.slug === selected)!;
  const portfolioOptions = useMemo(() => getPortfolio({ ...EMPTY_SITE_DATA, portfolio: portfolioRows }), [portfolioRows]);

  // Load the saved overrides; FAQ starts from the built-in list so it can be edited in place.
  useEffect(() => {
    const saved = (rows.find(r => r.slug === selected)?.data || {}) as ServiceOverride;
    const builtInFaqs = servicesData[selected]?.faqs || [];
    setForm({ ...saved, faqs: saved.faqs?.length ? saved.faqs : builtInFaqs, relatedPortfolio: saved.relatedPortfolio || [] });
    setMsg('');
  }, [selected, rows]);

  const set = (k: keyof ServiceOverride) => (v: any) => setForm(f => ({ ...f, [k]: v }));
  const setFaq = (i: number, k: keyof ServiceFAQ, v: string) =>
    setForm(f => ({ ...f, faqs: (f.faqs || []).map((q, idx) => (idx === i ? { ...q, [k]: v } : q)) }));
  const setRelated = (i: number, v: string) =>
    setForm(f => {
      const r = [...(f.relatedPortfolio || [])];
      r[i] = v;
      return { ...f, relatedPortfolio: r.filter((x, idx) => idx < 3) };
    });

  const save = async () => {
    setSaving(true);
    setMsg('');
    try {
      const data = { ...form, relatedPortfolio: (form.relatedPortfolio || []).filter(Boolean), faqs: (form.faqs || []).filter(f => f.qEn || f.qAr) };
      const res = await fetch(`/api/services/${encodeURIComponent(selected)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ data }),
      });
      if (!res.ok) throw new Error((await res.json()).error || 'Save failed');
      const row = await res.json();
      setRows(rs => [...rs.filter(r => r.slug !== selected), row]);
      setMsg('تم الحفظ. الصفحة تُعرض بالمحتوى الجديد فورًا.');
    } catch (e) {
      setMsg('خطأ في الحفظ: ' + (e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const answerWordsAr = wordCount(form.answerAr);
  const answerWordsEn = wordCount(form.answerEn);
  const isLanding = entry.kind === 'landing';

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">صفحات الخدمات</h1>
          <p className="text-sm text-slate-500">قالب صفحة الخدمة: الميتا، H1، فقرة الإجابة، السعر، مدة التنفيذ، أعمال ذات صلة، الأسئلة الشائعة، ورسالة واتساب.</p>
        </div>
        <div className="flex items-center gap-3">
          <select value={selected} onChange={e => setSelected(e.target.value)} className="px-3 py-2 border border-slate-200 rounded-xl text-sm bg-white">
            {ENTRIES.map(e => <option key={e.slug} value={e.slug}>{e.label}</option>)}
          </select>
          <a href={entry.publicPath} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-blue-600 font-bold">
            معاينة <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {isLanding && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-800">
          صفحة هبوط عربية. تبقى <b>noindex</b> وخارج الـ sitemap حتى تكتب «فقرة الإجابة (AR)».
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Meta title (AR)" dir="rtl" value={form.metaTitleAr} onChange={set('metaTitleAr')} placeholder="تلقائي: عنوان الخدمة | ويب وورك" />
          {!isLanding && <Field label="Meta title (EN)" dir="ltr" value={form.metaTitleEn} onChange={set('metaTitleEn')} placeholder="Auto: Service title | Webwork" />}
          <Field label="Meta description (AR)" dir="rtl" area value={form.metaDescriptionAr} onChange={set('metaDescriptionAr')} placeholder="تلقائي: أول 155 حرفًا من المحتوى" hint={`${(form.metaDescriptionAr || '').length}/155`} />
          {!isLanding && <Field label="Meta description (EN)" dir="ltr" area value={form.metaDescriptionEn} onChange={set('metaDescriptionEn')} placeholder="Auto: first 155 characters of the content" hint={`${(form.metaDescriptionEn || '').length}/155`} />}
          <Field label="H1 (AR)" dir="rtl" value={form.h1Ar} onChange={set('h1Ar')} />
          {!isLanding && <Field label="H1 (EN)" dir="ltr" value={form.h1En} onChange={set('h1En')} />}
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="فقرة الإجابة (AR) — 40–60 كلمة: ما هي الخدمة، لمن، بكم، وفي كم يوم"
            dir="rtl" area value={form.answerAr} onChange={set('answerAr')}
            hint={`${answerWordsAr} كلمة ${answerWordsAr && (answerWordsAr < 40 || answerWordsAr > 60) ? '⚠️ المطلوب 40–60' : ''}`}
          />
          {!isLanding && (
            <Field
              label="Answer intro (EN) — 40–60 words: what, who for, how much, how long"
              dir="ltr" area value={form.answerEn} onChange={set('answerEn')}
              hint={`${answerWordsEn} words ${answerWordsEn && (answerWordsEn < 40 || answerWordsEn > 60) ? '⚠️ target 40–60' : ''}`}
            />
          )}
          <Field label="السعر يبدأ من (AR)" dir="rtl" value={form.priceAr} onChange={set('priceAr')} placeholder="يبدأ من ___ جنيه" />
          {!isLanding && <Field label="Starting price (EN)" dir="ltr" value={form.priceEn} onChange={set('priceEn')} placeholder="Starts from EGP ___" />}
          <Field label="مدة التنفيذ (AR)" dir="rtl" value={form.deliveryAr} onChange={set('deliveryAr')} placeholder="مثال: ___ يوم عمل" />
          {!isLanding && <Field label="Delivery time (EN)" dir="ltr" value={form.deliveryEn} onChange={set('deliveryEn')} placeholder="e.g. ___ working days" />}
          <Field label="رسالة واتساب المكتوبة مسبقًا (AR)" dir="rtl" value={form.whatsappAr} onChange={set('whatsappAr')} placeholder="مرحبًا، عايز عرض سعر لـ ..." />
          {!isLanding && <Field label="WhatsApp prefilled message (EN)" dir="ltr" value={form.whatsappEn} onChange={set('whatsappEn')} placeholder="Hello, I would like a quote for ..." />}
          <Field label="نص بديل لصورة الخدمة (AR alt)" dir="rtl" value={form.imageAltAr} onChange={set('imageAltAr')} />
          {!isLanding && <Field label="Service image alt (EN)" dir="ltr" value={form.imageAltEn} onChange={set('imageAltEn')} />}
          {isLanding && (
            <Field label="الصفحة الإنجليزية المقابلة (hreflang) — اختياري" dir="ltr" value={form.enAlternate} onChange={set('enAlternate')} placeholder="/services/web-design" hint="اتركه فارغًا إن لم توجد صفحة إنجليزية مطابقة. لو ملأته، أضف نفس الربط في الصفحة الإنجليزية." />
          )}
        </section>

        <section>
          <h2 className="text-sm font-black text-slate-800 mb-3">أعمال ذات صلة (3)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[0, 1, 2].map(i => (
              <select key={i} value={form.relatedPortfolio?.[i] || ''} onChange={e => setRelated(i, e.target.value)} className="px-3 py-2 border border-slate-200 rounded-xl text-sm bg-white">
                <option value="">— تلقائي —</option>
                {portfolioOptions.map(p => <option key={p.slug} value={p.slug}>{p.name}</option>)}
              </select>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-black text-slate-800">الأسئلة الشائعة (تُستخدم أيضًا في FAQPage schema)</h2>
            <button type="button" onClick={() => setForm(f => ({ ...f, faqs: [...(f.faqs || []), { qEn: '', aEn: '', qAr: '', aAr: '' }] }))} className="inline-flex items-center gap-1 text-sm font-bold text-blue-600">
              <Plus className="w-4 h-4" /> إضافة سؤال
            </button>
          </div>
          <div className="space-y-4">
            {(form.faqs || []).map((f, i) => (
              <div key={i} className="p-4 border border-slate-200 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-3 relative">
                <Field label={`سؤال ${i + 1} (AR)`} dir="rtl" value={f.qAr} onChange={v => setFaq(i, 'qAr', v)} />
                {!isLanding && <Field label={`Question ${i + 1} (EN)`} dir="ltr" value={f.qEn} onChange={v => setFaq(i, 'qEn', v)} />}
                <Field label="الإجابة (AR)" dir="rtl" area value={f.aAr} onChange={v => setFaq(i, 'aAr', v)} />
                {!isLanding && <Field label="Answer (EN)" dir="ltr" area value={f.aEn} onChange={v => setFaq(i, 'aEn', v)} />}
                <button type="button" onClick={() => setForm(fm => ({ ...fm, faqs: (fm.faqs || []).filter((_, idx) => idx !== i) }))} className="absolute top-2 left-2 text-red-500" aria-label="حذف السؤال">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

        <div className="flex items-center gap-4 pt-2">
          <button onClick={save} disabled={saving} className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold px-6 py-3 rounded-xl">
            <Save className="w-4 h-4" /> {saving ? 'جاري الحفظ...' : 'حفظ ونشر'}
          </button>
          {msg && <span className="text-sm text-slate-600">{msg}</span>}
        </div>
      </div>
    </div>
  );
}
