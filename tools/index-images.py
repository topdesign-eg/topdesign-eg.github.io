#!/usr/bin/env python3
"""يبني فهرس بصمات الصور (dHash) اللي العارض بيستخدمه في «صور قريبة».

بيقرأ كل الصور المربوطة في صفحات الموقع + صور المعرض التوضيحي (pin/PS-*.webp)
ويكتب sim/base.js و sim/s-<cat>.js من جديد — نفس الصيغة اللي pixel.js بيقراها.
شغّله بعد أي صور جديدة تتنزل: python3 tools/index-images.py
"""
import os, re, json, glob, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIZE = (9, 8)

# صفحة الموقع -> قيمة القسم اللي الكروت بتستخدمها (data-cat / PAGECAT)
PAGECAT = {
    'kitchens': 'kitchens', 'dressing': 'dressing', 'bedrooms': 'bedrooms',
    'living': 'living', 'corners': 'corners', 'dining': 'dining',
    'tv-units': 'tv-units', 'wardrobes': 'wardrobes', 'kids': 'kids',
    'library': 'library', 'desks': 'desks', 'entry': 'entry', 'bath': 'bath',
    'catalog': 'gallery', 'about': 'realwork', 'index': 'realwork',
}

PREFIX_CAT = {
    'BH': 'bath', 'KT': 'kitchens', 'DR': 'dressing', 'BR': 'bedrooms',
    'LV': 'living', 'DN': 'dining', 'TV': 'tv-units', 'WR': 'wardrobes',
    'KD': 'kids', 'LB': 'library', 'DK': 'desks', 'EN': 'entry',
    'CN': 'corners', 'RW': 'realwork', 'IL': 'gallery', 'GAL': 'gallery',
}

IMG_RE = re.compile(r'(?:^|["\'(/])((?:p/|d/|g/|pin/)?[A-Za-z0-9_\-]+\.webp)')
PS_RE = re.compile(r'pin/(PS-\d+)\.webp')


def signature(path):
    """بصمة الشكل (dHash) + متوسط اللون (RGB) — الاتنين من نفس التصغير."""
    im = Image.open(path).convert('RGB').resize(SIZE, Image.LANCZOS)
    px = list(im.getdata())
    W, H = SIZE
    grey, rs, gs, bs = [], 0, 0, 0
    for (r, g, b) in px:
        rs += r; gs += g; bs += b
        grey.append(0.299 * r + 0.587 * g + 0.114 * b)
    n = len(px)
    bits = []
    for y in range(H):
        row = y * W
        for x in range(W - 1):
            bits.append('1' if grey[row + x + 1] > grey[row + x] else '0')
    h = ''.join(format(int(''.join(bits[i:i + 4]), 2), 'x') for i in range(0, 64, 4))
    col = '%02x%02x%02x' % (round(rs / n), round(gs / n), round(bs / n))
    # اللون الغالب للوحدة: أكتر لون متكرر بعد استبعاد الأبيض/الأسود (الحيطة والأرضية)
    bins = {}
    for (r, g, b) in px:
        mx, mn = max(r, g, b), min(r, g, b)
        if mx > 235 and mn > 210:      # أبيض/بيج فاتح جدًا
            continue
        if mx < 45:                    # أسود
            continue
        k = (r >> 5, g >> 5, b >> 5)
        bins[k] = bins.get(k, 0) + 1
    if bins:
        k = max(bins, key=bins.get)
        dom = '%02x%02x%02x' % (k[0] * 32 + 16, k[1] * 32 + 16, k[2] * 32 + 16)
    else:
        dom = col
    return h, col, dom


def dhash(path):
    im = Image.open(path).convert('L').resize(SIZE, Image.LANCZOS)
    px = list(im.getdata())
    W, H = SIZE
    bits = []
    for y in range(H):
        row = y * W
        for x in range(W - 1):
            bits.append('1' if px[row + x + 1] > px[row + x] else '0')
    return ''.join(format(int(''.join(bits[i:i + 4]), 2), 'x') for i in range(0, 64, 4))


