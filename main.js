/* ═══════════════════════════════════════════
   TravelNova — main.js  (Enhanced)
═══════════════════════════════════════════ */

/* ── CUSTOM CURSOR ── */
const cur  = document.getElementById('cur');
const curR = document.getElementById('cur-r');
let mx=0, my=0, rx=0, ry=0;

if(cur && curR){
  document.addEventListener('mousemove', e=>{
    mx=e.clientX; my=e.clientY;
    cur.style.left=mx+'px'; cur.style.top=my+'px';
  });
  (function loop(){
    rx+=(mx-rx)*0.13; ry+=(my-ry)*0.13;
    curR.style.left=rx+'px'; curR.style.top=ry+'px';
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll('a,button,.dc,.pk,.gi,.fi').forEach(el=>{
    el.addEventListener('mouseenter',()=>{ cur.classList.add('hov'); curR.classList.add('hov'); });
    el.addEventListener('mouseleave',()=>{ cur.classList.remove('hov'); curR.classList.remove('hov'); });
  });
}

/* ── NAVBAR + PROGRESS ── */
const navbar = document.getElementById('navbar');
const pbar   = document.getElementById('pbar');
window.addEventListener('scroll',()=>{
  navbar.classList.toggle('stuck', window.scrollY > 60);
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight);
  pbar.style.width = (pct*100)+'%';
}, {passive:true});

/* ── MOBILE MENU ── */
function openMob(){ document.getElementById('mob').classList.add('open'); }
function closeMob(){ document.getElementById('mob').classList.remove('open'); }
window.openMob  = openMob;
window.closeMob = closeMob;

/* ── HERO SLIDESHOW ── */
const slides = document.querySelectorAll('.slide');
const dotsEl = document.getElementById('sdots');
let cur_s = 0, slideTimer;

if(slides.length && dotsEl){
  slides.forEach((_,i)=>{
    const d = document.createElement('button');
    d.className='sdot'+(i===0?' on':'');
    d.setAttribute('aria-label','Slide '+(i+1));
    d.onclick=()=>goSlide(i);
    dotsEl.appendChild(d);
  });

  function goSlide(n){
    slides[cur_s].classList.remove('on');
    dotsEl.children[cur_s].classList.remove('on');
    cur_s = n;
    slides[cur_s].classList.add('on');
    dotsEl.children[cur_s].classList.add('on');
    clearInterval(slideTimer);
    slideTimer = setInterval(()=>goSlide((cur_s+1)%slides.length), 5500);
  }
  slideTimer = setInterval(()=>goSlide((cur_s+1)%slides.length), 5500);
}

/* ── PARALLAX HERO ── */
window.addEventListener('scroll',()=>{
  const y = window.scrollY;
  slides.forEach(s=>{ s.style.transform = s.classList.contains('on') ? `scale(1) translateY(${y*0.38}px)` : `scale(1.06) translateY(${y*0.38}px)`; });
}, {passive:true});

/* ── INTERSECTION OBSERVER (REVEAL) ── */
const ro = new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('in'); });
},{threshold:0.1, rootMargin:'0px 0px -30px 0px'});
document.querySelectorAll('.rv,.rv-l,.rv-r,.rv-s').forEach(el=>ro.observe(el));

/* ── STAT COUNTERS ── */
let counted=false;
const co = new IntersectionObserver(entries=>{
  if(!entries[0].isIntersecting || counted) return;
  counted=true;
  count('sc1', 0, 250, 1900);
  count('sc2', 0, 120, 1700);
  count('sc3', 0, 85,  1500);
  count('sc4', 0, 4.9, 1300, 1);
},{threshold:0.5});
const statsSection = document.querySelector('.stats-sec');
if(statsSection) co.observe(statsSection);

function count(id, start, end, dur, dec=0){
  const el=document.getElementById(id); if(!el) return;
  const t0=performance.now();
  (function tick(now){
    const p = Math.min((now-t0)/dur,1);
    const e = 1 - Math.pow(1-p, 3); // ease-out-cubic
    el.textContent=(start+(end-start)*e).toFixed(dec);
    if(p<1) requestAnimationFrame(tick);
    else el.textContent=end.toFixed(dec);
  })(performance.now());
}

/* ── FAQ ── */
function toggleFAQ(btn){
  const item = btn.closest('.fi');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.fi').forEach(f=>f.classList.remove('open'));
  if(!isOpen) item.classList.add('open');
  btn.setAttribute('aria-expanded', !isOpen);
}
window.toggleFAQ = toggleFAQ;

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const t=document.querySelector(a.getAttribute('href'));
    if(!t) return;
    e.preventDefault();
    window.scrollTo({top:t.offsetTop-70, behavior:'smooth'});
    closeMob();
  });
});

