"""Сжимает картинки внутри PDF: JPEG для цвета, отдельная маска, повторы хранятся один раз."""
import sys, io, zlib, hashlib, pikepdf, numpy as np
from PIL import Image, ImageFilter
from pikepdf import Name, Stream
def run(src, dst, title):
    pdf = pikepdf.open(src); seen = {}; repl = {}
    for o in list(pdf.objects):
        if not isinstance(o, Stream) or o.get('/Subtype') != Name.Image or '/SMask' not in o: continue
        try: rgb = pikepdf.PdfImage(o).as_pil_image().convert('RGB'); a = pikepdf.PdfImage(o.SMask).as_pil_image().convert('L')
        except Exception: continue
        w, h = rgb.size; k = min(1, 1100 / max(w, h)) if max(w, h) > 300 else 1
        if k < 1: rgb = rgb.resize((round(w*k), round(h*k)), Image.LANCZOS); a = a.resize(rgb.size, Image.LANCZOS)
        key = hashlib.md5(rgb.tobytes() + a.tobytes()).hexdigest()
        if key in seen: repl[o.objgen] = seen[key]; continue
        # цвет под прозрачными краями: растягиваем соседний, чтобы не было тёмной каймы
        x = np.asarray(rgb, np.float32); m = (np.asarray(a, np.float32) / 255)[..., None]; out = x.copy(); known = m > .02
        for r in (2, 6, 18):
            n = np.stack([np.asarray(Image.fromarray(((x*known)[..., c]).astype('uint8')).filter(ImageFilter.BoxBlur(r)), np.float32) for c in range(3)], -1)
            d = np.asarray(Image.fromarray((known[..., 0]*255).astype('uint8')).filter(ImageFilter.BoxBlur(r)), np.float32)[..., None] / 255
            f = np.where(d > .02, n / np.maximum(d, .02), 0); hole = (~known) & (d > .02); out = np.where(hole, f, out); x = out; known = known | hole
        out = np.where(known, out, 255)
        b = io.BytesIO(); Image.fromarray(np.clip(out, 0, 255).astype('uint8')).save(b, 'JPEG', quality=86, optimize=True, subsampling=0)
        sm = Stream(pdf, zlib.compress(a.tobytes(), 9), Type=Name.XObject, Subtype=Name.Image, Width=a.width, Height=a.height, ColorSpace=Name.DeviceGray, BitsPerComponent=8, Filter=Name.FlateDecode)
        o.write(b.getvalue(), filter=Name.DCTDecode)
        for q in ('/DecodeParms', '/Decode'):
            if q in o: del o[q]
        o.Width, o.Height, o.ColorSpace, o.BitsPerComponent, o.SMask = a.width, a.height, Name.DeviceRGB, 8, pdf.make_indirect(sm)
        seen[key] = o
    for o in pdf.objects:
        if isinstance(o, (Stream, pikepdf.Dictionary)):
            r = o if '/XObject' in o else o.get('/Resources')
            xo = r.get('/XObject') if r is not None and hasattr(r, 'get') else None
            if xo is None: continue
            for n, v in list(xo.items()):
                if v.is_indirect and v.objgen in repl: xo[n] = repl[v.objgen]
    for pg in pdf.pages:  # точный размер 390x844 px, без белой полоски по краю
        x0, y0, x1, y1 = [float(v) for v in pg.MediaBox]; box = [x0, y1 - 633, x0 + 292.5, y1]
        pg.MediaBox = box; pg.CropBox = box
    with pdf.open_metadata(set_pikepdf_as_editor=False) as md: md['dc:title'] = title
    pdf.docinfo['/Title'] = title; pdf.docinfo['/Author'] = 'Stellas Deutsch'
    pdf.Root.ViewerPreferences = pikepdf.Dictionary(DisplayDocTitle=True); pdf.Root.PageLayout = Name.OneColumn
    pdf.remove_unreferenced_resources(); pdf.save(dst, object_stream_mode=pikepdf.ObjectStreamMode.generate, compress_streams=True, recompress_flate=True)
if __name__ == '__main__': run(*sys.argv[1:4])
