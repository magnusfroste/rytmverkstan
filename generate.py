#!/usr/bin/env python3
"""generate.py – samlar exakt de meningar appen säger till stemmer.json."""
import json
import os
import subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
JS = """
const fs = require('fs');
require('./public/data.js');
const D = globalThis.RV;
const ut = [D.FRASER.start, ...D.FRASER.niva, D.FRASER.fel1, D.FRASER.fel2,
  D.FRASER.klarniva, D.FRASER.klar, D.FRASER.lyssna, D.FRASER.min];
for (const u of D.UPPGIFTER) { ut.push(u.text); ut.push('Rätt! ' + u.forklaring); }
console.log(JSON.stringify([...new Set(ut)], null, 1));
"""
out = subprocess.run(["node", "-e", JS], cwd=HERE, capture_output=True, text=True)
assert out.returncode == 0, out.stderr
lista = json.loads(out.stdout)
with open(os.path.join(HERE, "stemmer.json"), "w", encoding="utf-8") as f:
    json.dump(lista, f, ensure_ascii=False, indent=1)
print(len(lista), "meningar")
