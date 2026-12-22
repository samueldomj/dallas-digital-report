import type { ReactNode } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ExternalLink, Info } from 'lucide-react';
import { ARTICLES, BANNERS, BRANDS, brand, maps, type Brand, type BrandId, type Cat, type Dim } from './data/brands';
import { change, GBP, GT } from './data/gbp';
import { allVideos, best, BrandFilter, Btn, Img, Kpi, newVideos, PeriodFilter, Pending, Rise, sampleAvg, sum, Thumb, TOTAL, useApp, viewsIn, weekly, YT } from './lib';

function Head({ kicker, title, right }: { kicker: string; title: string; right?: ReactNode }) {
  return <header className="stack mb-12 flex items-end justify-between gap-8">
    <div><div className="mb-3 text-[16px] font-medium tracking-wide text-accent">{kicker}</div><h2 className="m-0 text-[56px] leading-[1.05] font-semibold tracking-[-0.03em]">{title}</h2></div>
    {right}
  </header>;
}
function Delta({ v }: { v: number }) {
  const { n } = useApp();
  if (!Number.isFinite(v)) return null;
  return <span className={v >= 0 ? 'text-pos' : 'text-neg'}>{v >= 0 ? '+' : ''}{n(v)}%</span>;
}
const Source = ({ children }: { children: ReactNode }) => <p className="mt-auto pt-6 text-[14px] text-sub/70">{children}</p>;
const axis = { stroke: '#A1A1AA', tick: { fill: '#A1A1AA', fontSize: 16 }, tickLine: false, axisLine: false } as const;
const tip = { contentStyle: { background: '#17181B', border: '1px solid #27292D', borderRadius: 8, fontSize: 16 }, itemStyle: { color: '#F5F5F7' }, labelStyle: { color: '#A1A1AA' }, cursor: { fill: '#ffffff0a' } };
function Bars({ data, height = 440, colors }: { data: { name: string; v: number }[]; height?: number; colors?: string[] }) {
  const { n, t, still } = useApp();
  return <ResponsiveContainer width="100%" height={height}><BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
    <CartesianGrid stroke="#27292D" vertical={false} /><XAxis dataKey="name" {...axis} interval={0} /><YAxis {...axis} width={64} tickFormatter={v => n(v)} />
    <Tooltip {...tip} formatter={(v) => [n(Number(v)), t('Vistas', 'Views')]} />
    <Bar dataKey="v" radius={[6, 6, 0, 0]} isAnimationActive={!still} animationDuration={700}>{data.map((_, i) => <Cell key={i} fill={colors?.[i] ?? '#8B9DFF'} />)}</Bar>
  </BarChart></ResponsiveContainer>;
}

function Cover() {
  const { t } = useApp();
  return <>
    <Img src={brand('liams').photo} alt="" className="full absolute top-0 right-0 h-full w-[46%] object-cover opacity-70" />
    <div className="relative flex flex-1 flex-col justify-between">
      <Rise className="text-[18px] text-sub">{t('Seis marcas gastronómicas · Dallas, Texas', 'Six restaurant brands · Dallas, Texas')}</Rise>
      <Rise i={1}><h1 className="m-0 max-w-[900px] text-[132px] leading-[0.92] font-semibold tracking-[-0.045em]">Digital Performance Report</h1>
        <p className="mt-8 text-[32px] text-sub">{t('Noviembre – Diciembre 2026', 'November – December 2026')}</p>
        <p className="mt-2 text-[16px] text-sub/70">{t('Información con corte al 22 de diciembre de 2026', 'Data as of December 22, 2026')}</p></Rise>
      <Rise i={2} className="flex flex-wrap items-center gap-x-10 gap-y-6">{BRANDS.map(b => <Img key={b.id} src={b.logo} alt={b.name} className="h-20 max-w-[124px] object-contain" />)}</Rise>
    </div>
  </>;
}

function Overview() {
  const { t } = useApp();
  return <><Head kicker="Executive Overview" title={t('Diciembre activó los seis canales', 'December activated all six channels')} />
    <div className="g12 flex-1 content-center">
      <div className="col-span-7"><Kpi big value={TOTAL.views} label={t('Vistas en YouTube · 24 nov – 21 dic', 'YouTube views · Nov 24 – Dec 21')} /></div>
      <div className="col-span-5 grid grid-cols-2 gap-x-8 gap-y-14">
        <Kpi i={1} value={TOTAL.videos} label={t('Videos nuevos', 'New videos')} />
        <Kpi i={2} value={ARTICLES.length} label={t('Artículos de blog', 'Blog articles')} />
        <Kpi i={3} value={TOTAL.reviews} label={t('Reseñas acumuladas en Google', 'All-time Google reviews')} />
        <Kpi i={4} value={GT.dec20[0]} label={t('Interacciones en Google · 1–20 dic', 'Google interactions · Dec 1–20')} note={t('5 perfiles con datos', '5 profiles with data')} />
      </div>
    </div></>;
}