def norm_src(s):
    return s.lstrip('./')


def code_of(src):
    name = os.path.basename(src)
    stem = os.path.splitext(name)[0]
    if stem.endswith('-s'):
        stem = stem[:-2]
    return stem.upper()


def collect():
    """يرجع (base, pin): base = {src: {code, cat, pri}}, pin = {name: cat}"""
    base, pin = {}, {}
    # 1) صور الأقسام من ملفات s/<page>.js
    for f in sorted(glob.glob(os.path.join(ROOT, 's', '*.js'))):
        page = os.path.splitext(os.path.basename(f))[0]
        cat = PAGECAT.get(page, page)
        txt = open(f, encoding='utf-8', errors='ignore').read()
        for m in IMG_RE.finditer(txt):
            src = norm_src(m.group(1))
            if src.startswith('pin/'):
                pin.setdefault(os.path.splitext(os.path.basename(src))[0], cat)
                continue
            e = base.setdefault(src, {'code': code_of(src), 'cat': cat, 'pri': 2})
            e['pri'] = min(e['pri'], 2)
    # 2) من الـHTML: data-cat بيغلب، وبعده قسم الصفحة
    for f in sorted(glob.glob(os.path.join(ROOT, '*.html'))):
        page = os.path.splitext(os.path.basename(f))[0]
        cat = PAGECAT.get(page, 'gallery')
        txt = open(f, encoding='utf-8', errors='ignore').read()
        # كروت فيها data-cat: نربط الصور اللي جوه نفس الوسم
        for m in re.finditer(r'<(article|figure|div)\b[^>]*data-cat="([^"]+)"[^>]*>(.{0,600}?)</\1>', txt, re.S):
            c = m.group(2)
            for mm in IMG_RE.finditer(m.group(3)):
                src = norm_src(mm.group(1))
                if src.startswith('pin/'):
                    pin.setdefault(os.path.splitext(os.path.basename(src))[0], c)
                    continue
                e = base.setdefault(src, {'code': code_of(src), 'cat': c, 'pri': 0})
                e['pri'] = min(e['pri'], 0)
                e['cat'] = c
        for mm in IMG_RE.finditer(txt):
            src = norm_src(mm.group(1))
            if src.startswith('pin/'):
                pin.setdefault(os.path.splitext(os.path.basename(src))[0], cat)
                continue
            e = base.setdefault(src, {'code': code_of(src), 'cat': cat, 'pri': 3})
    # 3) كتالوج pin الموجود (نحافظ على تصنيفه)
    for f in sorted(glob.glob(os.path.join(ROOT, 'sim', 's-*.js'))):
        cat = os.path.splitext(os.path.basename(f))[0][2:]
        txt = open(f, encoding='utf-8', errors='ignore').read()
        for name in re.findall(r'\["([A-Za-z0-9_\-]+)"', txt):
            pin[name] = cat
    # 3.5) أي صورة في جذر الموقع مش مربوطة في صفحة: ناخد قسمها من بادئة الكود
    for f in sorted(glob.glob(os.path.join(ROOT, '*.webp'))):
        name = os.path.basename(f)
        if name.startswith('logo') or name.startswith('favicon'):
            continue
        if name in base:
            continue
        code = code_of(name)
        pre = code.split('-')[0]
        base[name] = {'code': code, 'cat': PREFIX_CAT.get(pre, 'gallery'), 'pri': 9}
    # 4) كل صور pin اللي على الديسك ومش متصنفة
    for p in sorted(glob.glob(os.path.join(ROOT, 'pin', '*.webp'))):
        name = os.path.splitext(os.path.basename(p))[0]
        pin.setdefault(name, None)
    return base, pin


