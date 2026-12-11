/*
 * Contextual internal links for blog pages.
 * Adds related services, location/route links, quotes and relevant guides.
 * Uses safe DOM methods and only URLs present in the current sitemaps.
 */
(function () {
  'use strict';
  var S = {
    ftl: ['/services/full-truckload-ftl.html', 'Full Truckload (FTL) Transport'],
    ptl: ['/services/part-truckload-ptl.html', 'Part Truckload (PTL) Transport'],
    transport: ['/services/transportation.html', 'Goods Transportation Services'],
    packers: ['/services/packers-and-movers.html', 'Packers & Movers'],
    house: ['/services/house-shifting.html', 'House Shifting'],
    office: ['/services/office-shifting.html', 'Office Shifting'],
    household: ['/services/household-transportation.html', 'Household Transportation'],
    intercity: ['/services/intercity-shifting.html', 'Intercity Shifting'],
    car: ['/services/car-transport.html', 'Car Transport'],
    bike: ['/services/bike-transport.html', 'Bike Transport']
  };
  var ROUTES = [
    ['/routes/delhi-to-mumbai-goods-transport.html', 'Delhi to Mumbai Goods Transport'],
    ['/routes/delhi-to-bangalore-goods-transport.html', 'Delhi to Bangalore Goods Transport'],
    ['/routes/delhi-to-hyderabad-goods-transport.html', 'Delhi to Hyderabad Goods Transport']
  ];
  var PLACES = [
    ['/locations/', 'Cities We Serve'],
    ['/areas-we-serve.html', 'Areas We Serve'],
    ['/contact.html', 'Get a Quote - Contact CargoUncle']
  ];
  var GUIDES = [
    ['/blog/ftl-vs-ptl.html', 'FTL vs PTL Transport'],
    ['/blog/ftl-transport-charges-india.html', 'FTL Transport Charges in India'],
    ['/blog/ptl-transport-india.html', 'PTL Transport in India'],
    ['/blog/how-to-book-truck.html', 'How to Book a Truck'],
    ['/blog/goods-transport-services-india.html', 'Goods Transport Services in India'],
    ['/blog/packers-movers-india-guide.html', 'Packers & Movers Guide'],
    ['/blog/house-shifting-checklist.html', 'House Shifting Checklist'],
    ['/blog/office-shifting-guide.html', 'Office Shifting Guide']
  ];
  var MAP = {
    'ftl-vs-ptl.html': { s: ['ftl', 'ptl', 'transport'], routes: true },
    'how-to-book-truck.html': { s: ['ftl', 'ptl', 'transport'], routes: true },
    'ftl-transport-charges-india.html': { s: ['ftl', 'ptl', 'transport'], routes: true },
    'ptl-transport-india.html': { s: ['ptl', 'ftl', 'transport'], routes: true },
    'goods-transport-services-india.html': { s: ['transport', 'ftl', 'ptl', 'intercity'], routes: true },
    'house-shifting-checklist.html': { s: ['house', 'packers', 'household', 'car', 'bike'], routes: false },
    'office-shifting-guide.html': { s: ['office', 'packers', 'intercity'], routes: false },
    'packers-movers-india-guide.html': { s: ['packers', 'house', 'office', 'household', 'intercity'], routes: false }
  };
  function norm(path) { return path.replace(/\/index\.html$/, '/'); }
  function section(heading, links, current) {
    var items = links.filter(function (link) { return link[0] !== current; });
    if (!items.length) return null;
    var sec = document.createElement('section');
    sec.className = 'cu-section cu-seo-links';
    var box = document.createElement('div');
    box.className = 'cu-container';
    var h = document.createElement('h2');
    h.textContent = heading;
    var grid = document.createElement('div');
    grid.className = 'cu-grid cu-grid-4';
    items.forEach(function (link) {
      var a = document.createElement('a');
      a.className = 'cu-card';
      a.setAttribute('style', 'padding:16px;text-decoration:none;color:inherit');
      a.href = link[0];
      a.textContent = link[1];
      grid.appendChild(a);
    });
    box.appendChild(h); box.appendChild(grid); sec.appendChild(box);
    return sec;
  }
  function init() {
    var current = norm(location.pathname);
    if (!/^\/blog\//.test(current) || document.querySelector('.cu-seo-links')) return;
    var isIndex = current === '/blog/';
    var slug = current.split('/').pop();
    var cfg = MAP[slug] || { s: ['ftl', 'ptl', 'packers', 'house'], routes: true };
    var blocks = [
      section('Related CargoUncle Services', cfg.s.map(function (key) { return S[key]; }), current),
      section('Cities, Routes & Quotes', (cfg.routes ? ROUTES : []).concat(PLACES), current)
    ];
    if (!isIndex) blocks.push(section('More Logistics Guides', GUIDES, current));
    var host = document.querySelector('main') || document.body;
    blocks.forEach(function (block) { if (block) host.appendChild(block); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();