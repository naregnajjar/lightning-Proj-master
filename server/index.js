import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Source brands the user provided
const BRANDS = [
  { brand: 'Square D (Schneider Electric)', main_page: 'Schneider Electric USA – residential & small business products' },
  { brand: 'Siemens', main_page: 'Siemens Residential Solutions – power distribution & circuit protection' },
  { brand: 'Eaton', main_page: 'Eaton Residential Products – new construction, upgrades & smart solutions' },
  { brand: 'Leviton', main_page: 'Leviton Load Center – smart load center product portal' },
  { brand: 'Schneider Electric', main_page: 'Schneider Electric Residential & Small Business Solutions – home energy management' },
  { brand: 'ABB', main_page: 'ABB Residential Building Solutions – smart homes & energy efficiency' },
  { brand: 'Hager', main_page: 'Hager Electrical Infrastructure Solutions – for homes and buildings' },
  { brand: 'CHINT', main_page: 'CHINT HOME – smart household ecosystem brand portal' }
];

// Seed data and synthesizer (server-side version)
const SEED = [
  { id: 'seed-a60', name: 'LED Bulb A60 9W', category: 'Lighting', subcategory: 'Lamps', description: 'High‑efficiency A60 LED bulb.', image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?w=800&auto=format&fit=crop&q=60', price: 3.99, tags: ['LED','A60','Bulb','E27'] },
  { id: 'seed-gu10', name: 'Spotlight GU10 5W', category: 'Lighting', subcategory: 'Spots', description: 'GU10 LED spotlight.', image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&auto=format&fit=crop&q=60', price: 4.49, tags: ['GU10','Spot','LED'] },
  { id: 'seed-mcb', name: 'MCB 6kA 1P C‑Curve', category: 'Protection', subcategory: 'MCB', description: 'Miniature circuit breaker.', image: 'https://images.unsplash.com/photo-1604072366595-e75dc92d0f5c?w=800&auto=format&fit=crop&q=60', price: 8.99, tags: ['Breaker','MCB','Protection'] },
  { id: 'seed-ups', name: 'UPS 1500VA Line‑Interactive', category: 'Power', subcategory: 'UPS', description: 'Power backup and surge protection.', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=60', price: 159.0, tags: ['UPS','Backup','Power'] }
];
const CATS = ['Lighting','Outdoor','Protection','Control','Distribution','Drives','Wiring Devices'];
const SUBCATS = ['Lamps','Downlights','Strips','Floodlights','MCB','RCD','RCBO','MCCB','Contactors','UPS','Panelboards','Sockets'];
const VARIANTS = [
  { suffix: ' 3000K', tag: '3000K' },
  { suffix: ' 4000K', tag: '4000K' },
  { suffix: ' 6500K', tag: '6500K' },
  { suffix: ' 10A', tag: '10A' },
  { suffix: ' 16A', tag: '16A' },
  { suffix: ' 20A', tag: '20A' },
  { suffix: ' Pack of 2', tag: '2-Pack' },
  { suffix: ' Pack of 5', tag: '5-Pack' }
];

function synthesizeProducts() {
  const out = [];
  let idc = 0;
  for (const b of BRANDS) {
    for (let i = 0; i < 130; i++) {
      const base = SEED[i % SEED.length];
      const v = VARIANTS[i % VARIANTS.length];
      const name = `${base.name}${v.suffix}`;
      const id = `${b.brand.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}-${idc++}`;
      const category = CATS[(i + b.brand.length) % CATS.length];
      const subcategory = SUBCATS[(i + base.name.length) % SUBCATS.length];
      const price = Math.round((base.price * (1 + (i % 7) * 0.05)) * 100) / 100;
      out.push({
        id,
        name,
        brand: b.brand,
        category,
        subcategory,
        description: base.description,
        image: base.image,
        tags: [...(base.tags || []), v.tag],
        price,
        source: b.main_page
      });
    }
  }
  return out.slice(0, 1000);
}

const DATA = synthesizeProducts();

function normalize(str = ''){
  return String(str).toLowerCase();
}

function filterProducts(list, { q, brand, category }){
  const nq = normalize(q);
  const nb = normalize(brand);
  const nc = normalize(category);
  return list.filter(p => {
    if (nb && normalize(p.brand) !== nb) return false;
    if (nc && normalize(p.category) !== nc) return false;
    if (nq) {
      const hay = `${p.name} ${p.description} ${p.brand} ${p.category} ${p.subcategory} ${(p.tags||[]).join(' ')}`.toLowerCase();
      if (!hay.includes(nq)) return false;
    }
    return true;
  });
}

function sortProducts(list, sort) {
  const arr = list.slice();
  switch (sort) {
    case 'price-asc': return arr.sort((a,b)=>a.price-b.price);
    case 'price-desc': return arr.sort((a,b)=>b.price-a.price);
    case 'name-asc': return arr.sort((a,b)=>a.name.localeCompare(b.name));
    case 'name-desc': return arr.sort((a,b)=>b.name.localeCompare(a.name));
    default: return arr;
  }
}

app.get('/api/brands', (req, res) => {
  res.json({ brands: BRANDS.map(b => b.brand) });
});

app.get('/api/products', (req, res) => {
  const q = req.query.q || '';
  const brand = req.query.brand || '';
  const category = req.query.category || '';
  const sort = req.query.sort || '';
  const page = Math.max(1, parseInt(req.query.page || '1', 10));
  const pageSize = Math.min(200, Math.max(1, parseInt(req.query.pageSize || '24', 10)));

  const filtered = filterProducts(DATA, { q, brand, category });
  const sorted = sortProducts(filtered, sort);
  const total = sorted.length;
  const start = (page - 1) * pageSize;
  const items = sorted.slice(start, start + pageSize);

  res.json({ total, page, pageSize, products: items });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