function Work() {
  const { t } = useApp();
  const seo = ARTICLES.filter(a => a.kw).length, season = ARTICLES.filter(a => a.cat === 'seasonal').length;
  return <><Head kicker="Work Delivered" title={t('Trabajo que se puede comprobar', 'Work you can verify')} />
    <div className="g12 mb-12">
      <div className="col-span-3"><Kpi value={TOTAL.videos} label={t('Videos publicados con título', 'Videos published and titled')} note={t('desde el 24 nov', 'since Nov 24')} /></div>
      <div className="col-span-3"><Kpi i={1} value={ARTICLES.length} label={t('Artículos publicados', 'Articles published')} note={t('1 nov – 22 dic', 'Nov 1 – Dec 22')} /></div>
      <div className="col-span-3"><Kpi i={2} value={seo} label={t('Con palabra clave SEO definida', 'With a defined SEO keyphrase')} note="3Eleven + RJ" /></div>
      <div className="col-span-3"><Kpi i={3} value={season} label={t('Artículos de temporada', 'Seasonal articles')} /></div>
    </div>
    <div className="grid flex-1 grid-cols-8 gap-3">{ARTICLES.filter((_, i) => i % 2 === 0).slice(0, 8).map((a, i) => <Rise key={a.url} i={i} className="h-[360px]"><Img src={a.img} alt={a.title} className="size-full rounded-xl object-cover" /></Rise>)}</div>
    <Source>{t('Se cuentan solo piezas publicadas y verificadas. Además, hay publicaciones de noviembre y diciembre visibles en cinco perfiles de Google.', 'Only published, verified pieces are counted. November and December posts are also visible on five Google profiles.')}</Source></>;
}

function Ecosystem() {
  const { t } = useApp();
  return <><Head kicker="Digital Ecosystem" title={t('Cada marca, en varios puntos de contacto', 'Every brand, across multiple touchpoints')} />
    <table className="w-full border-collapse text-left text-[22px]">
      <thead><tr className="text-[16px] text-sub">{[t('Marca', 'Brand'), 'YouTube', 'Blog', 'Google', t('Sitio', 'Website')].map(h => <th key={h} className="border-b border-line py-4 font-medium">{h}</th>)}</tr></thead>
      <tbody className="tabular">{BRANDS.map(b => { const posts = ARTICLES.filter(a => a.brand === b.id).length; return <tr key={b.id} className="border-b border-line">
        <td className="py-7"><span className="mr-4 inline-block size-3 rounded-full" style={{ background: b.accent }} />{b.name}</td>
        <td>{newVideos(YT[b.id]).length} videos</td>
        <td>{posts ? `${posts} ${t('artículos', 'articles')}` : <span className="text-sub">{t('Fuera de alcance', 'Not in scope')}</span>}</td>
        <td><a className="hover:text-accent" href={maps(b)} target="_blank" rel="noreferrer">★ {b.rating} · {GBP[b.id] ? t('perfil verificado', 'verified profile') : t('duplicado en la cuenta', 'duplicate in account')}</a></td>
        <td><a className="inline-flex items-center gap-2 text-sub hover:text-accent" href={b.site} target="_blank" rel="noreferrer">{b.site.replace(/https:\/\/(www\.)?/, '')}<ExternalLink size={16} /></a></td>
      </tr>; })}</tbody>
    </table>
    <Source>{t('Perfiles verificados por nombre, dirección y sitio web. Redes sociales no forman parte de este análisis.', 'Profiles verified by name, address and website. Social media is not part of this analysis.')}</Source></>;
}

function YouTubeOverview() {
  const { t, period, filter } = useApp();
  const list = BRANDS.filter(b => filter === 'all' || filter === b.id);
  const data = list.map(b => ({ name: b.short, v: viewsIn(YT[b.id], period) }));
  return <><Head kicker="YouTube Overview" title={t('Vistas por canal', 'Views by channel')} right={<PeriodFilter />} />
    <div className="g12 flex-1">
      <div className="col-span-3 flex flex-col gap-12">
        <Kpi value={sum(data.map(d => d.v))} label={t('Vistas en el periodo', 'Views in period')} />
        <Kpi i={1} value={sum(list.map(b => YT[b.id].hours))} decimals={1} label={t('Horas reproducidas (24 nov – 21 dic)', 'Watch hours (Nov 24 – Dec 21)')} />
        <Kpi i={2} value={sum(list.map(b => YT[b.id].subs))} label={t('Suscriptores obtenidos (24 nov – 21 dic)', 'Subscribers gained (Nov 24 – Dec 21)')} />
      </div>
      <div className="col-span-9"><div className="mb-6"><BrandFilter /></div><Bars data={data} height={520} colors={list.map(b => b.accent)} /></div>
    </div>
    <Source>{t('Fuente: YouTube Studio, pestaña Contenido (exportado el 22 dic).', 'Source: YouTube Studio, Content tab (exported Dec 22).')}</Source></>;
}

