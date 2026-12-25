// Keep the browser-tab favicon identical across every page that loads this shared script.
(()=>{const href='/assets/cargo-uncle-favicon.png?v=20261218';document.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"]').forEach(link=>link.remove());const icon=document.createElement('link');icon.rel='icon';icon.type='image/png';icon.href=href;document.head.appendChild(icon);})();
document.addEventListener('DOMContentLoaded',()=>{const $=s=>document.querySelector(s);const nav=$('.nav nav'),navWrap=$('.nav');
// Route legacy standalone service-page links to the consolidated /services hub.
document.querySelectorAll('a[href]').forEach(link=>{try{const url=new URL(link.getAttribute('href'),window.location.href);if(/^\/services\/[^/]+\.html$/.test(url.pathname)){link.href='/services';}}catch(_){}});
// Use the current Cargo Uncle logo asset consistently on every page, including the homepage.
document.querySelectorAll('.header .brand img').forEach(logo=>{logo.src='/assets/cargo-uncle-logo.webp?v=20261222';logo.alt='Cargo Uncle Logo';});
if(!document.body.classList.contains('home-page')){
  // Remove the legacy contact-information band from every internal page.
  document.querySelectorAll('body > .topbar, body .topbar').forEach(el=>el.remove());
  // Remove breadcrumb trails, including older route-page nav markup without a breadcrumb class.
  document.querySelectorAll('.crumb,.breadcrumb,.breadcrumbs,[aria-label="Breadcrumb"],nav[aria-label="Breadcrumb"]').forEach(el=>el.remove());
  document.querySelectorAll('main > nav, main nav').forEach(el=>{
    const label=(el.textContent||'').replace(/\s+/g,' ').trim();
    const hasHome=Array.from(el.querySelectorAll('a')).some(a=>/^home$/i.test(a.textContent.trim()));
    if(hasHome && (label.includes('/') || /areas we serve|services/i.test(label))) el.remove();
  });
  // Match the homepage's left-hand brand lockup on all internal-page headers.
  const brand=navWrap?.querySelector('.brand');
  if(brand){
    const logo=brand.querySelector('img');
    if(logo){logo.src='/assets/logo.svg';logo.alt='Cargo Uncle Logo';}
    if(!brand.querySelector('.brand-copy')){
      const copy=document.createElement('span');
      copy.className='brand-copy';
      copy.innerHTML='<strong>CargoUncle</strong><small>Logistics at Your Fingertips</small>';
      brand.appendChild(copy);
    }
  }
}
if(navWrap){
  navWrap.classList.add('cu-global-nav');
  const brand=navWrap.querySelector('.brand');
  if(brand&&!navWrap.querySelector('.header-wordmark')){
    const wordmark=document.createElement('img');
    wordmark.className='header-wordmark';
    wordmark.src='/assets/cargo-uncle-wordmark-v2.webp?v=20261215-2';
    wordmark.alt='Cargo Uncle';
    wordmark.decoding='async';
    wordmark.fetchPriority='high';
    brand.insertAdjacentElement('afterend',wordmark);
    // Apply critical sizing inline so cached stylesheets cannot leave the image at its intrinsic size.
    const sizeHeaderWordmark=()=>{
      const mobile=window.innerWidth<=760;
      const maxWidth=mobile?Math.min(window.innerWidth*0.34,130):Math.min(window.innerWidth*0.28,300);
      Object.assign(navWrap.style,{position:'relative',minWidth:'0'});
      Object.assign(wordmark.style,{
        position:'absolute',
        left:'50%',
        top:'50%',
        transform:'translate(-50%,-50%)',
        display:'block',
        width:maxWidth+'px',
        height:'auto',
        maxWidth:'100%',
        maxHeight:'calc(100% - 8px)',
        objectFit:'contain',
        zIndex:'1',
        pointerEvents:'none'
      });
    };
    sizeHeaderWordmark();
    window.addEventListener('resize',sizeHeaderWordmark,{passive:true});
  }

  // Keep only the three requested primary links in the header.
  // The menu contains the remaining links that were already part of the site navigation.
  const primaryLinks=[
    ['About Us','/about.html'],
    ['FAQs','/faq.html'],
    ['Contact','/contact.html']
  ];
  const menuLinks=[
    ['Track Your Shipment','/#tracking'],
    ['Services','/services'],
    ['Areas We Serve','/areas-we-serve.html'],
    ['Blog','/blog/'],
    ['Privacy Policy','/privacy-policy.html']
  ];
  let desktopNav=nav;
  if(!desktopNav){desktopNav=document.createElement('nav');navWrap.insertBefore(desktopNav,navWrap.querySelector('.nav-dropdown')||null);}
  desktopNav.setAttribute('aria-label','Main navigation');
  desktopNav.innerHTML='';
  primaryLinks.forEach(([label,url])=>{
    const a=document.createElement('a');
    a.href=url;
    a.textContent=label;
    desktopNav.appendChild(a);
  });

  const oldMenu=navWrap.querySelector('.menu');if(oldMenu)oldMenu.remove();
  const oldDropdown=navWrap.querySelector('.nav-dropdown');if(oldDropdown)oldDropdown.remove();
  const call=navWrap.querySelector('.call-head');if(call)call.remove();

  const dropdown=document.createElement('div');
  dropdown.className='nav-dropdown';
  const menu=document.createElement('button');
  menu.className='menu';
  menu.type='button';
  menu.setAttribute('aria-label','Open navigation menu');
  menu.setAttribute('aria-expanded','false');
  menu.setAttribute('aria-haspopup','true');
  menu.innerHTML='<span></span><span></span><span></span>';
  const panel=document.createElement('div');
  panel.className='nav-dropdown-panel';
  panel.setAttribute('aria-label','More site navigation');
  // On phones, the dropdown contains every navigation destination.
  // The three primary links are hidden from the dropdown on desktop.
  primaryLinks.forEach(([label,url])=>{
    const a=document.createElement('a');
    a.href=url;
    a.textContent=label;
    a.className='mobile-only-nav-link';
    panel.appendChild(a);
  });
  menuLinks.forEach(([label,url])=>{
    const a=document.createElement('a');
    a.href=url;
    a.textContent=label;
    panel.appendChild(a);
  });
  dropdown.append(menu,panel);
  navWrap.appendChild(dropdown);

  const closeMenu=()=>{
    dropdown.classList.remove('open');
    menu.setAttribute('aria-expanded','false');
  };
  menu.addEventListener('click',()=>{
    const open=dropdown.classList.toggle('open');
    menu.setAttribute('aria-expanded',String(open));
  });
  panel.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('click',e=>{if(!dropdown.contains(e.target))closeMenu();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
}
const f=$('#quoteForm');if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f),m=`Hello CargoUncle, I need a quote.%0AName: ${encodeURIComponent(d.get('name')||'')}%0AMobile: ${encodeURIComponent(d.get('phone')||'')}%0AService: ${encodeURIComponent(d.get('service')||'')}%0AFrom: ${encodeURIComponent(d.get('from')||'')}%0ATo: ${encodeURIComponent(d.get('to')||'')}%0ADetails: ${encodeURIComponent(d.get('details')||'')}`;window.open('https://wa.me/918700345722?text='+m,'_blank')};const t=$('#trackingForm');if(t)t.onsubmit=e=>{e.preventDefault();const c=$('#trackingCourier')?.value,n=encodeURIComponent($('#trackingNumber')?.value.trim()||'');const u={delhivery:'https://www.delhivery.com/tracking?uniqueIdentifier='+n,xpressbees:'https://www.xpressbees.com/track-shipment.aspx?tracking_id='+n,gati:'https://www.gati.com/gems_order_track2.jsp?dktNo='+n,scorpion:'https://tms.scorpiongroup.in/GUI/Tracking_New1/Website/Track.Aspx?CONSIGNMENT='+n+'&TenantName=scorpion',dtdc:'https://www.dtdc.in/track-your-shipment/'}[c];if(u)window.open(u,'_blank')};if(document.body.classList.contains('home-page')&&!$('.quick-service-strip')){const q=document.createElement('section');q.className='quick-service-strip';q.innerHTML=`<div class="wrap quick-service-grid">
<a href="/services"><span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg></span><b>Full Truckload (FTL)<br>Transport</b></a>
<a href="/services"><span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><path d="m7 9 2 2 2-2M7 6V4h5v3"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg></span><b>Part Truckload (PTL)<br>Transport</b></a>
<a href="/services"><span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.5 7.5 4 7.5-4M12 12v9"/><path d="m9 15 2 2 4-4"/></svg></span><b>Transport Services</b></a>
<a href="/services"><span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m3 7 6-3 6 3-6 3-6-3Z"/><path d="M3 7v7l6 3 6-3V7"/><path d="m15 10 3-1.5 3 1.5-3 1.5-3-1.5Z"/><path d="M15 10v6l3 1.5 3-1.5v-6"/></svg></span><b>Packers & Movers</b></a>
<a href="/services"><span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m3 10 9-7 9 7"/><path d="M5 9v12h14V9"/><path d="M9 21v-7h6v7"/></svg></span><b>House Shifting</b></a>
<a href="/services"><span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M10 21v-3h4v3"/></svg></span><b>Office Shifting</b></a>
<a href="/services"><span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.5 7.5 4 7.5-4M12 12v9"/></svg></span><b>Household<br>Transportation</b></a>
<a href="/services"><span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M5.5 17.5 10 9h4l4.5 8.5M9 12h6m-4-3-2-2H6"/></svg></span><b>Bike Transport</b></a>
<a href="/services"><span class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m5 11 1.5-5h11L19 11"/><path d="M3 11h18v7H3z"/><circle cx="7" cy="18" r="1.5"/><circle cx="17" cy="18" r="1.5"/><path d="M6.5 11h11"/></svg></span><b>Car Transport</b></a>
</div>`;$('.hero')?.after(q)}
// Service tiles open a focused detail card instead of navigating to individual service pages.
if(document.body.classList.contains('home-page')){
  const serviceDescriptions={
    'Full Truckload (FTL) Transport':'Access dedicated truck transportation through a network of logistics partners. Find suitable FTL solutions for bulk shipments, commercial freight and regular business requirements.',
    'Part Truckload (PTL) Transport':'Move smaller consignments without booking an entire truck. Access PTL transportation options through our network of logistics partners for flexible and cost-effective freight movement.',
    'Transport Services':'Explore a range of goods transportation options through one platform. Connect with suitable logistics partners for commercial freight, personal shipments and intercity transportation.',
    'Packers & Movers':'Find suitable packing, moving and transportation solutions through our network of service partners. Simplify residential and commercial relocations with coordinated logistics support.',
    'House Shifting':'Access house shifting solutions for local and intercity relocations. Connect with suitable service partners for transporting furniture, appliances and other household belongings.',
    'Office Shifting':'Explore office relocation and transportation solutions through our service network. Find suitable arrangements for moving furniture, equipment and other commercial assets.',
    'Household Transportation':'Need to move household goods without a complete relocation? Access suitable transportation options for furniture, appliances and personal belongings across destinations.',
    'Bike Transport':'Find suitable bike transportation options for moving motorcycles and scooters between cities. Connect with logistics partners for convenient two-wheeler relocation.',
    'Car Transport':'Explore car transportation options for intercity and interstate vehicle relocation. Access suitable transport arrangements through our network of logistics partners.'
  };
  const grid=document.querySelector('.quick-service-grid');
  if(grid){
    const dialog=document.createElement('dialog');
    dialog.className='service-popover';
    dialog.setAttribute('aria-labelledby','service-popover-title');
    dialog.innerHTML='<button class="service-popover-close" type="button" aria-label="Close service details">×</button><div class="service-popover-content"><span class="service-popover-kicker">CARGO UNCLE SERVICES</span><h2 id="service-popover-title"></h2><p class="service-popover-description"></p><a class="service-popover-link" href="/services">Learn more</a></div>';
    document.body.appendChild(dialog);
    const title=dialog.querySelector('#service-popover-title');
    const description=dialog.querySelector('.service-popover-description');
    const close=()=>dialog.close();
    dialog.querySelector('.service-popover-close').addEventListener('click',close);
    dialog.addEventListener('click',event=>{if(event.target===dialog)close()});
    grid.querySelectorAll('a').forEach(tile=>{
      tile.href='/services';
      tile.addEventListener('click',event=>{
        event.preventDefault();
        const heading=tile.querySelector('b')?.innerText.replace(/\s+/g,' ').trim()||'CargoUncle Service';
        title.textContent=heading;
        description.textContent=serviceDescriptions[heading]||'Explore CargoUncle transportation and logistics support across India.';
        if(typeof dialog.showModal==='function')dialog.showModal();
      });
    });
  }
}if(document.body.classList.contains('home-page')&&!$('.client-strip')){const c=document.createElement('section');c.className='client-strip';c.innerHTML='<div class="wrap"><div class="client-title">OUR CLIENTS</div><div class="client-grid"><div class="client-logo"><b>KFC</b></div><div class="client-logo"><b>IndiGo Airlines</b></div><div class="client-logo"><b>Burger King</b></div><div class="client-logo"><b>BlueStone</b></div><div class="client-logo"><b>Havells</b></div><div class="client-logo"><b>Fresco Casa</b></div><div class="client-logo"><b>Cool Home India</b></div><div class="client-logo"><b>Saffola</b></div><div class="client-logo"><b>Livon</b></div><div class="client-logo"><b>Beardo</b></div></div></div>';$('[id="why-us"]')?.closest('.band')?.before(c)}if(document.body.classList.contains('home-page')&&!$('.reference-about')){const a=document.createElement('section');a.className='reference-about section';a.innerHTML='<div class="wrap reference-about-grid"><div><h2>Who We Are</h2><p>At Cargo Uncle, we believe logistics is about delivering reliability, and building trust. From business freight to personal relocations, we bring together dependable transportation solutions designed around your needs, backed by a commitment to transparency and accountability.</p><a class="btn dark" href="about.html">KNOW MORE ABOUT US</a></div><div class="reference-about-cards"><div><b>29,000+</b><span>PIN CODES<br>SERVED</span></div><div><b>1 Lakh+</b><span>DELIVERIES<br>COMPLETED</span></div><div><b>10,000+</b><span>HAPPY<br>CUSTOMERS</span></div><div><b>500+</b><span>BUSINESS<br>PARTNERS</span></div></div></div>';$('.quick-service-strip')?.after(a)}const a=$('.reference-about'),c=$('.client-strip'),w=$('#why-us')?.closest('.band'),p=$('.process'),b=$('.blog-preview'),tr=$('.tracking-section');if(document.body.classList.contains('home-page')&&a&&c&&w&&p&&b){a.after(c);c.after(w);w.after(p);p.after(b);if(tr)b.after(tr)}if(!$('.float')){const x=document.createElement('div');x.className='float';x.innerHTML='<a class="wa" href="https://wa.me/918700345722" aria-label="WhatsApp"><span aria-hidden="true"></span></a><a class="tel" href="tel:08062177188" aria-label="Call"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.35 1.84.58 2.8.7A2 2 0 0 1 22 16.92z"/></svg></a>';document.body.appendChild(x)}});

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


/* Homepage Cargo Uncle Insights carousel: advances one article per move. */
document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.querySelector('.insights-carousel');
  if (!carousel || carousel.dataset.initialised === 'true') return;
  const viewport = carousel.querySelector('.insights-viewport');
  const track = carousel.querySelector('.insights-track');
  const cards = Array.from(track?.querySelectorAll('.insights-card') || []);
  const previous = carousel.querySelector('.insights-prev');
  const next = carousel.querySelector('.insights-next');
  const position = document.querySelector('.insights-position');
  if (!viewport || !track || !cards.length || !previous || !next) return;

  carousel.dataset.initialised = 'true';
  let index = 0;
  let maxIndex = 0;
  let timer = null;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const visibleCards = () => window.innerWidth <= 600 ? 2 : window.innerWidth <= 900 ? 2 : 3;
  const render = () => {
    const visible = Math.min(visibleCards(), cards.length);
    maxIndex = Math.max(0, cards.length - visible);
    index = Math.min(index, maxIndex);
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
    const distance = index * (cards[0].getBoundingClientRect().width + gap);
    track.style.transform = 'translate3d(' + (-distance) + 'px,0,0)';
    previous.disabled = maxIndex === 0;
    next.disabled = maxIndex === 0;
    if (position) position.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(maxIndex + 1).padStart(2, '0');
  };
  const move = direction => {
    if (maxIndex === 0) return;
    index = (index + direction + maxIndex + 1) % (maxIndex + 1);
    render();
  };
  const stop = () => { if (timer) window.clearInterval(timer); timer = null; };
  const start = () => {
    stop();
    if (!reducedMotion && maxIndex > 0 && !document.hidden) {
      timer = window.setInterval(() => move(1), 3000);
    }
  };

  previous.addEventListener('click', () => { move(-1); start(); });
  next.addEventListener('click', () => { move(1); start(); });
  carousel.addEventListener('mouseenter', stop);
  carousel.addEventListener('mouseleave', start);
  carousel.addEventListener('focusin', stop);
  carousel.addEventListener('focusout', event => {
    if (!carousel.contains(event.relatedTarget)) start();
  });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  let resizeFrame = 0;
  window.addEventListener('resize', () => {
    window.cancelAnimationFrame(resizeFrame);
    resizeFrame = window.requestAnimationFrame(() => { render(); start(); });
  });

  render();
  start();
});


