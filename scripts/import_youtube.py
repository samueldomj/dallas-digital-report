"""Convierte las exportaciones de YouTube Studio (datos/youtube/*.zip, pestaña Contenido)
en src/data/youtube.json. Uso: npm run datos"""
import csv, datetime as dt, glob, io, json, os, re, zipfile

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
KEYS = {'3eleven': '3eleven', 'rj ': 'rj', 'chets': 'chets', 'liam': 'liams', 'moaks': 'moaks', 'mas street': 'mas'}
out = {}
for path in sorted(glob.glob(os.path.join(ROOT, 'datos/youtube/*.zip'))):
    name = os.path.basename(path)
    brand = next((v for k, v in KEYS.items() if k in name.lower()), None)
    if not brand:
        print('Sin marca reconocida:', name); continue
    start, end = re.findall(r'\d{4}-\d{2}-\d{2}', name)[:2]
    files = {}
    z = zipfile.ZipFile(path)
    for n in z.namelist():
        kind = 'table' if 'tabla' in n.lower() or 'table' in n.lower() else 'totals' if 'total' in n.lower() else 'chart'
        files[kind] = list(csv.DictReader(io.StringIO(z.read(n).decode('utf-8-sig'))))
    total, rows = files['table'][0], files['table'][1:]
    videos = []
    for r in rows:
        if not r['Vistas']:
            continue
        pub = dt.datetime.strptime(r['Tiempo de publicación del video'], '%b %d, %Y').date().isoformat()
        videos.append(dict(id=r['Contenido'], title=r['Título del video'], published=pub,
                           seconds=int(r['Duración'] or 0), views=int(r['Vistas']),
                           hours=float(r['Horas de reproducción'] or 0), subs=int(r['Suscriptores'] or 0)))
    out[brand] = dict(
        start=start, end=end,
        views=int(total['Vistas']), hours=float(total['Horas de reproducción']), subs=int(total['Suscriptores']),
        impressions=int(total['Impresiones de miniaturas']), ctr=float(total['Tasa de clics de las miniaturas (%)']),
        videos=sorted(videos, key=lambda v: -v['views']),
        series=[[r['Fecha'], int(r['Vistas'])] for r in files['totals']])
json.dump(out, open(os.path.join(ROOT, 'src/data/youtube.json'), 'w'), ensure_ascii=False, indent=1)
print('OK', {k: v['views'] for k, v in out.items()})
