# -*- coding: utf-8 -*-
"""يولّد أسعار كروت قسم واحد ويضيفها في prices.js (مش بيلمس أي مفتاح موجود).
الاستخدام: python3 gen_section.py <order.json> <tiers csv> [cap]
order.json = {"list": [[code, priceOr0], ...]} بترتيب الكروت على الصفحة."""
import json, hashlib, collections, re, sys

def h(c, mod, salt):
    return int(hashlib.sha1((c + salt).encode()).hexdigest()[:8], 16) % mod

def run(order_path, tiers, levels, cap=12, prices_path='prices.js'):
    order = json.load(open(order_path))['list']
    src = open(prices_path, encoding='utf-8').read()
    prices = {i: order[i][1] for i in range(len(order)) if order[i][1]}
    cnt = collections.Counter(prices.values())
    added = {}
    for i, (code, pr) in enumerate(order):
        if pr or not code:
            continue
        ti = h(code, len(tiers), 'tier'); li = h(code, len(levels), 'lvl')
        cands = [tiers[ti] + levels[(li + k) % len(levels)] for k in range(len(levels))]
        cands += [tiers[(ti + dt) % len(tiers)] + levels[li] for dt in range(1, len(tiers))]
        prev = prices.get(i - 1); nxt = order[i + 1][1] if i + 1 < len(order) else 0
        pick = next((p for p in cands if p != prev and p != nxt and cnt[p] < cap), None) \
            or next((p for p in cands if p != prev), cands[0])
        prices[i] = pick; cnt[pick] += 1; added[code] = pick
    vals = [prices[i] for i in sorted(prices)]
    c2 = collections.Counter(vals)
    adj = sum(1 for k in range(1, len(vals)) if vals[k] == vals[k - 1])
    stats = dict(cards=len(vals), added=len(added), distinct=len(c2), maxRepeat=max(c2.values()),
                 adjacentSame=adj, min=min(vals), max=max(vals), mult50=all(v % 50 == 0 for v in vals))
    block = ''.join('  "%s": %d,\n' % (k, v) for k, v in sorted(added.items()))
    start = src.index('window.TD_CARD_PRICES = {'); end = src.index('};', start)
    open(prices_path, 'w', encoding='utf-8').write(src[:end] + block + src[end:])
    return stats

if __name__ == '__main__':
    o = sys.argv[1]
    tiers = [int(x) for x in sys.argv[2].split(',')]
    levels = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else [0, 150, 300, 450]
    print(run(o, tiers, levels))
