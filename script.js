document.addEventListener('DOMContentLoaded',()=>{const $=s=>document.querySelector(s);const theme=document.createElement('link');theme.rel='stylesheet';theme.href='/theme-final.css';document.head.appendChild(theme);const fixes=document.createElement('link');fixes.rel='stylesheet';fixes.href='/final-fixes.css?v=20261216-clientlogos1';document.head.appendChild(fixes);const nav=$('.nav nav'),navWrap=$('.nav');if(nav&&navWrap){
 const wordmark=document.createElement('img');wordmark.className='header-wordmark';wordmark.src='/assets/cargo-uncle-wordmark-v2.webp?v=20261215-2';wordmark.alt='Cargo Uncle';wordmark.decoding='async';wordmark.fetchPriority='high';const brand=navWrap.querySelector('.brand');if(brand)brand.insertAdjacentElement('afterend',wordmark); const links=[...nav.querySelectorAll('a')];
 const keep=a=>{const t=a.textContent.trim().toLowerCase();return t==='about us'||t==='faqs'||t==='faq'||t==='contact'||t==='contact us'};
 const primary=links.filter(keep);
 const extras=links.filter(a=>!keep(a));
 nav.innerHTML='';
 primary.forEach(a=>{const t=a.textContent.trim().toLowerCase();if(t==='faq')a.textContent='FAQs';if(t==='contact')a.textContent='Contact Us';nav.appendChild(a)});
 const oldMenu=navWrap.querySelector('.menu');if(oldMenu)oldMenu.remove();
 const call=navWrap.querySelector('.call-head');if(call)call.remove();
 const dropdown=document.createElement('div');dropdown.className='nav-dropdown';
 const menu=document.createElement('button');menu.className='menu';menu.type='button';menu.setAttribute('aria-label','Open navigation menu');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-haspopup','true');menu.innerHTML='<span></span><span></span><span></span>';
 const panel=document.createElement('div');panel.className='nav-dropdown-panel';
 extras.forEach(a=>panel.appendChild(a));
 const mobilePrimary=primary.map(a=>{const clone=a.cloneNode(true);panel.appendChild(clone);return clone});
 dropdown.append(menu,panel);navWrap.appendChild(dropdown);
 menu.addEventListener('click',()=>{const open=dropdown.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
 panel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{dropdown.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
 document.addEventListener('click',e=>{if(!dropdown.contains(e.target)){dropdown.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){dropdown.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
}const f=$('#quoteForm');if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f),m=`Hello CargoUncle, I need a quote.%0AName: ${encodeURIComponent(d.get('name')||'')}%0AMobile: ${encodeURIComponent(d.get('phone')||'')}%0AService: ${encodeURIComponent(d.get('service')||'')}%0AFrom: ${encodeURIComponent(d.get('from')||'')}%0ATo: ${encodeURIComponent(d.get('to')||'')}%0ADetails: ${encodeURIComponent(d.get('details')||'')}`;window.open('https://wa.me/918700345722?text='+m,'_blank')};const t=$('#trackingForm');if(t)t.onsubmit=e=>{e.preventDefault();const c=$('#trackingCourier')?.value,n=encodeURIComponent($('#trackingNumber')?.value.trim()||'');const u={delhivery:'https://www.delhivery.com/tracking?uniqueIdentifier='+n,xpressbees:'https://www.xpressbees.com/track-shipment.aspx?tracking_id='+n,gati:'https://www.gati.com/gems_order_track2.jsp?dktNo='+n,scorpion:'https://tms.scorpiongroup.in/GUI/Tracking_New1/Website/Track.Aspx?CONSIGNMENT='+n+'&TenantName=scorpion',dtdc:'https://www.dtdc.in/track-your-shipment/'}[c];if(u)window.open(u,'_blank')};if(!$('.quick-service-strip')){const q=document.createElement('section');q.className='quick-service-strip';q.innerHTML=`<div class="wrap quick-service-grid">
<a href="services/full-truckload-ftl.html"><span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg></span><b>Full Truckload (FTL)<br>Transport</b></a>
<a href="services/part-truckload-ptl.html"><span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><path d="m7 9 2 2 2-2M7 6V4h5v3"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg></span><b>Part Truckload (PTL)<br>Transport</b></a>
<a href="services/transportation.html"><span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.5 7.5 4 7.5-4M12 12v9"/><path d="m9 15 2 2 4-4"/></svg></span><b>Transport Services</b></a>
<a href="services/packers-and-movers.html"><span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m3 7 6-3 6 3-6 3-6-3Z"/><path d="M3 7v7l6 3 6-3V7"/><path d="m15 10 3-1.5 3 1.5-3 1.5-3-1.5Z"/><path d="M15 10v6l3 1.5 3-1.5v-6"/></svg></span><b>Packers & Movers</b></a>
<a href="services/house-shifting.html"><span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m3 10 9-7 9 7"/><path d="M5 9v12h14V9"/><path d="M9 21v-7h6v7"/></svg></span><b>House Shifting</b></a>
<a href="services/office-shifting.html"><span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M10 21v-3h4v3"/></svg></span><b>Office Shifting</b></a>
<a href="services/household-transportation.html"><span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.5 7.5 4 7.5-4M12 12v9"/></svg></span><b>Household<br>Transportation</b></a>
<a href="services/bike-transport.html"><span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M5.5 17.5 10 9h4l4.5 8.5M9 12h6m-4-3-2-2H6"/></svg></span><b>Bike Transport</b></a>
<a href="services/car-transport.html"><span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m5 11 1.5-5h11L19 11"/><path d="M3 11h18v7H3z"/><circle cx="7" cy="18" r="1.5"/><circle cx="17" cy="18" r="1.5"/><path d="M6.5 11h11"/></svg></span><b>Car Transport</b></a>
</div>`;$('.hero')?.after(q)}if(!$('.stats-strip')){const s=document.createElement('section');s.className='stats-strip';s.innerHTML='<div class="wrap stats-grid"><div class="stat"><i>⌖</i><div><strong>29,000+</strong><span>PIN CODES SERVED</span></div></div><div class="stat"><i>▣</i><div><strong>1 Lakh+</strong><span>DELIVERIES COMPLETED</span></div></div><div class="stat"><i>●</i><div><strong>10,000+</strong><span>HAPPY CUSTOMERS</span></div></div><div class="stat"><i>◆</i><div><strong>500+</strong><span>BUSINESS PARTNERS</span></div></div></div></section>';$('.services-grid')?.closest('.section')?.after(s)}if(!$('.client-strip')){const c=document.createElement('section');c.className='client-strip';c.innerHTML='<div class="wrap"><div class="client-title">OUR CLIENTS</div><div class="client-grid"><div class="client-logo"><div class="client-logo-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 17h24l-3 23H15z"/><path d="M10 17h28l-3-5H13z"/><path d="M19 12c0-3 2-5 5-5s5 2 5 5"/><path d="M18 24c2-3 4-3 6 0m2 0c2-3 4-3 6 0M20 32h8"/></svg></div><b>KFC</b></div><div class="client-logo"><div class="client-logo-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 28 21 12l4 4-9 9h26v6H16l9 9-4 4z"/><path d="m25 16 5-5 7 7-5 5"/></svg></div><b>IndiGo Airlines</b></div><div class="client-logo"><div class="client-logo-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 20c1-8 8-13 17-13s16 5 17 13H7Z"/><path d="M7 24h34c-1 8-8 13-17 13S8 32 7 24Z"/><path d="M12 22h24M12 26h24"/></svg></div><b>Burger King</b></div><div class="client-logo"><div class="client-logo-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="m24 4 17 20-17 20L7 24 24 4Z"/><path d="m24 4 0 40M7 24h34"/></svg></div><b>BlueStone</b></div><div class="client-logo"><div class="client-logo-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 39V9h8l8 12 8-12h8v30"/><path d="M16 39V23l8 11 8-11v16"/><path d="M20 9h8"/></svg></div><b>Havells</b></div><div class="client-logo"><div class="client-logo-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 25 24 8l18 17"/><path d="M11 22v18h26V22"/><path d="M19 40V28h10v12"/><path d="M8 13c0-5 4-8 8-8-1 5-4 8-8 8Z"/></svg></div><b>Fresco Casa</b></div><div class="client-logo"><div class="client-logo-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4 42 14v20L24 44 6 34V14L24 4Z"/><path d="M16 22V17l8-6 8 6v5"/><path d="M14 24h20v13H14z"/><path d="M21 37V28h6v9"/></svg></div><b>Cool Home India</b></div><div class="client-logo"><div class="client-logo-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5C17 15 11 21 11 29a13 13 0 0 0 26 0c0-8-6-14-13-24Z"/><path d="M17 30c1 5 4 7 8 7"/></svg></div><b>Saffola</b></div><div class="client-logo"><div class="client-logo-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5c-8 0-14 6-14 14 0 10 7 17 14 24 7-7 14-14 14-24 0-8-6-14-14-14Z"/><path d="M17 19c2-3 4-3 7 0 3-3 5-3 7 0"/><path d="M18 29c4 3 8 3 12 0"/></svg></div><b>Livon</b></div><div class="client-logo"><div class="client-logo-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 25c4-7 10-10 16-5 6-5 12-2 16 5-4 8-10 10-16 4-6 6-12 4-16-4Z"/><path d="M12 19c3-4 7-5 12-2 5-3 9-2 12 2"/><path d="M18 31c4 2 8 2 12 0"/></svg></div><b>Beardo</b></div></div></div>';$('[id="why-us"]')?.closest('.band')?.before(c)}if(!$('.reference-about')){const a=document.createElement('section');a.className='reference-about section';a.innerHTML='<div class="wrap reference-about-grid"><div><h2>Who We Are</h2><p>At Cargo Uncle, we believe logistics is about delivering reliability, and building trust. From business freight to personal relocations, we bring together dependable transportation solutions designed around your needs, backed by a commitment to transparency and accountability.</p><a class="btn dark" href="about.html">KNOW MORE ABOUT US</a></div><div class="reference-about-cards"><div><b>29,000+</b><span>PIN CODES<br>SERVED</span></div><div><b>1 Lakh+</b><span>DELIVERIES<br>COMPLETED</span></div><div><b>10,000+</b><span>HAPPY<br>CUSTOMERS</span></div><div><b>500+</b><span>BUSINESS<br>PARTNERS</span></div></div></div>';$('.quick-service-strip')?.after(a)}const a=$('.reference-about'),c=$('.client-strip'),w=$('#why-us')?.closest('.band'),p=$('.process'),b=$('.blog-preview'),tr=$('.tracking-section');if(a&&c&&w&&p&&b){a.after(c);c.after(w);w.after(p);p.after(b);if(tr)b.after(tr)}if(!$('.float')){const x=document.createElement('div');x.className='float';x.innerHTML='<a class="wa" href="https://wa.me/918700345722" aria-label="WhatsApp"><span aria-hidden="true"></span></a><a class="tel" href="tel:08062177188" aria-label="Call"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.35 1.84.58 2.8.7A2 2 0 0 1 22 16.92z"/></svg></a>';document.body.appendChild(x)}});

/* Cargo Uncle reusable statistics count-up animation */
document.addEventListener('DOMContentLoaded', () => {
  const counterConfigs = [
    { target: 29000, finalText: '29,000+', suffix: '+' },
    { target: 100000, finalText: '1 Lakh+', suffix: '' },
    { target: 10000, finalText: '10,000+', suffix: '+' },
    { target: 500, finalText: '500+', suffix: '+' }
  ];

  const formatCount = value => Math.floor(value).toLocaleString('en-IN');

  const initialiseCounters = (section, selector) => {
    if (!section) return;

    const counters = Array.from(section.querySelectorAll(selector));
    if (counters.length !== counterConfigs.length) return;

    let animationFrame = null;
    let hasEntered = false;

    const showFinalValues = () => {
      counters.forEach((counter, index) => {
        counter.textContent = counterConfigs[index].finalText;
      });
    };

    const resetCounters = () => {
      counters.forEach(counter => {
        counter.textContent = '0';
      });
    };

    const animateCounters = () => {
      if (animationFrame !== null) cancelAnimationFrame(animationFrame);

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        showFinalValues();
        return;
      }

      resetCounters();
      const duration = 2300;
      const startTime = performance.now();

      const tick = now => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        counters.forEach((counter, index) => {
          const config = counterConfigs[index];
          const current = Math.floor(config.target * easedProgress);

          if (progress === 1) {
            counter.textContent = config.finalText;
          } else if (index === 1) {
            counter.textContent = formatCount(current);
          } else {
            counter.textContent = formatCount(current) + config.suffix;
          }
        });

        if (progress < 1) {
          animationFrame = requestAnimationFrame(tick);
        } else {
          animationFrame = null;
        }
      };

      animationFrame = requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            hasEntered = true;
            animateCounters();
          } else if (hasEntered) {
            if (animationFrame !== null) {
              cancelAnimationFrame(animationFrame);
              animationFrame = null;
            }
            if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
              resetCounters();
            }
          }
        });
      }, { threshold: 0.35 });

      observer.observe(section);
    } else {
      animateCounters();
    }
  };

  // Keep the original statistics strip working and initialise the About cards independently.
  initialiseCounters(document.querySelector('.stats-strip'), '.stat strong');
  initialiseCounters(document.querySelector('.reference-about-cards'), 'b');
});
