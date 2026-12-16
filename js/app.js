/* ============================================================
   AKA GARAGE CUSTOM — shared JS
   ============================================================ */
const WA = '6287888845552';
const WA_PART = '6287770098155';
const TOKOPEDIA = 'https://www.tokopedia.com/aka-garage';
const SHOPEE = 'https://shopee.co.id/akagarage.org';

/* ---------- data: builds ---------- */
const BUILDS = [
  {
    id:'scorpio-bobber', nama:'Scorpio 225 Bobber', basis:'Yamaha Scorpio 225', cc:'225cc',
    aliran:'Bobber', status:'ready', harga:'Hubungi admin',
    img:'images/build-scorpio-bobber.jpg',
    desc:'Yamaha Scorpio 225 dengan sentuhan custom Bobber. Unit ready stock, surat lengkap, pajak hidup.',
    spek:[['Basis','Yamaha Scorpio 225'],['Kapasitas','225cc'],['Aliran','Bobber'],['Status','Ready Stock'],['Surat','Lengkap · Pajak hidup']]
  },
  {
    id:'ninja250-bobber', nama:'Ninja 250 Bobber', basis:'Kawasaki Ninja 250', cc:'250cc',
    aliran:'Bobber', status:'sold', harga:'Hubungi admin',
    img:'images/build-ninja250-bobber.jpg',
    desc:'Kawasaki Ninja 250 dengan identitas baru — dari sport menjadi Bobber klasik berkarakter.',
    spek:[['Basis','Kawasaki Ninja 250'],['Kapasitas','250cc'],['Aliran','Bobber'],['Status','Sold Out'],['Catatan','Project selesai']]
  },
  {
    id:'qjmotor-fort180', nama:'QJMotor Fort 180 ADV', basis:'QJMotor Fort 180', cc:'180cc',
    aliran:'Tracker', status:'sold', harga:'Hubungi admin',
    img:'images/build-qjmotor-fort180.jpg',
    desc:'QJMotor Fort 180 ADV dengan tampilan Black Green Napoleon. Repaint by AKA Garage.',
    spek:[['Basis','QJMotor Fort 180'],['Kapasitas','180cc'],['Aliran','ADV / Tracker'],['Status','Sold Out'],['Warna','Black Green Napoleon']]
  },
  {
    id:'benelli-pe250', nama:'Benelli PE 250 Bobber', basis:'Benelli Patagonian Eagle 250', cc:'250cc',
    aliran:'Bobber', status:'sold', harga:'Hubungi admin',
    img:'images/build-benelli-pe250.jpg',
    desc:'Benelli Patagonian Eagle 250 dengan karakter Custom Bobber khas AKA Garage.',
    spek:[['Basis','Benelli PE 250'],['Kapasitas','250cc'],['Aliran','Bobber'],['Status','Sold Out'],['Detail','Bodywork custom']]
  },
  {
    id:'benelli-bobber', nama:'Benelli PE 250 Custom', basis:'Benelli Patagonian Eagle 250', cc:'250cc',
    aliran:'Bobber', status:'sold', harga:'Hubungi admin',
    img:'images/build-benelli-bobber.jpg',
    desc:'Transformasi Custom Bobber Benelli Patagonian Eagle 250 — setiap sudut punya cerita.',
    spek:[['Basis','Benelli PE 250'],['Kapasitas','250cc'],['Aliran','Bobber'],['Status','Sold Out'],['Detail','Full custom']]
  },
  {
    id:'scorpio-225', nama:'Scorpio 225 Bobber', basis:'Yamaha Scorpio 225', cc:'225cc',
    aliran:'Bobber', status:'ready', harga:'Hubungi admin',
    img:'images/build-scorpio-225.jpg',
    desc:'Scorpio 225 Bobber ready to ride. Tampilan gagah, konsep Bobber berkarakter, siap dibawa pulang.',
    spek:[['Basis','Yamaha Scorpio 225'],['Kapasitas','225cc'],['Aliran','Bobber'],['Status','Ready Stock'],['Surat','Lengkap · Pajak hidup']]
  },
  {
    id:'benelli-classic', nama:'Benelli PE 250 Classic', basis:'Benelli Patagonian Eagle 250', cc:'250cc',
    aliran:'Cafe Racer', status:'sold', harga:'Hubungi admin',
    img:'images/build-benelli-classic.jpg',
    desc:'Benelli PE 250 dengan tampilan baru yang lebih berkarakter melalui sentuhan custom khas AKA Garage.',
    spek:[['Basis','Benelli PE 250'],['Kapasitas','250cc'],['Aliran','Cafe Racer'],['Status','Sold Out'],['Detail','Custom khas AKA']]
  },
  {
    id:'napoleon', nama:'Black Green Napoleon', basis:'QJMotor Fort 180 ADV', cc:'180cc',
    aliran:'Tracker', status:'sold', harga:'Hubungi admin',
    img:'images/build-napoleon.jpg',
    desc:'Dark tone, bold character. QJMotor Fort 180 ADV dengan tampilan Black Green Napoleon.',
    spek:[['Basis','QJMotor Fort 180'],['Kapasitas','180cc'],['Aliran','ADV / Tracker'],['Status','Sold Out'],['Warna','Black Green Napoleon']]
  }
];

