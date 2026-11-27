#!/usr/bin/env node
/**
 * Genera src/app/data/portfolio.json: el portafolio por marca para el sitio corporativo.
 * SIN precios ni stock: el sitio le habla a proveedores y comercios, no al consumidor.
 *
 * Fuente (en este orden):
 *  1. PortalColherAPI  GET /Article/GetArticlesWithImages?all=false  (si hay COLHER_API_TOKEN)
 *  2. El snapshot de la tienda B2C: ../colher-ecommerce/public/data/catalog.json
 *
 * Uso:  npm run sync:portfolio
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(ROOT, 'src/app/data/portfolio.json');
const B2C = resolve(ROOT, '../colher-ecommerce/public/data/catalog.json');
const API = 'https://portal.colher.com.bo/PortalColherAPI/Article/GetArticlesWithImages?all=false';

const LOGOS = {
  '21 CENTURY': 'brands/21stCentury.png', ALGABO: 'brands/Algabo.png', ASEPXIA: 'brands/Asepxia.png',
  CAROLINA: 'brands/Carolina.png', FARMAX: 'brands/Farmax.png', GENOMMA: 'brands/Genomma-Lab.png',
  'NUMBER ONE': 'brands/Number1.png', SEPTONA: 'brands/Septona.png', TULIPAN: 'brands/Tulipan.png',
  'DR. SELBY': 'brands/drselby.png',
};

const slugify = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const titleCase = (s) => s.toLowerCase().replace(/(^|[\s.\-/(])([a-záéíóúñ])/g, (_, a, b) => a + b.toUpperCase());
const cleanName = (n) => n.replace(/\s+/g, ' ').trim().replace(/^\((L|P)\)\s*/i, '');

async function fromApi(token) {
  const res = await fetch(API, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const { articles, dimensions } = (await res.json()).data;
  const brand = new Map(dimensions.brands.map((b) => [b.id, b.name.trim()]));
  const sub = new Map(dimensions.subCategories.map((s) => [s.id, titleCase(s.name)]));
  return articles
    .filter((a) => a.active && a.images?.length)
    .map((a) => ({
      brand: brand.get(a.brandId) ?? 'SIN MARCA',
      name: cleanName(a.name),
      category: sub.get(a.subCategoryId) ?? '',
      image: a.mainThumbnailUrl ?? a.mainImageUrl,
      registry: a.sanitaryRegistry?.trim() || null,
    }));
}

function fromB2C() {
  const c = JSON.parse(readFileSync(B2C, 'utf8'));
  const brand = new Map(c.brands.map((b) => [b.id, b.name.toUpperCase()]));
  const sub = new Map(c.departments.flatMap((d) => d.subcategories.map((s) => [s.id, s.name])));
  return c.products.map((p) => ({
    brand: brand.get(p.brandId) ?? 'SIN MARCA',
    name: p.name,
    category: sub.get(p.subCategoryId) ?? '',
    image: p.thumb,
    registry: p.sanitaryRegistry,
  }));
}

async function main() {
  let rows;
  if (process.env.COLHER_API_TOKEN) {
    console.log('Fuente: PortalColherAPI');
    rows = await fromApi(process.env.COLHER_API_TOKEN.trim());
  } else if (existsSync(B2C)) {
    console.log('Fuente: snapshot de la tienda B2C');
    rows = fromB2C();
  } else {
    throw new Error('Sin fuente: define COLHER_API_TOKEN o genera el catálogo de colher-ecommerce.');
  }

  const groups = new Map();
  for (const r of rows) {
    if (['SIN MARCA', 'REVENTA'].includes(r.brand.toUpperCase())) continue;
    if (!groups.has(r.brand)) groups.set(r.brand, []);
    groups.get(r.brand).push(r);
  }

  const brands = [...groups.entries()]
    .map(([name, items]) => ({
      name: titleCase(name),
      slug: slugify(name),
      logo: LOGOS[name.toUpperCase()] ?? null,
      categories: [...new Set(items.map((i) => i.category).filter(Boolean))].sort(),
      products: items
        .sort((a, b) => a.name.localeCompare(b.name, 'es'))
        .map(({ name: n, category, image, registry }) => ({ name: n, category, image, registry })),
    }))
    .sort((a, b) => Number(!!b.logo) - Number(!!a.logo) || b.products.length - a.products.length);

  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), brands }, null, 0));
  console.log(`OK: ${brands.length} marcas, ${rows.length} productos → src/app/data/portfolio.json`);
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
