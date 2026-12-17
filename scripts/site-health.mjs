#!/usr/bin/env node
// Stagelight live-site health monitor.
// Runs against PRODUCTION (https://www.stagelight.t64.org/) — not the source.
// Detection only: exits 1 with a FAIL report if anything is wrong.
// Scheduled nightly; a failing report should be forwarded to Lumo for repair.
const BASE = 'https://www.stagelight.t64.org/';
const APACHE = 'http://stagelight.t64.org/';

const results = [];
let exitCode = 0;
const check = (name, detail, ok, severity = 'high') => {
  results.push({ name, detail, ok, severity });
  if (!ok) exitCode = 1;
};

async function get(url) {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), 20000);
  try {
    const res = await fetch(url, { redirect: 'follow', signal: ac.signal });
    const text = await res.text();
    return { status: res.status, url: res.url, text };
  } finally { clearTimeout(t); }
}

// 1. Apex + www reachable through the redirect chain
try {
  const apex = await get(APACHE);
  check('redirect-chain', `http://stagelight.t64.org resolves ${apex.status}, ends at ${apex.url}`, apex.status === 200 && apex.url.startsWith('https://www.'));
} catch (e) { check('redirect-chain', 'UNREACHABLE: ' + e.message, false, 'critical'); }

// 2. Sitemap parses; every listed URL returns 200
let sm;
try {
  sm = await get(BASE + 'sitemap.xml');
  check('sitemap-reachable', sm.status, sm.status === 200);
} catch (e) { check('sitemap-reachable', 'UNREACHABLE: ' + e.message, false, 'critical'); }
if (sm && sm.status === 200) {
  const locs = [...sm.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  check('sitemap-populated', `${locs.length} URLs listed`, locs.length >= 15, 'high');
  check('sitemap-has-blog', 'blog.html present', locs.some(u => u.endsWith('blog.html')));
  const bad = [];
  for (const u of locs) {
    try { const r = await get(u); if (r.status !== 200) bad.push(`${u} → ${r.status}`); }
    catch (e) { bad.push(`${u} → ${e.message}`); }
  }
  check('all-sitemap-urls-200', bad.length ? bad.join(', ') : `all ${locs.length} URLs return 200`, bad.length === 0);
}

// 3. robots.txt references the sitemap
try {
  const rb = await get(BASE + 'robots.txt');
  check('robots-sitemap', rb.status === 200 && /sitemap:/i.test(rb.text), rb.status === 200);
} catch (e) { check('robots-sitemap', e.message, false); }

// 4. Indexable surfaces must NOT carry noindex (template leak = SEO blackout)
for (const page of ['', 'streamers.html', 'blog.html', 'help.html']) {
  try {
    const p = await get(BASE + page);
    const noindex = /noindex/i.test(p.text);
    check(`noindex-absent:${page || '(home)'}`, noindex ? 'NOINDEX FOUND — page is invisible to search' : 'indexable', !noindex, 'critical');
  } catch (e) { check(`noindex-absent:${page || '(home)'}`, e.message, false, 'critical'); }
}

// 5. Feed parses, has items, newest item is listed on the blog index
try {
  const feed = await get(BASE + 'feed.xml');
  const items = [...feed.text.matchAll(/<link>([^<]+)<\/link>/g)].map(m => m[1]).filter(u => u.includes('blog-'));
  check('feed-valid', `${items.length} posts in feed`, feed.status === 200 && items.length >= 1);
  if (items.length) {
    const blog = await get(BASE + 'blog.html');
    const slug = items[0].split('blog-')[1];
    check('blog-fresh', `newest post (${slug}) listed on blog index`, blog.text.includes(slug));
    // 6. Newest post carries canonical + BlogPosting JSON-LD
    const post = await get(items[0]);
    check('post-seo-tags', 'canonical + BlogPosting schema present', /rel="canonical"/.test(post.text) && /BlogPosting/.test(post.text));
  }
} catch (e) { check('feed-valid', e.message, false); }

// 7. App + glass UI sentinels (regression detection for shipped features)
try {
  const app = await get(BASE + 'app.html');
  const designCount = (app.text.match(/\{ name: '/g) || []).length;
  check('app-design-count', `${designCount} designs in live app`, designCount >= 30, 'high');
  check('app-glass-ambient', 'ambient/glass present in app', app.text.includes('lg-ambient') || app.text.includes('st-scene-'));
  check('app-nav-blog', 'blog linked from app nav', app.text.includes('blog.html'));
} catch (e) { check('app-sentinels', e.message, false, 'high'); }
try {
  const css = await get(BASE + 'landing.css');
  check('landing-glass-css', 'glass system in landing.css', css.status === 200 && css.text.includes('lg-ambient'));
  const dcss = await get(BASE + 'display-designs.css');
  check('design-css-scene', 'seasonal scenes in display-designs.css', dcss.status === 200 && dcss.text.includes('st-scene-frost'));
} catch (e) { check('design-css', e.message, false); }

// ---- report ----
const pass = results.filter(r => r.ok).length;
console.log(`\nStagelight site health — ${pass}/${results.length} checks passed\n`);
for (const r of results) {
  console.log(`${r.ok ? 'PASS' : 'FAIL'}  [${r.severity}]  ${r.name}${r.detail ? ' — ' + r.detail : ''}`);
}
if (exitCode) {
  console.log('\n>>> ISSUES FOUND — forward this report to Lumo for repair. <<<');
} else {
  console.log('\nAll systems healthy.');
}
process.exit(exitCode);