/* ---------- data: parts ---------- */
const PARTS = [
  {id:'tangki-triumph', nama:'Tangki Triumph Jumbo Japstyle', harga:700000, img:'images/part-tangki_triumph_jumbo_j.jpg', cocok:'Byson · Scorpio · Tiger', dim:'Jumbo · Handmade'},
  {id:'knalpot-scorpio', nama:'Knalpot Custom Yamaha Scorpio Cover Hitam', harga:900000, img:'images/part-knalpot_custom_yamaha_.jpg', cocok:'Yamaha Scorpio', dim:'Full system · Cover hitam'},
  {id:'silincer', nama:'Silincer Knalpot Custom Inlet 38/50', harga:450000, img:'images/part-silincer_knalpot_custo.jpg', cocok:'Universal', dim:'Inlet 38/50'},
  {id:'tangki-bratcafe', nama:'Tangki Custom Caferacer Bratcafe', harga:700000, img:'images/part-tangki_custom_caferace.jpg', cocok:'Universal Cafe Racer', dim:'Handmade'},
  {id:'tangki-sportster', nama:'Tangki Sportster', harga:700000, img:'images/part-tangki_sportster.jpg', cocok:'Universal', dim:'Sportster style'},
  {id:'knalpot-w175', nama:'Knalpot Kawasaki W175 Cover', harga:900000, img:'images/part-knalpot_kawasaki_w175_.jpg', cocok:'Kawasaki W175', dim:'Full system · Cover'}
];

/* ---------- helpers ---------- */
const rupiah = n => 'Rp ' + Number(n).toLocaleString('id-ID');
const waLink = (text, num=WA) => `https://wa.me/${num}?text=${encodeURIComponent(text)}`;

/* ---------- reveal on scroll ---------- */
function initReveal(){
  const els = document.querySelectorAll('[data-reveal]');
  if(!('IntersectionObserver' in window)){ els.forEach(e=>e.classList.add('in')); return; }
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
  },{threshold:.12, rootMargin:'0px 0px -8% 0px'});
  els.forEach(e=>io.observe(e));
}

/* ---------- nav ---------- */
function initNav(){
  const burger = document.querySelector('.burger');
  const links = document.querySelector('.nav__links');
  if(burger && links){
    burger.addEventListener('click',()=>links.classList.toggle('is-open'));
    links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('is-open')));
  }
  // active link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a').forEach(a=>{
    const href = a.getAttribute('href');
    if(href===path) a.classList.add('is-active');
  });
}

/* ---------- hero parallax ---------- */
function initParallax(){
  const media = document.querySelector('.hero__media img');
  if(!media) return;
  let raf=null;
  const onScroll=()=>{
    if(raf) return;
    raf=requestAnimationFrame(()=>{
      const y=window.scrollY;
      if(y<window.innerHeight*1.2) media.style.transform=`scale(1.06) translateY(${y*0.18}px)`;
      raf=null;
    });
  };
  window.addEventListener('scroll',onScroll,{passive:true});
}