function Growth() {
  const { t, n, filter } = useApp();
  const list = BRANDS.filter(b => (filter === 'all' || filter === b.id) && weekly(YT[b.id]));
  const w = [0, 1, 2, 3].map(i => sum(list.map(b => weekly(YT[b.id])![i])));
  const names = [t('24–30 nov', 'Nov 24–30'), t('1–7 dic', 'Dec 1–7'), t('8–14 dic', 'Dec 8–14'), t('15–21 dic', 'Dec 15–21')];
  const eq = (m: string) => ARTICLES.filter(a => (filter === 'all' || a.brand === filter) && a.date.startsWith(m) && +a.date.slice(8) <= 22).length;
  const nov = eq('2026-11'), dec = eq('2026-12');
  return <><Head kicker="Growth & Performance" title={t('El alcance sigue al ritmo de publicación', 'Reach follows publishing rhythm')} right={<BrandFilter />} />
    <div className="g12 flex-1">
      <div className="col-span-8"><p className="mt-0 text-[18px] text-sub">{t('Vistas en bloques de 7 días', 'Views in 7-day blocks')}</p><Bars data={w.map((v, i) => ({ name: names[i], v }))} height={520} /></div>
      <div className="col-span-4 flex flex-col gap-12 border-l border-line pl-8">
        <Kpi value={nov ? `${dec >= nov ? '+' : ''}${n(((dec - nov) / nov) * 100)}%` : '—'} label={t('Artículos: 1–22 dic vs 1–22 nov', 'Articles: Dec 1–22 vs Nov 1–22')} note={`${nov} → ${dec}`} />
        <Kpi i={1} value={w[1] ? `${n(((w[3] - w[1]) / w[1]) * 100)}%` : '—'} label={t('Vistas: 15–21 dic vs 1–7 dic', 'Views: Dec 15–21 vs Dec 1–7')} note={`${n(w[1])} → ${n(w[3])}`} />
        <div><Pending>{t('Noviembre completo vs diciembre: pendiente', 'Full November vs December: pending')}</Pending></div>
      </div>
    </div>
    <Source>{t('YouTube requiere exportar desde el 1 de noviembre. Más Street Tacos se exportó por mes y no entra en los bloques semanales.', 'YouTube needs an export starting November 1. Más Street Tacos was exported monthly and is excluded from weekly blocks.')}</Source></>;
}

function TopContent() {
  const { t, filter, n } = useApp();
  const list = allVideos().filter(v => filter === 'all' || v.brand.id === filter).slice(0, 6);
  const top2 = allVideos().slice(0, 2);
  return <><Head kicker="Top Performing Content" title={t('Los videos que más conectaron', 'The videos that connected most')} right={<BrandFilter />} />
    <div className="grid flex-1 grid-cols-6 gap-6">{list.map((v, i) => <Rise key={v.id} i={i}><Thumb v={v} className="h-[520px] w-full" /><div className="mt-4 text-[18px] font-medium" style={{ color: v.brand.accent }}>{v.brand.short}</div><div className="line-clamp-2 text-[16px] text-sub">{v.title}</div></Rise>)}</div>
    <p className="mt-6 text-[22px]">{t(`Dos videos suman ${n((sum(top2.map(v => v.views)) / TOTAL.views) * 100)}% de todas las vistas: comida a la vista y menos de 10 segundos.`, `Two videos drive ${n((sum(top2.map(v => v.views)) / TOTAL.views) * 100)}% of all views: food on screen, under 10 seconds.`)}</p></>;
}

function BrandDetail({ b }: { b: Brand }) {
  const { t, tl, n, date } = useApp(); const c = YT[b.id];
  return <div className="flex flex-col gap-6">
    <table className="tabular w-full text-left"><thead><tr><th className="py-2">Video</th><th>{t('Publicado', 'Published')}</th><th>{t('Duración', 'Length')}</th><th className="text-right">{t('Vistas', 'Views')}</th></tr></thead>
      <tbody>{c.videos.slice(0, 8).map(v => <tr key={v.id} className="border-t border-line"><td className="py-2 pr-4"><a className="text-ink hover:text-accent" target="_blank" rel="noreferrer" href={`https://youtube.com/watch?v=${v.id}`}>{v.title}</a></td><td>{date(v.published)}</td><td>{v.seconds}s</td><td className="text-right">{n(v.views)}</td></tr>)}</tbody></table>
    <p>{t('Horas', 'Watch hours')}: {n(c.hours, 1)} · {t('Suscriptores', 'Subscribers')}: {c.subs} · {t('Impresiones', 'Impressions')}: {n(c.impressions)} · CTR: {n(c.ctr, 2)}%</p>
    {GBP[b.id] && <p>Google, {t('1–20 dic', 'Dec 1–20')}: {n(GBP[b.id]!.dec20[0])} {t('interacciones', 'interactions')} (<Delta v={change(GBP[b.id]!.nov20[0], GBP[b.id]!.dec20[0])} /> {t('vs 1–20 nov', 'vs Nov 1–20')}) · {n(GBP[b.id]!.dec20[4])} {t('cómo llegar', 'direction requests')} · {n(GBP[b.id]!.dec20[2])} {t('llamadas', 'calls')}</p>}
    <p>{t('Fortaleza', 'Strength')}: <span className="text-ink">{tl(b.strength)}</span><br />{t('Área de oportunidad', 'Opportunity')}: <span className="text-ink">{tl(b.opportunity)}</span></p>
    <p>{t('Retención, fuentes de tráfico, likes, comentarios y compartidos: pendientes de exportación.', 'Retention, traffic sources, likes, comments and shares: pending export.')}</p>
  </div>;
}

