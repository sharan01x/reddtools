// Data module for the ReddTools wallpaper collection.
// Source of truth for both /wallpapers/ (index) and /wallpapers/[slug]/ pages.
// Add a new wallpaper here (file, slug, title, seoTitle, tags, description,
// useCase, width, height, theme) and it automatically gets its own page.
// Images live in public/wallpapers/ (16:10 desktop, 3840x2400 = 4K, JPG quality 85).
// Cards load a 640px WebP from public/wallpapers/thumbs/ (see thumbFor); the
// full-size 4K file is the download target and the detail-page image.

export interface Wallpaper {
  file: string;        // '/wallpapers/<slug>.jpg'
  slug: string;
  title: string;
  seoTitle: string;    // legacy: pages now build <title> as "<title> — 4K Wallpaper" to stay <=60 chars
  tags: string[];
  description: string;  // mood + palette, ~150-200 words of real copy
  useCase: string;      // why it works as a wallpaper, styling suggestions
  theme: 'nature' | 'animals' | 'quotes' | 'abstract' | 'fractals';
  width: number;
  height: number;
}

export const themes: { id: Wallpaper['theme']; label: string }[] = [
  { id: 'nature', label: 'Nature' },
  { id: 'animals', label: 'Animals' },
  { id: 'quotes', label: 'Quotes' },
  { id: 'abstract', label: 'Abstract' },
  { id: 'fractals', label: 'Fractals' },
];

/** 640px WebP card thumbnail for a wallpaper (keeps the /wallpapers/ index light). */
export const thumbFor = (w: Wallpaper): string => `/wallpapers/thumbs/${w.slug}.webp`;

