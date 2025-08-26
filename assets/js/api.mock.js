(function(){
  'use strict';
  // Simple in-browser mock API returning ~1000 products for specified brands.
  const SEED = [
    { id: 'seed-a60', name: 'LED Bulb A60 9W', brand: 'Wellmax', category: 'Lighting', subcategory: 'Lamps', description: 'High‑efficiency A60 LED bulb.', image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?w=800&auto=format&fit=crop&q=60', price: 3.99, tags: ['LED','A60','Bulb','E27'] },
    { id: 'seed-gu10', name: 'Spotlight GU10 5W', brand: 'Megaman', category: 'Lighting', subcategory: 'Spots', description: 'GU10 LED spotlight.', image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&auto=format&fit=crop&q=60', price: 4.49, tags: ['GU10','Spot','LED'] },
    { id: 'seed-mcb', name: 'MCB 6kA 1P C‑Curve', brand: 'Schneider Electric', category: 'Protection', subcategory: 'MCB', description: 'Miniature circuit breaker.', image: 'https://images.unsplash.com/photo-1604072366595-e75dc92d0f5c?w=800&auto=format&fit=crop&q=60', price: 8.99, tags: ['Breaker','MCB','Protection'] },
    { id: 'seed-ups', name: 'UPS 1500VA Line‑Interactive', brand: 'Eaton', category: 'Power', subcategory: 'UPS', description: 'Power backup and surge protection.', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=60', price: 159.00, tags: ['UPS','Backup','Power'] },
  ];
  const BRANDS = [
    'Square D (Schneider Electric)','Siemens','Eaton','Leviton','Schneider Electric','ABB','Hager','CHINT'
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
    { suffix: ' Pack of 5', tag: '5-Pack' },
  ];
  function synth(){
    const out = [];
    let idc = 0;
    for (const brand of BRANDS){
      for (let i=0;i<130;i++){
        const base = SEED[i % SEED.length];
        const v = VARIANTS[i % VARIANTS.length];
        const name = `${base.name}${v.suffix}`;
        const id = `${brand.replace(/[^a-z0-9]+/gi,'-').toLowerCase()}-${(idc++)}`;
        const category = CATS[(i + brand.length) % CATS.length];
        const subcategory = SUBCATS[(i + base.name.length) % SUBCATS.length];
        const price = Math.round((base.price * (1 + (i%7)*0.05)) * 100)/100;
        out.push({ id, name, brand, category, subcategory, description: base.description, image: base.image, tags: [...(base.tags||[]), v.tag], price });
      }
    }
    return out.slice(0, 1000);
  }
  const DATA = synth();
  window.MockAPI = {
    async listProducts(){
      return { products: DATA };
    }
  };
})();