/* ── DESTINATION EXPLORE ── */
function scrollPkg(){
  const el=document.getElementById('packages');
  if(el) window.scrollTo({top:el.offsetTop-70,behavior:'smooth'});
}
window.scrollPkg = scrollPkg;

/* ── NEWSLETTER SUBMIT ── */
const nlBtn = document.querySelector('.nl-form .btn');
if(nlBtn){
  nlBtn.addEventListener('click',function(){
    const inp = document.querySelector('.nl-inp');
    if(!inp) return;
    if(inp.value.includes('@')){
      this.textContent='✓ You\'re In!';
      this.style.background='linear-gradient(135deg,#22c55e,#15803d)';
      inp.value='';
      setTimeout(()=>{
        this.textContent='Subscribe ✦';
        this.style.background='';
      },3000);
    } else {
      inp.style.borderColor='var(--blaze)';
      inp.placeholder='Enter a valid email…';
      setTimeout(()=>{
        inp.style.borderColor='';
        inp.placeholder='Enter your email address...';
      },1800);
    }
  });
}

/* ── CONTACT FORM SUBMIT ── */
const cForm = document.getElementById('cform');
if(cForm){
  cForm.addEventListener('submit',function(e){
    e.preventDefault();
    const btn=this.querySelector('.f-sub');
    const ok=document.getElementById('fok');
    btn.textContent='Sending…'; btn.disabled=true;
    setTimeout(()=>{
      this.style.display='none';
      ok.classList.add('show');
    },1300);
  });
}

/* ── BACK TO TOP ── */
const btt=document.getElementById('btt');
if(btt) btt.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

/* ── PACKAGE BTN SCROLL ── */
document.querySelectorAll('[data-scroll]').forEach(el=>{
  el.addEventListener('click',()=>{
    const target=document.querySelector(el.dataset.scroll);
    if(target) window.scrollTo({top:target.offsetTop-70,behavior:'smooth'});
  });
});

/* ════════════════════════════════════════
   MODAL SYSTEM
════════════════════════════════════════ */

function openModal(id){
  const m = document.getElementById(id);
  if(!m) return;
  m.classList.add('open');
  document.body.style.overflow='hidden';
  // Close on overlay click
  m.addEventListener('click', function handler(e){
    if(e.target === m){ closeModal(id); m.removeEventListener('click',handler); }
  });
}

function closeModal(id){
  const m = document.getElementById(id);
  if(!m) return;
  m.classList.remove('open');
  document.body.style.overflow='';
}
window.closeModal = closeModal;

// Close on ESC
document.addEventListener('keydown', e=>{
  if(e.key==='Escape'){
    document.querySelectorAll('.modal-overlay.open').forEach(m=>m.classList.remove('open'));
    document.body.style.overflow='';
  }
});

/* ── BOOKING MODAL ── */
let bookStep = 1;

function openBookModal(pkgName='', dest=''){
  // Reset to step 1
  bookStep = 1;
  showBookStep(1);
  // Pre-fill if called from a package card
  if(pkgName){
    const pkgSel = document.getElementById('b-pkg');
    if(pkgSel){
      for(let i=0;i<pkgSel.options.length;i++){
        if(pkgSel.options[i].text.includes(pkgName)){ pkgSel.selectedIndex=i; break; }
      }
    }
    document.getElementById('bookPkgBadge').textContent = '✈ '+pkgName;
  } else {
    document.getElementById('bookPkgBadge').textContent = '✈ Select a Package';
  }
  if(dest){
    const destSel = document.getElementById('b-dest');
    if(destSel){
      for(let i=0;i<destSel.options.length;i++){
        if(destSel.options[i].text.includes(dest.split(',')[0])){ destSel.selectedIndex=i; break; }
      }
    }
  }
  // Set min date to tomorrow
  const dateInp = document.getElementById('b-date');
  if(dateInp){
    const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate()+1);
    dateInp.min = tomorrow.toISOString().split('T')[0];
    dateInp.value = '';
  }
  openModal('bookModal');
}
window.openBookModal = openBookModal;

function showBookStep(n){
  [1,2,3,'Success'].forEach(s=>{
    const el = document.getElementById('bstep'+s);
    if(el) el.classList.toggle('active', s===n);
  });
  // Update progress bar
  for(let i=1;i<=3;i++){
    const ms = document.getElementById('ms'+i);
    if(!ms) continue;
    ms.className='mstep';
    if(i < n) ms.classList.add('done');
    else if(i===n) ms.classList.add('active');
  }
}