def main():
    base, pin = collect()
    # امسح المكرر بنفس الكود، وخلّي الأفضلية للنسخة اللي الكروت بتستخدمها
    bycode = {}
    for src, e in base.items():
        if not os.path.exists(os.path.join(ROOT, src)):
            continue
        k = e['code']
        cur = bycode.get(k)
        if cur is None or (e['pri'], -len(src)) < (cur[1]['pri'], -len(cur[0])):
            bycode[k] = (src, e)
    realmap = {}
    rp = os.path.join(ROOT, 'pin', 'real-types.json')
    if os.path.exists(rp):
        realmap = json.load(open(rp, encoding='utf-8'))
    for k, e in list(bycode.items()):
        low = e[1]['code'].lower()
        if low in realmap:
            e[1]['cat'] = realmap[low]
    base_entries, fail = [], 0
    for k, (src, e) in sorted(bycode.items()):
        try:
            h, col, dom = signature(os.path.join(ROOT, src))
        except Exception:
            fail += 1
            continue
        base_entries.append([src, e['code'], e['cat'], h, col, dom])

    groups, pfail, pdone = {}, 0, 0
    for name, cat in sorted(pin.items()):
        p = os.path.join(ROOT, 'pin', name + '.webp')
        if not os.path.exists(p):
            continue
        try:
            h, col, dom = signature(p)
        except Exception:
            pfail += 1
            continue
        pdone += 1
        groups.setdefault(cat or 'gallery', []).append([name, h, col, dom])

    # صور الشغل المنفذ (مضمّنة base64 في real-*.js) — بصماتها محسوبة مسبقًا
    rp2 = os.path.join(ROOT, 'pin', 'real-index.json')
    if os.path.exists(rp2):
        for e in json.load(open(rp2, encoding='utf-8')):
            low = str(e[0]).lower()
            if low in realmap:
                e[2] = realmap[low]
            base_entries.append(e[:7])

    # صور مستضافة في ريبو الصور المنفصل (بصماتها محسوبة عند التجهيز)
    rem = os.path.join(ROOT, 'pin', 'remote-index.json')
    remote = []
    if os.path.exists(rem):
        for e in json.load(open(rem, encoding='utf-8')):
            remote.append([e['f'], e['c'], e['s'], e['h'], e.get('col', '808080'), e.get('dom', e.get('col', '808080'))])
    base_entries.extend(remote)

    os.makedirs(os.path.join(ROOT, 'sim'), exist_ok=True)
    with open(os.path.join(ROOT, 'sim', 'base.js'), 'w', encoding='utf-8') as fh:
        fh.write('window.TD_SIM=window.TD_SIM||{};TD_SIM["_base"]=')
        fh.write(json.dumps(base_entries, ensure_ascii=False, separators=(',', ':')))
        fh.write(';\n')
    for cat, arr in groups.items():
        with open(os.path.join(ROOT, 'sim', 's-%s.js' % cat), 'w', encoding='utf-8') as fh:
            fh.write('window.TD_SIM=window.TD_SIM||{};TD_SIM["%s"]=' % cat)
            fh.write(json.dumps(arr, ensure_ascii=False, separators=(',', ':')))
            fh.write(';\n')
    files = sorted([os.path.basename(x) for x in glob.glob(os.path.join(ROOT, '*.webp'))] +
                   [os.path.basename(x) for x in glob.glob(os.path.join(ROOT, 'pin', '*.webp'))])
    import hashlib
    man = {'built_at': __import__('datetime').datetime.utcnow().strftime('%Y-%m-%dT%H:%M:%SZ'),
           'base': len(base_entries), 'pin': pdone,
           'files': len(files), 'list_hash': hashlib.sha1('\n'.join(files).encode()).hexdigest()[:16]}
    with open(os.path.join(ROOT, 'sim', 'index-manifest.json'), 'w', encoding='utf-8') as fh:
        json.dump(man, fh, ensure_ascii=False)
    print(json.dumps({'base': len(base_entries), 'base_failed': fail,
                      'pin': pdone, 'pin_failed': pfail,
                      'groups': {k: len(v) for k, v in sorted(groups.items())},
                      'manifest': man},
                     ensure_ascii=False))


if __name__ == '__main__':
    main()
