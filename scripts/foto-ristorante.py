# Ottimizza le foto di ristorante e locale (cartelle "export def" ed "export locale" di Andrei).
# Uso: python3 scripts/foto-ristorante.py "<cartella che contiene export def/ ed export locale/>"
# Crea assets/img/ristorante/<nome>.webp (2000px) e <nome>-sm.webp (900px).
import sys, os
from PIL import Image, ImageOps
Image.MAX_IMAGE_PIXELS = None
SCELTE = {
  'locale-bar': 'export locale/locale_21.jpg',
  'locale-sala': 'export locale/locale_3.jpg',
  'locale-sala-quadro': 'export locale/locale_7.jpg',
  'locale-angolo': 'export locale/locale_10.jpg',
  'locale-bancone': 'export locale/locale_15.jpg',
  'locale-tappi': 'export locale/locale_25.jpg',
  'cucina-mamma': 'export def/locanda_63.jpg',
  'cucina-forno-pizza': 'export def/locanda_47.jpg',
  'piatto-strangolapreti': 'export def/locanda_66.jpg',
  'piatto-strangolapreti-alto': 'export def/locanda_68.jpg',
  'piatto-risotto': 'export def/locanda_70.jpg',
  'piatto-salmone': 'export def/locanda_74.jpg',
  'piatto-tagliata': 'export def/locanda_82.jpg',
  'piatto-tagliata-alto': 'export def/locanda_81.jpg',
  'piatto-hamburger': 'export def/locanda_86.jpg',
  'piatto-hamburger-alto': 'export def/locanda_90.jpg',
  'pizza': 'export def/locanda_96.jpg',
  'pizza-alto': 'export def/locanda_94.jpg',
  'pizza-tavola': 'export def/locanda_97.jpg',
  'piatto-risotto-alto': 'export def/locanda_72.jpg',
}
src, out = sys.argv[1], 'assets/img/ristorante'
os.makedirs(out, exist_ok=True)
for name, f in SCELTE.items():
    if os.path.exists(f'{out}/{name}-sm.webp'): continue
    im = ImageOps.exif_transpose(Image.open(os.path.join(src, f))).convert('RGB')
    for suf, size, q in (('', 2000, 80), ('-sm', 900, 76)):
        c = im.copy(); c.thumbnail((size, size), Image.LANCZOS)
        c.save(f'{out}/{name}{suf}.webp', 'WEBP', quality=q, method=6)
    print(name, '<-', f, im.size)
