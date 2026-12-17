// Stagelight design backlog — curated specs for recurring design releases.
// Each scheduled run ships the NEXT unshipped spec (in array order), marks it
// shipped, and publishes a "Product update" blog post about it.
// To retire a spec: remove it. To re-order seasons, reorder the array.
// Palette colors are suggestions — the implementing run may tune hue/lightness
// but MUST keep the ink value readable against the background (4.5:1+ on the
// frosted countdown backing) and honor prefers-reduced-motion.

export const designBacklog = [
  {
    slug: 'solstice-gala',
    shipped: true, shippedDate: '2026-12-16',
    name: 'Solstice Gala', category: 'Winter', scene: 'gala',
    background: 'radial-gradient(ellipse at 50% 0%,#2b3a6759,transparent 55%),linear-gradient(175deg,#0a1024,#16204a 60%,#231a3a)',
    ink: '#ffe9b8',
    art: 'Slow-drifting golden sparkle motes (radial-gradient dots, 2 sizes, mask fade toward bottom) over deep midnight blue; a thin gold horizon arc low in the frame. Regal, post-holiday celebration.',
    blogAngle: 'New Year kickoff events: galas, award nights, January all-hands after parties.'
  },
  {
    slug: 'rainfall',
    name: 'Rainfall', category: 'Spring', scene: 'rain',
    background: 'linear-gradient(180deg,#3d4a56,#56616b 55%,#6d7a80)',
    ink: '#eef4f6',
    art: 'Diagonal rain streaks (thin linear-gradient lines translating downward via background-position animation, two layers offset for depth) over a slate sky; faint windowpane reflection sheen. Calm, focused, cozy-professional.',
    blogAngle: 'Focus sessions, quiet webinars, hybrid meetings on grey-weather days.'
  },
  {
    slug: 'glacier-bloom',
    name: 'Glacier Bloom', category: 'Spring', scene: 'glacier',
    background: 'radial-gradient(ellipse at 70% 30%,#c9b8ff4d,transparent 50%),linear-gradient(160deg,#1b2340,#31437a 55%,#5b4a8f)',
    ink: '#e6f0ff',
    art: 'Ice-crystal lattice (thin white geometric borders via repeating linear-gradients at 60deg/-60deg, low opacity) transitioning into soft violet bloom circles upper right. Late-winter-to-spring thaw mood.',
    blogAngle: 'Winter-to-spring transitions: quarterly kickoffs, product refreshes, rebrands.'
  },
  {
    slug: 'golden-hour',
    name: 'Golden Hour', category: 'Summer', scene: 'golden',
    background: 'linear-gradient(180deg,#ffb45c 0%,#e97b3f 40%,#8f4a78 75%,#3d2b66 100%)',
    ink: '#fff3e0',
    art: 'A wide soft sun disc low on the horizon (radial gradient with blur glow), warm haze bands (semi-transparent horizontal stripes), birds as tiny dark chevrons near the top. Warm, nostalgic, cinematic.',
    blogAngle: 'Summer socials, outdoor events, evening streams, end-of-season celebrations.'
  },
  {
    slug: 'monsoon',
    name: 'Monsoon', category: 'Summer', scene: 'monsoon',
    background: 'linear-gradient(180deg,#123a3f,#1c5a5e 50%,#2a7a72)',
    ink: '#d8fff2',
    art: 'Heavy vertical rain (dense thin streaks, faster animation than Rainfall), ripple rings expanding at the bottom (repeating-radial-gradient circle outlines scaling via opacity pulse), teal palette. Dramatic, immersive.',
    blogAngle: 'High-energy launches and gaming streams that want weather drama.'
  },
  {
    slug: 'boardroom',
    name: 'Boardroom', category: 'Minimal', scene: 'boardroom',
    background: 'linear-gradient(145deg,#f4f5f7,#e9ebef 60%,#dee1e8)',
    ink: '#1f2329',
    art: 'Almost none: a single thin accent rule line and subtle paper grain (1px dot grid at very low opacity). The design IS restraint — for conservative corporate audiences. NOTE: light background, dark ink — polarity flips vs most designs; verify countdown backing uses light glass tint here.',
    blogAngle: 'Enterprise and finance audiences where playful backgrounds read as unprofessional.'
  },
  {
    slug: 'studio-noir',
    name: 'Studio Noir', category: 'Streamer', scene: 'noir',
    background: 'radial-gradient(ellipse at 50% 110%,#4d3b1f4d,transparent 60%),linear-gradient(180deg,#0d0d10,#17171c)',
    ink: '#f0e8dc',
    art: 'Single dramatic spotlight cone from above (wide translucent triangle via clip-path), faint dust motes in the beam, hardwood floor hint via warm bottom gradient. Twitch/YouTube talk shows, podcast waiting rooms.',
    blogAngle: 'Podcasts, talk-format streams, interview series — cinema-quality waiting rooms.'
  },
  {
    slug: 'maple-drift',
    name: 'Maple Drift', category: 'Fall', scene: 'maple',
    background: 'radial-gradient(ellipse at 25% 15%,#ff9a3c59,transparent 50%),linear-gradient(165deg,#4a2417,#7a3c1d 60%,#a5551f)',
    ink: '#ffeacd',
    art: 'Falling maple leaves (3 leaf silhouettes via clip-path polygon shapes in amber/rust, drifting diagonally with slight rotation), dappled warm light from upper left. Harvest warmth.',
    blogAngle: 'Autumn town halls, school events, seasonal kickoff meetings.'
  },
  {
    slug: 'cozy-hearth',
    name: 'Cozy Hearth', category: 'Fall', scene: 'hearth',
    background: 'radial-gradient(ellipse at 50% 85%,#ff7b2e59,transparent 55%),linear-gradient(180deg,#241611,#3d2417 55%,#5c3620)',
    ink: '#ffe3c2',
    art: 'Fireplace glow from below (warm radial gradient pulsing slowly at the bottom edge), floating ember sparks rising (small amber dots animating upward with flicker), soft vignette. Intimate, November-December mood.',
    blogAngle: 'Holiday-adjacent informal gatherings, team socials, year-end retrospectives.'
  },
  {
    slug: 'glass-monsoon',
    name: 'Glass Monsoon', category: 'Liquid Glass', scene: 'glassmonsoon',
    background: 'radial-gradient(ellipse at 30% 40%,#2dd4bf33,transparent 55%),radial-gradient(ellipse at 70% 65%,#3b82f633,transparent 55%),linear-gradient(150deg,#0b1420,#12233a)',
    ink: '#e6fffb',
    art: 'Standard glass pane treatment (frosted inset border, bright rim, specular sheen per glassaurora pattern) BEHIND which diagonal rain streaks animate in teal/blue; the pane refracts the storm. Follows the established glass-design recipe exactly.',
    blogAngle: 'The liquid-glass story continues: weather, refracted through glass.'
  },
  {
    slug: 'glass-solstice',
    name: 'Glass Solstice', category: 'Liquid Glass', scene: 'glasssolstice',
    background: 'conic-gradient(from 250deg at 50% 45%,#ffd16633,#f4a26133,#e76f5133,#ffd16633),linear-gradient(160deg,#141021,#251a3a)',
    ink: '#fff3d6',
    art: 'Glass pane over drifting celebratory confetti particles (tiny squares/circles in gold/amber, slow tumble); rim light picks up the gold. Festive but elegant — for countdown-to-midnight moments specifically.',
    blogAngle: 'New Year countdowns — pair with the seasonal default story.'
  },
  {
    slug: 'glass-grove',
    name: 'Glass Grove', category: 'Liquid Glass', scene: 'glassgrove',
    background: 'radial-gradient(ellipse at 65% 30%,#86c99733,transparent 55%),linear-gradient(150deg,#0f1a12,#1d3324)',
    ink: '#e8ffe9',
    art: 'Glass pane suspended in a forest clearing: soft green light shafts (translucent rotated rectangles via linear-gradient), fireflies (tiny warm dots pulsing), trunk silhouettes at extreme left/right edges. Nature keynote energy.',
    blogAngle: 'Wellness, sustainability, and outdoor-brand events.'
  }
];
