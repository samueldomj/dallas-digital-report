import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { animate, motion, useReducedMotion } from 'motion/react';
import { X, ExternalLink, Play } from 'lucide-react';
import yt from './data/youtube.json';
import { BRANDS, type Brand, type BrandId, type L } from './data/brands';

export type Lang = 'es' | 'en';
export type Period = 'all' | 'nov' | 'dec';
export interface Video { id: string; title: string; published: string; seconds: number; views: number; hours: number; subs: number }
export interface Channel { start: string; end: string; views: number; hours: number; subs: number; impressions: number; ctr: number; videos: Video[]; series: (string | number)[][] }
export const YT = yt as unknown as Record<BrandId, Channel>;

export type Modal = { kind: 'video'; v: Video } | { kind: 'image'; src: string; caption: string; url?: string } | { kind: 'panel'; title: string; body: ReactNode };
interface Ctx { lang: Lang; t: (es: string, en: string) => string; tl: (l: L) => string; n: (v: number, d?: number) => string; date: (iso: string) => string; open: (m: Modal) => void; still: boolean; filter: BrandId | 'all'; setFilter: (f: BrandId | 'all') => void; period: Period; setPeriod: (p: Period) => void }
export const App = createContext<Ctx>(null!);
export const useApp = () => useContext(App);
export const locale = (l: Lang) => (l === 'es' ? 'es-MX' : 'en-US');

// ---- cifras ----
export const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
export const inPeriod = (date: string, p: Period) => p === 'all' || date.slice(0, 7) === (p === 'nov' ? '2026-11' : '2026-12');
export const viewsIn = (c: Channel, p: Period) => sum(c.series.filter(s => inPeriod(String(s[0]), p)).map(s => Number(s[1])));
export const newVideos = (c: Channel) => c.videos.filter(v => v.published >= c.start && v.published <= c.end);
export const TOTAL = {
  views: sum(BRANDS.map(b => YT[b.id].views)), hours: sum(BRANDS.map(b => YT[b.id].hours)), subs: sum(BRANDS.map(b => YT[b.id].subs)),
  videos: sum(BRANDS.map(b => newVideos(YT[b.id]).length)), reviews: sum(BRANDS.map(b => b.reviews)),
  sample: sum(BRANDS.map(b => b.sample.n)), replied: sum(BRANDS.map(b => b.sample.replied)),
  stars: [0, 1, 2, 3, 4].map(i => sum(BRANDS.map(b => b.sample.stars[i]))),
};
export const WEEKS = [['2026-11-24', '2026-11-30'], ['2026-12-01', '2026-12-07'], ['2026-12-08', '2026-12-14'], ['2026-12-15', '2026-12-21']] as const;
/** Vistas por bloques de 7 días. Devuelve null si la exportación es mensual (no diaria). */
export const weekly = (c: Channel) => String(c.series[0][0]).length < 10 ? null : WEEKS.map(([a, z]) => sum(c.series.filter(s => s[0] >= a && s[0] <= z).map(s => Number(s[1]))));
export const sampleAvg = (b: Brand) => sum(b.sample.stars.map((c, i) => c * (i + 1))) / b.sample.n;
export const best = (c: Channel) => c.videos[0];
export const allVideos = () => BRANDS.flatMap(b => YT[b.id].videos.map(v => ({ ...v, brand: b }))).sort((x, y) => y.views - x.views);

