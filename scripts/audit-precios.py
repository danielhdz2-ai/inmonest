#!/usr/bin/env python3
"""Compara precios: catálogo vs checkout vs constantes _PRECIO."""
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1] / "src"

cat_text = (root / "lib/gestoria-catalogo.ts").read_text(encoding="utf-8")
catalog = {}
for m in re.finditer(r"'([a-z0-9-]+)':\s*\{[^}]*?precio:\s*(\d+)", cat_text, re.S):
    catalog[m.group(1)] = int(m.group(2))

for alias, canon in [
    ("alquiler-vivienda-lau", "contrato-alquiler"),
    ("contrato-alquiler-temporal", "alquiler-temporada"),
    ("alquiler-habitacion", "alquiler-habitaciones"),
]:
    if canon in catalog:
        catalog[alias] = catalog[canon]

chk = (root / "app/api/gestoria/checkout/route.ts").read_text(encoding="utf-8")
checkout = dict(re.findall(r"'([a-z0-9-]+)':\s*\{[^}]*?price_eur:\s*(\d+)", chk))
checkout = {k: int(v) for k, v in checkout.items()}

wh = (root / "app/api/webhooks/stripe/route.ts").read_text(encoding="utf-8")
webhook = dict(re.findall(r"'([a-z0-9-]+)':\s*\{[^}]*?price_eur:\s*(\d+)", wh))
webhook = {k: int(v) for k, v in webhook.items()}

print("=== CATÁLOGO vs CHECKOUT ===")
for k in sorted(set(catalog) | set(checkout)):
    c, ch = catalog.get(k), checkout.get(k)
    if c != ch:
        print(f"  {k}: catálogo={c} checkout={ch}")

print("\n=== CHECKOUT vs WEBHOOK ===")
for k in sorted(set(checkout) | set(webhook)):
    if checkout.get(k) != webhook.get(k):
        print(f"  {k}: checkout={checkout.get(k)} webhook={webhook.get(k)}")

consts = {}
for p in root.glob("lib/**/*.ts"):
    t = p.read_text(encoding="utf-8", errors="ignore")
    for m in re.finditer(r"export const ([A-Z0-9_]+) = (\d+)", t):
        if "PRECIO" in m.group(1):
            consts[m.group(1)] = (int(m.group(2)), p.relative_to(root.parent))

slug_map = {
    "ALQUILER_HABITACION_PRECIO": "alquiler-habitaciones",
    "CONTRATO_ARRAS_PREMIUM_PRECIO": "arras-penitenciales",
    "CONTRATO_ALQUILER_PRECIO_ESPANA": "contrato-alquiler",
    "CONTRATO_ALQUILER_PRECIO_BARCELONA": "contrato-alquiler",
    "VENTA_COMPLETA_PRECIO": "venta-completa-reserva-escritura",
    "COMPRA_COMPLETA_PRECIO": "compra-completa-reserva-escritura",
    "DUE_DILIGENCE_PRECIO": "pack-due-diligence-precompra",
    "PACK_ARRAS_DOCUMENTAL_PRECIO": "pack-arras-revision-documental",
    "PACK_ARRAS_VENDEDOR_PRECIO": "pack-arras-plus-vendedor",
    "REVISION_ARRAS_PRECIO": "revision-correccion-arras",
    "ALQUILER_LOCAL_COMERCIAL_PRECIO": "alquiler-local-comercial",
}

print("\n=== CONSTANTES _PRECIO vs CATÁLOGO ===")
for name, (val, path) in sorted(consts.items()):
    slug = slug_map.get(name)
    if slug and catalog.get(slug) != val:
        print(f"  {name}={val} en {path} — catálogo {slug}={catalog.get(slug)}")

# gestoria [servicio] page hardcoded precio:
page = (root / "app/gestoria/[servicio]/page.tsx").read_text(encoding="utf-8")
print("\n=== gestoria/[servicio]/page.tsx precio: N (muestra) ===")
for m in re.finditer(r"slug: '([^']+)'.*?precio: (\d+)", page, re.S):
    slug, p = m.group(1), int(m.group(2))
    cat = catalog.get(slug)
    if cat and cat != p:
        print(f"  inline {slug} precio={p} catálogo={cat}")

# Hardcoded 120€ + habitación/compartido in components
print("\n=== Posibles 120€ obsoletos (habitación) ===")
for p in root.glob("**/*"):
    if p.suffix not in (".tsx", ".ts") or "node_modules" in str(p):
        continue
    try:
        t = p.read_text(encoding="utf-8", errors="ignore")
    except OSError:
        continue
    if re.search(r"120\s*€", t) and re.search(r"habitaci[oó]n|compartido", t, re.I):
        rel = p.relative_to(root.parent)
        if "120€" in t or "120 €" in t:
            for i, line in enumerate(t.splitlines(), 1):
                if "120" in line and re.search(r"habitaci|compartido|Piso compartido", line, re.I):
                    print(f"  {rel}:{i} {line.strip()[:110]}")

print("\n=== TABLA CATÁLOGO (público) ===")
for slug in sorted(catalog, key=lambda s: catalog[s]):
    if slug in ("prueba-pago-stripe",):
        continue
    print(f"  {catalog[slug]:>4}€  {slug}")

# temporada fallback
temp = (root / "lib/alquiler-temporada-ciudad-data.ts").read_text(encoding="utf-8")
m = re.search(r"getAlquilerTemporadaPrecio\(\)[^{]*\{\s*return [^?]+\?\?\s*(\d+)", temp, re.S)
if m and int(m.group(1)) != catalog.get("alquiler-temporada"):
    print(f"\n⚠ Fallback getAlquilerTemporadaPrecio={m.group(1)} ≠ catálogo {catalog.get('alquiler-temporada')}")