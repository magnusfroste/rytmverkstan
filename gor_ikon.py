#!/usr/bin/env python3
"""Ikoner för Rytmverkstan: taktens slag som tre staplar (hög, låg, hög) på appens blå."""
from PIL import Image, ImageDraw

INK = (46, 94, 140)
PAPER = (251, 247, 239)
GOLD = (232, 185, 74)


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), INK)
    d = ImageDraw.Draw(im)
    # taktlinjen: en pappersremsa under staplarna
    d.rounded_rectangle([S * 0.14, S * 0.72, S * 0.86, S * 0.80], radius=S * 0.04, fill=PAPER)
    # tre slag: hög, låg, hög – läsbara även vid 48 px
    hojd = [0.46, 0.26, 0.46]
    for i, h in enumerate(hojd):
        x = S * (0.20 + i * 0.24)
        w = S * 0.14
        topp = S * (0.72 - h)
        d.rounded_rectangle([x, topp, x + w, S * 0.72], radius=w * 0.35, fill=PAPER)
    # ettan är starkast: en guldplupp ovanpå första slaget
    d.ellipse([S * 0.20 + S * 0.14 * 0.5 - S * 0.055, S * 0.72 - S * 0.46 - S * 0.10,
               S * 0.20 + S * 0.14 * 0.5 + S * 0.055, S * 0.72 - S * 0.46 + S * 0.01], fill=GOLD)
    im = im.resize((size, size), Image.LANCZOS)
    if maskable:
        full = Image.new("RGB", (size, size), INK)
        inner = im.resize((int(size * 0.72), int(size * 0.72)), Image.LANCZOS)
        full.paste(inner, (int(size * 0.14), int(size * 0.14)))
        return full
    return im


BASE = "/opt/data/projects/skolappar-next/rytmverkstan/public"
for s in (192, 512):
    draw(s).save(f"{BASE}/icon-{s}.png")
draw(512, True).save(f"{BASE}/icon-maskable-512.png")
draw(180).save(f"{BASE}/apple-touch-icon.png")
draw(48).save(f"{BASE}/favicon-48.png")
print("klart")