// ---- piezas ----
export function Count({ to, decimals = 0, suffix = '' }: { to: number; decimals?: number; suffix?: string }) {
  const { n, still } = useApp(); const reduce = useReducedMotion(); const skip = still || reduce;
  const [v, setV] = useState(skip ? to : 0);
  useEffect(() => { if (skip) { setV(to); return; } const c = animate(0, to, { duration: 0.9, ease: [0.22, 1, 0.36, 1], onUpdate: setV }); return () => c.stop(); }, [to, skip]);
  return <span className="tabular">{n(v, decimals)}{suffix}</span>;
}
export function Rise({ children, i = 0, className = '' }: { children: ReactNode; i?: number; className?: string }) {
  const { still } = useApp(); const reduce = useReducedMotion();
  if (still || reduce) return <div className={className}>{children}</div>;
  return <motion.div className={className} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
export function Kpi({ value, label, decimals, suffix, big, i = 0, note }: { value: number | string; label: string; decimals?: number; suffix?: string; big?: boolean; i?: number; note?: string }) {
  return <Rise i={i}>
    <div className={big ? 'text-[144px] leading-[0.95] font-semibold tracking-[-0.04em]' : 'text-[64px] leading-none font-semibold tracking-[-0.03em]'}>
      {typeof value === 'number' ? <Count to={value} decimals={decimals} suffix={suffix} /> : value}
    </div>
    <div className="mt-4 text-[18px] text-sub">{label}</div>
    {note && <div className="mt-1 text-[14px] text-sub/70">{note}</div>}
  </Rise>;
}
export function Img({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [bad, setBad] = useState(false);
  if (bad) return <div className={`flex items-center justify-center bg-surface text-[14px] text-sub ${className}`}>{alt}</div>;
  return <img src={src} alt={alt} referrerPolicy="no-referrer" onError={() => setBad(true)} className={className} />;
}
export const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/oar2.jpg`;
export function Thumb({ v, className = '' }: { v: Video; className?: string }) {
  const { open, n, t } = useApp();
  return <button onClick={() => open({ kind: 'video', v })} className={`group relative block overflow-hidden rounded-xl bg-surface ${className}`} aria-label={`${t('Reproducir', 'Play')}: ${v.title}`}>
    <Img src={thumb(v.id)} alt={v.title} className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
    <span className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-black/70 px-4 py-3 text-[18px] font-medium"><Play size={16} className="text-youtube" fill="currentColor" />{n(v.views)} {t('vistas', 'views')}</span>
  </button>;
}
export function Btn({ children, onClick, active }: { children: ReactNode; onClick: () => void; active?: boolean }) {
  return <button onClick={onClick} className={`rounded-full border px-5 py-2 text-[16px] transition-colors ${active ? 'border-accent bg-accent/15 text-ink' : 'border-line text-sub hover:border-accent hover:text-ink'}`}>{children}</button>;
}
export function BrandFilter() {
  const { filter, setFilter, t } = useApp();
  return <div className="no-print flex flex-wrap gap-2"><Btn active={filter === 'all'} onClick={() => setFilter('all')}>{t('Todas', 'All')}</Btn>{BRANDS.map(b => <Btn key={b.id} active={filter === b.id} onClick={() => setFilter(b.id)}>{b.short}</Btn>)}</div>;
}
export function PeriodFilter() {
  const { period, setPeriod, t } = useApp();
  return <div className="no-print flex gap-2">{([['all', t('24 nov – 21 dic', 'Nov 24 – Dec 21')], ['nov', t('24 – 30 nov', 'Nov 24 – 30')], ['dec', t('1 – 21 dic', 'Dec 1 – 21')]] as const).map(([k, l]) => <Btn key={k} active={period === k} onClick={() => setPeriod(k)}>{l}</Btn>)}</div>;
}
export function Pending({ children }: { children: ReactNode }) {
  return <span className="inline-block rounded border border-dashed border-line px-3 py-1 text-[16px] text-sub">{children}</span>;
}
export function Lightbox({ m, close }: { m: Modal; close: () => void }) {
  const { t } = useApp();
  return <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-6" onClick={close} role="dialog" aria-modal="true">
    <div className="relative max-h-full w-full max-w-[1100px] overflow-auto rounded-2xl border border-line bg-bg2 p-6" onClick={e => e.stopPropagation()}>
      <button onClick={close} aria-label={t('Cerrar', 'Close')} className="absolute top-4 right-4 rounded-full bg-surface p-2 text-sub hover:text-ink"><X size={20} /></button>
      {m.kind === 'video' && <>
        <iframe className="mx-auto h-[68vh] w-auto max-w-full" style={{ aspectRatio: '9/16' }} src={`https://www.youtube-nocookie.com/embed/${m.v.id}?autoplay=1`} title={m.v.title} allow="autoplay; encrypted-media; fullscreen" />
        <p className="mt-4 text-center text-[16px]">{m.v.title}</p>
        <a className="mx-auto mt-2 flex w-fit items-center gap-2 text-accent" href={`https://www.youtube.com/watch?v=${m.v.id}`} target="_blank" rel="noreferrer">{t('Ver en YouTube', 'Watch on YouTube')}<ExternalLink size={14} /></a>
      </>}
      {m.kind === 'image' && <>
        <Img src={m.src} alt={m.caption} className="mx-auto max-h-[72vh] rounded-lg" />
        <p className="mt-4 text-[18px]">{m.caption}</p>
        {m.url && <a className="mt-2 flex w-fit items-center gap-2 text-accent" href={m.url} target="_blank" rel="noreferrer">{t('Abrir publicación original', 'Open original post')}<ExternalLink size={14} /></a>}
      </>}
      {m.kind === 'panel' && <><h3 className="mb-4 pr-10 text-[24px] font-semibold">{m.title}</h3><div className="text-[16px] leading-relaxed text-sub">{m.body}</div></>}
    </div>
  </div>;
}