/* ---------- build modal ---------- */
function openBuildModal(b){
  let m = document.getElementById('buildModal');
  if(!m){
    m = document.createElement('div');
    m.id='buildModal'; m.className='modal';
    m.innerHTML = `<div class="modal__bg" data-close></div>
      <div class="modal__box" role="dialog" aria-modal="true">
        <button class="modal__close" data-close aria-label="Tutup">×</button>
        <div class="modal__media"><img id="bmImg" alt=""></div>
        <div class="modal__body">
          <div class="eyebrow" id="bmEyebrow"></div>
          <h3 id="bmTitle"></h3>
          <p id="bmDesc" style="font-size:13.5px"></p>
          <ul class="spec-list" id="bmSpec"></ul>
          <a class="btn btn--solid btn--block" id="bmWa" target="_blank" rel="noopener">TANYA UNIT INI VIA WHATSAPP</a>
        </div>
      </div>`;
    document.body.appendChild(m);
    m.addEventListener('click',e=>{ if(e.target.hasAttribute('data-close')) closeModal(m); });
    document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeModal(m); });
  }
  document.getElementById('bmImg').src=b.img;
  document.getElementById('bmImg').alt=b.nama;
  document.getElementById('bmEyebrow').innerHTML=`<b>${b.aliran}</b> // ${b.cc} // ${b.status==='ready'?'READY STOCK':'SOLD OUT'}`;
  document.getElementById('bmTitle').textContent=b.nama;
  document.getElementById('bmDesc').textContent=b.desc;
  document.getElementById('bmSpec').innerHTML=b.spek.map(s=>`<li><span>${s[0]}</span><span>${s[1]}</span></li>`).join('');
  document.getElementById('bmWa').href=waLink(`Halo AKA Garage, saya tertarik dengan unit *${b.nama}* (${b.basis} · ${b.cc} · ${b.aliran}). Bisa info harga & ketersediaan?`);
  m.classList.add('is-open');
  document.body.style.overflow='hidden';
}
function closeModal(m){ m.classList.remove('is-open'); document.body.style.overflow=''; }

/* ---------- garage page ---------- */
function initGarage(){
  const grid=document.getElementById('buildGrid');
  if(!grid) return;
  const state={aliran:'Semua', status:'Semua'};
  const render=()=>{
    const list=BUILDS.filter(b=>(state.aliran==='Semua'||b.aliran===state.aliran)&&(state.status==='Semua'||(state.status==='Ready Stock'?b.status==='ready':b.status==='sold')));
    grid.innerHTML=list.map((b,i)=>`
      <article class="build" data-reveal data-delay="${i%3}">
        <div class="build__media">
          <img src="${b.img}" alt="${b.nama}" loading="lazy">
          <span class="build__tag ${b.status==='sold'?'build__tag--sold':''}">${b.status==='ready'?'READY STOCK':'SOLD OUT'}</span>
        </div>
        <div class="build__body">
          <div class="build__spec">${b.basis} · ${b.cc}</div>
          <h3>${b.nama}</h3>
          <div class="build__spec">${b.aliran}</div>
          <div class="build__foot">
            <div class="build__price">${b.harga}<small>HARGA UNIT</small></div>
            <button class="btn btn--sm" data-build="${b.id}">SPESIFIKASI &amp; TANYA</button>
          </div>
        </div>
      </article>`).join('');
    grid.querySelectorAll('[data-build]').forEach(btn=>{
      btn.addEventListener('click',()=>{
        const b=BUILDS.find(x=>x.id===btn.dataset.build);
        openBuildModal(b);
      });
    });
    initReveal();
  };
  document.querySelectorAll('[data-filter-aliran]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      state.aliran=btn.dataset.filterAliran;
      document.querySelectorAll('[data-filter-aliran]').forEach(x=>x.classList.toggle('is-active',x===btn));
      render();
    });
  });
  document.querySelectorAll('[data-filter-status]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      state.status=btn.dataset.filterStatus;
      document.querySelectorAll('[data-filter-status]').forEach(x=>x.classList.toggle('is-active',x===btn));
      render();
    });
  });
  render();
}