function bookNext(fromStep){
  if(fromStep===1){
    const dest = document.getElementById('b-dest').value;
    const pkg  = document.getElementById('b-pkg').value;
    const date = document.getElementById('b-date').value;
    if(!dest){ alert('Please select a destination.'); return; }
    if(!pkg){ alert('Please select a package type.'); return; }
    if(!date){ alert('Please choose a departure date.'); return; }
    document.getElementById('bookPkgBadge').textContent = '✈ '+pkg.split(' –')[0];
    bookStep=2; showBookStep(2);
  } else if(fromStep===2){
    const fn = document.getElementById('b-fn').value.trim();
    const ln = document.getElementById('b-ln').value.trim();
    const em = document.getElementById('b-em').value.trim();
    if(!fn||!ln){ alert('Please enter your full name.'); return; }
    if(!em.includes('@')){ alert('Please enter a valid email address.'); return; }
    // Build summary
    buildBookSummary();
    bookStep=3; showBookStep(3);
  }
}
window.bookNext = bookNext;

function bookBack(fromStep){
  bookStep = fromStep-1;
  showBookStep(bookStep);
}
window.bookBack = bookBack;

function buildBookSummary(){
  const dest = document.getElementById('b-dest').value;
  const pkg  = document.getElementById('b-pkg').value;
  const date = document.getElementById('b-date').value;
  const trv  = document.getElementById('b-trv').value;
  const fn   = document.getElementById('b-fn').value.trim();
  const ln   = document.getElementById('b-ln').value.trim();
  const em   = document.getElementById('b-em').value.trim();
  const req  = document.getElementById('b-req').value.trim();

  const fmtDate = date ? new Date(date+'T00:00:00').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}) : '—';

  document.getElementById('bookSummary').innerHTML = `
    <div class="pt-result-title">📋 Booking Summary</div>
    <div class="pt-day">
      <div class="pt-day-head"><div class="pt-day-num">✈</div><div class="pt-day-title">Trip Details</div></div>
      <div class="pt-day-acts">
        <strong>Destination:</strong> ${dest}<br>
        <strong>Package:</strong> ${pkg}<br>
        <strong>Departure:</strong> ${fmtDate}<br>
        <strong>Travelers:</strong> ${trv}
      </div>
    </div>
    <div class="pt-day">
      <div class="pt-day-head"><div class="pt-day-num">👤</div><div class="pt-day-title">Contact Details</div></div>
      <div class="pt-day-acts">
        <strong>Name:</strong> ${fn} ${ln}<br>
        <strong>Email:</strong> ${em}
        ${req ? '<br><strong>Requests:</strong> '+req : ''}
      </div>
    </div>
  `;
}

function bookConfirm(){
  const terms = document.getElementById('b-terms');
  if(!terms.checked){ alert('Please agree to the Terms & Conditions to proceed.'); return; }
  const btn = document.getElementById('bookConfirmBtn');
  btn.textContent='Processing…'; btn.disabled=true;
  setTimeout(()=>{
    showBookStep('Success');
  }, 1400);
}
window.bookConfirm = bookConfirm;

/* ── PLAN TRIP MODAL ── */
let selectedDest = '';
let planDestFromCard = '';

function openPlanModal(dest){
  resetPlan();
  selectedDest = dest || '';
  if(dest){
    // Pre-select destination card
    document.querySelectorAll('.pt-dest-card').forEach(c=>{
      c.classList.toggle('sel', c.dataset.dest === dest);
    });
    selectedDest = dest;
  }
  openModal('planModal');
}
window.openPlanModal = openPlanModal;

function selectDest(card){
  document.querySelectorAll('.pt-dest-card').forEach(c=>c.classList.remove('sel'));
  card.classList.add('sel');
  selectedDest = card.dataset.dest;
}
window.selectDest = selectDest;

function resetPlan(){
  document.getElementById('planStep1').style.display='';
  document.getElementById('planLoading').style.display='none';
  document.getElementById('planResult').style.display='none';
  document.querySelectorAll('.pt-dest-card').forEach(c=>c.classList.remove('sel'));
  selectedDest='';
}
window.resetPlan = resetPlan;