function BrandSlide({ id }: { id: BrandId }) {
  const { t, tl, n, open } = useApp(); const b = brand(id), c = YT[id], w = weekly(c);
  const posts = ARTICLES.filter(a => a.brand === id).length, share = (best(c).views / c.views) * 100;
  return <div className="g12 flex-1">
    <div className="col-span-4 flex flex-col">
      <div className="relative min-h-[360px] flex-1 overflow-hidden rounded-2xl"><Img src={b.photo} alt={b.name} className="absolute inset-0 size-full object-cover" /></div>
    </div>
    <div className="col-span-5 flex flex-col justify-between pl-4">
      <div><div className="flex h-24 items-center"><Img src={b.logo} alt={b.name} className="max-h-24 max-w-[220px] object-contain" /></div>
        <h2 className="mt-4 mb-0 text-[48px] leading-tight font-semibold tracking-[-0.03em]">{b.name}</h2><div className="mt-3 h-1 w-20 rounded" style={{ background: b.accent }} /></div>
      <div className="grid grid-cols-2 gap-x-8 gap-y-10">
        <Kpi value={c.views} label={t('Vistas · 24 nov – 21 dic', 'Views · Nov 24 – Dec 21')} />
        <Kpi i={1} value={b.rating} decimals={1} suffix="★" label={t(`Google · ${n(b.reviews)} reseñas`, `Google · ${n(b.reviews)} reviews`)} />
        <Kpi i={2} value={newVideos(c).length + posts} label={t('Publicaciones', 'Publications')} note={`${newVideos(c).length} videos${posts ? ` · ${posts} ${t('artículos', 'articles')}` : ''}`} />
        <Rise i={3}><div className="flex h-16 items-end gap-2">{w ? w.map((v, i) => <div key={i} title={`${n(v)}`} className="w-10 rounded-t" style={{ height: `${Math.max(4, (v / Math.max(...w)) * 100)}%`, background: b.accent, opacity: 0.45 + i * 0.18 }} />) : <span className="text-[40px] text-sub">—</span>}</div>
          <div className="mt-4 text-[18px] text-sub">{t('Crecimiento nov vs dic', 'Nov vs Dec growth')}</div><div className="mt-1 text-[14px] text-sub/70">{t('Pendiente. Barras: 4 semanas de vistas', 'Pending. Bars: 4 weeks of views')}</div></Rise>
      </div>
      <div className="border-l-4 pl-6" style={{ borderColor: b.accent }}><Rise i={4}><p className="m-0 text-[24px] leading-snug">{tl(b.insight)}</p></Rise></div>
      <div><Btn onClick={() => open({ kind: 'panel', title: b.name, body: <BrandDetail b={b} /> })}><Info size={16} className="mr-2 inline" />{t('Ver detalle', 'View details')}</Btn></div>
    </div>
    <div className="col-span-3 flex flex-col">
      <div className="mb-3 text-[16px] text-sub">{t('Mejor contenido', 'Top content')}</div>
      <Thumb v={best(c)} className="h-[640px] w-full" />
      <div className="mt-4 line-clamp-2 text-[16px]">{best(c).title}</div>
      <div className="mt-2 text-[14px] text-sub">{t(`${n(share)}% de las vistas del canal`, `${n(share)}% of channel views`)}</div>
    </div>
  </div>;
}

export const CATS: Record<Cat, [string, string]> = { seasonal: ['Temporada', 'Seasonal'], gastronomy: ['Gastronomía y producto', 'Food and product'], events: ['Eventos y experiencias', 'Events and experiences'], seo: ['SEO local', 'Local SEO'], identity: ['Identidad de marca', 'Brand identity'], promo: ['Promociones', 'Promotions'] };

