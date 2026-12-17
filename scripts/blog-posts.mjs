// Stagelight blog — posts as data. To publish: append a post to this list,
// run `node scripts/build.mjs`, commit and push. Newest first.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmtDate = (iso) => new Date(iso + 'T09:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

export const blogPosts = [
  {
    slug: 'new-design-solstice-gala',
    title: 'New design: Solstice Gala — golden celebration for winter events',
    date: '2026-12-16',
    tag: 'Product update',
    description: 'A new Winter design joins the library: golden sparkle over midnight blue, with a horizon of light. Built for galas, award nights, and January kickoffs.',
    body: `
<p>The design library gains a formal streak today. <strong>Solstice Gala</strong> is live in the <a href="./app.html">Stagelight app</a> — deep midnight blue, slow-drifting golden sparkles, and a thin arc of light along the horizon.</p>
<h2>When to reach for it</h2>
<p>Winter celebration events: galas, award nights, January all-hands after-parties. Where <a href="./blog-seasonal-retro-liquid-glass-designs.html">Frostfall</a> is quiet snowfall for everyday countdowns, Solstice Gala adds ceremony — the visual equivalent of arriving somewhere.</p>
<p>Like every Stagelight design, it adapts to your logo palette, keeps your countdown readable over the motion, and honors reduced-motion preferences. Pair it with your event title and a subtitle, and share the tab in Zoom, Meet, or Teams — the setup is the same three minutes covered in the <a href="./help.html">help guides</a>.</p>
<p>Find it under the <strong>Winter</strong> category, or search "gala". More designs ship on a regular cadence — each one announced here.</p>`
  },
  {
    slug: 'seasonal-retro-liquid-glass-designs',
    title: "What's new: seasonal, retro, and liquid glass designs",
    date: '2026-12-16',
    tag: 'Product update',
    description: 'Eleven new designs join the library: winter-to-fall seasonal scenes, a retro folder for the classics, and three liquid glass looks — with the season picked for you.',
    body: `
<p>The design library grew this week. Open <a href="./app.html">the app</a> and you'll find eleven new looks, a smarter starting design, and a tidier shelf to browse them from.</p>
<h2>Designs that follow the calendar</h2>
<p>Eight seasonal scenes are live: <strong>Frostfall</strong> and <strong>Northern Lights</strong> for winter, <strong>Blossom Drift</strong> and <strong>Meadow Dawn</strong> for spring, <strong>Sunburst Shore</strong> and <strong>Heatwave</strong> for summer, and <strong>Autumn Ember</strong> and <strong>Harvest Moon</strong> for fall. Each is a full animated background for your countdown — quiet on the eyes, and tuned so your text stays readable over the motion.</p>
<p>New visitors now start on the flagship design for the current season, so a December event opens on gentle snowfall. Pick your own once, and Stagelight remembers your choice after that.</p>
<h2>A retro shelf for the classics</h2>
<p>The designs that started it all — Soft Mesh, Halo, Aurora, Field, Stained Glass, Lava Cells, Neon Grid, Marble, Smoke, and Plasma Storm — now live in a <strong>Retro</strong> category. Nothing was removed; they're just grouped where people who loved them can find them in one tap.</p>
<h2>Glass, three ways</h2>
<p>Liquid glass came to the whole interface this month, and three designs wear it on stage: <strong>Glass Aurora</strong>, <strong>Glass Bloom</strong>, and <strong>Glass Prism</strong>. Each floats a frosted pane with a bright rim over drifting color — a good match for brand-forward events and product launches.</p>
<p>Tap a category chip to filter, or search by name. The library is free, needs no account, and works straight from the browser.</p>`
  },
  {
    slug: 'zoom-countdown-waiting-room',
    title: 'How to put a countdown timer in your Zoom waiting room',
    date: '2026-12-15',
    tag: 'How-to',
    description: 'Greet attendees with a polished countdown and music before your Zoom meeting starts — no downloads, no accounts, about three minutes of setup.',
    body: `
<p>The first minute of a meeting sets the tone. A shared screen showing <em>“we begin in 5:00”</em> tells everyone they're in the right room, on time, and what's about to start. Here's how to build one for Zoom in about three minutes.</p>
<h2>What you need</h2>
<ul>
<li>The Zoom desktop app (host or co-host, so you can share your screen)</li>
<li>A browser tab with <a href="./app.html">Stagelight</a> open — free, no account</li>
</ul>
<h2>Build the countdown</h2>
<ol>
<li>In Stagelight, set your event title and a subtitle — “Quarterly review”, “We'll begin shortly”.</li>
<li>Pick a design. Winter events look great on <strong>Frostfall</strong>; for anything brand-sensitive, drop in your logo and the theme adapts to it.</li>
<li>Set the countdown length — 5 minutes is the sweet spot for a waiting room.</li>
<li>If you want music, connect Spotify (Beta) or use the free built-in tracks.</li>
</ol>
<h2>Share it in Zoom</h2>
<ol>
<li>Start your meeting, click <strong>Share Screen</strong>, and choose the browser tab running Stagelight — share the tab, not the whole desktop, so only the countdown is visible.</li>
<li>Check <strong>Share sound</strong> in the share dialog if you're playing music.</li>
<li>Hit play, and let the room fill.</li>
</ol>
<p>Attendees see a clean countdown instead of your desktop. When you're ready, stop sharing and start the meeting — nothing to uninstall.</p>
<p>The full walkthrough with real screenshots is in the <a href="./help-zoom.html">Zoom setup guide</a>, and there are matching guides for <a href="./help-meet.html">Google Meet</a> and <a href="./help-teams.html">Microsoft Teams</a>.`
  }
];