/* ---------- parts page ---------- */
function initParts(){
  const grid=document.getElementById('partsGrid');
  if(!grid) return;
  grid.innerHTML=PARTS.map((p,i)=>`
    <article class="part" data-reveal data-delay="${i%3}">
      <div class="part__media"><img src="${p.img}" alt="${p.nama}" loading="lazy"></div>
      <div class="part__body">
        <div class="part__meta">${p.cocok}</div>
        <h3>${p.nama}</h3>
        <div class="part__meta">${p.dim}</div>
        <div class="part__price">${rupiah(p.harga)}</div>
        <div class="part__actions">
          <a class="btn btn--sm btn--solid" href="${TOKOPEDIA}" target="_blank" rel="noopener">ORDER VIA TOKOPEDIA</a>
          <a class="btn btn--sm" href="${SHOPEE}" target="_blank" rel="noopener">SHOPEE</a>
        </div>
      </div>
    </article>`).join('');
  initReveal();
}

/* ---------- build calculator ---------- */
function initCalc(){
  const form=document.getElementById('calcForm');
  if(!form) return;
  const state={bahan:null, cc:null, konsep:null, level:null};
  const BASE={bahan:{'Sudah Punya Bahan':0,'Dicarikan Bengkel':1500000}, cc:{'150cc-175cc':0,'200cc-250cc':1200000,'>250cc':2500000}, konsep:{'Bobber':0,'Scrambler':0,'Cafe Racer':0,'Japstyle':0,'Tracker':0}, level:{'Daily Street Custom':0,'Full Show':3500000,'Kontes':7000000}};
  const DUR={bahan:{'Sudah Punya Bahan':0,'Dicarikan Bengkel':7}, cc:{'150cc-175cc':0,'200cc-250cc':5,'>250cc':10}, konsep:{'Bobber':0,'Scrambler':0,'Cafe Racer':0,'Japstyle':0,'Tracker':0}, level:{'Daily Street Custom':0,'Full Show':14,'Kontes':28}};
  const BASE_COST=6000000, BASE_DAYS=14;
  const update=()=>{
    const keys=['bahan','cc','konsep','level'];
    const complete=keys.every(k=>state[k]);
    let cost=BASE_COST, days=BASE_DAYS;
    keys.forEach(k=>{ if(state[k]){ cost+=BASE[k][state[k]]||0; days+=DUR[k][state[k]]||0; } });
    const lo=Math.round(cost/500000)*500000, hi=Math.round((cost*1.35)/500000)*500000;
    document.getElementById('sumBahan').textContent=state.bahan||'—';
    document.getElementById('sumCc').textContent=state.cc||'—';
    document.getElementById('sumKonsep').textContent=state.konsep||'—';
    document.getElementById('sumLevel').textContent=state.level||'—';
    document.getElementById('sumCost').textContent=complete?`${rupiah(lo)} – ${rupiah(hi)}`:'Pilih semua opsi';
    document.getElementById('sumDays').textContent=complete?`± ${days} hari kerja`:'—';
    const wa=document.getElementById('calcWa');
    if(complete){
      const msg=`Halo AKA Garage, saya mau konsultasi custom build.\n\n• Status bahan: ${state.bahan}\n• Kapasitas mesin: ${state.cc}\n• Konsep aliran: ${state.konsep}\n• Level pengerjaan: ${state.level}\n\nEstimasi dari kalkulator: ${rupiah(lo)} – ${rupiah(hi)} (± ${days} hari kerja).\nMohon info lebih lanjut. Terima kasih.`;
      wa.href=waLink(msg);
      wa.classList.add('btn--solid');
    } else {
      wa.href='#';
      wa.classList.remove('btn--solid');
    }
  };
  form.querySelectorAll('.opt').forEach(opt=>{
    opt.addEventListener('click',()=>{
      const key=opt.dataset.key, val=opt.dataset.val;
      state[key]=val;
      form.querySelectorAll(`.opt[data-key="${key}"]`).forEach(o=>o.classList.toggle('is-active',o===opt));
      update();
    });
  });
  update();
}

/* ---------- boot ---------- */
document.addEventListener('DOMContentLoaded',()=>{
  initReveal(); initNav(); initParallax(); initGarage(); initParts(); initCalc();
});