const ITINERARIES = {
  Maldives: {
    emoji:'🏝', color:'var(--azure)',
    days:[
      {title:'Arrival & Overwater Villa', acts:'Transfer to your private overwater bungalow. Sunset cocktails on the deck. Welcome dinner under the stars with fresh seafood.'},
      {title:'Snorkeling & Marine Life', acts:'Morning snorkeling tour to the house reef — spot manta rays and turtles. Afternoon kayaking through crystal lagoons.'},
      {title:'Spa & Relaxation', acts:'Full-body couples massage at the overwater spa. Afternoon at the infinity pool. Sunset dolphin-watching cruise.'},
      {title:'Island Hopping', acts:'Visit a local Maldivian village. Explore sandbanks and uninhabited islands. Picnic lunch on a private beach.'},
      {title:'Diving Adventure', acts:'Certified or beginner scuba session with expert instructors. Explore vibrant coral gardens and shipwrecks.'},
    ]
  },
  Paris: {
    emoji:'🗼', color:'var(--gold)',
    days:[
      {title:'Arrival & Montmartre', acts:'Check in to your boutique hotel. Explore Montmartre and Sacré-Cœur. Evening Seine River cruise with champagne.'},
      {title:'Icons of Paris', acts:'Skip-the-line Eiffel Tower visit at sunrise. Louvre Museum highlights tour. Afternoon at Tuileries Garden.'},
      {title:'Art & Culture', acts:'Musée d\'Orsay Impressionist collection. Walk through Saint-Germain-des-Prés. Cooking class with a local chef.'},
      {title:'Versailles Day Trip', acts:'Full-day guided tour of Palace of Versailles and its gardens. Return for dinner in Le Marais.'},
      {title:'Markets & Farewell', acts:'Morning at Marché d\'Aligre. Shopping in the Galeries Lafayette. Farewell dinner at a Michelin-starred bistro.'},
    ]
  },
  Bali: {
    emoji:'🌿', color:'#22c55e',
    days:[
      {title:'Arrive & Ubud', acts:'Transfer to Ubud rice terrace villa. Rice field trekking at dawn. Traditional Kecak fire dance performance at Uluwatu.'},
      {title:'Temples & Culture', acts:'Tirta Empul water purification ceremony. Explore Goa Gajah and Gunung Kawi temples. Balinese cooking class.'},
      {title:'Sacred Monkey Forest & Crafts', acts:'Monkey Forest sanctuary. Visit local silver and batik workshops. Sunset at Tanah Lot temple.'},
      {title:'Mount Batur Sunrise Trek', acts:'3am wake-up for volcano summit sunrise. Breakfast cooked by volcanic steam. Afternoon at natural hot springs.'},
      {title:'Beach & Seminyak', acts:'Transfer to Seminyak. Surf lesson at Kuta Beach. Rooftop sunset cocktails. Traditional Balinese massage.'},
    ]
  },
  Santorini: {
    emoji:'🌅', color:'var(--blaze-lt)',
    days:[
      {title:'Arrival & Oia', acts:'Ferry or helicopter transfer. Check into your caldera-view cave hotel. Sunset walk in Oia — the world\'s most famous sunset.'},
      {title:'Caldera Cruise', acts:'Full-day catamaran cruise around the caldera. Swimming in hot springs. BBQ on deck. Visit Nea Kameni volcano.'},
      {title:'Fira & Wine', acts:'Explore Fira town on foot. Santorini wine tasting at Assyrtiko vineyards. Visit the Museum of Prehistoric Thira.'},
      {title:'Black Beach & Akrotiri', acts:'Red Beach and Perissa Black Beach. Tour ancient Akrotiri archaeological site. Seafood dinner in Ammoudi Bay.'},
      {title:'Relaxation & Departure', acts:'Morning yoga overlooking the caldera. Last swim at your infinity pool. Private sunset dinner before departure.'},
    ]
  },
  Switzerland: {
    emoji:'🏔', color:'#e2e8f0',
    days:[
      {title:'Zürich & Arrival', acts:'Arrival in Zürich. Old Town walking tour. Fondue dinner by the lake.'},
      {title:'Jungfraujoch – Top of Europe', acts:'Early train to Interlaken. Cogwheel railway to Jungfraujoch (3,454m). Breathtaking glacier views and ice palace.'},
      {title:'Lucerne & Lake Cruise', acts:'Wooden Chapel Bridge and old town. Lake Lucerne cruise. Mount Pilatus gondola ride for panoramic Alps views.'},
      {title:'Zermatt & Matterhorn', acts:'Train journey to car-free Zermatt. Gornergrat railway for Matterhorn views. Après-ski and raclette dinner.'},
      {title:'Geneva & Farewell', acts:'Lake Geneva promenade. Jet d\'Eau fountain. CERN visitor center. Farewell fondue dinner.'},
    ]
  },
  Dubai: {
    emoji:'✨', color:'var(--gold)',
    days:[
      {title:'Arrival & Downtown', acts:'Check-in to luxury hotel. Burj Khalifa At The Top experience. Dubai Fountain show. Dinner at Pierchic over the Arabian Gulf.'},
      {title:'Desert Safari', acts:'Morning Dubai Creek dhow tour. Evening red-dune desert safari — dune bashing, camel ride, and starlit BBQ with belly dancing.'},
      {title:'Shopping & Architecture', acts:'Dubai Mall and Fashion Avenue. Dubai Frame visit. Spice and gold souks. Traditional Emirati dinner in Al Fahidi.'},
      {title:'Palm Jumeirah & Atlantis', acts:'Monorail to Palm Jumeirah. Aquaventure Waterpark. Sunset at Nobu with Palm views. Dubai Marina yacht cruise.'},
      {title:'Culture & Farewell', acts:'Dubai Museum of the Future. Alserkal Avenue art district. Luxury brunch at Burj Al Arab. Final sunset drinks at SkyBar.'},
    ]
  }
};