function Strategy() {
  const { t, filter, open, n } = useApp();
  const list = ARTICLES.filter(a => filter === 'all' || a.brand === filter);
  const rows = (Object.keys(CATS) as Cat[]).map(k => ({ k, v: list.filter(a => a.cat === k).length })).sort((a, b) => b.v - a.v);
  const brands = BRANDS.filter(b => ARTICLES.some(a => a.brand === b.id));
  const month = (b: BrandId, m: string) => ARTICLES.filter(a => a.brand === b && a.date.startsWith(m)).length;
  return <><Head kicker="Content Strategy" title={t('Las fiestas guiaron el calendario', 'The holidays led the calendar')} right={<BrandFilter />} />
    <div className="g12 flex-1">
      <div className="col-span-6">{rows.map((r, i) => <Rise key={r.k} i={i} className="mb-7"><div className="mb-2 flex justify-between text-[20px]"><span>{t(...CATS[r.k])}</span><span className="tabular">{r.v}</span></div><div className="h-2 rounded bg-surface"><div className="h-2 rounded bg-accent" style={{ width: `${(r.v / Math.max(...rows.map(x => x.v), 1)) * 100}%` }} /></div></Rise>)}</div>
      <div className="col-span-6 flex flex-col gap-10 pl-8">
        <div className="grid grid-cols-2 gap-8"><Kpi value={list.length} label={t('Artículos', 'Articles')} /><Kpi i={1} value={list.length / (52 / 7)} decimals={1} label={t('Por semana', 'Per week')} /></div>
        <table className="tabular w-full text-left text-[20px]"><thead className="text-sub"><tr><th className="py-2 font-medium">{t('Marca', 'Brand')}</th><th className="font-medium">{t('Nov', 'Nov')}</th><th className="font-medium">{t('Dic (al 22)', 'Dec (to 22)')}</th></tr></thead><tbody>{brands.map(b => <tr key={b.id} className="border-t border-line"><td className="py-3">{b.short}</td><td>{month(b.id, '2026-11')}</td><td>{month(b.id, '2026-12')}</td></tr>)}</tbody></table>
        <div><Btn onClick={() => open({ kind: 'panel', title: t('Palabras clave y oportunidades', 'Keywords and opportunities'), body: <>
          <p>{t('Palabras clave definidas en Yoast (3Eleven y RJ):', 'Keyphrases set in Yoast (3Eleven and RJ):')}</p>
          <ul>{ARTICLES.filter(a => a.kw).map(a => <li key={a.url}>{a.kw} <span className="opacity-60">· {brand(a.brand).short}</span></li>)}</ul>
          <p>{t("Oportunidades sugeridas (sin medición de volumen): Valentine's Day dinner Dallas, St. Patrick's Day West End, private dining West End, lunch near Dealey Plaza.", "Suggested opportunities (search volume not measured): Valentine's Day dinner Dallas, St. Patrick's Day West End, private dining West End, lunch near Dealey Plaza.")}</p></> })}>{t('Palabras clave y oportunidades', 'Keywords and opportunities')}</Btn></div>
        <p className="m-0 text-[16px] text-sub">{t(`Total del periodo: ${n(ARTICLES.length)}. Sin artículos promocionales.`, `Period total: ${n(ARTICLES.length)}. No promotional articles.`)}</p>
      </div>
    </div></>;
}

function Showcase() {
  const { t, filter, open, date } = useApp();
  const list = ARTICLES.filter(a => filter === 'all' || a.brand === filter);
  return <><Head kicker="Content Showcase" title={t('Publicaciones reales', 'Real publications')} right={<BrandFilter />} />
    <div className="grid grid-cols-7 gap-4">{list.map((a, i) => <Rise key={a.url} i={Math.min(i, 8)}><button onClick={() => open({ kind: 'image', src: a.img, caption: a.title, url: a.url })} className="group block w-full text-left"><Img src={a.img} alt={a.title} className="h-[136px] w-full rounded-lg object-cover transition-opacity group-hover:opacity-70" /><div className="mt-2 text-[14px]" style={{ color: brand(a.brand).accent }}>{brand(a.brand).short} · {date(a.date)}</div><div className="line-clamp-2 text-[14px] text-sub">{a.title}</div></button></Rise>)}</div>
    <div className="stack mt-8 flex gap-4">{BANNERS.filter(x => filter === 'all' || x.brand === filter).map(x => <button key={x.img} className="flex-1" onClick={() => open({ kind: 'image', src: x.img, caption: `${brand(x.brand).name} · ${t('banner de temporada', 'holiday banner')}` })}><Img src={x.img} alt="Banner" className="h-[140px] w-full rounded-lg object-cover" /></button>)}</div>
    <Source>{t('Imágenes destacadas de cada artículo y banners de temporada publicados en los sitios.', 'Featured images from each article and holiday banners published on the websites.')}</Source></>;
}

