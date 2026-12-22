"""PDF ligero (imágenes JPEG, sin enlaces) para enviar. Requiere Pillow y Google Chrome.
Uso: npm run build && python3 scripts/pdf_ligero.py"""
import os, subprocess, tempfile
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
Image.MAX_IMAGE_PIXELS = None
os.makedirs(os.path.join(ROOT, 'entrega'), exist_ok=True)
for lang in ('es', 'en'):
    with tempfile.TemporaryDirectory() as tmp:
        shot = os.path.join(tmp, 'all.png')
        subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', f'--user-data-dir={tmp}/p',
                        '--window-size=1920,21600', '--virtual-time-budget=25000', '--timeout=60000',
                        f'--screenshot={shot}', f'file://{ROOT}/dist/index.html?print=1&lang={lang}'],
                       check=True, capture_output=True)
        full = Image.open(shot).convert('RGB')
        pages = [full.crop((0, i * 1080, 1920, (i + 1) * 1080)) for i in range(20)]
        pages[0].save(os.path.join(ROOT, f'entrega/reporte-dallas-{lang}.pdf'), save_all=True,
                      append_images=pages[1:], resolution=144, quality=86)