async function generatePlan(){
  if(!selectedDest){ alert('Please select a destination first.'); return; }

  const dur = document.getElementById('p-dur').value;
  const style = document.getElementById('p-style').value;

  document.getElementById('planStep1').style.display='none';
  document.getElementById('planLoading').style.display='';
  document.getElementById('planResult').style.display='none';

  const loadMsgs = ['Crafting your perfect itinerary…','Consulting our local experts…','Curating the finest experiences…','Almost ready — adding special touches…'];
  let msgIdx=0;
  const msgEl = document.getElementById('planLoadTxt');
  const msgTimer = setInterval(()=>{
    msgIdx=(msgIdx+1)%loadMsgs.length;
    msgEl.textContent=loadMsgs[msgIdx];
  },900);

  // Simulate loading (real app would call API)
  await new Promise(r=>setTimeout(r,2200));
  clearInterval(msgTimer);

  // Get itinerary data
  const data = ITINERARIES[selectedDest];
  const numDays = parseInt(dur);

  // Build the HTML itinerary
  let html = `<div class="pt-result-title">${data.emoji} ${selectedDest} · ${dur} · ${style}</div>`;

  for(let i=0;i<Math.min(numDays,data.days.length);i++){
    const d=data.days[i];
    html+=`<div class="pt-day">
      <div class="pt-day-head">
        <div class="pt-day-num" style="background:linear-gradient(135deg,${data.color},rgba(0,194,255,.5))">${i+1}</div>
        <div class="pt-day-title">Day ${i+1}: ${d.title}</div>
      </div>
      <div class="pt-day-acts">${d.acts}</div>
    </div>`;
  }
  // If trip is longer than template days, add generic days
  for(let i=data.days.length;i<numDays;i++){
    html+=`<div class="pt-day">
      <div class="pt-day-head">
        <div class="pt-day-num">${i+1}</div>
        <div class="pt-day-title">Day ${i+1}: Free Day</div>
      </div>
      <div class="pt-day-acts">Flexible day for personal exploration, relaxation, or optional add-ons tailored to your preferences by your dedicated travel concierge.</div>
    </div>`;
  }

  html+=`<div style="margin-top:16px;padding:14px;background:rgba(245,200,66,.08);border:1px solid rgba(245,200,66,.2);border-radius:10px;font-size:.82rem;color:var(--fog)">
    💡 <strong style="color:var(--gold)">Included:</strong> Airport transfers, accommodation, guided tours, daily breakfast and select meals.
    <br>Our travel expert will customise this further based on your budget and preferences.
  </div>`;

  document.getElementById('planItinerary').innerHTML = html;
  document.getElementById('planResultLabel').textContent = `Your ${selectedDest} Itinerary is Ready!`;

  document.getElementById('planLoading').style.display='none';
  document.getElementById('planResult').style.display='';
  planDestFromCard = selectedDest;
}
window.generatePlan = generatePlan;

function bookFromPlan(){
  closeModal('planModal');
  setTimeout(()=>openBookModal('', planDestFromCard||selectedDest), 300);
}
window.bookFromPlan = bookFromPlan;

console.log('%c✈ TravelNova loaded — All buttons active!', 'color:#00c2ff;font-weight:bold;font-size:14px');