/* Homepage FAQ interaction: hover on pointer devices, tap on touch devices. */
document.addEventListener('DOMContentLoaded', () => {
  const faqItems = Array.from(document.querySelectorAll('#homepage-faqs .homepage-faq-item, #faq-page .homepage-faq-item'));
  const hoverDevice = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  faqItems.forEach(item => {
    if (hoverDevice) {
      item.addEventListener('pointerenter', () => { item.open = true; });
      item.addEventListener('pointerleave', () => { item.open = false; });
    }
    item.addEventListener('toggle', () => {
      if (item.open && !hoverDevice) {
        faqItems.forEach(other => { if (other !== item) other.open = false; });
      }
    });
  });
});


/* One-shot blue logistics truck journey through the shared header. */
document.addEventListener('DOMContentLoaded', () => {
  const headerNav = document.querySelector('header.header .nav.cu-global-nav, header.header .nav');
  const brand = headerNav?.querySelector(':scope > .brand');
  const wordmark = headerNav?.querySelector(':scope > .header-wordmark');
  const desktopLinks = headerNav?.querySelector(':scope > nav');
  const dropdown = headerNav?.querySelector(':scope > .nav-dropdown');
  if (!headerNav || !brand || !wordmark || headerNav.querySelector('.cu-nav-truck')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const truck = document.createElement('div');
  truck.className = 'cu-nav-truck';
  truck.setAttribute('aria-hidden', 'true');
  truck.innerHTML = '<svg viewBox="0 0 132 58" role="presentation" focusable="false"><g fill="#145A9E" stroke="#0C467F" stroke-width="1.4" stroke-linejoin="round"><path d="M3 9h77v33H3z"/><path d="M80 20h25l20 15v7H80z"/><path d="M91 23h12l13 11H91z" fill="#DCEAF7" stroke="#0C467F"/><path d="M4 13h75v5H4z" fill="#2D75B7" stroke="none"/><path d="M8 22h65v2H8z" fill="#DCEAF7" stroke="none" opacity=".75"/><path d="M8 28h52v2H8z" fill="#DCEAF7" stroke="none" opacity=".55"/><path d="M80 39h46v4H80z"/></g><g fill="#24313D" stroke="#F4F7FA" stroke-width="2"><circle cx="28" cy="44" r="8"/><circle cx="28" cy="44" r="3" fill="#C8D5E2"/><circle cx="103" cy="44" r="8"/><circle cx="103" cy="44" r="3" fill="#C8D5E2"/></g></svg>';
  headerNav.appendChild(truck);

  const runJourney = () => {
    const navRect = headerNav.getBoundingClientRect();
    const brandRect = brand.getBoundingClientRect();
    const logoImage = brand.querySelector('img');
    const logoRect = (logoImage || brand).getBoundingClientRect();
    const wordmarkRect = wordmark.getBoundingClientRect();
    const linksRect = desktopLinks && getComputedStyle(desktopLinks).display !== 'none'
      ? desktopLinks.getBoundingClientRect()
      : dropdown?.getBoundingClientRect();
    if (!linksRect || !navRect.width || !logoRect.width || !wordmarkRect.width) {
      truck.remove();
      return;
    }

    const truckWidth = Math.min(112, Math.max(76, navRect.height * 1.48));
    const truckHeight = truckWidth * 58 / 132;
    const logoStart = Math.max(0, logoRect.left - navRect.left + logoRect.width * .28);
    const logoExit = logoRect.right - navRect.left + truckWidth * .48;
    const wordmarkCenter = wordmarkRect.left - navRect.left + wordmarkRect.width / 2;
    const wordmarkEntry = wordmarkRect.left - navRect.left - truckWidth * .82;
    const rightExit = navRect.width + truckWidth + 32;
    const leftEntry = -truckWidth - 32;

    const isPhoneLayout = window.matchMedia('(max-width: 760px)').matches;
    // On narrow headers, keep the logo above the truck but place the wordmark
    // below it during emergence. The logo and wordmark can overlap horizontally
    // on phones, so a single shared brand layer makes the truck appear to pop
    // from behind the wordmark when its z-index changes after emergence.
    if (isPhoneLayout) {
      brand.style.zIndex = '50';
      wordmark.style.zIndex = '30';
    }

    Object.assign(truck.style, {
      width: truckWidth + 'px',
      height: truckHeight + 'px',
      top: '50%',
      left: '0',
      zIndex: isPhoneLayout ? '40' : '5',
      transformOrigin: '50% 50%',
      transform: 'translate3d(' + logoStart + 'px,-50%,0) scale(.36)',
      opacity: '1',
      visibility: 'visible'
    });

    const frame = (x, scale) => ({
      transform: 'translate3d(' + x + 'px,-50%,0) scale(' + scale + ')'
    });

    // Phase 1: emerge from behind the logo. The logo remains above the truck.
    const emerge = truck.animate([
      { ...frame(logoStart, .36) },
      { ...frame(logoStart + 8, .52) },
      { ...frame(logoExit, 1) }
    ], { duration: 1250, easing: 'cubic-bezier(.22,.72,.24,1)', fill: 'forwards' });

    // Phase 2: once clear of the logo, ride above every navigation element.
    emerge.finished
      .then(() => {
        truck.style.zIndex = '40';
        return truck.animate([
          { ...frame(logoExit, 1) },
          { ...frame(wordmarkCenter - truckWidth / 2, 1) },
          { ...frame(linksRect.right - navRect.left + truckWidth * .25, 1) },
          { ...frame(rightExit, 1) }
        ], { duration: 1900, easing: 'linear', fill: 'forwards' }).finished;
      })
      .then(() => new Promise(resolve => window.setTimeout(resolve, 140)))
      // Phase 3: return from the left above the logo and all navigation.
      // Switch behind the wordmark as soon as the truck reaches its left edge,
      // then move only far enough underneath it to become fully concealed.
      .then(() => {
        truck.style.zIndex = '40';
        const wordmarkEdge = wordmarkRect.left - navRect.left;
        const concealStart = wordmarkEdge - truckWidth;
        return truck.animate([
          { ...frame(leftEntry, 1) },
          { ...frame(concealStart, 1) }
        ], { duration: 1450, easing: 'linear', fill: 'forwards' }).finished;
      })
      .then(() => {
        truck.style.zIndex = '5';
        const concealedPosition = Math.min(
          wordmarkRect.right - navRect.left - truckWidth,
          wordmarkRect.left - navRect.left + truckWidth * 0.65
        );
        return truck.animate([
          { ...frame(wordmarkRect.left - navRect.left - truckWidth, 1) },
          { ...frame(concealedPosition, 1) }
        ], { duration: 180, easing: 'linear', fill: 'forwards' }).finished;
      })
      .then(() => truck.remove())
      .catch(() => truck.remove());
  };

  const logoImage = brand.querySelector('img');
  const waitForImages = Promise.all([
    logoImage && !logoImage.complete
      ? new Promise(resolve => {
          logoImage.addEventListener('load', resolve, { once: true });
          logoImage.addEventListener('error', resolve, { once: true });
        })
      : Promise.resolve(),
    !wordmark.complete
      ? new Promise(resolve => {
          wordmark.addEventListener('load', resolve, { once: true });
          wordmark.addEventListener('error', resolve, { once: true });
        })
      : Promise.resolve()
  ]);
  waitForImages.then(() => window.requestAnimationFrame(() => window.requestAnimationFrame(runJourney)));
});


/* Services hub tiles: preserve direct quote links while opening the same animated detail card on tile click. */
document.addEventListener('DOMContentLoaded', () => {
  const hub = document.querySelector('.services-hub');
  if (!hub) return;
  const tiles = Array.from(hub.querySelectorAll('.service-card'));
  if (!tiles.length) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'service-popover services-page-detail';
  dialog.setAttribute('aria-labelledby', 'service-popover-title');
  dialog.innerHTML = '<button class="service-popover-close" type="button" aria-label="Close service details"><span class="service-popover-close-icon" aria-hidden="true">×</span><span class="service-popover-close-label">Close</span></button><div class="service-popover-content"><h2 id="service-popover-title"></h2><div class="service-popover-description"></div><a class="service-popover-link" href="/contact.html">Get a Quote →</a></div>';
  document.body.appendChild(dialog);

  const title = dialog.querySelector('#service-popover-title');
  const description = dialog.querySelector('.service-popover-description');
  const closeButton = dialog.querySelector('.service-popover-close');
  let activeTile = null;

  const closeDialog = () => {
    if (!dialog.open) return;
    dialog.close();
    if (activeTile) activeTile.focus();
    activeTile = null;
  };

  const openDialog = tile => {
    const heading = tile.querySelector('h2,h3');
    const detailTemplate = tile.querySelector('template.service-card-detail');
    if (!heading || !detailTemplate) return;
    activeTile = tile;
    title.textContent = heading.textContent.trim();
    description.replaceChildren(detailTemplate.content.cloneNode(true));
    if (!dialog.open) dialog.showModal();
    // Avoid forcing focus/scroll on mobile; this can trigger a transient visual-viewport zoom in some browsers.
    if (window.matchMedia('(min-width: 701px)').matches) closeButton.focus({ preventScroll: true });
  };

  tiles.forEach(tile => {
    tile.addEventListener('click', event => {
      if (event.target.closest('a')) return;
      openDialog(tile);
    });
    tile.addEventListener('keydown', event => {
      if ((event.key === 'Enter' || event.key === ' ') && !event.target.closest('a')) {
        event.preventDefault();
        openDialog(tile);
      }
    });
  });

  closeButton.addEventListener('click', closeDialog);
  dialog.addEventListener('click', event => {
    if (event.target === dialog) closeDialog();
  });
  dialog.addEventListener('close', () => {
    if (activeTile) activeTile.focus();
    activeTile = null;
  });

  const serviceSlugTitles = {
    'full-truckload-ftl': 'Full Truckload (FTL) Transport',
    'part-truckload-ptl': 'Part Truckload (PTL) Transport',
    'transportation': 'Goods Transportation',
    'packers-and-movers': 'Packers & Movers',
    'house-shifting': 'House Shifting',
    'office-shifting': 'Office Shifting',
    'household-transportation': 'Household Transportation',
    'intercity-shifting': 'Intercity Shifting',
    'bike-transport': 'Bike Transport',
    'car-transport': 'Car Transport'
  };
  const requestedService = new URLSearchParams(window.location.search).get('service');
  const requestedTitle = serviceSlugTitles[requestedService];
  if (requestedTitle) {
    const requestedTile = tiles.find(tile => tile.querySelector('h2,h3')?.textContent.trim() === requestedTitle);
    if (requestedTile) window.requestAnimationFrame(() => openDialog(requestedTile));
  }
});

/* Global interaction palette: invert only the exact plum/cream colours already used by a link or button. */
document.addEventListener('DOMContentLoaded', () => {
  const plum = 'rgb(95, 62, 81)';
  const cream = 'rgb(251, 235, 225)';
  const palette = new WeakMap();
  const active = new WeakMap();

  const cache = element => {
    if (!element || palette.has(element)) return;
    const style = getComputedStyle(element);
    palette.set(element, {
      color: style.color,
      backgroundColor: style.backgroundColor,
      borderColor: style.borderTopColor,
      inlineColor: element.style.getPropertyValue('color'),
      inlineColorPriority: element.style.getPropertyPriority('color'),
      inlineBackground: element.style.getPropertyValue('background-color'),
      inlineBackgroundPriority: element.style.getPropertyPriority('background-color'),
      inlineBorder: element.style.getPropertyValue('border-color'),
      inlineBorderPriority: element.style.getPropertyPriority('border-color')
    });
  };

  const restore = element => {
    const base = palette.get(element);
    if (!base) return;
    const restoreProperty = (property, value, priority) => {
      if (value) element.style.setProperty(property, value, priority);
      else element.style.removeProperty(property);
    };
    restoreProperty('color', base.inlineColor, base.inlineColorPriority);
    restoreProperty('background-color', base.inlineBackground, base.inlineBackgroundPriority);
    restoreProperty('border-color', base.inlineBorder, base.inlineBorderPriority);
  };

  const invert = element => {
    cache(element);
    const base = palette.get(element);
    if (!base) return;
    const state = active.get(element) || { pointer: false, focus: false };
    active.set(element, state);
    const color = base.color === plum ? cream : base.color === cream ? plum : null;
    const background = base.backgroundColor === plum ? cream : base.backgroundColor === cream ? plum : null;
    if (color) element.style.setProperty('color', color, 'important');
    if (background) element.style.setProperty('background-color', background, 'important');
    if (base.borderColor === plum) element.style.setProperty('border-color', cream, 'important');
    if (base.borderColor === cream) element.style.setProperty('border-color', plum, 'important');
  };

  const getTarget = target => target instanceof Element ? target.closest('a,button,[role="button"]') : null;
  document.querySelectorAll('a,button,[role="button"]').forEach(cache);

  document.addEventListener('pointerover', event => {
    const element = getTarget(event.target);
    if (!element || element.contains(event.relatedTarget)) return;
    const state = active.get(element) || { pointer: false, focus: false };
    state.pointer = true;
    active.set(element, state);
    invert(element);
  });
  document.addEventListener('pointerout', event => {
    const element = getTarget(event.target);
    if (!element || element.contains(event.relatedTarget)) return;
    const state = active.get(element);
    if (!state) return;
    state.pointer = false;
    if (!state.focus) restore(element);
  });
  document.addEventListener('focusin', event => {
    const element = getTarget(event.target);
    if (!element) return;
    const state = active.get(element) || { pointer: false, focus: false };
    state.focus = true;
    active.set(element, state);
    invert(element);
  });
  document.addEventListener('focusout', event => {
    const element = getTarget(event.target);
    if (!element || element.contains(event.relatedTarget)) return;
    const state = active.get(element);
    if (!state) return;
    state.focus = false;
    if (!state.pointer) restore(element);
  });
});

/* Site-wide footer service directory and responsive layout. */
document.addEventListener('DOMContentLoaded', () => {
  const serviceLinks = [
    ['full-truckload-ftl', 'Full Truckload (FTL)'],
    ['part-truckload-ptl', 'Part Truckload (PTL)'],
    ['transportation', 'Goods Transportation'],
    ['packers-and-movers', 'Packers & Movers'],
    ['house-shifting', 'House Shifting'],
    ['office-shifting', 'Office Shifting'],
    ['household-transportation', 'Household Transportation'],
    ['intercity-shifting', 'Intercity Shifting'],
    ['bike-transport', 'Bike Transport'],
    ['car-transport', 'Car Transport']
  ];
  const style = document.createElement('style');
  style.id = 'cu-footer-services-layout';
  style.textContent = `
    footer .footgrid{display:grid;grid-template-columns:minmax(150px,1fr) minmax(0,3fr) minmax(130px,1fr) minmax(150px,1fr);align-items:start;gap:24px}
    footer .footer-services-column{min-width:0}
    footer .footer-services-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px 14px}
    footer .footer-services-grid a{display:block;min-width:0;line-height:1.4;overflow-wrap:anywhere}
    footer .footer-location{margin:0 0 16px}
    footer .footer-location h5{margin:0 0 7px;color:inherit;font:inherit;font-weight:700}
    footer .footer-location a{display:block;color:inherit;line-height:1.5;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}
    @media(max-width:760px){
      footer .footgrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 16px}
      footer .footer-services-column{grid-column:1/-1}
      footer .footer-services-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 14px;text-align:left}
      footer .footgrid>div:first-child,footer .footgrid>div:last-child{grid-column:1/-1}
    }
  `;
  document.head.appendChild(style);
  document.querySelectorAll('footer.site-footer, footer').forEach(footer => {
    const heading = Array.from(footer.querySelectorAll('h4')).find(h => h.textContent.trim().toLowerCase() === 'services');
    if (!heading) return;
    const column = heading.parentElement;
    column.classList.add('footer-services-column');
    let grid = column.querySelector('.footer-services-grid');
    if (!grid) {
      grid = document.createElement('div');
      grid.className = 'footer-services-grid';
      column.querySelectorAll(':scope > a').forEach(link => link.remove());
      column.appendChild(grid);
    }
    grid.replaceChildren(...serviceLinks.map(([slug,label]) => {
      const link = document.createElement('a');
      link.href = '/services/?service=' + encodeURIComponent(slug);
      link.textContent = label;
      link.setAttribute('data-footer-service',slug);
      return link;
    }));

    const connect = footer.querySelector('.footer-connect');
    const socialLinks = connect?.querySelector('.footer-social-buttons');
    if (connect && socialLinks) {
      let locationSection = connect.querySelector('.footer-location');
      if (!locationSection) {
        locationSection = document.createElement('section');
        locationSection.className = 'footer-location';
        const locationHeading = document.createElement('h5');
        locationHeading.textContent = '📍 Location';
        const addressLink = document.createElement('a');
        addressLink.href = 'https://business.google.com/n/8830388536444040420/profile?fid=8752424573070487823';
        addressLink.textContent = 'Plot No 16, Shop No. 2, Lower Ground Floor, Jaswant Apartment, Okhla Head Road, New Delhi-110025';
        addressLink.target = '_blank';
        addressLink.rel = 'noopener noreferrer';
        locationSection.append(locationHeading, addressLink);
      }
      connect.insertBefore(locationSection, socialLinks);
    }
  });
});
