/*
 * CargoUncle structured data. Loaded on all sitemap pages.
 * Enriches existing JSON-LD nodes where present; creates missing types only.
 */
(function () {
  'use strict';
  var ORIGIN = 'https://cargouncle.com';
  var ORG_ID = ORIGIN + '/#organization';
  var SITE_ID = ORIGIN + '/#website';
  var INSTAGRAM = 'https://www.instagram.com/cargouncle_/';

  function text(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function meta(selector) {
    var el = document.querySelector(selector);
    return el ? (el.getAttribute('content') || '').trim() : '';
  }
  function title(slug) {
    return slug.split('-').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' ');
  }
  function types(node) { return [].concat(node && node['@type'] || []); }

  function organization() {
    return {
      '@type': 'Organization', '@id': ORG_ID, name: 'CargoUncle',
      alternateName: 'Cargo Uncle', url: ORIGIN + '/',
      logo: ORIGIN + '/assets/logo.svg', email: 'info@cargouncle.com',
      telephone: '+91-8062177188',
      areaServed: { '@type': 'Country', name: 'India' },
      contactPoint: [
        { '@type': 'ContactPoint', contactType: 'customer service', telephone: '+91-8062177188', areaServed: 'IN' },
        { '@type': 'ContactPoint', contactType: 'WhatsApp support', telephone: '+91-8700345722', areaServed: 'IN' }
      ],
      sameAs: [INSTAGRAM]
    };
  }
  function website() {
    return {
      '@type': 'WebSite', '@id': SITE_ID, name: 'CargoUncle',
      alternateName: 'Cargo Uncle', url: ORIGIN + '/',
      inLanguage: 'en-IN', publisher: { '@id': ORG_ID }
    };
  }
  function breadcrumbs(path, url, name) {
    if (path === '/') return null;
    var items = [{ name: 'Home', url: ORIGIN + '/' }];
    if (/^\/services\/./.test(path)) items.push({ name: 'Services', url: ORIGIN + '/#services' });
    else if (/^\/blog\//.test(path)) items.push({ name: 'Blog', url: ORIGIN + '/blog/' });
    else if (/^\/locations\//.test(path)) items.push({ name: 'Locations', url: ORIGIN + '/locations/' });
    else if (/^\/routes\/./.test(path)) items.push({ name: 'Areas We Serve', url: ORIGIN + '/areas-we-serve.html' });
    items.push({ name: name, url: url });
    return {
      '@type': 'BreadcrumbList',
      itemListElement: items.map(function (it, i) {
        return { '@type': 'ListItem', position: i + 1, name: it.name, item: it.url };
      })
    };
  }
  function pageEntity(path, url, name, desc) {
    var base = { '@id': url + '#webpage', url: url, name: name,
      isPartOf: { '@id': SITE_ID }, about: { '@id': ORG_ID }, inLanguage: 'en-IN' };
    if (desc) base.description = desc;
    function typed(type) {
      var obj = { '@type': type };
      Object.keys(base).forEach(function (k) { obj[k] = base[k]; });
      return obj;
    }
    var m;
    if (path === '/') return typed('WebPage');
    if (/^\/services\/[a-z0-9-]+\.html$/.test(path) ||
        /^\/(india-logistics|packers-movers-india|car-transport-india|bike-transport-india)\.html$/.test(path)) {
      var service = { '@type': 'Service', '@id': url + '#service', name: name,
        serviceType: name, url: url, provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Country', name: 'India' } };
      if (desc) service.description = desc;
      return service;
    }
    m = path.match(/^\/routes\/([a-z]+(?:-[a-z]+)*?)-to-([a-z]+(?:-[a-z]+)*?)-goods-transport\.html$/);
    if (m) {
      var route = { '@type': 'Service', '@id': url + '#service', name: name,
        serviceType: 'Goods transportation', url: url, provider: { '@id': ORG_ID },
        areaServed: [{ '@type': 'City', name: title(m[1]) }, { '@type': 'City', name: title(m[2]) }] };
      if (desc) route.description = desc;
      return route;
    }
    m = path.match(/^\/locations\/([a-z-]+)\.html$/);
    if (m) {
      var city = { '@type': 'Service', '@id': url + '#service', name: name,
        serviceType: 'Logistics and relocation services', url: url, provider: { '@id': ORG_ID },
        areaServed: { '@type': 'City', name: title(m[1]) } };
      if (desc) city.description = desc;
      return city;
    }
    if (/^\/blog\/[a-z0-9-]+\.html$/.test(path)) {
      var article = { '@type': 'BlogPosting', '@id': url + '#article',
        headline: name.slice(0, 110), url: url,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID }, inLanguage: 'en-IN' };
      if (desc) article.description = desc;
      var pub = meta('meta[property="article:published_time"]') ||
        (document.querySelector('time[datetime]') || {}).dateTime;
      var mod = meta('meta[property="article:modified_time"]');
      var img = meta('meta[property="og:image"]') || ((document.querySelector('main img') || {}).src || '');
      if (pub) article.datePublished = pub;
      if (mod) article.dateModified = mod;
      if (img) article.image = img;
      return article;
    }
    if (path === '/about.html') return typed('AboutPage');
    if (path === '/contact.html') return typed('ContactPage');
    if (path === '/blog/' || path === '/locations/') return typed('CollectionPage');
    return typed('WebPage');
  }

  function run() {
    var path = location.pathname.replace(/\/index\.html$/, '/') || '/';
    var canonical = document.querySelector('link[rel="canonical"]');
    var url = canonical && canonical.href ? canonical.href : ORIGIN + path;
    url = url.replace(/^https?:\/\/(www\.)?cargouncle\.com/, ORIGIN);
    var name = text(document.querySelector('h1')) || document.title.split('|')[0].trim();
    var desc = meta('meta[name="description"]');
    var scripts = Array.prototype.slice.call(document.querySelectorAll('script[type="application/ld+json"]'));
    var nodes = [];
    scripts.forEach(function (script) {
      try {
        var parsed = JSON.parse(script.textContent);
        var list = Array.isArray(parsed) ? parsed : (Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed]);
        list.forEach(function (node) { if (node && typeof node === 'object' && node['@type']) nodes.push({ node: node, script: script, parsed: parsed }); });
      } catch (e) {}
    });
    var additions = [];
    function upsert(generated) {
      if (!generated) return;
      var type = generated['@type'];
      var found = nodes.find(function (entry) { return types(entry.node).indexOf(type) !== -1; });
      if (found) {
        Object.keys(generated).forEach(function (key) {
          if (key === '@type') return;
          if (key === 'sameAs') {
            var existing = Array.isArray(found.node.sameAs) ? found.node.sameAs : [];
            existing = existing.filter(function (value) {
              return typeof value !== 'string' || !/instagram\.com\/cargouncle\.(off|offical)\//.test(value);
            });
            found.node.sameAs = existing.concat(generated.sameAs || []);
          } else found.node[key] = generated[key];
        });
        found.script.textContent = JSON.stringify(found.parsed);
      } else additions.push(generated);
    }
    upsert(organization());
    upsert(website());
    upsert(breadcrumbs(path, url, name));
    upsert(pageEntity(path, url, name, desc));
    if (additions.length) {
      var tag = document.createElement('script');
      tag.type = 'application/ld+json';
      tag.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': additions });
      document.head.appendChild(tag);
    }
  }
  function ensureFavicons() {
    var links = [
      { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon.png?v=5' },
      { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96.png?v=5' },
      { rel: 'apple-touch-icon', sizes: '192x192', href: '/favicon-192.png?v=5' },
      { rel: 'shortcut icon', href: '/favicon.png?v=5' }
    ];
    document.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]').forEach(function (link) {
      link.parentNode.removeChild(link);
    });
    links.forEach(function (item) {
      var link = document.createElement('link');
      Object.keys(item).forEach(function (key) { link.setAttribute(key, item[key]); });
      document.head.appendChild(link);
    });
  }
  ensureFavicons();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();