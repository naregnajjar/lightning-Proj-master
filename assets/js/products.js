(function(){
  'use strict';

  // Fallback dataset used when fetching JSON is not possible (e.g., opening via file://)
  const DEFAULT_PRODUCTS = [
    { id: 'wellmax-a60-9w', name: 'LED Bulb A60 9W', brand: 'Wellmax', category: 'Lighting', subcategory: 'Lamps', description: 'High‑efficiency A60 LED bulb, 806 lm, 3000K/4000K/6500K options.', image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?w=800&auto=format&fit=crop&q=60', tags: ['LED','A60','Bulb','E27'] },
    { id: 'wellmax-t8-18w', name: 'LED Tube T8 1200mm 18W', brand: 'Wellmax', category: 'Lighting', subcategory: 'Linear', description: 'Durable T8 tube for commercial lighting, frosted cover.', image: 'https://images.unsplash.com/photo-1555072956-7758afb20ea8?w=800&auto=format&fit=crop&q=60', tags: ['LED','Tube','T8','1200mm'] },
    { id: 'wellmax-panel-60x60', name: 'LED Panel 60x60 40W', brand: 'Wellmax', category: 'Lighting', subcategory: 'Panels', description: 'Slim backlit LED panel for offices and retail.', image: 'https://images.unsplash.com/photo-1581852017103-68acb13f9417?w=800&auto=format&fit=crop&q=60', tags: ['LED','Panel','600x600'] },
    { id: 'megaman-gu10-5w', name: 'Spotlight GU10 5W', brand: 'Megaman', category: 'Lighting', subcategory: 'Spots', description: 'GU10 LED spotlight, various CCTs, dimmable options.', image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&auto=format&fit=crop&q=60', tags: ['GU10','Spot','LED'] },
    { id: 'megaman-downlight-12w', name: 'Recessed Downlight 12W', brand: 'Megaman', category: 'Lighting', subcategory: 'Downlights', description: 'Energy‑saving recessed downlight with wide beam.', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=60', tags: ['Downlight','Recessed','LED'] },
    { id: 'megaman-strip-kit', name: 'LED Strip Kit 5m', brand: 'Megaman', category: 'Lighting', subcategory: 'Strips', description: 'Flexible LED strip with adhesive backing, 3000K.', image: 'https://images.unsplash.com/photo-1604014237800-1c9102c81325?w=800&auto=format&fit=crop&q=60', tags: ['Strip','LED','Accent'] },
    { id: 'keylight-ceiling-24w', name: 'Ceiling Fixture 24W', brand: 'KeyLight', category: 'Lighting', subcategory: 'Fixtures', description: 'Modern ceiling fixture with high CRI output.', image: 'https://images.unsplash.com/photo-1552324190-9e586333c1b9?w=800&auto=format&fit=crop&q=60', tags: ['Ceiling','Fixture','LED'] },
    { id: 'keylight-flood-50w', name: 'LED Floodlight 50W', brand: 'KeyLight', category: 'Outdoor', subcategory: 'Floodlights', description: 'Robust outdoor floodlight, IP65, 4000K.', image: 'https://images.unsplash.com/photo-1563865436876-1a8b29547b30?w=800&auto=format&fit=crop&q=60', tags: ['Flood','Outdoor','IP65'] },
    { id: 'keylight-track-20w', name: 'Track Light 20W', brand: 'KeyLight', category: 'Lighting', subcategory: 'Track', description: 'Adjustable track lighting for retail displays.', image: 'https://images.unsplash.com/photo-1555085634-4223cf9f972e?w=800&auto=format&fit=crop&q=60', tags: ['Track','Retail','LED'] },
    { id: 'schneider-mcb-6kA', name: 'MCB 6kA 1P C‑Curve', brand: 'Schneider Electric', category: 'Protection', subcategory: 'MCB', description: 'Miniature circuit breaker for residential circuits.', image: 'https://images.unsplash.com/photo-1604072366595-e75dc92d0f5c?w=800&auto=format&fit=crop&q=60', tags: ['Breaker','MCB','Protection'] },
    { id: 'schneider-rcd-30ma', name: 'RCD 30mA 2P', brand: 'Schneider Electric', category: 'Protection', subcategory: 'RCD', description: 'Residual current device for people protection.', image: 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=800&auto=format&fit=crop&q=60', tags: ['RCD','RCCB','Safety'] },
    { id: 'schneider-contactor-18a', name: 'Contactor 18A', brand: 'Schneider Electric', category: 'Control', subcategory: 'Contactors', description: 'Reliable contactor for motor control applications.', image: 'https://images.unsplash.com/photo-1558344714-2aa5b5cbe9e3?w=800&auto=format&fit=crop&q=60', tags: ['Contactor','Control'] },
    { id: 'abb-mccb-125a', name: 'MCCB 125A', brand: 'ABB', category: 'Protection', subcategory: 'MCCB', description: 'Molded case circuit breaker for distribution.', image: 'https://images.unsplash.com/photo-1603072387084-3f2e3a41f31e?w=800&auto=format&fit=crop&q=60', tags: ['MCCB','Breaker','Distribution'] },
    { id: 'abb-vfd-2.2kw', name: 'Variable Frequency Drive 2.2kW', brand: 'ABB', category: 'Drives', subcategory: 'VFD', description: 'Efficient motor speed control for industrial use.', image: 'https://images.unsplash.com/photo-1581090124898-9be9d429f86f?w=800&auto=format&fit=crop&q=60', tags: ['VFD','Drives','Automation'] },
    { id: 'abb-contactor-25a', name: 'Contactor 25A', brand: 'ABB', category: 'Control', subcategory: 'Contactors', description: 'Heavy‑duty contactor for automation panels.', image: 'https://images.unsplash.com/photo-1581093588401-16ec283fe1b0?w=800&auto=format&fit=crop&q=60', tags: ['Contactor','Automation'] },
    { id: 'eaton-ups-1500va', name: 'UPS 1500VA Line‑Interactive', brand: 'Eaton', category: 'Power', subcategory: 'UPS', description: 'Power backup and surge protection for IT loads.', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=60', tags: ['UPS','Backup','Power'] },
    { id: 'eaton-rcbo-30ma', name: 'RCBO 1P+N 30mA', brand: 'Eaton', category: 'Protection', subcategory: 'RCBO', description: 'Combined overcurrent and residual current protection.', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&auto=format&fit=crop&q=60', tags: ['RCBO','Protection'] },
    { id: 'eaton-panelboard-12w', name: 'Panelboard 12‑Way', brand: 'Eaton', category: 'Distribution', subcategory: 'Panelboards', description: 'Compact distribution panel with busbar system.', image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=800&auto=format&fit=crop&q=60', tags: ['Panelboard','Distribution'] }
  ];

  const state = {
    products: [],
    cart: [],
    filters: {
      q: '',
      brand: '',
      category: ''
    },
    sort: '', // '', 'price-asc', 'price-desc', 'name-asc', 'name-desc'
    pagination: { page: 1, pageSize: 24, total: 0 }
  };

  const els = {
    grid: document.getElementById('productGrid'),
    empty: document.getElementById('emptyState'),
    search: document.getElementById('searchInput'),
    brand: document.getElementById('brandSelect'),
    category: document.getElementById('categorySelect'),
    sort: document.getElementById('sortSelect'),
    clear: document.getElementById('clearFilters'),
    pagination: document.getElementById('pagination')
  };

  function normalize(str){
    return (str || '').toString().toLowerCase();
  }

  function matchesFilters(p){
    const q = normalize(state.filters.q);
    const brand = normalize(state.filters.brand);
    const category = normalize(state.filters.category);

    const inSearch = !q || [p.name, p.description, p.brand, p.category, p.subcategory, ...(p.tags||[])].some(v => normalize(v).includes(q));
    const inBrand = !brand || normalize(p.brand) === brand;
    const inCategory = !category || normalize(p.category) === category || normalize(p.subcategory) === category;
    return inSearch && inBrand && inCategory;
  }

  function createCard(p){
    const col = document.createElement('div');
    col.className = 'col-12 col-sm-6 col-md-4 col-lg-3';

    const card = document.createElement('div');
    card.className = 'card h-100 shadow-sm';

    const img = document.createElement('img');
    img.className = 'card-img-top';
    img.src = p.image;
    img.alt = p.name;
    img.loading = 'lazy';
    img.onerror = () => { img.src = 'assets/img/logo.png'; img.classList.add('p-4','bg-light'); };
    // Click image to view details
    img.style.cursor = 'pointer';
    img.addEventListener('click', (e)=>{
      e.preventDefault();
      openProductModal(p);
    });

    const body = document.createElement('div');
    body.className = 'card-body d-flex flex-column';

    // Brand row: logo + badge
    const brandRow = document.createElement('div');
    brandRow.className = 'd-flex align-items-center mb-2';
    const brandLogo = document.createElement('img');
    brandLogo.src = getBrandLogo(p.brand);
    brandLogo.alt = p.brand || 'brand';
    brandLogo.width = 20;
    brandLogo.height = 20;
    brandLogo.className = 'rounded-circle me-2 border';
    brandLogo.loading = 'lazy';
    brandLogo.onerror = function(){ this.onerror=null; this.src='assets/img/logo.png'; };
    const brandBadge = document.createElement('span');
    brandBadge.className = 'badge text-bg-warning';
    brandBadge.textContent = p.brand || '';
    brandRow.appendChild(brandLogo);
    brandRow.appendChild(brandBadge);

    const title = document.createElement('h5');
    title.className = 'card-title';
    const link = document.createElement('a');
    link.href = `#product=${encodeURIComponent(p.id)}`;
    link.textContent = p.name;
    link.addEventListener('click', (e)=>{
      e.preventDefault();
      // update hash to enable deep-linking
      history.pushState(null, '', `#product=${encodeURIComponent(p.id)}`);
      openProductModal(p);
    });
    title.appendChild(link);

    const meta = document.createElement('div');
    meta.className = 'small text-secondary mb-2';
    meta.textContent = `${p.brand} • ${p.category}${p.subcategory ? ' / ' + p.subcategory : ''}`;

    const desc = document.createElement('p');
    desc.className = 'card-text text-secondary';
    desc.textContent = p.description;

    const footer = document.createElement('div');
    footer.className = 'd-flex flex-wrap gap-2';

    const viewBtn = document.createElement('button');
    viewBtn.type = 'button';
    viewBtn.className = 'btn btn-outline-secondary';
    viewBtn.textContent = 'View details';
    viewBtn.addEventListener('click', () => openProductModal(p));

    // Ensure price exists before rendering UI that depends on it
    ensurePrice(p);
    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'btn btn-warning';
    addBtn.textContent = `Add to cart ${formatPrice(p.price)}`;
    addBtn.addEventListener('click', () => addToCart(p));

    footer.appendChild(viewBtn);
    footer.appendChild(addBtn);

    if (Array.isArray(p.tags)){
      const tagWrap = document.createElement('div');
      tagWrap.className = 'ms-auto d-flex flex-wrap gap-1 align-items-center';
      p.tags.slice(0, 3).forEach(t => {
        const badge = document.createElement('span');
        badge.className = 'badge text-bg-light border';
        badge.textContent = t;
        tagWrap.appendChild(badge);
      });
      footer.appendChild(tagWrap);
    }

    body.appendChild(brandRow);
    body.appendChild(title);
    body.appendChild(meta);
    body.appendChild(desc);
    body.appendChild(footer);

    card.appendChild(img);
    card.appendChild(body);
    col.appendChild(card);
    return col;
  }

  function getBrandLogo(brand){
    const domain = brandDomain(brand || '');
    if (!domain) return 'assets/img/logo.png';
    // Use Clearbit logo service for simple brand logos
    return `https://logo.clearbit.com/${domain}?size=64`;
  }

  function brandDomain(brand){
    const b = (brand || '').toLowerCase();
    if (b.includes('schneider') || b.includes('square d')) return 'schneider-electric.com';
    if (b.includes('siemens')) return 'siemens.com';
    if (b.includes('eaton')) return 'eaton.com';
    if (b.includes('leviton')) return 'leviton.com';
    if (b.includes('abb')) return 'abb.com';
    if (b.includes('hager')) return 'hager.com';
    if (b.includes('chint')) return 'chintglobal.com';
    if (b.includes('wellmax')) return 'wellmaxlighting.com';
    if (b.includes('megaman')) return 'megaman.cc';
    if (b.includes('keylight')) return 'keylight.com';
    return '';
  }

  // ---------- Utilities & Cart Helpers (missing implementations) ----------
  function ensurePrice(p){
    if (typeof p.price === 'number' && isFinite(p.price)) return p.price;
    // simple heuristic defaults by category
    const cat = (p.category || '').toLowerCase();
    let base = 19.99;
    if (cat.includes('lighting')) base = 7.99;
    else if (cat.includes('outdoor')) base = 24.99;
    else if (cat.includes('protection')) base = 9.99;
    else if (cat.includes('control')) base = 14.99;
    else if (cat.includes('distribution')) base = 49.99;
    else if (cat.includes('drives')) base = 129.99;
    else if (cat.includes('power')) base = 89.99;
    // add slight variance by id hash
    const h = (p.id || p.name || '').split('').reduce((a,c)=>a + c.charCodeAt(0), 0);
    const price = Math.round((base + (h % 500)/100) * 100) / 100;
    p.price = price;
    return price;
  }

  function formatPrice(n){
    const v = (typeof n === 'number' && isFinite(n)) ? n : 0;
    return `$${v.toFixed(2)}`;
  }

  function synthesizeProducts(arr){
    // Expand a small seed array into a larger list with light variations
    const out = [];
    const variants = [
      { s: ' 3000K', tag: '3000K' },
      { s: ' 4000K', tag: '4000K' },
      { s: ' 6500K', tag: '6500K' },
      { s: ' 10A', tag: '10A' },
      { s: ' 16A', tag: '16A' },
      { s: ' 20A', tag: '20A' },
      { s: ' Pack of 2', tag: '2-Pack' }
    ];
    const max = Math.max( arr.length, Math.min(1000, arr.length * 40) );
    let i = 0;
    while (out.length < max){
      const base = arr[i % arr.length];
      const v = variants[i % variants.length];
      const id = `${(base.id||base.name).replace(/[^a-z0-9]+/gi,'-').toLowerCase()}-${out.length}`;
      const item = { ...base, id, name: `${base.name}${v.s}`, tags: Array.from(new Set([...(base.tags||[]), v.tag])) };
      ensurePrice(item);
      out.push(item);
      i++;
    }
    return out;
  }

  function loadCart(){
    try{
      const raw = localStorage.getItem('cart');
      state.cart = raw ? JSON.parse(raw) : [];
    } catch { state.cart = []; }
  }

  function saveCart(){
    try { localStorage.setItem('cart', JSON.stringify(state.cart)); } catch {}
  }

  function updateCartUI(){
    const list = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');
    const countEl = document.getElementById('cartCount');
    if (!list || !totalEl || !countEl) return;
    list.innerHTML = '';
    let total = 0;
    state.cart.forEach((line, idx)=>{
      const li = document.createElement('div');
      li.className = 'list-group-item d-flex justify-content-between align-items-center';
      const priceEach = ensurePrice(line);
      const lineTotal = priceEach * (line.qty||1);
      total += lineTotal;
      li.innerHTML = `
        <div>
          <div class="fw-semibold">${line.name}</div>
          <div class="small text-secondary">${line.brand || ''} • ${formatPrice(priceEach)} x ${line.qty||1}</div>
        </div>
        <div class="d-flex align-items-center gap-2">
          <span>${formatPrice(lineTotal)}</span>
          <button class="btn btn-sm btn-outline-danger" data-idx="${idx}">Remove</button>
        </div>`;
      list.appendChild(li);
    });
    totalEl.textContent = formatPrice(total);
    const count = state.cart.reduce((a,l)=>a + (l.qty||1), 0);
    countEl.textContent = String(count);

    // Attach remove handlers
    list.querySelectorAll('button[data-idx]').forEach(btn=>{
      btn.addEventListener('click', (e)=>{
        const i = Number(e.currentTarget.getAttribute('data-idx'));
        state.cart.splice(i,1);
        saveCart();
        updateCartUI();
      });
    });
  }

  function addToCart(p){
    ensurePrice(p);
    const idx = state.cart.findIndex(x => x.id === p.id);
    if (idx >= 0){
      state.cart[idx].qty = (state.cart[idx].qty || 1) + 1;
    } else {
      state.cart.push({ id: p.id, name: p.name, brand: p.brand, price: p.price, qty: 1 });
    }
    saveCart();
    updateCartUI();
  }

  function render(){
    // Filter, sort, paginate
    const itemsAll = state.products.filter(matchesFilters);
    const itemsSorted = sortItems(itemsAll);
    const { page, pageSize } = state.pagination;
    state.pagination.total = Math.ceil(itemsSorted.length / pageSize) || 1;
    const start = (page - 1) * pageSize;
    const pageItems = itemsSorted.slice(start, start + pageSize);

    els.grid.innerHTML = '';
    if (itemsAll.length === 0){
      els.empty.classList.remove('d-none');
      els.pagination.innerHTML = '';
      return;
    }
    els.empty.classList.add('d-none');

    const frag = document.createDocumentFragment();
    pageItems.forEach(p => frag.appendChild(createCard(p)));
    els.grid.appendChild(frag);
    renderPagination();
  }

  function sortItems(arr){
    const copy = arr.slice();
    switch (state.sort){
      case 'price-asc': return copy.sort((a,b)=>ensurePrice(a)-ensurePrice(b));
      case 'price-desc': return copy.sort((a,b)=>ensurePrice(b)-ensurePrice(a));
      case 'name-asc': return copy.sort((a,b)=>a.name.localeCompare(b.name));
      case 'name-desc': return copy.sort((a,b)=>b.name.localeCompare(a.name));
      default: return copy;
    }
  }

  function renderPagination(){
    const { page, total } = state.pagination;
    const el = els.pagination;
    if (!el) return;
    el.innerHTML = '';
    if (total <= 1) return;

    const mkBtn = (label, targetPage, disabled=false, active=false)=>{
      const btn = document.createElement('button');
      btn.className = 'btn ' + (active ? 'btn-warning' : 'btn-outline-secondary');
      btn.textContent = label;
      btn.disabled = disabled;
      btn.addEventListener('click', ()=>{ state.pagination.page = targetPage; render(); window.scrollTo({top:0, behavior:'smooth'}); });
      return btn;
    };
    el.appendChild(mkBtn('Prev', Math.max(1, page-1), page===1));
    const maxButtons = 5;
    const start = Math.max(1, page - Math.floor(maxButtons/2));
    const end = Math.min(total, start + maxButtons - 1);
    for (let p=start; p<=end; p++) el.appendChild(mkBtn(String(p), p, false, p===page));
    el.appendChild(mkBtn('Next', Math.min(total, page+1), page===total));
  }

  function populateFilters(){
    const brands = Array.from(new Set(state.products.map(p => p.brand))).sort();
    const categories = Array.from(new Set(state.products.flatMap(p => [p.category, p.subcategory].filter(Boolean))))
      .sort();

    // brand
    brands.forEach(b => {
      const opt = document.createElement('option');
      opt.value = b;
      opt.textContent = b;
      els.brand.appendChild(opt);
    });

    // category
    categories.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      els.category.appendChild(opt);
    });
  }

  function attachEvents(){
    let t;
    els.search.addEventListener('input', (e) => {
      clearTimeout(t);
      t = setTimeout(() => {
        state.filters.q = e.target.value;
        state.pagination.page = 1;
        render();
      }, 200);
    });

    els.brand.addEventListener('change', (e) => {
      state.filters.brand = e.target.value;
      state.pagination.page = 1;
      render();
    });

    els.category.addEventListener('change', (e) => {
      state.filters.category = e.target.value;
      state.pagination.page = 1;
      render();
    });

    if (els.sort){
      els.sort.addEventListener('change', (e)=>{
        state.sort = e.target.value;
        state.pagination.page = 1;
        render();
      });
    }

    els.clear.addEventListener('click', () => {
      state.filters = { q: '', brand: '', category: '' };
      state.sort = '';
      state.pagination.page = 1;
      els.search.value = '';
      els.brand.value = '';
      els.category.value = '';
      if (els.sort) els.sort.value = '';
      render();
    });
  }

  // -------- PRODUCT MODAL ---------
  function openProductModal(p){
    const mTitle = document.getElementById('productModalLabel');
    const mImg = document.getElementById('productModalImage');
    const mBrand = document.getElementById('productModalBrand');
    const mName = document.getElementById('productModalName');
    const mMeta = document.getElementById('productModalMeta');
    const mDesc = document.getElementById('productModalDesc');
    const mPrice = document.getElementById('productModalPrice');
    const mAdd = document.getElementById('productModalAdd');
    if (!mTitle || !mImg || !mBrand || !mName || !mMeta || !mDesc || !mPrice || !mAdd) return;
    ensurePrice(p);
    mTitle.textContent = p.name;
    mImg.src = p.image;
    mBrand.textContent = p.brand || '';
    mName.textContent = p.name;
    mMeta.textContent = [p.category, p.subcategory].filter(Boolean).join(' • ');
    mDesc.textContent = p.description || '';
    mPrice.textContent = formatPrice(p.price);
    mAdd.onclick = ()=> addToCart(p);
    try {
      const modalEl = document.getElementById('productModal');
      const modal = new bootstrap.Modal(modalEl, { backdrop: true, keyboard: true });
      // Clear previous listeners to avoid duplicates
      modalEl.addEventListener('hidden.bs.modal', function onHidden(){
        // Only clear if the current hash points to this product
        if (location.hash.startsWith('#product=')){
          history.pushState(null, '', location.pathname + location.search);
        }
        modalEl.removeEventListener('hidden.bs.modal', onHidden);
      });
      // Ensure hash reflects current product
      if (!location.hash.startsWith('#product=')){
        history.replaceState(null, '', `#product=${encodeURIComponent(p.id)}`);
      }
      modal.show();
    } catch {}
  }

  function openProductById(id){
    if (!id) return;
    const p = state.products.find(x => String(x.id) === String(id));
    if (p) openProductModal(p);
  }

  async function init(){
    try {
      let useFallback = (location.protocol === 'file:');

      // 1) Try local Node API first (if running)
      try {
        const apiUrl = 'http://localhost:3000/api/products?page=1&pageSize=1000';
        const r = await fetch(apiUrl, { cache: 'no-store' });
        if (r.ok){
          const j = await r.json();
          if (j && Array.isArray(j.products)) state.products = j.products;
        }
      } catch {}

      // 2) Then prefer Mock API if available
      if (!state.products.length && window.MockAPI && typeof window.MockAPI.listProducts === 'function'){
        try{
          const apiData = await window.MockAPI.listProducts();
          if (apiData && Array.isArray(apiData.products)) {
            state.products = apiData.products;
          }
        }catch{}
      }

      // 3) Otherwise try local JSON when served over HTTP(S)
      if (!state.products.length && !useFallback) {
        try{
          const res = await fetch('assets/data/products.json', { cache: 'no-store' });
          if (res.ok){
            const data = await res.json();
            state.products = Array.isArray(data.products) ? data.products : [];
          }
        }catch{}
      }

      // 4) Final fallback: embedded defaults
      if (!state.products.length) {
        state.products = DEFAULT_PRODUCTS;
      }
      // Expand to large catalog (~1000 items)
      state.products = synthesizeProducts(state.products);

      // Load cart and update UI
      loadCart();
      updateCartUI();

      // Checkout placeholder
      const checkoutBtn = document.getElementById('checkoutBtn');
      if (checkoutBtn){
        checkoutBtn.addEventListener('click', ()=>{
          alert('Checkout is not implemented yet. We can integrate Stripe or order requests.');
        });
      }

      populateFilters();
      attachEvents();
      render();
      // Hash routing: open product by id when #product=<id>
      function handleHash(){
        const m = location.hash.match(/^#product=(.+)$/);
        if (m){
          const id = decodeURIComponent(m[1]);
          openProductById(id);
        }
      }
      window.addEventListener('hashchange', handleHash);
      handleHash();
    } catch (err){
      console.error(err);
      // Absolute fallback in unexpected errors
      state.products = synthesizeProducts(DEFAULT_PRODUCTS);
      loadCart();
      updateCartUI();
      const checkoutBtn = document.getElementById('checkoutBtn');
      if (checkoutBtn){ checkoutBtn.onclick = ()=>alert('Checkout is not implemented yet.'); }
      populateFilters();
      attachEvents();
      render();
    }
  }

  // Wait for DOM in case script loads early
  if (document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