const shellHead = (title, description, canonical, base, styleHash, helpHash, blogHash, jsonld) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index,follow">
<link rel="canonical" href="${canonical}">
<link rel="icon" href="./assets/favicon-32.png">
<link rel="alternate" type="application/rss+xml" title="Stagelight Blog" href="${base}feed.xml">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Stagelight">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${base}assets/icon-512.png">
<link rel="stylesheet" href="./landing.css?v=${styleHash}">
<link rel="stylesheet" href="./help.css?v=${helpHash}">
<link rel="stylesheet" href="./blog.css?v=${blogHash}">
<script type="application/ld+json">${jsonld}</script>
</head>
<body>
<div class="lg-ambient" aria-hidden="true"><i></i><i></i><i></i></div>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><a class="brand" href="./"><img src="./assets/icon-64.png" width="34" height="34" alt=""><span>Stagelight</span></a><nav aria-label="Main navigation"><a href="./blog.html">Blog</a><a href="./help.html">Help</a><a class="nav-launch" href="./app.html">Open app <span aria-hidden="true">↗</span></a></nav></header>`;

const siteFooter = `<footer class="site-footer"><a class="brand" href="./">Stagelight</a><p>Ready when you are.</p><a href="./blog.html">Blog</a></footer>
</body>
</html>`;

export function renderBlogPost(post, base, styleHash, helpHash, blogHash) {
  const canonical = base + 'blog-' + post.slug + '.html';
  const jsonld = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.description, datePublished: post.date, dateModified: post.date, mainEntityOfPage: { '@type': 'WebPage', '@id': canonical }, author: { '@type': 'Organization', name: 'Stagelight' }, publisher: { '@type': 'Organization', name: 'Stagelight' } });
  const others = blogPosts.filter(p => p.slug !== post.slug).map(p => `<li><a href="./blog-${p.slug}.html">${esc(p.title)}</a></li>`).join('');
  return `${shellHead(post.title, post.description, canonical, base, styleHash, helpHash, blogHash, jsonld)}
<main id="main" class="help-main blog-main">
  <nav class="crumb" aria-label="Breadcrumb"><a href="./blog.html">← All posts</a></nav>
  <article class="post">
    <div class="post-meta"><time datetime="${post.date}">${fmtDate(post.date)}</time><span class="post-tag">${esc(post.tag)}</span></div>
    <h1>${esc(post.title)}</h1>
    <div class="post-prose">${post.body}
    </div>
    <section class="help-card post-cta"><h2>Try it yourself</h2><p>Free, no account, runs in your browser.</p><a class="button primary" href="./app.html">Open Stagelight <span aria-hidden="true">↗</span></a></section>
    ${others ? `<section class="post-more"><h2>More from the blog</h2><ul>${others}</ul></section>` : ''}
  </article>
</main>
${siteFooter}`;
}

export function renderBlogIndex(base, styleHash, helpHash, blogHash) {
  const canonical = base + 'blog.html';
  const jsonld = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Blog', name: 'Stagelight Blog', url: canonical, description: 'Designs, how-tos, and event ideas from Stagelight.' });
  const items = blogPosts.map(p => `<a class="blog-item" href="./blog-${p.slug}.html"><div class="post-meta"><time datetime="${p.date}">${fmtDate(p.date)}</time><span class="post-tag">${esc(p.tag)}</span></div><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p></a>`).join('\n');
  return `${shellHead('Stagelight Blog', 'Designs, how-tos, and event ideas for better waiting rooms — from the free countdown builder for meetings, streams, and launches.', canonical, base, styleHash, helpHash, blogHash, jsonld)}
<main id="main" class="help-main blog-main">
  <div class="help-intro">
    <p class="eyebrow">STAGELIGHT BLOG</p>
    <h1>Notes on waiting<br>well.</h1>
    <p>New designs, setup guides, and ideas for openings that land. Subscribe with any RSS reader via the <a class="feed-link" href="./feed.xml">feed</a>.</p>
  </div>
  <div class="blog-list">${items}</div>
</main>
${siteFooter}`;
}

export function renderBlogFeed(base) {
  const items = blogPosts.map(p => `    <item>
      <title>${esc(p.title)}</title>
      <link>${base}blog-${p.slug}.html</link>
      <guid>${base}blog-${p.slug}.html</guid>
      <pubDate>${new Date(p.date + 'T09:00:00Z').toUTCString()}</pubDate>
      <description>${esc(p.description)}</description>
    </item>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Stagelight Blog</title>
    <link>${base}blog.html</link>
    <atom:link href="${base}feed.xml" rel="self" type="application/rss+xml"/>
    <description>Designs, how-tos, and event ideas from Stagelight — the free waiting-room builder for meetings, streams, and launches.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;
}