function GoogleProfile() {
  const { t, tl, n, open } = useApp();
  const cell = (a: number, b: number) => <>{n(b)} <span className="text-[16px]"><Delta v={change(a, b)} /></span></>;
  const labels = [t('Interacciones', 'Interactions'), t('Clics en la carta', 'Menu clicks'), t('Llamadas', 'Calls'), t('Reservas', 'Bookings'), t('Cómo llegar', 'Directions'), t('Clics al sitio', 'Website clicks')];
  const detail = <div className="flex flex-col gap-6">
    <table className="tabular w-full text-left"><thead><tr><th className="py-2">1–20 nov → 1–20 {t('dic', 'Dec')}</th>{BRANDS.filter(b => GBP[b.id]).map(b => <th key={b.id}>{b.short}</th>)}</tr></thead>
      <tbody>{labels.map((l, i) => <tr key={l} className="border-t border-line"><td className="py-2 text-ink">{l}</td>{BRANDS.filter(b => GBP[b.id]).map(b => <td key={b.id}>{n(GBP[b.id]!.nov20[i])} → {n(GBP[b.id]!.dec20[i])}</td>)}</tr>)}
        {[[t('Vistas · nov', 'Views · Nov'), 'viewsNov'], [t('Vistas · 1–20 dic', 'Views · Dec 1–20'), 'viewsDec'], [t('Búsquedas · nov', 'Searches · Nov'), 'searchNov']].map(([l, k]) => <tr key={k} className="border-t border-line"><td className="py-2 text-ink">{l}</td>{BRANDS.filter(b => GBP[b.id]).map(b => <td key={b.id}>{n(GBP[b.id]![k as 'viewsNov'])}</td>)}</tr>)}
        <tr className="border-t border-line"><td className="py-2 text-ink">{t('Interacciones nov 2026 vs nov 2025', 'Interactions Nov 2026 vs Nov 2025')}</td>{BRANDS.filter(b => GBP[b.id]).map(b => <td key={b.id}><Delta v={GBP[b.id]!.yoyInt} /></td>)}</tr>
      </tbody></table>
    <p>{t('Vistas de 3Eleven y RJ en noviembre: Google las muestra redondeadas. Las búsquedas de diciembre aún no están disponibles.', 'Google rounds November views for 3Eleven and RJ. December searches are not available yet.')}</p>
  </div>;
  return <><Head kicker="Google Business Profile" title={t('Google concentra el mayor alcance', 'Google delivers the widest reach')} />
    <div className="g12 mb-10">
      <div className="col-span-4"><Kpi value={t(`${n(GT.viewsNov / 1000)} mil`, `${n(GT.viewsNov / 1000)}K`)} label={t('Visitantes de los perfiles, sumados · nov', 'Profile viewers, combined · Nov')} /></div>
      <div className="col-span-4"><Kpi i={1} value={GT.searchNov} label={t('Búsquedas que los mostraron · nov', 'Searches that showed them · Nov')} /></div>
      <div className="col-span-4"><Kpi i={2} value={GT.dec20[0]} label={t('Interacciones · 1–20 dic', 'Interactions · Dec 1–20')} note={t(`${n(change(GT.nov20[0], GT.dec20[0]))}% vs 1–20 nov`, `${n(change(GT.nov20[0], GT.dec20[0]))}% vs Nov 1–20`)} /></div>
    </div>
    <table className="tabular w-full text-left text-[22px]">
      <thead className="text-[16px] text-sub"><tr>{[t('Marca · 1–20 dic', 'Brand · Dec 1–20'), labels[0], labels[2], labels[3], labels[4], labels[5], t('Publicaciones', 'Posts')].map(h => <th key={h} className="border-b border-line py-3 font-medium">{h}</th>)}</tr></thead>
      <tbody>{BRANDS.map(b => { const g = GBP[b.id]; return <tr key={b.id} className="border-b border-line">
        <td className="py-4"><span className="mr-4 inline-block size-3 rounded-full" style={{ background: b.accent }} />{b.name}</td>
        {g ? <>{[0, 2, 3, 4, 5].map(i => <td key={i}>{cell(g.nov20[i], g.dec20[i])}</td>)}<td>{g.posts}{g.postsMore ? '+' : ''}</td></> : <td colSpan={6}><Pending>{tl({ es: 'Perfil marcado como duplicado: sin estadísticas', en: 'Profile flagged as duplicate: no statistics' })}</Pending></td>}
      </tr>; })}</tbody>
    </table>
    <div className="mt-6"><Btn onClick={() => open({ kind: 'panel', title: t('Detalle de Google Business Profile', 'Google Business Profile details'), body: detail })}><Info size={16} className="mr-2 inline" />{t('Ver noviembre y detalle', 'View November and details')}</Btn></div>
    <Source>{t('Porcentajes: 1–20 dic vs 1–20 nov. Publicaciones: visibles de noviembre y diciembre (fechas aproximadas de Google).', 'Percentages: Dec 1–20 vs Nov 1–20. Posts: visible from November and December (Google dates are approximate).')}</Source></>;
}

