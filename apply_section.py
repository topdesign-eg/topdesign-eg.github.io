# -*- coding: utf-8 -*-
"""أسعار قسم واحد: توزيع بالتساوي على كل المستويات بترتيب الصفحة، من غير تكرار متجاور.
الاستخدام: python3 apply_section.py dom.json 31000,35000,39400 [levels]"""
import json, hashlib, collections, re, sys

def run(dom_path, tiers, levels):
    dom = json.load(open(dom_path))['list']
    codes = [c for c, p in dom]
    combos = [t + l for t in tiers for l in levels]
    def hh(c): return int(hashlib.sha1(c.encode()).hexdigest()[:8], 16)
    ranked = sorted(codes, key=hh)
    assign = {c: combos[i % len(combos)] for i, c in enumerate(ranked)}
    vals = [assign[c] for c in codes]
    for i in range(1, len(vals)):
        if vals[i] == vals[i - 1]:
            for k in range(1, len(combos)):
                cand = combos[(combos.index(vals[i]) + k) % len(combos)]
                nxt = vals[i + 1] if i + 1 < len(vals) else None
                if cand != vals[i - 1] and cand != nxt:
                    assign[codes[i]] = cand; vals[i] = cand; break
    cnt = collections.Counter(vals)
    stats = dict(cards=len(vals), distinct=len(cnt), maxRepeat=max(cnt.values()),
                 adjacentSame=sum(1 for i in range(1, len(vals)) if vals[i] == vals[i - 1]),
                 min=min(vals), max=max(vals), mult50=all(v % 50 == 0 for v in vals))
    src = open('prices.js', encoding='utf-8').read()
    start = src.index('window.TD_CARD_PRICES = {') + len('window.TD_CARD_PRICES = ')
    end = src.index('};', start) + 1
    obj = json.loads(re.sub(r',(\s*})', r'\1', src[start:end]))
    obj.update(assign)
    body = '{\n' + ''.join('  "%s": %d,\n' % (k, v) for k, v in obj.items()) + '}'
    open('prices.js', 'w', encoding='utf-8').write(src[:start] + body + src[end:])
    return stats

if __name__ == '__main__':
    tiers = [int(x) for x in sys.argv[2].split(',')]
    levels = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else [0, 100, 200, 300, 400, 500]
    print(run(sys.argv[1], tiers, levels))
