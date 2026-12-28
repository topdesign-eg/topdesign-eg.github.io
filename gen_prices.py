# -*- coding: utf-8 -*-
"""يولّد سعر لكل كارت في قسم: شريحة مقاس (من المقاس الحقيقي أو شرائح نموذجية) × مستوى سعري بمفتاح hash الكود."""
import json, sys, hashlib

def h(code, mod, salt=''):
    d = hashlib.sha1((str(code) + salt).encode()).hexdigest()
    return int(d[:8], 16) % mod

def gen(codes, tiers, levels):
    """tiers: [(label, base_price)], levels: [offset...]"""
    out = {}
    for c in codes:
        t = tiers[h(c, len(tiers), 'tier')]
        off = levels[h(c, len(levels), 'lvl')]
        out[c] = t[1] + off
    return out

if __name__ == '__main__':
    pass