function Reputation() {
  const { t, n } = useApp();
  return <><Head kicker="Online Reputation" title={t('Una reputación sólida: 4.6 a 4.8 estrellas', 'A strong reputation: 4.6 to 4.8 stars')} />
    <table className="tabular w-full text-left text-[24px]"><thead className="text-[16px] text-sub"><tr>{[t('Marca', 'Brand'), t('Global', 'All-time'), t('Reseñas totales', 'Total reviews'), t('Promedio reciente', 'Recent average'), t('Muestra reciente', 'Recent sample'), t('Respondidas', 'Replied')].map(h => <th key={h} className="border-b border-line py-4 font-medium">{h}</th>)}</tr></thead>
      <tbody>{BRANDS.map(b => { const r = (b.sample.replied / b.sample.n) * 100; return <tr key={b.id} className="border-b border-line"><td className="py-6"><span className="mr-4 inline-block size-3 rounded-full" style={{ background: b.accent }} />{b.name}</td><td className="font-semibold">{b.rating}★</td><td>{n(b.reviews)}</td><td>{n(sampleAvg(b), 2)}★</td><td>{b.sample.n}</td><td className={r < 50 ? 'text-neg' : 'text-pos'}>{n(r)}%</td></tr>; })}</tbody></table>
    <Source>{t('Reciente: reseñas que Google fecha como “hace un mes” o menos al 22 dic (aprox. finales de octubre a hoy). No equivale al total de reseñas nuevas del periodo.', 'Recent: reviews Google dates “a month ago” or newer as of Dec 22 (roughly late October to today). Not a count of all new reviews in the period.')}</Source></>;
}

const DIMS: [Dim, string, string][] = [['food', 'Comida', 'Food'], ['service', 'Servicio', 'Service'], ['ambience', 'Ambiente', 'Atmosphere'], ['facility', 'Instalaciones', 'Facilities'], ['value', 'Calidad-precio', 'Value'], ['overall', 'Experiencia general', 'Overall experience']];
function Voice() {
  const { t, tl, n, filter, open } = useApp();
  const list = BRANDS.filter(b => filter === 'all' || b.id === filter);
  const stars = [0, 1, 2, 3, 4].map(i => sum(list.map(b => b.sample.stars[i]))), total = sum(stars);
  const pos = stars[3] + stars[4], neu = stars[2], neg = stars[0] + stars[1];
  return <><Head kicker="Customer Voice" title={t('La comida y el servicio lideran', 'Food and service lead')} right={<BrandFilter />} />
    <div className="g12 flex-1">
      <div className="col-span-4"><Kpi big value={(pos / total) * 100} suffix="%" label={t('Reseñas positivas (4–5★)', 'Positive reviews (4–5★)')} note={`${t('Neutrales', 'Neutral')} ${n((neu / total) * 100)}% · ${t('Negativas', 'Negative')} ${n((neg / total) * 100)}% · n=${total}`} />
        <div className="mt-6 flex h-3 overflow-hidden rounded"><div className="bg-pos" style={{ width: `${(pos / total) * 100}%` }} /><div className="bg-sub" style={{ width: `${(neu / total) * 100}%` }} /><div className="bg-neg" style={{ width: `${(neg / total) * 100}%` }} /></div></div>
      <div className="col-span-4"><div className="mb-3 flex justify-between text-[16px] text-sub"><span>{t('Menciones', 'Mentions')}</span><span>4–5★ / 1–3★</span></div>{DIMS.map(([k, es, en]) => <div key={k} className="tabular flex justify-between border-t border-line py-4 text-[22px]"><span>{t(es, en)}</span><span><span className="text-pos">{sum(list.map(b => b.dims[k][0]))}</span> <span className="text-sub">/</span> <span className="text-neg">{sum(list.map(b => b.dims[k][1]))}</span></span></div>)}</div>
      <div className="col-span-4 flex flex-col gap-7">{(filter === 'all' ? [BRANDS[1], BRANDS[4], BRANDS[0]] : list).map(b => <blockquote key={b.id} className="m-0 border-l-4 pl-6" style={{ borderColor: b.accent }}><p className="m-0 text-[24px] leading-snug">“{b.quote.text}”</p><a href={maps(b)} target="_blank" rel="noreferrer" className="text-[14px] text-sub hover:text-accent">{b.quote.who} · {b.short} · Google</a></blockquote>)}
        <div><Btn onClick={() => open({ kind: 'panel', title: t('Fortalezas y oportunidades', 'Strengths and opportunities'), body: <table className="w-full text-left"><thead><tr><th>{t('Marca', 'Brand')}</th><th>{t('Fortaleza', 'Strength')}</th><th>{t('Oportunidad', 'Opportunity')}</th></tr></thead><tbody>{BRANDS.map(b => <tr key={b.id} className="border-t border-line"><td className="py-3 text-ink">{b.short}</td><td>{tl(b.strength)}</td><td>{tl(b.opportunity)}</td></tr>)}</tbody></table> })}>{t('Fortalezas y oportunidades', 'Strengths and opportunities')}</Btn></div></div>
    </div>
    <Source>{t('Muestra de reseñas recientes; dimensiones detectadas por palabras clave en el texto. Una reseña puede mencionar varias.', 'Sample of recent reviews; dimensions detected by keywords in the text. One review may mention several.')}</Source></>;
}

