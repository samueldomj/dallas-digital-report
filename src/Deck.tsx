import { useCallback, useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { BookText, ChevronLeft, ChevronRight, Download, LayoutGrid, Maximize } from 'lucide-react';
import { SLIDES } from './slides';
import { App, Lightbox, locale, type Lang, type Modal, type Period } from './lib';
import type { BrandId } from './data/brands';

const fromHash = () => Math.min(SLIDES.length - 1, Math.max(0, (parseInt(location.hash.slice(1)) || 1) - 1));
const params = new URLSearchParams(location.search);

export default function Deck() {
  const [i, setI] = useState(fromHash);
  const [lang, setLang] = useState<Lang>(params.get('lang') === 'en' ? 'en' : 'es');
  const [filter, setFilter] = useState<BrandId | 'all'>('all');
  const [period, setPeriod] = useState<Period>('all');
  const [modal, setModal] = useState<Modal | null>(null);
  const [index, setIndex] = useState(false);
  const [printing, setPrinting] = useState(params.has('print'));
  const [idle, setIdle] = useState(false);
  const [vp, setVp] = useState({ w: innerWidth, h: innerHeight });
  const compact = vp.w < 820 && vp.h > vp.w;

  const go = useCallback((n: number) => { const x = Math.min(SLIDES.length - 1, Math.max(0, n)); setI(x); history.replaceState(null, '', `#${x + 1}`); setIndex(false); scrollTo(0, 0); }, []);
  const fullscreen = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    const size = () => setVp({ w: innerWidth, h: innerHeight });
    const hash = () => setI(fromHash());
    const before = () => flushSync(() => setPrinting(true)), after = () => setPrinting(false);
    addEventListener('resize', size); addEventListener('hashchange', hash); addEventListener('beforeprint', before); addEventListener('afterprint', after);
    return () => { removeEventListener('resize', size); removeEventListener('hashchange', hash); removeEventListener('beforeprint', before); removeEventListener('afterprint', after); };
  }, []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setModal(null); setIndex(false); return; }
      if (modal || e.metaKey || e.ctrlKey) return;
      if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go(i + 1); }
      else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(i - 1); }
      else if (e.key === 'Home') go(0); else if (e.key === 'End') go(SLIDES.length - 1);
      else if (e.key === 'f') fullscreen(); else if (e.key === 'g') setIndex(v => !v);
    };
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [i, go, modal]);
  useEffect(() => {
    let timer = 0; const wake = () => { setIdle(false); clearTimeout(timer); timer = window.setTimeout(() => setIdle(true), 2500); };
    wake(); addEventListener('pointermove', wake); addEventListener('pointerdown', wake); addEventListener('focusin', wake);
    return () => { clearTimeout(timer); removeEventListener('pointermove', wake); removeEventListener('pointerdown', wake); removeEventListener('focusin', wake); };
  }, []);

  const ctx = useMemo(() => ({
    lang, filter, setFilter, period, setPeriod, open: setModal, still: printing,
    t: (es: string, en: string) => (lang === 'es' ? es : en),
    tl: (l: { es: string; en: string }) => l[lang],
    n: (v: number, d = 0) => v.toLocaleString(locale(lang), { minimumFractionDigits: d, maximumFractionDigits: d }),
    date: (iso: string) => new Date(iso + 'T12:00:00').toLocaleDateString(locale(lang), { day: 'numeric', month: 'short' }),
  }), [lang, filter, period, printing]);
  const t = ctx.t;

  if (printing) return <App.Provider value={ctx}>{SLIDES.map((s, k) => <section key={k} className="slide">{s.render()}</section>)}</App.Provider>;

  const scale = compact ? vp.w / 760 : Math.min(vp.w / 1920, vp.h / 1080);
  const icon = 'rounded-full p-2 text-sub hover:bg-surface hover:text-ink disabled:opacity-30';
  return <App.Provider value={ctx}>
    <main className={compact ? 'compact' : 'fixed inset-0 overflow-hidden'}>
      <div style={compact ? { zoom: scale } : { position: 'absolute', left: (vp.w - 1920 * scale) / 2, top: (vp.h - 1080 * scale) / 2, width: 1920, height: 1080, transform: `scale(${scale})`, transformOrigin: '0 0' }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.section key={i} className="slide" aria-label={SLIDES[i].title} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>{SLIDES[i].render()}</motion.section>
        </AnimatePresence>
      </div>
    </main>
    <div className="no-print fixed inset-x-0 top-0 z-30 h-[3px] bg-line/50"><div className="h-full bg-accent transition-all duration-500" style={{ width: `${((i + 1) / SLIDES.length) * 100}%` }} /></div>
    <nav className={`no-print fixed bottom-3 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-full border border-line bg-bg2/95 px-2 py-1 text-[13px] whitespace-nowrap transition-opacity duration-500 ${idle && !compact && !modal && !index ? 'pointer-events-none opacity-0' : ''}`}>
      <button className={icon} onClick={() => go(i - 1)} disabled={i === 0} aria-label={t('Anterior', 'Previous')}><ChevronLeft size={18} /></button>
      <span className="tabular w-14 text-center text-sub">{i + 1} / {SLIDES.length}</span>
      <button className={icon} onClick={() => go(i + 1)} disabled={i === SLIDES.length - 1} aria-label={t('Siguiente', 'Next')}><ChevronRight size={18} /></button>
      <button className={icon} onClick={() => setIndex(!index)} aria-label={t('Índice', 'Index')} title={t('Índice', 'Index')}><LayoutGrid size={17} /></button>
      <button className={icon} aria-label={t('Fuentes y método', 'Sources and method')} title={t('Fuentes y método', 'Sources and method')} onClick={() => setModal({ kind: 'panel', title: t('Fuentes y notas metodológicas', 'Sources and methodology'), body: <Sources t={t} /> })}><BookText size={17} /></button>
      <button className={icon} onClick={fullscreen} aria-label={t('Pantalla completa', 'Full screen')} title={t('Pantalla completa', 'Full screen')}><Maximize size={17} /></button>
      <button className={icon} onClick={() => { flushSync(() => setPrinting(true)); setTimeout(() => print(), 1500); }} aria-label={t('Exportar a PDF', 'Export to PDF')} title={t('Exportar a PDF', 'Export to PDF')}><Download size={17} /></button>
      {(['es', 'en'] as const).map(l => <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-full px-2 py-1 font-semibold uppercase ${lang === l ? 'bg-accent/20 text-ink' : 'text-sub'}`}>{l}</button>)}
    </nav>
    {index && <div className="no-print fixed inset-0 z-20 overflow-auto bg-bg/97 p-8 pb-24"><ol className="mx-auto grid max-w-[1000px] grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-3 p-0">{SLIDES.map((s, k) => <li key={k} className="list-none"><button onClick={() => go(k)} className={`w-full rounded-lg border p-4 text-left hover:border-accent ${k === i ? 'border-accent bg-surface' : 'border-line'}`}><div className="tabular text-[13px] text-sub">{String(k + 1).padStart(2, '0')}</div><div className="text-[15px]">{s.title}</div></button></li>)}</ol></div>}
    {modal && <Lightbox m={modal} close={() => setModal(null)} />}
  </App.Provider>;
}

function Sources({ t }: { t: (es: string, en: string) => string }) {
  return <ul className="flex list-disc flex-col gap-2 pl-5">
    <li>{t('YouTube Studio: exportación “Contenido” de los seis canales, 24 nov – 22 dic 2026; último día con datos: 21 dic.', 'YouTube Studio: “Content” export for all six channels, Nov 24 – Dec 22, 2026; last day with data: Dec 21.')}</li>
    <li>{t('“Videos nuevos” son los publicados desde el 24 nov que aparecen en esa exportación. Vistas = vistas generadas dentro del periodo.', '“New videos” are those published since Nov 24 that appear in the export. Views = views earned within the period.')}</li>
    <li>{t('Blogs: publicaciones visibles en los cuatro sitios, 1 nov – 22 dic 2026 (consulta: 22 dic). La categoría es el propósito principal, asignado editorialmente.', 'Blogs: posts visible on the four websites, Nov 1 – Dec 22, 2026 (retrieved Dec 22). Category is the primary purpose, assigned editorially.')}</li>
    <li>{t('Google: puntuación, total y reseñas recientes de perfiles públicos en Google Maps (22 dic). Las fechas de Google son relativas. Sentimiento según estrellas: 4–5 positivo, 3 neutral, 1–2 negativo.', 'Google: rating, total and recent reviews from public Google Maps profiles (Dec 22). Google dates are relative. Sentiment by stars: 4–5 positive, 3 neutral, 1–2 negative.')}</li>
    <li>{t('Google Business Profile, pestaña Rendimiento (22 dic): datos diarios hasta el 20 dic. Comparación principal: 1–20 dic vs 1–20 nov. La comparación con nov 2025 la calcula Google.', 'Google Business Profile performance (Dec 22): daily data through Dec 20. Main comparison: Dec 1–20 vs Nov 1–20. The Nov 2025 comparison is calculated by Google.')}</li>
    <li>{t("No disponible: estadísticas de Moak's en Google (perfil duplicado) y, en YouTube, del 1 al 23 de noviembre, retención, tráfico e interacciones.", "Not available: Moak's Google statistics (duplicate profile) and, on YouTube, November 1–23, retention, traffic sources and engagement.")}</li>
    <li>{t('No se atribuyen ventas, reservas ni ingresos al marketing.', 'No sales, reservations or revenue are attributed to marketing.')}</li>
  </ul>;
}