export const wallpapers: Wallpaper[] = [
  {
    file: '/wallpapers/misty-pine-forest-morning.jpg',
    slug: 'misty-pine-forest-morning',
    title: 'Misty Pine Forest at Morning',
    seoTitle: 'Misty Pine Forest 4K Wallpaper — Calm Nature Desktop Background',
    tags: ['Nature', 'Forest', 'Mist', 'Minimal', 'Calm'],
    theme: 'nature',
    width: 3840,
    height: 2400,
    description:
      'This misty pine forest wallpaper captures that quiet half-light just after sunrise, when fog still drifts between the trunks and the whole forest feels like it is holding its breath. The palette is deliberately restrained — muted sage greens, soft greys, and a whisper of warm cream where the light gets through — so the image reads as a soft atmospheric wash rather than a busy photograph. Vertical trunks give it structure, but the fog blurs everything else into gentle layers, which keeps desktop icons and menu bars legible no matter where they sit. The mood is calm and grounded: it is the kind of background that lowers the temperature of a busy screen instead of raising it. If your desktop tends toward neutral themes, this one slots straight in.',
    useCase:
      'Works beautifully behind a dark or light icon set because the centre stays soft and low-contrast. Pair it with a forest-green or warm-grey UI accent colour. Because the top third of the image is mostly mist, it is especially good for macOS and Windows layouts where the menu bar overlays the top of the screen.',
  },
  {
    file: '/wallpapers/tranquil-alpine-lake.jpg',
    slug: 'tranquil-alpine-lake',
    title: 'Tranquil Alpine Lake',
    seoTitle: 'Alpine Lake Reflection 4K Wallpaper — Minimal Mountain Desktop Background',
    tags: ['Nature', 'Mountains', 'Lake', 'Pastel', 'Serene'],
    theme: 'nature',
    width: 3840,
    height: 2400,
    description:
      'A mirror-still alpine lake doing its best impression of glass. Snow-capped peaks sit on the horizon in a band of cool white, while the reflection doubles everything below into soft teal. The palette is pastel and airy — pale blues, whispering greys, a touch of warm light on the waterline — and the composition is almost symmetric, which gives the wallpaper a settled, balanced feeling. There is a lot of open sky, so the image stays light under icons and widgets. The mood is clean, cold-air calm: the visual equivalent of a deep breath at altitude. It reads equally well on a laptop in a café and a large desktop monitor, where the reflection detail rewards a closer look.',
    useCase:
      'The wide-open sky makes this a great pick if you keep a lot of desktop clutter or heavy widgets — the top of the screen stays uncluttered. Pair it with a steel-blue or slate accent colour and a light-mode theme. Also a strong fit for a secondary or work machine where you want calm without a wall of colour.',
  },
  {
    file: '/wallpapers/curious-red-fox-meadow.jpg',
    slug: 'curious-red-fox-meadow',
    title: 'Curious Red Fox in Autumn Meadow',
    seoTitle: 'Red Fox 4K Wallpaper — Warm Autumn Animal Desktop Background',
    tags: ['Animals', 'Fox', 'Autumn', 'Warm', 'Wildlife'],
    theme: 'animals',
    width: 3840,
    height: 2400,
    description:
      'A red fox mid-pause in a golden autumn meadow, ears up, giving the camera exactly the kind of sidelong look that makes foxes feel like tiny sceptics. The warm light rakes across the grass, throwing everything into ambers, russets, and honeyed golds, with the fox\'s coat as the clear focal point against a softly blurred meadow. The mood is cosy and a little bit wild — an autumn-evening kind of warmth that makes a screen feel friendlier. The bokeh background keeps the busy meadow texture from fighting with your icons, and the fox sits just off-centre, leaving clean negative space for app docks and folders. It is the rare animal wallpaper that feels composed rather than snapshot-like.',
    useCase:
      'Perfect for a warm-toned desktop theme: pair with amber, burnt-orange, or camel accent colours and a serif display font. The soft lower-left grass gives a good home for a dock. A natural fit for autumn, but the classic warmth holds up year-round. Designers, note the amber-russet pairing works as a palette seed.',
  },
  {
    file: '/wallpapers/majestic-heron-mist.jpg',
    slug: 'majestic-heron-mist',
    title: 'Grey Heron in Morning Mist',
    seoTitle: 'Grey Heron Mist 4K Wallpaper — Minimal Wildlife Desktop Background',
    tags: ['Animals', 'Heron', 'Mist', 'Monochrome', 'Elegant'],
    theme: 'animals',
    width: 3840,
    height: 2400,
    description:
      'A grey heron standing in still water at dawn, folded into its own patience, while low mist erases the horizon. The palette is almost monochrome — layered blue-greys, a hint of dawn warmth at the waterline — with the heron\'s sharp profile as the single point of contrast. That restraint is the point: this is a wallpaper that behaves more like a fine-art print than a wildlife photo. The mood is quiet and slightly formal, good for a workspace where you want focus rather than stimulation. Mist does most of the compositional work, so the frame stays clean around the edges and your icons never fight a busy background. It suits both light and dark UI themes, which is rarer than it should be in a wallpaper.',
    useCase:
      'An excellent choice for dark-mode desktops — the cool grey-blue sits comfortably next to charcoal UI without a harsh seam. Pair with slate or steel accent colours and a clean grotesque typeface. The still-water lower half gives plenty of quiet space for a dock or taskbar.',
  },
  {
    file: '/wallpapers/soft-gradient-abstract.jpg',
    slug: 'soft-gradient-abstract',
    title: 'Soft Gradient Abstract',
    seoTitle: 'Soft Gradient Abstract 4K Wallpaper — Dusty Rose & Lavender Desktop Background',
    tags: ['Abstract', 'Gradient', 'Pastel', 'Minimal', 'Organic'],
    theme: 'abstract',
    width: 3840,
    height: 2400,
    description:
      'An abstract wallpaper built entirely from soft colour in motion: dusty rose bleeding into peach, then lavender, in silky organic curves that never quite resolve into shapes. There is no focal point and none is needed — the composition is one continuous, low-contrast wash that behaves beautifully behind a busy desktop. The palette sits in the warm-neutral corner of pastel, so it flatters both light UI themes and the softer end of dark mode. Because every transition is smooth and edge-free, icons, folders and widgets read cleanly at any position on the screen. The mood is quiet and studio-like: the kind of background that makes a workspace feel considered, like a well-chosen paint colour rather than a picture. If you find photographic wallpapers too literal and geometric ones too insistent, this is the middle path.',
    useCase:
      'A safe, forgiving base for almost any desktop layout — nothing competes with your icons. Pair it with a rose, mauve or warm-grey accent colour and light-mode UI. Also a useful palette reference for designers: sample the gradient stops for a ready-made tri-tone scheme of dusty rose, peach and lavender.',
  },
  {
    file: '/wallpapers/crystalline-fractal-bloom.jpg',
    slug: 'crystalline-fractal-bloom',
    title: 'Crystalline Fractal Bloom',
    seoTitle: 'Fractal Art 4K Wallpaper — Crystalline Indigo & Teal Desktop Background',
    tags: ['Fractals', 'Geometric', 'Crystalline', 'Indigo', 'Detailed'],
    theme: 'fractals',
    width: 3840,
    height: 2400,
    description:
      'A fractal bloom that looks like a crystal growing in fast-forward: an intricate, symmetric structure radiating from the centre in filigree layers of indigo and teal, touched with fine golden accents, against a deep dark ground. The detail is genuinely rewardable — zoom in mentally and new structure keeps appearing, which is the quiet pleasure of good fractal art. Symmetry gives it a meditative, mandala-like gravity, so the wallpaper reads as intentional art rather than screensaver filler. Because the pattern is densest in the centre and darker toward the edges, desktop icons at the margins stay legible. The mood is deep-focus and a little cosmic: a strong pick for evening work sessions and dark-mode setups that want one point of visual interest. It is the maximalist counterweight in a collection that otherwise leans minimal.',
    useCase:
      'Built for dark-mode desktops — the deep indigo ground merges with dark UI chrome. Let the centre sit in open desktop space, not under a dock, so the pattern can breathe. Pair with a teal or gold accent colour for menubar utilities. The indigo-teal-gold palette is a great seed for dark UI themes.',
  },
  {
    file: '/wallpapers/indigo-fractal-current.jpg',
    slug: 'indigo-fractal-current',
    title: 'Indigo Fractal Current',
    seoTitle: 'Indigo Fractal 4K Wallpaper — Teal Recursive Flow Desktop Background',
    tags: ['Fractals', 'Geometric', 'Flow', 'Indigo', 'Teal'],
    theme: 'fractals',
    width: 3840,
    height: 2400,
    description:
      'Where the crystalline bloom in this collection builds outward from a centre, the Indigo Fractal Current moves: recursive ribbon-like structures spiral across the frame like a slow-motion whirlpool rendered in light. The palette is deep indigo and navy — close enough to dark-mode UI chrome to disappear at the edges — with electric teal and soft cyan tracing the flow, and fine silver filaments catching detail between the folds. Density gathers toward the centre and falls away to calm dark margins, so the wallpaper rewards a long look without ever shouting over your icons. It is generative art in the true sense: self-similar, mathematical, and yet somehow organic, like a galaxy photographed mid-rotation. The mood is nocturnal and absorbing — evening deep-work rather than morning calm, an excellent companion for long sessions in front of code or a canvas.',
    useCase:
      'Designed for dark mode: the near-black ground means window chrome blends straight in. Keep the central vortex clear of dock and widget clutter so the recursion can breathe; the dark corners are ideal for icon layouts. Pair it with teal, cyan or ice-blue accent colours, and let it drive a matching dark UI theme — the indigo-teal pairing is a ready-made palette seed for terminal and editor colour schemes.',
  },
  {
    file: '/wallpapers/terracotta-arc-abstract.jpg',
    slug: 'terracotta-arc-abstract',
    title: 'Terracotta Arc Abstract',
    seoTitle: 'Terracotta Abstract 4K Wallpaper — Minimal Arc Geometric Desktop Background',
    tags: ['Abstract', 'Geometric', 'Terracotta', 'Minimal', 'Warm'],
    theme: 'abstract',
    width: 3840,
    height: 2400,
    description:
      'A study in restraint built from overlapping translucent arcs: curved bands of terracotta clay sweep across a warm sand-beige ground, with a deep slate-blue band anchoring the lower half of the frame. Nothing here is literal — the composition reads like a modern gallery poster, one confident gesture of geometry instead of a picture of a thing. The palette is warm and earthy on the upper two-thirds, cooled deliberately by that slate counterweight, so the wallpaper never tips into monotone. A subtle paper-grain texture keeps the flat colour fields from feeling digital and synthetic. Generous negative space occupies the upper third, which is exactly where menu bars, widgets and browser tabs live, so nothing on your screen ever clashes with the art. The mood is warm, considered and unhurried — a workspace that feels styled rather than decorated.',
    useCase:
      'An excellent base for warm-toned desktops: pair with terracotta, clay or camel accent colours and a light-mode UI. The clean upper third makes it especially forgiving for menu-bar-heavy layouts on macOS and Windows. The slate-blue lower band gives docks and taskbars a natural home without any visual collision.',
  },
  {
    file: '/wallpapers/snow-leopard-highland.jpg',
    slug: 'snow-leopard-highland',
    title: 'Snow Leopard on Highland Ledge',
    seoTitle: 'Snow Leopard 4K Wallpaper — Minimal Wildlife Desktop Background',
    tags: ['Animals', 'Snow Leopard', 'Mountains', 'Wildlife', 'Calm'],
    theme: 'animals',
    width: 3840,
    height: 2400,
    description:
      'A snow leopard at rest on a highland ledge, caught in three-quarter profile with the calm, unbothered gaze only a big cat can manage. The coat is the star: thick pale smoke-grey fur with dark rosettes, rendered softly against a blurred mountain valley washed in cool morning light. The palette is deliberately cool and mineral — stone greys, blue shadows, warm cream in the fur highlights — so the wallpaper feels more like a gallery print than a wildlife snapshot. Shallow depth of field keeps the background out of the way, and the open sky area at the top of the frame stays clean under menu bars and widgets. The mood is quiet mountain solitude: dignified, patient, still. It is a rare animal wallpaper that flatters dark and light desktop themes equally, and it rewards a closer look without ever shouting across the workspace.',
    useCase:
      'Excellent for either mode: the cool grey palette blends with dark-mode chrome and stays gentle on light UI. Pair with slate, steel-blue or warm-grey accents and a clean grotesque typeface. The blurred valley in the lower half gives docks and taskbars a natural home. Designers can lift the stone-grey-and-cream palette as a ready-made neutral scheme.',
  },
  {
    file: '/wallpapers/quote-invent-the-future.jpg',
    slug: 'quote-invent-the-future',
    title: 'Invent the Future — Alan Kay',
    seoTitle: 'Invent the Future 4K Wallpaper — Alan Kay Quote Desktop Background (Minimal Dark)',
    tags: ['Quotes', 'Typography', 'Alan Kay', 'Minimal', 'Dark', 'Motivation'],
    theme: 'quotes',
    width: 3840,
    height: 2400,
    description:
      'A real, attributed insight set quietly on a near-black ground: "The best way to predict the future is to invent it." — Alan Kay, 1971, the line he delivered at Xerox PARC that has since become the founding instinct of every builder. The typography is the entire design. The quote sits centre-stage in Inter SemiBold at a generous size, split across two balanced lines in a warm off-white, with the attribution set small beneath in IBM Plex Mono — the engineering flavour of the source matching the character of the man behind it. The background is a barely-there radial glow over deep charcoal, so the frame stays calm and the words do all the work. Nothing decorative, nothing platitudinous: a sentence with a citation, the way a good margin note would read. The mood is quietly ambitious — a reminder you meet every time the screen wakes up.',
    useCase:
      'Built for dark mode: the charcoal ground blends into window chrome, docks and menu bars on macOS, Windows and Linux alike. The quote block sits in the exact centre with clean margins on every side, so icon layouts, widgets and the dock never collide with the words. Pair it with graphite or slate UI accents, a neutral editor theme, and mono-spaced details elsewhere on the desktop — the Plex Mono attribution sets the tone. A natural backdrop for builders, founders, engineers and students, and a good fit for anyone who wants their workspace to open on intent rather than noise.',
  },
  {
    file: '/wallpapers/quote-feynman-create.jpg',
    slug: 'quote-feynman-create',
    title: 'What I Cannot Create — Richard Feynman',
    seoTitle: 'What I Cannot Create 4K Wallpaper — Richard Feynman Quote Desktop Background (Minimal Dark)',
    tags: ['Quotes', 'Typography', 'Richard Feynman', 'Minimal', 'Dark', 'Engineering'],
    theme: 'quotes',
    width: 3840,
    height: 2400,
    description:
      'A real, attributed insight rendered with typographic discipline: "What I cannot create, I do not understand." — the line Richard Feynman left behind on his Caltech blackboard in 1988, second from the bottom of the two famous closing rules that spelled out everything he refused to fake. It has become the working creed of engineers, scientists and anyone who takes first principles seriously, and it makes a quietly demanding companion for a workspace. The typography is the entire design: the quote sits centred in Inter SemiBold at a generous size, split across two balanced lines in warm off-white, with the attribution set small beneath in IBM Plex Mono — the mono register nodding to the blackboard it came from. The ground is deep charcoal with only a barely-there warm radial glow, so the frame stays calm and the sentence does all the work. The mood is exacting and honest: a daily self-test, pinned where your desktop wakes up.',
    useCase:
      'The near-black ground blends seamlessly into dark-mode chrome, docks and menu bars on macOS, Windows and Linux, so the quote appears to float on the desktop itself. The centred block with clean margins on every side leaves icon corners, widgets and a full dock untouched. Pair it with graphite or slate UI accents, a neutral editor theme, and mono details in your terminal — the Plex Mono attribution sets the register. A natural backdrop for developers, researchers, students and anyone who would rather take Feynman\'s daily test than a motivational poster.',
  },
  {
    file: '/wallpapers/geometric-lattice-abstract.jpg',
    slug: 'geometric-lattice-abstract',
    title: 'Geometric Lattice — Indigo & Sand',
    seoTitle: 'Geometric Lattice 4K Wallpaper — Minimal Abstract Line Grid Desktop Background (Indigo & Sand)',
    tags: ['Abstract', 'Geometric', 'Lines', 'Minimal', 'Indigo', 'Generative'],
    theme: 'abstract',
    width: 3840,
    height: 2400,
    description:
      'A quiet exercise in pure structure: thin intersecting lines draw a precise lattice that recedes into depth, tilting from a flat plane into a suggestion of three-dimensional space without ever fully resolving into one. The palette is restrained and considered — a deep indigo ground, warm sand for the primary grid, and a single soft coral line that cuts across the composition once, giving the eye an anchor and the frame a pulse. Generous negative space keeps the whole thing calm; nothing shouts, nothing glows, nothing decorates. The mood is ordered and contemplative — generative-design restraint rather than spectacle, the kind of composition that looks as intentional shrunken to a phone lockscreen as it does full-screen on a monitor. It rewards a second look: follow any line and you notice how the rhythm of the spacing shifts as the grid recedes, a small piece of perceptual depth hidden inside an almost-flat frame.',
    useCase:
      'Ideal for anyone who wants a desktop that feels designed rather than decorated: the indigo ground sits comfortably under both dark- and light-mode chrome, and the low visual density means icons, widgets, a full dock and stacked windows never fight the composition. The subtle depth recession gives overlays and menu bars a natural place to land along the lower third, while the coral accent line keeps the frame from feeling sterile. As a styling system, lift the indigo-sand-coral triad directly into your editor theme, terminal palette or UI accents — the wallpaper doubles as a ready-made colour scheme. Pairs especially well with monospaced and grotesque typefaces, minimal window managers and tidy multi-monitor setups where you want continuity that doesn\u2019t compete with work.',
  },
  {
    file: '/wallpapers/coral-fractal-spiral.jpg',
    slug: 'coral-fractal-spiral',
    title: 'Coral Fractal Spiral — Dusty Rose on Near-Black',
    seoTitle: 'Coral Fractal Spiral 4K Wallpaper — Generative Abstract Desktop Background (Dark)',
    tags: ['Fractals', 'Spiral', 'Generative', 'Dark', 'Coral', 'Mathematics'],
    theme: 'fractals',
    width: 3840,
    height: 2400,
    description:
      'A deep spiral fractal coiling outward across a near-black ground, rendered in a restrained dusty-rose-and-coral register that keeps the mathematics feeling elegant rather than electric. Fine filaments trace the recursion: each turn of the spiral resolves into smaller echoes of itself, the detail tightening toward the core and softening at the rim, so the eye is drawn slowly inward the way a good generative composition should be. The palette is deliberately muted — coral highlights, dusky rose mid-tones and generous black breathing room — trading the usual neon fractal spectacle for something closer to a print you would hang. There is no text, no signature glow and no ornament: just recursion, symmetry and light falling along the fold lines. The mood is contemplative and quietly hypnotic, a wallpaper that rewards both the glance and the long stare, and that reads as clearly on a phone lockscreen as it does across a full desktop.',
    useCase:
      'Made for dark mode: the near-black ground melts into macOS, Windows and Linux window chrome, so the spiral appears to float behind your windows rather than sit beneath them. The core of the spiral sits slightly off-centre with clean margins, leaving menu bars, widgets and a full dock free to land anywhere without visual collision. Pair it with graphite or slate UI accents, a dark editor theme, and coral or rose highlights carried into your terminal palette for a coordinated setup — the palette doubles as a ready-made colour scheme. Particularly suited to developers, mathematicians and anyone who wants their desktop to open on calm recursion rather than noise.',
  },
  {
    file: '/wallpapers/rolling-hills-golden-hour.jpg',
    slug: 'rolling-hills-golden-hour',
    title: 'Rolling Hills at Golden Hour',
    seoTitle: 'Rolling Hills Golden Hour Wallpaper — Calm Nature Scenic Desktop Background (2048×1170)',
    tags: ['Nature', 'Landscape', 'Golden Hour', 'Hills', 'Calm', 'Warm'],
    theme: 'nature',
    width: 2048,
    height: 1170,
    description:
      'Layered waves of grassland rolling toward a hazy distant ridge, caught in the low warm light of golden hour. The palette is soft and pastoral — green and gold grass in the foreground, amber mid-tones where the sun skims the slopes, and a gentle pastel sky above. The composition is deliberately unhurried: each hill sits a half-step behind the last, so the eye travels smoothly from the foreground grass to the horizon without any single element demanding attention. The mood is calm and grounded, closer to an evening walk than a postcard — the kind of landscape that lowers the temperature of a busy screen rather than decorating it. Detail concentrates low in the frame, leaving the sky clean and even, and the overall tonal range stays gentle enough that the image reads as atmosphere rather than photograph. On larger displays the grass texture rewards a closer look; at a distance it settles into quiet bands of colour.',
    useCase:
      'A strong pick for both light- and dark-mode setups: the even sky keeps menu bars and widgets legible, while the soft lower third gives docks and trays a natural home. Pair it with olive, moss or warm-grey UI accents, or carry the amber mid-tones into a terminal or editor theme for a coordinated setup. The horizon sits low enough that the upper half stays uncluttered in multi-window layouts, and the muted contrast means notifications and icons never fight the background. Suits anyone who wants a scenic nature wallpaper that feels composed and restful rather than dramatic — a good default for a work machine, a laptop you carry to cafés, or a weekend desktop.',
  },
  {
    file: '/wallpapers/humpback-whale-quiet-ocean.jpg',
    slug: 'humpback-whale-quiet-ocean',
    title: 'Humpback Whale in Quiet Ocean',
    seoTitle: 'Humpback Whale 4K Wallpaper — Minimal Ocean Wildlife Desktop Background',
    tags: ['Animals', 'Whale', 'Ocean', 'Minimal', 'Calm', 'Dawn'],
    theme: 'animals',
    width: 2048,
    height: 1170,
    description:
      'A humpback whale resting at the calm surface of a still ocean, seen from high above so it reads as a single elegant dark silhouette floating on pale silver-blue water, one soft exhale of mist marking the only movement in the frame. The composition is deliberately sparse: the whale sits just off-centre and everything around it is open water — vast, even negative space that gives the image the feel of a gallery print rather than a wildlife snapshot. The palette is muted and cool — pearl grey, soft slate blue and a faint peach dawn light along the waterline — with no hard edges anywhere, so the whole frame stays low-contrast and gentle on the eye. The mood is patient and immense: the quietest animal in the deepest quiet, exactly the kind of backdrop that lowers the temperature of a busy screen. It rewards a closer look at the subtle water texture around the whale without ever competing with the work on top of it.',
    useCase:
      'A natural fit for both light and dark desktop themes: the pale water flatters light-mode chrome and the silhouette keeps enough depth to sit comfortably behind dark UI. Pair with slate-blue, steel or warm-grey accent colours, and let the whale occupy open desktop space while docks and taskbars land anywhere in the calm water without collision. The even tonal range keeps menu bars, widgets and stacked windows legible in every corner, making it an especially forgiving choice for multi-monitor and laptop-docked setups. Designers can lift the pearl-grey-slate-peach triad as a ready-made coastal palette, and anyone who wants their workspace to open on stillness rather than noise will find this the calmest animal wallpaper in the collection.',
  },
  {
    file: '/wallpapers/quote-rams-less-design.jpg',
    slug: 'quote-rams-less-design',
    title: 'As Little Design as Possible — Dieter Rams',
    seoTitle: 'Dieter Rams Quote Wallpaper — Good Design Is As Little Design As Possible (Minimal Dark)',
    tags: ['Quotes', 'Typography', 'Dieter Rams', 'Minimal', 'Dark', 'Design'],
    theme: 'quotes',
    width: 3840,
    height: 2400,
    description:
      'A real, attributed insight rendered with the discipline it preaches: "Good design is as little design as possible." — the fourth of Dieter Rams\u2019 ten principles, written for Braun in the 1970s and still the loudest one-liner in design criticism. The typography is the entire design: the quote sits centred in a single quiet line set upright in a clean grotesque sans, small against the frame and deliberately restrained, warm off-white on a near-black navy ground, with the attribution set beneath in tracked monospace capitals. A barely-there radial glow lifts the centre of the canvas and falls away to plain dark corners — the only gesture in the frame, and a fitting one: the light comes from restraint, not spectacle. Nothing decorative, nothing gilded; a sentence with a citation, exactly as the principle demands. The mood is calm, self-assured and quietly exacting — a daily standard pinned where the screen wakes up, and the natural companion piece to the collection\u2019s other builder-creed quotes.',
    useCase:
      'Made for dark mode: the charcoal ground dissolves into window chrome, docks and menu bars on macOS, Windows and Linux, so the quote appears to float on the desktop itself. The centred block leaves generous margins on every side, keeping icon corners, widgets and a full dock free from collision with the words. The soft radial glow is gentle enough that the frame never fights a light-mode setup either. Pair it with graphite or warm-grey UI accents, a restrained editor theme, and monospaced details in your terminal — the attribution sets the register. A natural backdrop for designers, engineers and founders, and a good fit for anyone who wants a workspace that opens on intent, proportion and Rams\u2019 own standard: less, but better.',
  },
  {
    file: '/wallpapers/cobalt-fold-abstract.jpg',
    slug: 'cobalt-fold-abstract',
    title: 'Cobalt Fold — Translucent Ribbons on Near-Black',
    seoTitle: 'Cobalt Fold Abstract 4K Wallpaper — Minimal Geometric Desktop Background (Dark)',
    tags: ['Abstract', 'Geometric', 'Cobalt', 'Minimal', 'Dark', 'Generative'],
    theme: 'abstract',
    width: 2048,
    height: 1280,
    description:
      'A generative composition of smoothly folded translucent ribbons crossing a near-black navy ground, rendered in a restrained cobalt-and-ice-blue register. Each fold carries a thin crisp highlight along its edge, so light behaves like line work: the geometry reads as quiet drawing rather than glossy 3D render. The palette is deliberately narrow — deep cobalt, steel-blue translucency and a very dark ground — trading spectacle for depth, with translucency doing the compositional work as the ribbons pass over and under one another. Generous negative space sits in the lower third so the frame stays calm and the upper half carries the structure. The mood is ordered and contemplative, closer to a generative-design print than a screensaver, and it rewards a second look at how the layers overlap. There is no text, no watermark and no ornament anywhere in the frame.',
    useCase:
      'Made for dark mode: the near-black ground dissolves into window chrome, docks and menu bars on macOS, Windows and Linux, so the folds appear to float behind your windows. The strongest structure sits in the upper half while the lower third stays open, giving icons, widgets and a full dock a natural home without fighting the composition. The low contrast keeps stacked windows legible in multi-monitor and laptop-docked setups, and the palette lifts directly into UI accents, terminal colours or a matching dark editor theme. Pairs especially well with monospaced type and minimal window setups, and suits developers, designers and anyone whose desktop should open on calm structure rather than noise.',
  },
  {
    file: '/wallpapers/emerald-fractal-fern.jpg',
    slug: 'emerald-fractal-fern',
    title: 'Emerald Fractal Fern',
    seoTitle: 'Emerald Fractal Wallpaper — Green Recursive Fern Desktop Background (Dark)',
    tags: ['Fractals', 'Nature', 'Emerald', 'Organic', 'Dark', 'Generative'],
    theme: 'fractals',
    width: 2048,
    height: 1152,
    description:
      'A fractal that borrows its silhouette from the garden: fern-like branching unfolds in deep emerald and sage against a dark charcoal ground, each frond splitting into smaller echoes of itself until the recursion dissolves into fine filigree at the tips. A thin rim of warm gold light catches the outermost branches, giving the geometry a bioluminescent feel without tipping into neon. Unlike the mandala-style and spiral entries in this collection, the composition is directional — the branching sweeps diagonally across the frame, so it reads more like a botanical study rendered in mathematics than a centred ornament. Generous dark negative space above and below keeps the whole frame airy. The mood is quiet and alive: fractal art for people who usually find fractal art too loud.',
    useCase:
      'Built for dark mode — the charcoal ground blends into window chrome, docks and menu bars so the fern seems to grow behind your work. Keep the diagonal sweep in open desktop space rather than under a full dock so the recursion can breathe. The green-on-dark palette pairs naturally with terminal themes, dark editor setups and emerald or brass UI accents. Especially good for developers and designers who want a nature reference with mathematical discipline: the palette doubles as a ready-made emerald-sage-gold scheme for dark dashboards and low-light interfaces.',
  },
  {
    file: '/wallpapers/barn-owl-twilight.jpg',
    slug: 'barn-owl-twilight',
    title: 'Barn Owl at Blue-Hour Twilight',
    seoTitle: 'Barn Owl Wallpaper — Calm Twilight Wildlife Desktop Background (1792×1024)',
    tags: ['Animals', 'Owl', 'Twilight', 'Wildlife', 'Calm'],
    theme: 'animals',
    width: 1792,
    height: 1024,
    description:
      'A barn owl perched on a weathered fence post in open farmland at blue-hour twilight, caught in quiet profile with its pale facial disc glowing softly and its dark eyes fixed somewhere beyond the frame. The composition is deliberately sparse: the owl sits just off-centre on the horizon line, and everything else is soft negative space — a blurred pastel dusk sky above, dim pasture below. The palette is muted and cool with a warm undertow: umber and cream plumage, slate-blue shadow, and dusky mauve bleeding into the last of the light. Shallow depth of field keeps the bird crisp and the world behind it dissolving, so the frame reads as a gallery print rather than a wildlife snapshot. The mood is patient and watchful — the quietest hunter at the quietest hour, exactly the kind of backdrop that lowers the temperature of a busy screen while still rewarding a closer look at the feather detail.',
    useCase:
      'A strong fit for both light- and dark-mode desktops: the even pastel sky keeps menu bars, widgets and browser tabs fully legible, while the dim lower third gives docks and taskbars a natural home with no visual collision. Pair it with slate, mauve or warm-grey UI accents, or carry the umber-and-cream plumage tones into an editor or terminal theme for a coordinated setup. The off-centre composition keeps the bird clear of icon clutter in multi-monitor and laptop-docked layouts. Designers can lift the twilight palette as a ready-made cool-dusk scheme. Suits anyone who wants an animal wallpaper that opens the day on stillness rather than noise.',
  },
  {
    file: '/wallpapers/sea-cliffs-morning-haze.jpg',
    slug: 'sea-cliffs-morning-haze',
    title: 'Sea Cliffs in Morning Haze',
    seoTitle: 'Sea Cliffs Wallpaper — Calm Coastal Nature Desktop Background (2048×1170)',
    tags: ['Nature', 'Coast', 'Cliffs', 'Ocean', 'Mist', 'Calm'],
    theme: 'nature',
    width: 2048,
    height: 1170,
    description:
      'Tall sea cliffs rising from a calm slate-blue ocean, their faces grazed by the first pale light of the day while layered morning haze softens the horizon into bands of grey and warm cream. The palette is cool and mineral — sage and grey-green grass along the clifftop, muted slate water below, and a vast open sky above that stays almost empty by design. The composition is deliberately unhurried: the haze does the atmospheric work that fog does in a forest scene, blurring distance into gentle layers so the frame reads as a gallery print rather than a holiday snapshot. There is no text, no watermark and no hard edge anywhere; detail sits quietly along the cliff line and in the water texture, rewarding a closer look without ever competing with the work on top of it. The mood is coastal calm and steady — the visual equivalent of standing at the edge of the land before the world wakes up.',
    useCase:
      'A forgiving base for both light- and dark-mode desktops: the even, nearly empty sky keeps menu bars, widgets and browser tabs fully legible, while the darker water in the lower third gives docks and taskbars a natural home without visual collision. Pair it with slate, steel-blue or sage UI accents, or carry the cool greys into a terminal and editor theme for a coordinated setup. The low-contrast haze means icons and stacked windows stay clean in multi-monitor and laptop-docked layouts. Designers can lift the slate-sage-cream palette as a ready-made coastal scheme, and anyone who wants their workspace to open on still air and open water rather than noise will find this the calmest coastal entry in the collection.',
  },
  {
    file: '/wallpapers/quote-hopper-dangerous-phrase.jpg',
    slug: 'quote-hopper-dangerous-phrase',
    title: 'The Most Dangerous Phrase — Grace Hopper',
    seoTitle: 'Grace Hopper Quote Wallpaper — The Most Dangerous Phrase in the Language (Minimal Dark)',
    tags: ['Quotes', 'Typography', 'Grace Hopper', 'Minimal', 'Dark', 'Engineering'],
    theme: 'quotes',
    width: 2048,
    height: 1280,
    description:
      'A real, attributed insight set with typographic discipline: "The most dangerous phrase in the language is ‘we’ve always done it this way.’" — the warning Rear Admiral Grace Hopper, computing’s great iconoclast, kept issuing to anyone who treated precedent as truth. She spent her career breaking exactly that habit: writing compilers when nobody believed machines could translate, and shipping change on schedule while institutions repeated last year’s answer. The typography is the entire design — the quote sits centred in three balanced lines of a clean bold grotesque in warm off-white, the attribution set small beneath in tracked monospace, floating on a deep charcoal ground that carries only a barely-there warm radial glow. Nothing decorative, nothing gilded. The mood is quietly subversive: a daily challenge to inherited defaults, pinned where the screen wakes up, and a fitting companion to the collection’s other builder-creed quotes.',
    useCase:
      'Made for dark mode: the charcoal ground dissolves into window chrome, docks and menu bars on macOS, Windows and Linux, so the quote appears to float on the desktop itself. The centred block leaves generous margins on every side, keeping icon corners, widgets and a full dock free from collision with the words, and the soft glow is gentle enough to sit comfortably behind light-mode setups too. Pair it with graphite or warm-grey UI accents, a restrained editor theme, and monospaced details in your terminal — the attribution sets the register. A natural backdrop for engineers, developers and founders who would rather question a default than inherit one.',
  },
  {
    file: '/wallpapers/amber-julia-fractal.jpg',
    slug: 'amber-julia-fractal',
    title: 'Amber Julia Fractal',
    seoTitle: 'Amber Julia Fractal Wallpaper — Generative Mathematics Desktop Background (Dark)',
    tags: ['Fractals', 'Julia Set', 'Generative', 'Dark', 'Amber', 'Mathematics'],
    theme: 'fractals',
    width: 2048,
    height: 1170,
    description:
      'A Julia set rendered in warm metal: swirling recursive filaments of amber and burnt copper coil outward from a luminous core, each lobe splitting into smaller echoes of itself until the detail dissolves into fine filigree at the tips. Unlike the cool blue and spiral entries in this collection, the palette sits deliberately warm — molten gold highlights, dusky copper mid-tones, and generous charcoal negative space that keeps the mathematics feeling elegant rather than electric. The composition gathers its density around the core and falls away to calm dark margins, so the recursion rewards a long look without ever shouting over your icons. There is no text, no glow signature and no ornament: just the boundary curve doing what it has done for every zoom level since Julia drew it, lit like a copper plate engraving. The mood is contemplative warmth — evening deep-work rather than neon spectacle.',
    useCase:
      'Made for dark mode: the charcoal ground dissolves into window chrome, docks and menu bars on macOS, Windows and Linux, so the recursion appears to float behind your windows. The luminous core sits slightly off-centre with clean margins, leaving room for menu bars, widgets and a full dock anywhere in the frame without visual collision, and the dark corners are ideal for icon-heavy layouts. Pair it with amber, brass or warm-grey UI accents, a dark editor theme, and carry the copper highlights into your terminal palette for a coordinated setup — the amber-copper-charcoal triad lifts directly into UI accents and dashboard themes. Particularly suited to developers, mathematicians and anyone who wants a fractal that warms the workspace instead of electrifying it.',
  },
  {
    file: '/wallpapers/ochre-slipstream-abstract.jpg',
    slug: 'ochre-slipstream-abstract',
    title: 'Ochre Slipstream Abstract',
    seoTitle: 'Ochre Abstract Wallpaper — Warm Flowing Ribbons on Charcoal Desktop Background (1792×1024)',
    tags: ['Abstract', 'Flow', 'Ochre', 'Minimal', 'Dark'],
    theme: 'abstract',
    width: 1792,
    height: 1024,
    description:
      'Slow, layered ribbons of ochre, burnt sienna and warm cream curving across a deep charcoal ground in a single unhurried gesture. The forms read as fluid geometry rather than paint: each band keeps a crisp edge while the layers underneath blur softly into the dark, giving the frame real depth without a single hard seam. The palette is restrained and warm — earth-browns and amber creams lifted cool by the charcoal shadow underneath, with a fine grain that keeps the flat areas from banding on large panels. The composition opens left with breathing room and closes right into a dense fold, so the image has a direction rather than a centred subject. The mood is steady and warm: motion implied, not photographed — the visual equivalent of a current you can hear but not touch, and an abstract that calms a busy screen instead of adding to it.',
    useCase:
      'Built for dark mode: the charcoal ground dissolves into window chrome, docks and menu bars on macOS, Windows and Linux, so ribbons appear to sweep behind the desktop rather than sit on it. The warm bands run across the lower half, leaving the upper third quiet enough for menu bars, widgets, clock overlays and browser tabs to stay fully legible. Pair it with amber, cream or warm-grey UI accents, or carry the ochre palette into an editor or terminal theme for a coordinated setup. The horizontal flow sits naturally under split-screen work and reads cleanly on wide and single monitors alike. Designers can lift the sienna-cream-charcoal triad as a ready-made warm-dark scheme, and anyone who wants a generative abstract with real warmth rather than neon will find this a quietly confident daily backdrop.',
  },
  {
    file: '/wallpapers/red-crowned-cranes-snow.jpg',
    slug: 'red-crowned-cranes-snow',
    title: 'Red-Crowned Cranes in Snowfield Dawn',
    seoTitle: 'Red-Crowned Cranes Wallpaper — Minimal Winter Wildlife Desktop Background (1344×768)',
    tags: ['Animals', 'Cranes', 'Winter', 'Wildlife', 'Calm', 'Minimal'],
    theme: 'animals',
    width: 1344,
    height: 768,
    description:
      'Two red-crowned cranes standing in a quiet snowfield at soft winter dawn, their ivory plumage and black wing tips drawing the only real contrast in a frame built almost entirely from gentle whites and cold blues. The composition is deliberately sparse: one crane sits just off-centre with the second close behind, and everything else is open snowspace — vast, even negative space that gives the image the feel of a Japanese woodblock print or a gallery photograph rather than a wildlife snapshot. The palette is muted and cool — pale blue-grey snow, ivory feathers, and a faint touch of pink dawn light along the horizon — with shallow depth of field keeping the birds crisp and the world behind them dissolving into soft wash. The mood is patient and ceremonial: cranes stand in stillness for hours, and the wallpaper carries exactly that kind of quiet gravity. It rewards a closer look at the feather texture without ever competing with the work layered on top of it.',
    useCase:
      'A natural fit for both light- and dark-mode desktops: the pale snow flatters light UI chrome, while the dark wing tips and subtle blue shadow give the frame enough depth to sit comfortably behind dark themes. The even sky and snowfield keep menu bars, widgets and stacked windows legible in every corner, making it an especially forgiving backdrop for multi-monitor and laptop-docked setups — docks and taskbars land anywhere in the open snow without visual collision. Pair it with slate, ice-blue or warm-grey accent colours, or lift the ivory-blue-pink triad as a ready-made winter scheme for editor and terminal themes. Suits designers, writers and anyone who wants their workspace to open on stillness rather than noise — the calmest minimalist wildlife entry in the collection.',
  },
  {
    file: '/wallpapers/aspen-grove-autumn-gold.jpg',
    slug: 'aspen-grove-autumn-gold',
    title: 'Aspen Grove Autumn Gold',
    seoTitle: 'Aspen Grove Wallpaper — Golden Autumn Forest Desktop Background (1344×768)',
    tags: ['Nature', 'Forest', 'Autumn', 'Aspen', 'Gold', 'Warm'],
    theme: 'nature',
    width: 1344,
    height: 768,
    description:
      'A quiet aspen grove photographed at first light: slender white trunks rise vertically through the frame, their black bark markings drawing clean graphic lines against the trees behind them. The canopy is a translucent ceiling of golden and amber leaves, backlit by a low sun so the foliage glows from within rather than merely standing in colour. Below, the forest floor holds a soft fern-green scattered with fallen leaves, and a gentle atmospheric haze separates each trunk into its own plane, giving the scene real depth without a single dramatic focal point. The palette balances warm gold and amber against cool blue-grey shadow, so the image feels like early morning rather than mid-afternoon sepia. No path, no people, no text — just the calm vertical rhythm of the grove, and the mood is stillness: a forest holding its breath before the day starts, photographed to settle a busy screen rather than energise it.',
    useCase:
      'Suits any workspace that wants warmth without glare: the soft vertical trunks give windows, docks and menu bars a calm, non-competing backdrop on macOS, Windows and Linux, and the even lighting keeps white text legible in both light and dark UI modes. The upper canopy band is gentle enough for clock and widget overlays, and the darker lower third grounds a full dock without visual noise. On ultrawide displays the repeating trunk rhythm extends naturally; on standard 16:9 and 16:10 screens the composition sits comfortably without cropping. Pair it with cream, sage or warm-grey desktop accents, a paper-toned editor theme, or lift the gold-green-shadow triad into autumn-themed UI work. Ideal for writers, students and anyone who wants the quiet of a morning forest behind their windows all day.',
  },
  {
    file: '/wallpapers/quote-curie-understood.jpg',
    slug: 'quote-curie-understood',
    title: 'To Be Understood — Marie Curie',
    seoTitle: 'Marie Curie Wallpaper — "Nothing in Life Is to Be Feared" Minimal Typographic Quote Desktop Background',
    tags: ['Quotes', 'Typography', 'Marie Curie', 'Science', 'Minimal', 'Dark'],
    theme: 'quotes',
    width: 2048,
    height: 1280,
    description:
      'A real, attributed insight set with typographic discipline: "Nothing in life is to be feared, it is only to be understood." — Marie Curie\'s quiet credo, first spoken by the only person to win Nobel Prizes in two different sciences. She paid for that philosophy more than anyone: her breakthroughs in radioactivity were made in a leaking shed, her notes remain radioactive to this day, and she pursued "understanding" through grief, sexism and lethal material. The typography is the entire design — the quote sits centred in three balanced lines of a bold geometric grotesque in warm cream, the attribution set small beneath in wide-tracked monospace caps, floating on a deep charcoal ground with only a faint warm glow at its heart. No ornament, no display type, no clutter. The mood is scientific calm: a reminder that curiosity beats dread, pinned where your workday begins, and a natural companion to the collection\'s other builder and scientist quotes.',
    useCase:
      'Made for dark mode: the near-black ground dissolves into window chrome, docks and menu bars on macOS, Windows and Linux, so the words appear to float on the desktop itself. The centred block leaves generous margins on every side, keeping icon corners, widgets and a full dock free from collision with the text, and the subtle glow is gentle enough to sit comfortably behind light-mode setups too. Pair it with warm-grey, graphite or brass UI accents, a restrained dark editor theme, and monospaced details in your terminal — the attribution sets the register. Especially fitting for researchers, students, scientists and anyone whose week needs replacing fear with understanding, one unknown at a time.',
  },
  {
    file: '/wallpapers/chromatic-strata-abstract.jpg',
    slug: 'chromatic-strata-abstract',
    title: 'Chromatic Strata Abstract',
    seoTitle: 'Chromatic Strata Abstract Wallpaper — Minimal Layered Bands Desktop Background (1792×1024)',
    tags: ['Abstract', 'Strata', 'Slate', 'Teal', 'Minimal', 'Generative'],
    theme: 'abstract',
    width: 1792,
    height: 1024,
    description:
      'A quietly disciplined generative composition built from stacked horizontal strata: deep slate, dusty teal, soft coral and pale sand laid down in fine, precise bands like geological sediment or a woven textile seen edge-on, with a single thin luminous line threading through the layers as the only accent. The finish is flat and matte — subtle film grain keeps the wide colour fields from banding on large panels, and there are no gradients, no glow and no noise fighting for the eye. Every band runs full-bleed, so the frame reads as calm horizontal rhythm rather than an image with a subject; the upper third is deliberately held to the palest, quietest tones so the eye settles where desktop chrome lives. The mood is ordered and restful: geometry without coldness, colour without volume. It sits naturally between the collection\'s earth-toned ochre slipstream and its cooler cobalt fold — the midpoint for people who want structure with a hint of warmth.',
    useCase:
      'A forgiving backdrop for any density of desktop: the even horizontal bands give icons, widgets, menu bars and a full dock a stable, non-competing ground on macOS, Windows and Linux, and the pale upper register keeps white or black system text legible in both light and dark UI modes. The regular rhythm extends gracefully on ultrawide and multi-monitor layouts, and the flat matte finish means no glare artifacts on glossy laptop panels in daylight. Pair it with slate, teal or sand UI accents, a low-contrast editor theme, or lift the slate-teal-coral triad as a ready-made palette for design systems and branding mockups. Ideal for developers, architects and anyone who wants a background with real compositional intent that still stays out of the way for eight-hour stretches.',
  },
  {
    file: '/wallpapers/viridis-mandelbrot-depth.jpg',
    slug: 'viridis-mandelbrot-depth',
    title: 'Viridis Mandelbrot Depth',
    seoTitle: 'Viridis Mandelbrot Wallpaper — Teal & Emerald Fractal Desktop Background (1792×1024)',
    tags: ['Fractals', 'Mandelbrot', 'Generative', 'Viridis', 'Teal', 'Dark'],
    theme: 'fractals',
    width: 1792,
    height: 1024,
    description:
      'A deep-zoom Mandelbrot coastline rendered in the Viridis palette matplotlib made famous: deep indigo and teal voids, luminous emerald and chartreuse filaments, and faint sulphur-yellow sparks concentrated where the recursion is sharpest. The set boundary arcs diagonally across the frame like a mountain range drawn by iteration itself, every lobe splitting into smaller echoes of its parent until the detail dissolves into filigree. Around it, calm near-empty dark-teal margins keep the mathematics from crowding the screen — the composition gathers where the recursion is rich and relaxes everywhere else, so the frame rewards a long look without competing with what you layer on top. There is no text and no glow signature; a subtle film grain keeps the wide colour fields from banding on large panels. The mood is scientific and contemplative: data-visualisation colours applied to the most famous object in mathematics.',
    useCase:
      'Made for dark mode: the deep teal ground dissolves into window chrome, docks and menu bars on macOS, Windows and Linux, so the coastline appears to slide behind your windows. The brightest recursion sits in the lower two-thirds with clean dark margins in the upper right, leaving room for menu bars, widgets, clock overlays and a full dock anywhere in the frame. Pair it with teal, emerald or chartreuse UI accents, a dark editor theme, or lift the chartreuse-teal-indigo triad straight into a terminal and dashboard palette — this is a wallpaper that doubles as a colour scheme reference. Especially suited to developers, data scientists and mathematicians who want a fractal with the palette of work, not neon fantasy.',
  },
  {
    file: '/wallpapers/dawn-fog-quiet-valley.jpg',
    slug: 'dawn-fog-quiet-valley',
    title: 'Dawn Fog Quiet Valley',
    seoTitle: 'Dawn Valley Wallpaper — Misty Green Meadow Morning Desktop Background (1792×1024)',
    tags: ['Nature', 'Valley', 'Fog', 'Dawn', 'Meadow', 'Calm'],
    theme: 'nature',
    width: 1792,
    height: 1024,
    description:
      'A quiet green valley photographed at first light: low fog drifts between soft rolling meadows and distant forested hills, and a narrow still stream holds the pale gold of a sun just clearing the ridge. The composition stays deliberately open — most of the frame is gentle mist and meadow rather than a single dramatic focal point, so the eye rests instead of hunting. The palette keeps cool blue-green shadow against a thin band of warm dawn light along the horizon, reading as genuine early morning rather than a warm filter applied afterwards. No path, no people, no text: just the patient stillness of a valley before the day starts. The mood is calm and unhurried, in the tradition of landscape photography that settles a working screen rather than decorating it.',
    useCase:
      'Suits both light- and dark-mode desktops: the soft mist flatters light UI chrome, while the darker hillside and stream shadows give the frame enough depth to sit comfortably behind dark themes. The even upper sky and open meadow keep menu bars, widgets, clock overlays and a full dock legible in every corner — nothing in the image competes with your windows. On standard 16:9 and 16:10 screens the composition sits without cropping, and the horizontal banding of fog extends naturally across multi-monitor setups. Pair it with sage, slate or warm-grey desktop accents, a paper-toned editor theme, or lift the green-gold-mist triad into UI work. Ideal for writers, readers and anyone who wants their workspace to open on quiet rather than noise.',
  },
  {
    file: '/wallpapers/arctic-fox-first-snow.jpg',
    slug: 'arctic-fox-first-snow',
    title: 'Arctic Fox in First Snow',
    seoTitle: 'Arctic Fox Wallpaper — Calm Snowfield Wildlife Desktop Background (1344×768)',
    tags: ['Animals', 'Fox', 'Snow', 'Winter', 'Calm'],
    theme: 'animals',
    width: 1344,
    height: 768,
    description:
      'A lone arctic fox pauses on a fresh snowfield at soft dawn, its thick white winter coat edged with pale pink-gold low sunlight while the rest of the frame dissolves into a quiet wash of white and powder blue. The composition keeps the animal deliberately small within the wide open tundra, so the scene reads as a breath of cold morning air rather than a close-up portrait — generous negative space in the pale sky leaves the upper half of the image almost empty and completely legible. The palette is restrained and wintry: warm blush light along the fox and the snow ripples, everything else cool, soft and low-contrast. The mood is calm and watchful, in the tradition of clean wildlife photography that sits quietly behind a working screen.',
    useCase:
      'The near-empty upper sky makes this especially good for layouts where menu bars, clocks and widgets live at the top of the screen. The fox anchors the lower third, so a dock or taskbar along the bottom still leaves the subject visible. Pair it with slate, ice-blue or warm-grey UI accents; it flatters both light and dark themes, since the snow stays soft under light chrome and the dawn shadows hold depth behind dark ones. A strong pick for writers, photographers and anyone who wants a touch of seasonal quiet on the desktop.',
  },
  {
    file: '/wallpapers/sediment-drift-abstract.jpg',
    slug: 'sediment-drift-abstract',
    title: 'Sediment Drift Abstract',
    seoTitle: 'Sediment Drift Abstract Wallpaper — Layered Slate, Teal & Sand Desktop Background (1344×768)',
    tags: ['Abstract', 'Strata', 'Slate', 'Teal', 'Coral', 'Generative'],
    theme: 'abstract',
    width: 1344,
    height: 768,
    description:
      'A layered generative composition that reads like sediment seen mid-drift: broad, smooth bands of deep slate blue, dusty teal, warm sand, terracotta and pale rose sweeping diagonally across the frame, each layer edged with a fine cut-paper relief line so the whole surface feels built up over time rather than painted at once. A single thin luminous gold filament threads through the centre of the drift — the only bright accent, small enough to reward a second look without ever pulling focus from the flow. The palette leans cool on the left and warms toward sand and coral on the right, so the frame reads as a current of colour rather than a pattern, and the matte paper-like finish with subtle grain keeps the wide fields from banding on large panels. No text, no glow signature, no hard focal point: ordered colour in slow motion, sitting comfortably between cobalt fold and ochre slipstream in the collection.',
    useCase:
      'A forgiving, low-competition backdrop for dense desktops: the smooth diagonal flow gives icons, widgets, menu bars and a full dock stable ground on macOS, Windows and Linux, and the even tonality keeps both white and black system text legible anywhere in the frame. The layered relief adds enough depth for dark mode while the sand and rose bands flatter light chrome, so it works across theme switches without editing. The horizontal drift extends naturally on ultrawide and multi-monitor layouts. Pair it with teal, slate or coral UI accents, a low-contrast editor theme, or lift the slate-teal-sand-rose stack straight into a design-system palette — the composition is effectively a colour-scheme reference. Ideal for designers, developers and anyone who wants structure with warmth behind their windows for eight-hour stretches.',
  },
  {
    file: '/wallpapers/graphite-helix-abstract.jpg',
    slug: 'graphite-helix-abstract',
    title: 'Graphite Helix Abstract',
    seoTitle: 'Graphite Helix Abstract Wallpaper — Pewter Ribbon on Charcoal Desktop Background',
    tags: ['Abstract', 'Generative', 'Graphite', 'Charcoal', 'Minimal', 'Monochrome'],
    theme: 'abstract',
    width: 1344,
    height: 768,
    description:
      'A monochrome generative composition built around a single slow-twisting helix ribbon of graphite grey, pewter and soft silver folding through a deep charcoal void. The ribbon carries a faint cool-blue rim light along one edge — the only colour in the frame — while a subtle matte grain keeps the wide dark fields from banding on large panels. There is no text, no glow signature and no hard focal point: just one sculptural form turning through negative space, so the eye settles quickly and stays calm. The palette stays deliberately restrained — greys against near-black with one whisper of steel blue — placing it between cobalt fold and sediment drift in the collection: darker than either, and closer to pure monochrome than anything else in the abstract set.',
    useCase:
      'A quiet backdrop built for dark mode: the deep charcoal field gives menu bars, docks, widgets and icon grids near-invisible ground on macOS, Windows and Linux, while the lighter pewter ribbon adds just enough structure to keep the desktop from feeling empty. The single-edge blue rim light pairs naturally with graphite, silver or steel-blue accent colours in editors and system themes. It extends cleanly on ultrawide and multi-monitor layouts because the ribbon stays off-centre. Ideal for developers and designers who want a minimal, distraction-free wallpaper that still reads as composed rather than plain — and as a bonus, the grey-on-charcoal stack works as a neutral palette seed for dark-first UI work.',
  },
  {
    file: '/wallpapers/fjord-mirror-dawn.jpg',
    slug: 'fjord-mirror-dawn',
    title: 'Fjord Mirror at Dawn',
    seoTitle: 'Fjord Mirror Dawn Wallpaper — Calm Nordic Landscape Background',
    tags: ['Nature', 'Fjord', 'Dawn', 'Mist', 'Reflection', 'Minimal'],
    theme: 'nature',
    width: 1792,
    height: 1024,
    description:
      'A Nordic fjord holds perfectly still in the first minutes of daylight, its surface acting as a second sky beneath steep, snow-dusted cliffs. Low mist drifts in a thin horizontal veil across the far waterline, softening the boundary between rock and reflection so the whole frame reads in gentle layers rather than sharp outlines. The palette stays cool and quiet — pale glacier blue in the upper sky, silver-grey across the water, a single warm band of dawn light grazing the ridge on the right. Composition is deliberately open: the centre of the image is almost empty water, with the cliffs pushed to the edges of the frame. Nothing moves, nothing competes — just the cold, clean hush of a fjord before anyone is awake. It sits alongside tranquil alpine lake and misty pine forest as one of the collection’s calmest nature pieces.',
    useCase:
      'The wide, even centre makes this an unusually forgiving desktop backdrop: menu bars at the top, docks at the bottom and a full column of icons down either side all land on low-contrast water or soft sky, so nothing fights your text. It flatters both light and dark themes — the pale sky blends under light chrome, while the deeper reflected water gives dark mode enough depth to feel grounded. Pair it with slate, glacier-blue or warm-grey UI accents, a paper-toned editor theme, or pull the blue-silver-warm-light triad into a dashboard palette. Because the horizon is a single flat horizontal line, it stretches naturally across ultrawide and dual-monitor setups, and it is an obvious pick for writers, developers and anyone who wants a workspace that opens on stillness rather than colour.',
  },
  {
    file: '/wallpapers/sea-otter-kelp-forest.jpg',
    slug: 'sea-otter-kelp-forest',
    title: 'Sea Otter on Still Kelp Water',
    seoTitle: 'Sea Otter Wallpaper — Calm Kelp Water Wildlife Desktop Background (1792×1024)',
    tags: ['Animals', 'Otter', 'Ocean', 'Kelp', 'Calm', 'Minimal'],
    theme: 'animals',
    width: 1792,
    height: 1024,
    description:
      'A sea otter drifts on its back in water calm enough to hold a clean reflection, forepaws folded together at its chest and hind flippers lifted clear of the surface. A loose raft of kelp traces a soft horizontal line across the middle of the frame, and a hazy conifer shoreline sits far behind under a pale, washed morning sky. The camera stays low, almost at water level, so the subject reads at eye height and the ripples spread outward as quiet concentric rings instead of choppy texture. The palette is cool and coastal — emerald-teal water, dark olive kelp, silver-grey mist — with no warm accent competing for attention. Nothing in the frame is text or branding; it is simply a composed wildlife photograph in the calm, uncluttered register of the rest of this collection, and it rewards a longer look at the fur detail without ever demanding one.',
    useCase:
      'The upper third is open sky and still water, which makes it an easy home for menu bars, clocks and widgets — but note that this sky is bright, so white icon labels can wash out and dark or shadowed glyphs read better there. The kelp line sits near the vertical middle, and the otter anchors the lower half, so a dock or taskbar along the bottom leaves the animal visible. It is strongest in light mode and on pale, sand or slate-grey desktops; in dark mode the bright horizon becomes a deliberate contrast band. Pair it with teal, seafoam or warm-grey accents, or lift the emerald-silver-olive triad for a coastal dashboard palette. A good fit for calm work machines and for anyone who prefers their wildlife wallpaper quiet and photographic rather than dramatic.',
  },
  {
    file: '/wallpapers/quote-jobs-design-how-it-works.jpg',
    slug: 'quote-jobs-design-how-it-works',
    title: 'Design Is How It Works — Steve Jobs',
    seoTitle: 'Steve Jobs Design Quote Wallpaper — Minimal Dark Typography Desktop Background',
    tags: ['Quotes', 'Design', 'Steve Jobs', 'Typography', 'Minimal', 'Dark'],
    theme: 'quotes',
    width: 1344,
    height: 768,
    description:
      'A quiet, near-black field that fades from deep charcoal into slate blue, with one low band of warm amber light breathing at the bottom edge — the kind of room light you get from a desk lamp after midnight. Centred on it, set in clean Inter, is Steve Jobs’s line from a 2003 New York Times interview: “Design is not just what it looks like and feels like. Design is how it works.” The attribution sits beneath in small monospace caps, the only ornament in the frame. There is no gloss, no gradient flourish, no decorative typeface — just the sentence, well spaced, on a surface calm enough to let you actually read it every time you close a window.',
    useCase:
      'Built for people who argue about craft: designers, engineers and product people who want a reminder sitting behind their work rather than a poster on their wall. The dark field keeps menu bars, docks and widgets visually quiet across macOS, Windows and Linux, and the centred text block leaves generous margins so icon columns on either side never collide with it. Amber and slate in the background pair naturally with warm-accented editors and dark UI themes. A good pick for the machine you actually think on, and a mild daily nudge to judge a thing by how it behaves, not only how it appears.',
  },
  {
    file: '/wallpapers/verdant-contour-abstract.jpg',
    slug: 'verdant-contour-abstract',
    title: 'Verdant Contour Abstract',
    seoTitle: 'Green Abstract Wallpaper — Minimal Topographic Contour Desktop Background (1344×768)',
    tags: ['Abstract', 'Minimal', 'Topographic', 'Green', 'Contour', 'Light'],
    theme: 'abstract',
    width: 1344,
    height: 768,
    description:
      'Fine topographic contour lines sweep in from the lower left and gather into a dense ridge of deep forest green, then loosen and fade as they climb toward the upper right, where the frame opens into bare warm ivory. The linework is drawn like a surveyor’s map rather than a landscape: nothing in it is literal, yet the rhythm of the curves reads unmistakably as terrain. Colour runs in three quiet steps — near-black pine at the base, a wide mid-band of sage and mint, and a cream ground that carries almost a paper texture — so the piece feels printed rather than rendered. The composition is deliberately unbalanced, leaving the whole upper-right quadrant empty. It sits alongside the collection’s other abstract studies but is the only one built from line density rather than colour blocks or gradients, which makes it the lightest and most airy of the group.',
    useCase:
      'Because the empty upper-right quadrant is genuinely plain cream, it is the natural home for menu bars, clocks and status widgets — and dark glyphs read cleanly there instead of fighting a busy background. The contour mass stays in the lower left, so a dock or taskbar along the bottom sits against mid-green texture rather than detail, and desktop icons there remain legible. This is a light-mode wallpaper first: pair it with forest, sage or olive accents and a pale editor theme, or lift the pine-sage-ivory triad into a chart palette for dashboards. It also works as a quiet backdrop for design and writing work where the screen should recede — a map of nothing in particular, keeping the edges calm and the centre of attention on the work itself.',
  },
  {
    file: '/wallpapers/violet-phoenix-fractal.jpg',
    slug: 'violet-phoenix-fractal',
    title: 'Violet Phoenix Fractal',
    seoTitle: 'Violet Phoenix Fractal Wallpaper — Dark Generative Math Desktop Background (1344×768)',
    tags: ['Fractals', 'Generative', 'Dark', 'Violet', 'Indigo', 'Mathematics'],
    theme: 'fractals',
    width: 1344,
    height: 768,
    description:
      'A Phoenix set resolved into feathery filaments of violet and indigo, each barb branching into smaller and smaller echoes of the parent spiral until the detail thins to a soft rose haze at the tips. The core holds a near-black vortex, and the recursion unwinds outward from it in long curved sweeps rather than tight curls, which gives the piece a sense of slow motion instead of starburst energy. Colour is built in three restrained steps — deep indigo field, luminous violet mid-tones, pale lavender highlights — with a slight drift toward rose where the filaments overlap. Unlike the sharper geometric entries in this series, the rendering leans soft and atmospheric: edges are feathered, gradients are wide, and the whole frame sits behind a gentle darkness. There is no text, no signature, no ornament of any kind. The mood is late-evening and contemplative, closer to a long exposure than to a screensaver, and the mathematics underneath stays visible without being announced.',
    useCase:
      'Built for dark mode. The near-black field merges with window chrome, menu bars and docks on macOS, Windows and Linux, so the fractal appears to grow out of the desktop rather than sit on top of it. Dense detail gathers in a roughly circular mass in the middle of the frame and the four corners stay genuinely dark and empty, which leaves clean room for icon columns, a bottom dock and side widgets without collision. Light glyphs and white menu text read well across the whole surface. Pair it with violet, indigo or cool-grey UI accents, a dark editor theme, and carry the lavender highlights into your terminal palette for a coordinated setup. Suited to developers, mathematicians and designers who want a generative backdrop with some warmth to it — something that rewards a glance during a long compile without ever competing with the window in front of it.',
  },
  {
    file: '/wallpapers/desert-dune-sunset-sweep.jpg',
    slug: 'desert-dune-sunset-sweep',
    title: 'Desert Dune Sunset Sweep',
    seoTitle: 'Desert Dune Sunset Wallpaper — Warm Golden Hour Landscape Desktop Background (1344×768)',
    tags: ['Nature', 'Desert', 'Dunes', 'Sunset', 'Golden Hour', 'Minimal'],
    theme: 'nature',
    width: 1344,
    height: 768,
    description:
      'Wind-carved dunes roll across the frame in long curved ridgelines, each crest catching the last low sun while the lee slopes fall into cool shadow. The sand moves through apricot, deep amber and terracotta toward the foreground, and behind it a pale lavender-gold sky fades to soft haze at the horizon, so the whole scene reads in warm, unhurried bands rather than sharp detail. There is no clutter in the frame — no figures, no footprints, no text — just the geometry of dune against sky and the clean separation of light and shadow along each ridge. The composition pushes its strongest crest to the right and leaves the upper sky wide and empty, giving the eye somewhere calm to rest. It sits beside the collection’s quieter nature pieces but is the warmest of them: where the fjord and alpine lake stay cool and blue, this one is all late-afternoon gold.',
    useCase:
      'The broad, uncluttered sky across the top third makes this a forgiving backdrop for menu bars, clocks and status widgets, while the empty upper area keeps them readable instead of busy. The dune mass runs along the lower half, so a dock or taskbar sits over textured sand rather than empty field and desktop icons there stay legible. It flatters warm-lit work setups in both themes — with light chrome it reads as a gentle gold wash, and under dark mode the deeper foreground brings enough weight to ground widgets. Pair it with amber, terracotta or camel UI accents, a warm paper-toned editor theme, or lift the apricot-sand-lavender-gold triad into a palette for dashboards and slide decks. A natural pick for anyone who wants a desktop that opens on warmth and space rather than colour noise.',
  },
  {
    file: '/wallpapers/atlantic-puffin-sea-cliff.jpg',
    slug: 'atlantic-puffin-sea-cliff',
    title: 'Atlantic Puffin on a Sea Cliff',
    seoTitle: 'Atlantic Puffin Wallpaper — Calm Coastal Wildlife Desktop Background (2048×1152)',
    tags: ['Animals', 'Puffin', 'Coast', 'Ocean', 'Wildlife', 'Calm'],
    theme: 'animals',
    width: 2048,
    height: 1152,
    description:
      'A single Atlantic puffin stands square on a mossy ledge, black back and white breast catching the flat, even light of an overcast coastal morning. The bird holds the right third of the frame; the orange-and-grey beak is the only saturated note in the picture, and it earns the attention it takes. Behind it the sea and distant cliff have gone soft — the depth of field is shallow enough that water and rock dissolve into pale blue-grey haze rather than detail. Colour stays muted and coastal throughout: olive and moss green in the ledge, a ladder of cool grey-blues from mid-water to the whitened sky, a thread of warm ochre at the beak. Nothing is crowded. No text, no watermark, no boat or bird competing in the background — just one subject, a wide calm horizon and open air to the left. It reads as documentary wildlife photography rather than poster art, which is what keeps it restful at full-screen size.',
    useCase:
      'The empty left half and the soft upper sky make this forgiving for menu bars, clocks, widgets and a full column of desktop icons, while the puffin anchors the right side and stays clear of most docks. It works in both themes: the bright overcast sky sits comfortably under light chrome, and the deeper greens and greys in the ledge give dark mode somewhere to rest. Pair it with slate, seafoam or olive UI accents, or pull the moss grey-blue ochre triad into an editor or dashboard palette. Because the horizon is flat and the subject is off-centre, it extends naturally across ultrawide and dual-monitor setups. A good fit for anyone who wants a wildlife wallpaper that feels like a quiet observation rather than a decorative statement.',
  },
  {
    file: '/wallpapers/quote-hamming-insight-not-numbers.jpg',
    slug: 'quote-hamming-insight-not-numbers',
    title: 'Insight, Not Numbers — Richard Hamming',
    seoTitle: 'Richard Hamming Quote Wallpaper — Minimal Dark Typography Desktop Background',
    tags: ['Quotes', 'Richard Hamming', 'Computing', 'Science', 'Typography', 'Minimal', 'Dark'],
    theme: 'quotes',
    width: 1344,
    height: 768,
    description:
      'A real, attributed insight set with typographic discipline: "The purpose of computing is insight, not numbers." — Richard Hamming, who opened his 1962 textbook Numerical Methods for Scientists and Engineers with that line as a warning to a generation of programmers who would otherwise drown in output. Hamming spent his working life at Bell Labs insisting that a machine exists to reveal structure, not to manufacture it, and the sentence has outlived every language it was first written in. The typography is the entire design: the quote sits centred in two balanced lines of clean Inter in warm off-white, the attribution set small beneath in tracked IBM Plex Mono. The ground is a deep charcoal field with a soft slate-blue radial glow at its centre and plain dark corners — no ornament, no display type, no clutter. The mood is exacting and calm: a standard for the screen you actually think on.',
    useCase:
      'Made for dark mode: the charcoal ground dissolves into window chrome, docks and menu bars on macOS, Windows and Linux, so the words appear to float on the desktop itself. The centred block leaves 260 pixels of clear margin on either side, keeping icon columns, widgets and a full dock free of collision, and the soft glow behind the text is gentle enough to sit behind light-mode setups too. Contrast is deliberate — off-white type on near-black — so the sentence stays legible at any display brightness and never reads as decoration behind a window. Pair it with graphite, slate or cool-grey UI accents, a neutral editor theme, and monospaced details in your terminal; the Plex Mono attribution sets the register. A natural backdrop for engineers, data scientists, researchers and students, and a good fit for anyone who wants a workspace that opens on a question rather than a dashboard.',
  },
  {
    file: '/wallpapers/plum-facet-abstract.jpg',
    slug: 'plum-facet-abstract',
    title: 'Plum Facet Abstract',
    seoTitle: 'Plum Facet Abstract Wallpaper — Translucent Geometric Desktop Background (Dark)',
    tags: ['Abstract', 'Geometric', 'Plum', 'Minimal', 'Dark', 'Generative'],
    theme: 'abstract',
    width: 1792,
    height: 1024,
    description:
      'A generative composition of broad translucent facets layered across a near-black aubergine ground: panes of deep plum, dusky magenta and muted rose pass over and behind one another, and each edge carries a thin rose-gold highlight so the geometry reads as folded glass rather than painted colour. The translucency does the compositional work — where two panes overlap the plum deepens and the rose warms, so depth accumulates without a single hard shadow. Palette and weight are deliberately uneven: the facets gather and brighten across the upper two-thirds, then subside into a plain, almost black lower band that holds the frame steady. A fine matte grain keeps the wide dark fields from banding on large panels. No text, no glow signature, no focal subject — just quiet structure turning in the dark. The mood is nocturnal and composed, closer to a printed study of layered glass than a screensaver, and it sits beside cobalt fold and graphite helix as the warmest of the collection\'s dark abstracts.',
    useCase:
      'Built for dark mode: the aubergine ground dissolves into window chrome, docks and menu bars on macOS, Windows and Linux, so the facets appear to float behind your windows rather than sit on them. The strongest structure occupies the upper two-thirds while the lower band stays near-black, which makes it unusually forgiving for icon-heavy desktops, a full dock and stacked widgets. Low overall luminance means less glare on glossy laptop panels during long evening sessions, and the off-centre weighting extends cleanly across ultrawide and dual-monitor setups. Pair it with plum, aubergine or muted brass UI accents, and carry the rose-gold highlight into terminal colours or a dark editor theme — the plum-magenta-rose stack lifts straight into a palette for dashboards and design systems. A good fit for developers, designers and anyone who wants generative geometry that stays quiet through an eight-hour day.',
  },
  {
    file: '/wallpapers/sepia-vellum-abstract.jpg',
    slug: 'sepia-vellum-abstract',
    title: 'Sepia Vellum Abstract',
    seoTitle: 'Sepia Vellum Abstract Wallpaper — Warm Folded Paper Desktop Background (1792×1024)',
    tags: ['Abstract', 'Vellum', 'Sepia', 'Charcoal', 'Minimal', 'Generative'],
    theme: 'abstract',
    width: 1792,
    height: 1024,
    description:
      'A generative study in folded vellum: three broad translucent paper planes drift across a slate-charcoal ground, each one catching low light along its fold so the creases read as soft shadow rather than hard geometry. The palette is deliberately narrow and warm — tobacco, burnt umber and aged tan on the planes, easing into caramel in the midtones — against a cool neutral field that holds only the faintest blue cast at one edge. A thin burnt-orange filament runs along the leading edge of the leftmost fold, the single saturated accent in the frame. Where the planes overlap the tan deepens rather than brightens, so depth accumulates without a single glow or lens flare. The brightest passage sits across the upper third and a large calm tan field settles through the centre, giving the composition one still place to rest. No text, no watermark, no focal subject — just light behaving like it does on a sheet of good paper held at an angle. The mood is warm, tactile and unhurried, closer to an expensive stationery photograph than to a screensaver, and it sits beside sediment drift and ochre slipstream as the quietest, most material of the collection\'s abstracts.',
    useCase:
      'A warm, low-glare background for long sessions: the charcoal field dissolves into window chrome, docks and menu bars on macOS, Windows and Linux, while the wide central tan area gives windows and large single documents a soft place to sit. The centre is deliberately empty, so most desktop layouts stay legible underneath, but note the tonal break — the upper band is bright and the lower half is dark, so icon labels will want light type in one zone and dark in the other; a dock along the bottom and widgets on the right stay clear of the busiest fold. The neutral ground accepts almost any accent colour you already run: terracotta, brass, olive or a deep ink blue lifted from the shadow side. Pair it with a warm paper-toned editor theme or carry the tan-to-umber ramp into a design-system palette. Best on matte or high-DPI panels, where the smooth gradients stay clean. A good fit for designers, writers and anyone who wants warmth behind their work without a busy photograph.',
  },
  {
    file: '/wallpapers/sable-julia-lace.jpg',
    slug: 'sable-julia-lace',
    title: 'Sable Julia Lace',
    seoTitle: 'Sable Julia Lace Wallpaper — Monochrome Silver Fractal Desktop Background (1344×768)',
    tags: ['Fractals', 'Julia Set', 'Monochrome', 'Graphite', 'Minimal', 'Dark', 'Generative'],
    theme: 'fractals',
    width: 1344,
    height: 768,
    description:
      'A near-monochrome Julia set rendered in ash, pewter and pale bone against true black. Three logarithmic spirals carry the frame — one climbing out of the lower-left corner, a second turning through the mid-right, and a small tight coil near the top — with hairline lattice veils strung between them. The recursion is genuine: each arm repeats into smaller echoes of itself until the filigree thins to single-pixel dust. Colour stays almost entirely neutral, with only a fractional warm bias in the brightest bone highlights and a fractional cool bias in the mid-greys, so the image throws no colour cast onto the rest of your screen. Roughly forty per cent of the frame is clean black negative space, and that emptiness is what keeps an ornate picture calm. The mood is cold, austere and print-like — frost filigree drifting through still black water — and it sits apart from the chromatic fractals that surround it as the quiet monochrome one.',
    useCase:
      'Built for dark mode: the black ground dissolves into window chrome, docks and menu bars on macOS, Windows and Linux, so the spirals appear to turn behind your windows rather than sit on top of them. The lower-right quadrant and the upper-left corner are near-empty black, which leaves clear room for icon columns, stacked widgets, a clock overlay or a full dock without collision; the busiest passage, the lower-left spiral, sits where most desktops put nothing at all. Because the palette is neutral it accepts any accent colour you already run — graphite, slate, ice-blue, or a single warm bone accent lifted straight from the highlights. Carry the pewter-to-bone ramp into a neutral editor theme or terminal palette and the wallpaper reads as part of the same system. A good fit for designers and engineers who want generative structure without neon, and for anyone who keeps a dark desktop through long sessions.',
  },
  {
    file: '/wallpapers/bamboo-grove-morning-light.jpg',
    slug: 'bamboo-grove-morning-light',
    title: 'Bamboo Grove in Morning Light',
    seoTitle: 'Bamboo Grove Wallpaper — Calm Green Nature Desktop Background (1344×768)',
    tags: ['Nature', 'Bamboo', 'Green', 'Minimal', 'Calm', 'Forest'],
    theme: 'nature',
    width: 1344,
    height: 768,
    description:
      'A bamboo grove held in that first hour of daylight, when the haze has not yet burned off and the light arrives sideways. Tall slender culms stand in soft jade and sage, the nearest ones catching pale mint where the sun grazes them, the deeper stands settling into moss and bottle green. Pale light pools in the centre of the frame and drifts outward into darker edges, so the composition breathes without needing a subject. There is no focal point to stare at — just vertical rhythm, gentle gradient and quiet air. The mood is cool, unhurried and slightly damp, closer to a walk at seven in the morning than to a postcard, and the muted green palette keeps it easy on the eyes during long sessions.',
    useCase:
      'The pale centre and darker corners give you natural zones: bright space for a clean desktop, shaded edges where a dock and icon columns can sit without fighting the image. Pairs well with slate, sage or warm-stone accent colours and a light-to-neutral UI theme; the mint-to-moss ramp lifts neatly into a terminal palette or a green-tinted editor theme. Works on a laptop panel where glare is a problem, since nothing in the frame is brighter than a mid-tone. Good for writers and anyone who wants a screen that feels like a window rather than a poster.',
  },
  {
    file: '/wallpapers/kingfisher-river-morning.jpg',
    slug: 'kingfisher-river-morning',
    title: 'Kingfisher on a River Branch at First Light',
    seoTitle: 'Kingfisher 4K Wallpaper — Calm River Wildlife Desktop Background (1344×768)',
    tags: ['Animals', 'Kingfisher', 'Bird', 'River', 'Turquoise', 'Calm'],
    theme: 'animals',
    width: 1344,
    height: 768,
    description:
      'A common kingfisher held in profile on a moss-covered branch above slow water, the kind of first-light moment where the bird is completely still and the river behind it has gone soft. The palette does the work: an iridescent turquoise-blue crown and wing against a warm rust-orange breast, bridged by a clean white neck flash, all sitting in front of a pale mist-grey background that fades into blurred tan and olive. Nothing in the frame competes with the bird — the bokeh is calm enough to read as atmosphere rather than detail, and the mossy perch gives the composition a quiet horizontal anchor across the lower third. The mood is patient and unhurried, closer to a morning at the riverbank than to a trophy photograph, and the cool blue against warm orange keeps the image alive without being loud.',
    useCase:
      'The near-white upper background keeps menu bars, clocks and widgets legible while the bird sits left of centre, leaving the right side as clean breathing room for icons or a dock. It suits light-themed desktops best — a pale grey field with one saturated subject — and pairs naturally with turquoise, teal or burnt-orange UI accents lifted straight from the bird itself. Because the centre-right stays quiet, it also works behind a large single window or an ultrawide crop that keeps the subject at the edge. A good fit for people who want wildlife on screen without a busy photograph behind their work.',
  },
  {
    file: '/wallpapers/quote-eames-details.jpg',
    slug: 'quote-eames-details',
    title: 'The Details Are Not the Details — Charles Eames',
    seoTitle: 'Charles Eames Quote Wallpaper — "The Details Are Not the Details" Minimal Desktop Background (1792×1024)',
    tags: ['Quotes', 'Typography', 'Charles Eames', 'Design', 'Minimal', 'Light', 'Craft'],
    theme: 'quotes',
    width: 1792,
    height: 1024,
    description:
      'A real, attributed insight set with typographic restraint: "The details are not the details. They make the design." — Charles Eames, half of the most influential design partnership of the twentieth century, who spent his career insisting that a chair is not a shape with trim on it but a resolved set of decisions about how material meets the body. The line is the argument behind the Eameses\u2019 entire output: tolerance, radius, the exact shade of a plywood seam. Here the ground is the opposite of the dark plates elsewhere in the collection — warm off-white handmade paper, lit from the upper left so a faint fibre grain catches the raking light, falling away into soft warm grey at the edges. The quote sits centred in Inter, charcoal on paper, with the attribution beneath in small tracked IBM Plex Mono. No ornament, no display type: the frame reads like a margin note in a working sketchbook, quietly exacting, closer to a drafting table than a poster.',
    useCase:
      'The first light plate in the quotes set, and the easiest of them to live with on a bright display: the paper-white ground sits comfortably under light-mode chrome and menu bars on macOS, Windows and Linux without the glare of a pure white field. The quote block holds the centre with wide margins on every side, so icon columns, widgets and a full dock land on quiet texture and never collide with the words. The cream-to-grey ramp pairs naturally with warm-grey, brass or ink-blue UI accents and a paper-toned editor theme. Contrast is deliberate — charcoal on off-white — so the sentence stays legible at any brightness. A natural backdrop for designers, craft-led engineers and writers, and a reminder to anyone who ships work that the last five per cent is the whole thing.',
  },
  {
    file: '/wallpapers/glacier-ice-fractal.jpg',
    slug: 'glacier-ice-fractal',
    title: 'Glacier Ice Fractal',
    seoTitle: 'Glacier Ice Fractal Wallpaper — Pale Blue Frost Dendrite Desktop Background (1344×768)',
    tags: ['Fractals', 'Dendrite', 'Glacial', 'Ice Blue', 'Generative', 'Cyan', 'Dark'],
    theme: 'fractals',
    width: 1344,
    height: 768,
    description:
      'A frost study drawn as pure recursion: dendrites branch out of a bright central node and repeat into finer echo-branches at every scale, each arm splitting into thinner filaments until the filigree thins to single-pixel crystal. The palette is a single cold ramp — deep navy-slate in the top-left corner, lifting through seafrost cyan into warm-white ice at the tips — so the frame reads as light travelling through frozen water rather than as decoration. Edges are glassy and sharp, with a handful of translucent layers receding behind the main structure to give the pattern real depth instead of flat pattern-matching. Because the brightest mass sits off-centre and the corners hold the darkest values, the picture has a natural direction: the eye starts at the node and drifts right. The mood is cold, exact and quiet — a crystal under a microscope, held still long enough to look properly.',
    useCase:
      'A dark-leaning fractal that still leaves room to work: the navy-slate corners and lower band merge into window chrome, docks and menu bars on macOS, Windows and Linux, while the bright crystal mass stays in the middle-right where most layouts leave a window edge. Icons in the corners sit on near-black and keep their labels readable; a dock along the bottom runs over quiet shadow rather than detail. Pair it with cyan, ice-blue or slate UI accents and a cool editor theme — the navy-to-seafrost-to-white ramp lifts straight into a chart palette. Suits developers, mathematicians and anyone who wants generative structure behind the work without colour noise bleeding onto the screen for eight hours.',
  },
]