function Numbered({ items }: { items: [string, string][] }) {
  return <div className="flex flex-1 flex-col justify-center">{items.map(([a, b], i) => <Rise key={a} i={i} className="g12 items-baseline border-t border-line py-6"><div className="tabular col-span-1 text-[32px] text-accent">{i + 1}</div><div className="col-span-5 text-[36px] font-semibold tracking-[-0.02em]">{a}</div><div className="col-span-6 text-[22px] text-sub">{b}</div></Rise>)}</div>;
}
function Insights() {
  const { t, n } = useApp(); const moaks = brand('moaks');
  return <><Head kicker="Key Insights" title={t('Lo que aprendimos', 'What we learned')} />
    <Numbered items={[
      [t('El antojo gana', 'Cravings win'), t('Shorts muy breves de postre y comida lideran las vistas.', 'Very short dessert and food Shorts lead views.')],
      [t('La constancia pesa', 'Consistency matters'), t('Sin videos nuevos, las vistas semanales cayeron con fuerza.', 'Without new videos, weekly views fell sharply.')],
      [t('Google pide atención', 'Google needs attention'), t(`Interacciones ${n(change(GT.nov20[0], GT.dec20[0]))}% vs mismos días de noviembre; las reservas pasaron de ${GT.nov20[3]} a ${GT.dec20[3]}.`, `Interactions ${n(change(GT.nov20[0], GT.dec20[0]))}% vs the same November days; bookings went from ${GT.nov20[3]} to ${GT.dec20[3]}.`)],
      [t('La reputación es un activo', 'Reputation is an asset'), t(`${n(TOTAL.reviews)} reseñas acumuladas y calificaciones de 4.6 o más.`, `${n(TOTAL.reviews)} all-time reviews, ratings of 4.6 or higher.`)],
      [t("Moak's necesita arreglo", "Moak's needs a fix"), t(`Perfil duplicado en la cuenta y ${n((moaks.sample.replied / moaks.sample.n) * 100)}% de reseñas recientes respondidas.`, `Duplicate profile in the account and ${n((moaks.sample.replied / moaks.sample.n) * 100)}% of recent reviews replied.`)],
    ]} /></>;
}
function Next() {
  const { t } = useApp();
  return <><Head kicker="What's Next" title={t('Próximos pasos', 'Next steps')} />
    <Numbered items={[
      [t('Publicar cada semana', 'Publish every week'), t('2 o 3 Shorts por canal, programados sin huecos.', '2 to 3 Shorts per channel, scheduled with no gaps.')],
      [t('Escalar lo que funciona', 'Scale what works'), t('Primeros planos de antojo, probados en las seis marcas.', 'Craving close-ups, tested across all six brands.')],
      [t("Recuperar Moak's", "Recover Moak's"), t('Resolver el perfil duplicado y responder las reseñas de 1 a 3 estrellas.', 'Resolve the duplicate profile and reply to 1 to 3 star reviews.')],
      [t('Preparar el 1.er trimestre', 'Prepare Q1'), t("Valentine's Day, St. Patrick's Day y eventos privados.", "Valentine's Day, St. Patrick's Day and private events.")],
      [t('Completar la medición', 'Complete measurement'), t('YouTube desde el 1 de noviembre y cierre completo de diciembre.', 'YouTube from November 1 and full December close.')],
    ]} /></>;
}

export const SLIDES: { title: string; render: () => ReactNode }[] = [
  { title: 'Digital Performance Report', render: () => <Cover /> },
  { title: 'Executive Overview', render: () => <Overview /> },
  { title: 'Work Delivered', render: () => <Work /> },
  { title: 'Digital Ecosystem', render: () => <Ecosystem /> },
  { title: 'YouTube Overview', render: () => <YouTubeOverview /> },
  { title: 'Growth & Performance', render: () => <Growth /> },
  { title: 'Top Performing Content', render: () => <TopContent /> },
  ...BRANDS.map(b => ({ title: b.name, render: () => <BrandSlide id={b.id} /> })),
  { title: 'Content Strategy', render: () => <Strategy /> },
  { title: 'Content Showcase', render: () => <Showcase /> },
  { title: 'Google Business Profile', render: () => <GoogleProfile /> },
  { title: 'Online Reputation', render: () => <Reputation /> },
  { title: 'Customer Voice', render: () => <Voice /> },
  { title: 'Key Insights', render: () => <Insights /> },
  { title: "What's Next", render: () => <Next /> },
];
