import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "./clean-url-fs.mjs";
import { publicPath, toPublicUrl } from "../clean_urls.mjs";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("places a semantic multi-platform review section before the closing CTA", () => {
  const start = html.indexOf("<!-- Family Review Proof -->");
  const end = html.indexOf("<!-- Family Review Proof End -->", start);
  const section = html.slice(start, end);
  assert.ok(start > html.indexOf("The Track Record"));
  assert.ok(end < html.indexOf('id="closing-cta"'));
  assert.match(section, /id="facebook-reviews-section"/);
  assert.doesNotMatch(section, /Reviews on Facebook/, "the header must not present the section as Facebook-only");
  assert.match(section, /Trusted by Parents &amp; Students/);
  // each card names its own source; no extra platform logo row in the header
  assert.doesNotMatch(section, /class="review-platforms"/);
  assert.match(section, /role="region"[^>]*aria-label="Family review excerpts"/);
  assert.match(section, /<ul[^>]*id="facebook-reviews-track"/);
  assert.match(section, /id="facebook-review-prev"[^>]*aria-label="Previous reviews"/);
  assert.match(section, /id="facebook-review-next"[^>]*aria-label="Next reviews"/);
  assert.match(section, /id="facebook-review-position"[^>]*aria-hidden="true">1 \/ 12</);
  assert.match(section, /id="facebook-review-announcement"[^>]*aria-live="polite"/);
  assert.match(section, /<a href="results\.html#family-reviews">Read more family reviews/);
  assert.doesNotMatch(section, /Read all family reviews/, "the homepage set is a selection, so never claim \"all\"");
  const sectionText = section.replace(/<svg[\s\S]*?<\/svg>/g, "");
  assert.doesNotMatch(sectionText, /4\.9|234 reviews|aggregateRating|autoplay/, "no invented rating totals");
});

test("shows every sourced review on the homepage, verbatim from the Results page, platforms mixed up front", async () => {
  const { PLATFORM_REVIEWS } = await import("../results_page.mjs");
  const dataSource = html.match(/const SITE_REVIEWS = Object\.freeze\(\[[\s\S]*?\]\);/)?.[0] ?? "";
  assert.ok(dataSource, "SITE_REVIEWS data block is missing");
  assert.doesNotMatch(dataSource, /https?:\/\//, "profile URLs live in one map, not per review");
  const context = {};
  runInNewContext(`${dataSource}; this.reviews = SITE_REVIEWS;`, context);
  const reviews = Array.from(context.reviews);

  assert.equal(reviews.length, PLATFORM_REVIEWS.length, "every Results review appears on the homepage");
  assert.deepEqual(new Set(reviews.map(r => r.name)), new Set(PLATFORM_REVIEWS.map(r => r.name)));
  for (const review of reviews) {
    const source = PLATFORM_REVIEWS.find(r => r.name === review.name);
    assert.ok(source.excerpt.startsWith(review.excerpt), `${review.name}: homepage excerpt must be the verbatim opening of the Results review`);
    assert.equal(review.platform, source.platform, `${review.name}: platform`);
    assert.equal(review.alsoOn, source.alsoOn?.platformLabel, `${review.name}: cross-post`);
    assert.equal(review.date, source.date, `${review.name}: date`);
  }
  // first three visible cards: one per platform, led by a parent
  assert.deepEqual(reviews.slice(0, 3).map(r => r.platform).sort(), ["facebook", "google", "trustpilot"]);
  assert.equal(PLATFORM_REVIEWS.find(r => r.name === reviews[0].name).role, "Parent");
  // honest ratings: Facebook has no stars (only "recommends"); stars only where verified on the platform
  for (const review of reviews) {
    const source = PLATFORM_REVIEWS.find(r => r.name === review.name);
    if (review.platform === "facebook") assert.equal(review.rating, undefined, `${review.name}: Facebook reviews carry no star rating`);
    assert.equal(review.rating, source.rating, `${review.name}: rating must match the verified Results data`);
    assert.equal(review.highlight, source.highlightPhrase, `${review.name}: same highlight as Results`);
    assert.ok(review.excerpt.includes(review.highlight), `${review.name}: highlight must fall inside the homepage excerpt`);
    assert.equal(review.tags, undefined, `${review.name}: no marketing tag chips on homepage cards`);
  }
  assert.match(html, /if \(review\.platform === "facebook"\) \{\s*return `<p class="facebook-review-recommends">/);
  assert.match(html, /<mark class="review-highlight">/);
  assert.doesNotMatch(html, /facebook-review-tags/);
  assert.match(html, /\.facebook-review-avatar\.is-initials\s*\{\s*background:\s*rgb\(224 231 255\)/);
  assert.match(html, /function renderReviewSource\(review\)/);
  assert.match(html, /<div class="review-source"><span class="review-source-label">/, "card source is a label, not an outbound link");
  assert.match(html, /\$\{renderReviewSource\(review\)\}/);
  assert.doesNotMatch(html, /also on \$\{|review-source-also/, "cards name only the platform the review was posted on");
});

test("keeps native touch panning and one valid accessible star rating per review", () => {
  const cssStart = html.indexOf("/* Family review proof (Google, Trustpilot & Facebook) */");
  const css = html.slice(cssStart, html.indexOf("</style>", cssStart));
  assert.match(css, /#facebook-reviews-viewport\s*\{[^}]*touch-action:\s*pan-x pan-y/);
  assert.match(css, /\.facebook-review-avatar\s*\{[^}]*box-shadow:\s*0 0 0 3px rgb\(99 102 241 \/ \.14\)/);
  assert.doesNotMatch(css, /\.facebook-review-avatar\s*\{[^}]*rgb\(24 119 242/);
  assert.match(html, /<div class="facebook-review-stars" role="img" aria-label="5 out of 5 stars"><span aria-hidden="true">★★★★★<\/span><\/div>/);
  assert.doesNotMatch(html, /<div class="facebook-review-stars" aria-label=/);
});

test("uses the existing local logo as the page icon", () => {
  assert.match(html, /<link rel="icon" href="logo\/logo\.svg" type="image\/svg\+xml">/);
});

test("defines responsive Facebook proof card sizing with reusable track tokens", () => {
  const cssStart = html.indexOf("/* Family review proof (Google, Trustpilot & Facebook) */");
  const css = html.slice(cssStart, html.indexOf("</style>", cssStart));
  assert.match(css, /#facebook-reviews-track\s*\{[\s\S]*--review-card-count:\s*1[\s\S]*--review-card-gap:\s*1rem/);
  // visually-hidden link text inside off-screen cards must not escape the scroller and widen the page
  assert.match(css, /#facebook-reviews-track\s*\{\s*position:\s*relative;/);
  assert.match(css, /@media \(min-width:\s*768px\) and \(max-width:\s*1023px\)\s*\{[\s\S]*#facebook-reviews-track\s*\{\s*--review-card-count:\s*2/);
  assert.match(css, /@media \(min-width:\s*1024px\)\s*\{[\s\S]*#facebook-reviews-track\s*\{\s*--review-card-count:\s*3/);
  assert.match(css, /scroll-snap-type:\s*x mandatory/);
});

const facebookReviewMotionStart = html.indexOf("// Facebook review motion");
const facebookReviewMotionEnd = html.indexOf("// Facebook review motion end", facebookReviewMotionStart);
const facebookReviewMotionSource = html.slice(facebookReviewMotionStart, facebookReviewMotionEnd);

function createFacebookReviewMotionHarness({ reducedMotion = false, observerThrows = false } = {}) {
  const observers = [];
  const classes = new Set();
  const section = {
    classList: {
      add: name => classes.add(name),
      remove: name => classes.delete(name),
      contains: name => classes.has(name),
    },
  };

  class HarnessIntersectionObserver {
    constructor(callback) {
      if (observerThrows) throw new Error("IntersectionObserver unavailable");
      this.callback = callback;
      this.observed = [];
      this.unobserved = [];
      observers.push(this);
    }

    observe(element) { this.observed.push(element); }
    unobserve(element) { this.unobserved.push(element); }
  }

  assert.notEqual(facebookReviewMotionStart, -1, "Facebook review motion marker is missing");
  assert.notEqual(facebookReviewMotionEnd, -1, "Facebook review motion end marker is missing");
  runInNewContext(facebookReviewMotionSource, {
    IntersectionObserver: HarnessIntersectionObserver,
    document: { getElementById: id => id === "facebook-reviews-section" ? section : null },
    window: { matchMedia: query => ({ matches: query === "(prefers-reduced-motion: reduce)" && reducedMotion }) },
  });

  return {
    hasClass: name => classes.has(name),
    observerCount: () => observers.length,
    intersect() { observers[0].callback([{ isIntersecting: true, target: section }]); },
    unobserveCount: () => observers[0].unobserved.length,
  };
}

test("Facebook review motion is scoped, one-shot, reduced-motion-safe, and fail-open", () => {
  assert.match(html, /#facebook-reviews-section\.facebook-review-motion-ready \.facebook-review-stage/);
  assert.match(html, /#facebook-reviews-section\.facebook-review-motion-ready\.is-visible \.facebook-review-stage/);
  assert.match(html, /transform:\s*translateY\(18px\)/);
  assert.match(html, /transition:\s*opacity 560ms cubic-bezier\(0\.22, 1, 0\.36, 1\), transform 560ms cubic-bezier\(0\.22, 1, 0\.36, 1\)/);
  assert.match(html, /\.facebook-reviews-intro\s*\{\s*transition-delay:\s*0ms/);
  assert.match(html, /\.facebook-reviews-shell\s*\{\s*transition-delay:\s*90ms/);
  assert.match(html, /facebook-review-motion-ready\.is-visible \.facebook-review-stage\s*\{[^}]*will-change:\s*auto/);
  assert.match(html, /@media \(prefers-reduced-motion: reduce\)[\s\S]*#facebook-reviews-section \.facebook-review-stage[\s\S]*transition:\s*none/);
  assert.match(facebookReviewMotionSource, /const facebookReviewObserver = new IntersectionObserver[\s\S]*facebookReviewsSection\.classList\.add\('facebook-review-motion-ready'\)/);
  assert.match(facebookReviewMotionSource, /facebookReviewsSection\.classList\.remove\('facebook-review-motion-ready'\)/);

  const normal = createFacebookReviewMotionHarness();
  assert.equal(normal.hasClass("facebook-review-motion-ready"), true);
  normal.intersect();
  assert.equal(normal.hasClass("is-visible"), true);
  assert.equal(normal.unobserveCount(), 1);

  const reduced = createFacebookReviewMotionHarness({ reducedMotion: true });
  assert.equal(reduced.observerCount(), 0);
  assert.equal(reduced.hasClass("facebook-review-motion-ready"), false);

  const unavailable = createFacebookReviewMotionHarness({ observerThrows: true });
  assert.equal(unavailable.hasClass("facebook-review-motion-ready"), false);
});

const facebookReviewCarouselStart = html.indexOf("// Facebook review carousel");
const facebookReviewCarouselEnd = html.indexOf("// Facebook review carousel end", facebookReviewCarouselStart);
const facebookReviewCarouselSource = html.slice(facebookReviewCarouselStart, facebookReviewCarouselEnd);

function createFacebookReviewCarouselHarness() {
  let innerWidth = 1440;
  let reducedMotion = false;
  const windowListeners = new Map();
  const createEventTarget = (extra = {}) => {
    const listeners = new Map();
    return {
      ...extra,
      addEventListener(type, listener, options) {
        const current = listeners.get(type) ?? [];
        current.push({ listener, options });
        listeners.set(type, current);
      },
      dispatch(type, event = {}) {
        for (const { listener } of listeners.get(type) ?? []) listener(event);
      },
    };
  };

  const cards = [0, 100, 200, 300].map(offsetLeft => ({ offsetLeft }));
  const track = { offsetLeft: 0, children: cards };
  const viewport = createEventTarget({
    clientWidth: 300,
    scrollLeft: 0,
    scrollTo({ left, behavior }) {
      this.scrollLeft = left;
      this.lastScrollLeft = left;
      this.lastScrollBehavior = behavior;
    },
    focus() { this.focused = true; },
  });
  const previous = createEventTarget({ disabled: false });
  const next = createEventTarget({ disabled: false });
  const createTextTarget = (initialText = "") => {
    let text = initialText;
    return {
      writes: 0,
      get textContent() { return text; },
      set textContent(value) { text = value; this.writes += 1; },
    };
  };
  const position = createTextTarget("");
  const announcement = createTextTarget("Showing reviews 1–3 of 4");
  const elements = {
    "facebook-reviews-viewport": viewport,
    "facebook-reviews-track": track,
    "facebook-review-prev": previous,
    "facebook-review-next": next,
    "facebook-review-position": position,
    "facebook-review-announcement": announcement,
  };
  const window = {
    get innerWidth() { return innerWidth; },
    addEventListener(type, listener) {
      const current = windowListeners.get(type) ?? [];
      current.push(listener);
      windowListeners.set(type, current);
    },
    matchMedia(query) { return { matches: query === "(prefers-reduced-motion: reduce)" && reducedMotion }; },
  };

  assert.notEqual(facebookReviewCarouselStart, -1, "Facebook review carousel marker is missing");
  assert.notEqual(facebookReviewCarouselEnd, -1, "Facebook review carousel end marker is missing");
  assert.doesNotMatch(facebookReviewCarouselSource, /setInterval|setTimeout/);
  const context = { SITE_REVIEWS: Array.from({ length: 4 }), document: { getElementById: id => elements[id] ?? null }, window };
  runInNewContext(facebookReviewCarouselSource, context);

  return {
    pageSize(width) { innerWidth = width; return context.getFacebookReviewPageSize(); },
    counter({ width }) { innerWidth = width; context.syncFacebookReviewControls(); return position.textContent; },
    next() { next.dispatch("click"); },
    previous() { previous.dispatch("click"); },
    index() { return Math.round(viewport.scrollLeft / 100); },
    target() { return viewport.lastScrollLeft; },
    nextDisabled() { return next.disabled; },
    setIndex(index) { context.setFacebookReviewIndex(index); },
    scrollTo(left) { viewport.scrollLeft = left; viewport.dispatch("scroll"); },
    settleScroll(left = viewport.scrollLeft) { viewport.scrollLeft = left; viewport.dispatch("scrollend"); },
    interruptProgrammaticScroll() { viewport.dispatch("pointerdown"); },
    interruptProgrammaticScrollWithWheel() { viewport.dispatch("wheel"); },
    visualPosition() { return position.textContent; },
    visualWrites() { return position.writes; },
    announcement() { return announcement.textContent; },
    announcementWrites() { return announcement.writes; },
    setReducedMotion(value) { reducedMotion = value; },
    resize(width) {
      innerWidth = width;
      for (const listener of windowListeners.get("resize") ?? []) listener();
    },
    behavior({ reduced }) {
      reducedMotion = reduced;
      context.setFacebookReviewIndex(1);
      return viewport.lastScrollBehavior;
    },
  };
}

test("Facebook review carousel keeps bounded responsive manual navigation", () => {
  const harness = createFacebookReviewCarouselHarness();

  assert.equal(harness.pageSize(390), 1);
  assert.equal(harness.pageSize(768), 2);
  assert.equal(harness.pageSize(1440), 3);
  assert.equal(harness.counter({ width: 390 }), "1 / 4");
  assert.equal(harness.counter({ width: 768 }), "1–2 / 4");
  assert.equal(harness.counter({ width: 1440 }), "1–3 / 4");
  harness.next();
  assert.equal(harness.index(), 1);
  assert.equal(harness.counter({ width: 1440 }), "2–4 / 4");
  assert.equal(harness.nextDisabled(), true);
  harness.resize(390);
  harness.setIndex(3);
  assert.equal(harness.nextDisabled(), true);
  harness.previous();
  assert.equal(harness.index(), 2);
  assert.equal(harness.behavior({ reduced: false }), "smooth");
  assert.equal(harness.behavior({ reduced: true }), "auto");
});

test("Facebook review carousel exposes separate visual and polite position outputs", () => {
  assert.match(html, /id="facebook-review-position"[^>]*aria-hidden="true"/);
  assert.match(html, /id="facebook-review-announcement"[^>]*aria-live="polite"[^>]*aria-atomic="true"/);
});

test("Facebook review carousel keeps targets stable and announces native scroll only after settlement", () => {
  const nativeScroll = createFacebookReviewCarouselHarness();
  nativeScroll.pageSize(390);
  const initialAnnouncement = nativeScroll.announcement();
  const initialAnnouncementWrites = nativeScroll.announcementWrites();
  nativeScroll.scrollTo(40);
  nativeScroll.scrollTo(60);
  assert.equal(nativeScroll.visualPosition(), "2 / 4");
  assert.equal(nativeScroll.announcement(), initialAnnouncement);
  assert.equal(nativeScroll.announcementWrites(), initialAnnouncementWrites);
  nativeScroll.settleScroll();
  assert.equal(nativeScroll.announcement(), "Showing review 2 of 4");
  assert.equal(nativeScroll.announcementWrites(), initialAnnouncementWrites + 1);
  nativeScroll.settleScroll();
  assert.equal(nativeScroll.announcementWrites(), initialAnnouncementWrites + 1);

  const rapidNavigation = createFacebookReviewCarouselHarness();
  rapidNavigation.pageSize(390);
  rapidNavigation.next();
  rapidNavigation.scrollTo(20);
  assert.equal(rapidNavigation.visualPosition(), "2 / 4");
  rapidNavigation.next();
  assert.equal(rapidNavigation.target(), 200);
  assert.equal(rapidNavigation.visualPosition(), "3 / 4");
  rapidNavigation.settleScroll(100);
  assert.equal(rapidNavigation.visualPosition(), "3 / 4");
  rapidNavigation.settleScroll(200);
  assert.equal(rapidNavigation.visualPosition(), "3 / 4");

  rapidNavigation.interruptProgrammaticScroll();
  rapidNavigation.scrollTo(100);
  assert.equal(rapidNavigation.visualPosition(), "2 / 4");

  const instantNavigation = createFacebookReviewCarouselHarness();
  instantNavigation.pageSize(390);
  instantNavigation.setReducedMotion(true);
  instantNavigation.setIndex(1);
  instantNavigation.scrollTo(200);
  assert.equal(instantNavigation.visualPosition(), "3 / 4");

  const noOpNavigation = createFacebookReviewCarouselHarness();
  noOpNavigation.pageSize(390);
  noOpNavigation.setIndex(3);
  noOpNavigation.settleScroll(300);
  noOpNavigation.setIndex(3);
  noOpNavigation.scrollTo(100);
  assert.equal(noOpNavigation.visualPosition(), "2 / 4");
});

test("Facebook review carousel recovers synchronization when wheel input interrupts smooth navigation", () => {
  const harness = createFacebookReviewCarouselHarness();
  harness.pageSize(390);
  harness.next();
  harness.scrollTo(40);
  harness.interruptProgrammaticScrollWithWheel();
  harness.scrollTo(200);
  assert.equal(harness.visualPosition(), "3 / 4");
  harness.settleScroll();
  assert.equal(harness.announcement(), "Showing review 3 of 4");
  assert.equal(harness.nextDisabled(), false);
});

test("uses an accessible three-group university marquee with silent duplicates", () => {
  const start = html.indexOf('class="surface-universities');
  const end = html.indexOf('</section>', start);
  const section = html.slice(start, end);
  const groups = [...section.matchAll(/<div class="university-logo-group"([^>]*)>([\s\S]*?)<\/div>/g)];

  assert.match(section, /class="university-ribbon-viewport university-ribbon-reveal"[^>]*tabindex="0"[^>]*role="region"[^>]*aria-label="Universities our students have gained admission to"/);
  assert.doesNotMatch(section, /class="university-marquee university-ribbon-reveal"/);
  assert.equal(groups.length, 3);
  assert.equal((groups[0][2].match(/class="university-logo(?:\s|")/g) ?? []).length, 10);
  assert.doesNotMatch(groups[0][1], /aria-hidden="true"/);
  for (const duplicate of groups.slice(1)) {
    assert.match(duplicate[1], /aria-hidden="true"/);
    assert.equal((duplicate[2].match(/alt="" aria-hidden="true"/g) ?? []).length, 10);
  }
});

test("reveals the university ribbon once with reduced-motion protection", () => {
  assert.match(html, /@media \(prefers-reduced-motion:\s*no-preference\)[\s\S]*\.university-ribbon-reveal\s*\{[\s\S]*transform:\s*translateY\(0\.75rem\);[\s\S]*transition:\s*transform 450ms/);
  assert.doesNotMatch(html, /\.university-ribbon-reveal\s*\{[^}]*opacity:\s*0/);
  assert.match(html, /\.university-ribbon-reveal\.is-visible\s*\{\s*transform:\s*translateY\(0\);\s*\}/);
  assert.match(html, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*\.university-ribbon-reveal\s*\{[\s\S]*transform:\s*none;[\s\S]*transition:\s*none/);
  assert.match(html, /document\.querySelectorAll\('\.scroll-reveal, \.university-ribbon-reveal'\)/);
  assert.match(html, /entry\.target\.classList\.add\('is-visible'\);[\s\S]*observer\.unobserve\(entry\.target\)/);
  assert.doesNotMatch(html, /universityRibbonObserver/);
});

test("defines the approved university marquee density and reduced-motion layout", () => {
  assert.match(html, /@keyframes university-marquee\s*\{[\s\S]*to\s*\{\s*transform:\s*translateX\(calc\(-100% \/ 3\)\)/);
  assert.match(html, /\.university-marquee\s*\{[\s\S]*animation:\s*university-marquee 40s linear infinite;[\s\S]*opacity:\s*0\.7/);
  assert.match(html, /\.dark \.university-marquee\s*\{\s*opacity:\s*0\.55/);
  assert.match(html, /\.university-logo-group\s*\{[\s\S]*gap:\s*3\.25rem/);
  assert.match(html, /\.university-logo\s*\{[\s\S]*height:\s*2rem;[\s\S]*max-width:\s*9\.5rem/);
  assert.match(html, /@media \(min-width:\s*768px\)[\s\S]*\.university-logo-group\s*\{[\s\S]*gap:\s*6rem[\s\S]*\.university-logo\s*\{[\s\S]*height:\s*2\.5rem;[\s\S]*max-width:\s*11rem/);
  assert.match(html, /@media \(hover:\s*hover\) and \(pointer:\s*fine\)[\s\S]*\.university-ribbon-viewport:hover \.university-marquee[\s\S]*animation-play-state:\s*paused[\s\S]*filter:\s*grayscale\(0\)/);
  assert.match(html, /\.university-ribbon-viewport:focus \.university-marquee\s*\{[\s\S]*animation-play-state:\s*paused/);
  assert.doesNotMatch(html, /\.university-ribbon-focus-surface:focus \.university-marquee/);
  assert.match(html, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*\.university-marquee\s*\{[\s\S]*animation:\s*none;[\s\S]*transform:\s*none[\s\S]*\.university-logo-group\[aria-hidden="true"\]\s*\{\s*display:\s*none/);
});

test("uses an inset focus-within ribbon treatment around the tabbable scroller", () => {
  assert.match(html, /class="university-ribbon-viewport[^\"]*"[^>]*tabindex="0"[^>]*role="region"/);
  assert.match(html, /\.university-ribbon-focus-surface:focus-within::after\s*\{[\s\S]*inset:\s*0;[\s\S]*box-shadow:\s*inset 0 0 0 3px rgb\(99 102 241 \/ 0\.65\);[\s\S]*pointer-events:\s*none/);
  assert.match(html, /\.university-ribbon-viewport\s*\{[\s\S]*overflow:\s*hidden[\s\S]*border-radius:\s*inherit/);
  assert.match(html, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*\.university-ribbon-viewport\s*\{\s*overflow-x:\s*auto/);
});

test("preserves masked reduced-motion endpoints with inline clearance", () => {
  assert.match(html, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*\.university-logo-group:first-child\s*\{\s*padding-left:\s*calc\(10vw \+ 0\.5rem\);\s*padding-right:\s*calc\(10vw \+ 0\.5rem\)/);
  assert.match(html, /style="mask-image: linear-gradient\(to right, transparent, black 10%, black 90%, transparent\); -webkit-mask-image: linear-gradient\(to right, transparent, black 10%, black 90%, transparent\);"/);
});

test("keeps every marquee group identical so one-third travel lands on the next group", () => {
  const start = html.indexOf('class="surface-universities');
  const end = html.indexOf('</section>', start);
  const section = html.slice(start, end);
  const groups = [...section.matchAll(/<div class="university-logo-group"([^>]*)>([\s\S]*?)<\/div>/g)];
  const sources = groups.map(([, , contents]) => [...contents.matchAll(/src="([^"]+)"/g)].map(([, source]) => source));
  const expectedSources = [
    "universities/harvard.svg", "universities/mit.svg", "universities/duke.svg", "universities/florida.svg", "universities/alabama.svg",
    "universities/northwestern.svg", "universities/notre-dame.svg", "universities/nyu.svg", "universities/ohio-state.svg", "universities/penn.svg",
  ];

  assert.deepEqual(sources, [expectedSources, expectedSources, expectedSources]);
  assert.match(html, /\.university-logo-group\s*\{[\s\S]*padding-right:\s*3\.25rem/);
  assert.match(html, /@keyframes university-marquee\s*\{[\s\S]*to\s*\{\s*transform:\s*translateX\(calc\(-100% \/ 3\)\)/);
});

function extractCssBlock(source, marker) {
  const markerIndex = source.indexOf(marker);
  assert.notEqual(markerIndex, -1, `Missing CSS marker: ${marker}`);

  const openingBrace = source.indexOf("{", markerIndex);
  assert.notEqual(openingBrace, -1, `Missing opening brace for: ${marker}`);

  let depth = 1;
  for (let index = openingBrace + 1; index < source.length; index += 1) {
    if (source[index] === "{") depth += 1;
    if (source[index] === "}") depth -= 1;
    if (depth === 0) return source.slice(openingBrace + 1, index);
  }

  assert.fail(`Missing closing brace for: ${marker}`);
}

const heroMotionStart = html.indexOf("// Bounded scroll growth (Hero Section)");
const heroMotionEnd = html.indexOf("// Results Count-Up", heroMotionStart);
const heroMotionSource = html.slice(heroMotionStart, heroMotionEnd);

function createHeroMotionHarness({
  reducedMotion = false,
  finePointer = true,
  innerWidth = 1440,
  scrollY = 0,
} = {}) {
  const mutations = [];
  const animationFrames = new Map();
  const windowListeners = new Map();
  const mediaQueries = new Map();
  let nextAnimationFrame = 1;

  function createStyle(elementName) {
    return new Proxy({}, {
      set(target, property, value) {
        mutations.push({ element: elementName, property: String(property), value });
        target[property] = value;
        return true;
      },
    });
  }

  function createEventTarget(extra = {}) {
    const listeners = new Map();
    return {
      ...extra,
      addEventListener(type, listener) {
        const current = listeners.get(type) ?? [];
        current.push(listener);
        listeners.set(type, current);
      },
      dispatch(type, event = {}) {
        for (const listener of listeners.get(type) ?? []) listener(event);
      },
    };
  }

  const elements = {
    "hero-section": createEventTarget({
      getBoundingClientRect: () => ({ left: 10, top: 20 }),
    }),
    "hero-spotlight": { style: createStyle("hero-spotlight") },
    "hero-copy": { style: createStyle("hero-copy") },
    "hero-copy-mobile": { style: createStyle("hero-copy-mobile") },
    "hero-card-container": { style: createStyle("hero-card-container") },
    "hero-card-container-mobile": { style: createStyle("hero-card-container-mobile") },
  };

  function getMediaQuery(query) {
    if (!mediaQueries.has(query)) {
      const initialMatches = query === "(prefers-reduced-motion: reduce)"
        ? reducedMotion
        : query === "(hover: hover) and (pointer: fine)"
          ? finePointer
          : false;
      const listeners = [];
      mediaQueries.set(query, {
        matches: initialMatches,
        addEventListener(type, listener) {
          if (type === "change") listeners.push(listener);
        },
        setMatches(matches) {
          this.matches = matches;
          for (const listener of listeners) listener({ matches });
        },
      });
    }
    return mediaQueries.get(query);
  }

  const window = {
    innerWidth,
    scrollY,
    matchMedia: getMediaQuery,
    addEventListener(type, listener) {
      const current = windowListeners.get(type) ?? [];
      current.push(listener);
      windowListeners.set(type, current);
    },
  };

  function requestAnimationFrame(callback) {
    const frame = nextAnimationFrame++;
    animationFrames.set(frame, callback);
    return frame;
  }

  window.requestAnimationFrame = requestAnimationFrame;
  runInNewContext(heroMotionSource, {
    document: { getElementById: id => elements[id] ?? null },
    requestAnimationFrame,
    window,
  });

  return {
    elements,
    flushAnimationFrames() {
      const callbacks = [...animationFrames.values()];
      animationFrames.clear();
      for (const callback of callbacks) callback();
    },
    dispatchScroll(nextScrollY) {
      window.scrollY = nextScrollY;
      for (const listener of windowListeners.get("scroll") ?? []) listener();
    },
    dispatchHeroMousemove(event) {
      elements["hero-section"].dispatch("mousemove", event);
    },
    setReducedMotion(matches) {
      getMediaQuery("(prefers-reduced-motion: reduce)").setMatches(matches);
    },
    setFinePointer(matches) {
      getMediaQuery("(hover: hover) and (pointer: fine)").setMatches(matches);
    },
    takeMutations() {
      return mutations.splice(0);
    },
  };
}

const expectedMentors = [
  {
    name: "Zoey",
    role: "AP Biology & Science Specialist",
    cardImage: "mentors/zoey-card.webp",
    cardSrcset: "mentors/zoey-card-400.webp 400w, mentors/zoey-card.webp 800w",
    profileImage: "mentors/zoey.png",
    cardObjectPosition: "center center",
    profileObjectPosition: "center 10%",
    bio: "Zoey is one of the most decorated AP Biology teachers in the country. She has a rare gift for making difficult biology concepts feel manageable—breaking them down step-by-step and adapting her instruction to how each individual student learns best. Parents choose her because she doesn't just teach content; she builds the confidence and analytical skills students need to earn top grades and score a 5. Her teacher mentorship has included coaching 39+ educators in mastery-based learning, and she was Teacher of the Year at U.S. Grant High School in 2020–21.",
    credentials: [
      { type: "award", title: "2025–26 National Virtual Teacher of the Year", detail: "", featured: true },
      { type: "education", title: "Master’s Degree, Johns Hopkins University", detail: "4.0 GPA", featured: false },
      { type: "experience", title: "AP Biology Teacher Since 2017", detail: "", featured: false },
      { type: "exam", title: "Scored a 5 on the AP Biology Exam", detail: "", featured: false },
    ],
  },
  {
    name: "Dr. Hossein Piri",
    role: "Quantitative Sciences, Math & AI Mentor",
    cardImage: "mentors/piri-card.webp",
    cardSrcset: "mentors/piri-card.webp 256w",
    profileImage: "mentors/Dr.piri.jpg",
    cardObjectPosition: "center center",
    profileObjectPosition: "center 10%",
    bio: "An award-winning educator at UBC and researcher at the intersection of operations research, machine learning, and quantitative modeling, Dr. Piri brings university-level clarity to ambitious students. Having earned UBC’s prestigious Killam Teaching Award and collaborated with researchers at Harvard Business School, he coaches students to break down complex math, calculus, statistics, and analytical problems from first principles rather than memorized steps.",
    credentials: [
      { type: "award", title: "Killam Teaching Award", detail: "University of British Columbia", featured: true },
      { type: "award", title: "40 Under 40", detail: "2026", featured: false },
      { type: "research", title: "Dean’s Research Scholar", detail: "University of Calgary", featured: false },
      { type: "research", title: "Collaborative Researcher", detail: "Harvard Business School", featured: false },
    ],
  },
  {
    name: "Dr. Sherri Sadr",
    role: "Doctor of Dental Medicine, UBC",
    cardImage: "mentors/sherri-card.webp",
    cardSrcset: "mentors/sherri-card-400.webp 400w, mentors/sherri-card.webp 800w",
    profileImage: "mentors/sherri.png",
    cardObjectPosition: "center center",
    profileObjectPosition: "center 10%",
    bio: "Dr. Sadr is a Doctor of Dental Medicine graduate from UBC with a deep foundation in chemistry, biology, and clinical research. Drawing on years of mentoring undergraduates through UBC's Research Experience (REX) program, she helps high school and university students replace overwhelm with clear structure, disciplined study habits, and confident exam execution.",
    credentials: [
      { type: "education", title: "Doctor of Dental Medicine", detail: "UBC Faculty of Dentistry", featured: true },
      { type: "mentorship", title: "Research Experience (REX) Mentor", detail: "University of British Columbia", featured: false },
      { type: "mentorship", title: "VICE Mentor", detail: "AMS of UBC", featured: false },
      { type: "experience", title: "Healthcare Service", detail: "Vancouver Coastal Health", featured: false },
    ],
  },
];

const expectedVisibleMentorContent = [
  {
    summary: "Zoey makes complex biology concepts manageable through step-by-step, adaptive instruction that builds lasting confidence and AP 5 mastery.",
    credentials: [
      "2025–26 National Virtual Teacher of the Year",
      "Master’s, Johns Hopkins University — 4.0 GPA",
    ],
  },
  {
    summary: "An award-winning UBC instructor and quantitative researcher, Dr. Piri trains students to break down challenging math, statistics, and analytical problems from first principles.",
    credentials: ["Killam Teaching Award — UBC", "40 Under 40 (2026)"],
  },
  {
    summary: "Combining rigorous clinical science training with years of UBC research mentorship, Dr. Sadr coaches students to master chemistry, biology, and high-stakes exam strategy.",
    credentials: ["Doctor of Dental Medicine — UBC", "Research Experience (REX) Mentor — UBC"],
  },
];

function extractMentorData() {
  const source = html.match(/const MENTORS_DATA = (\[[\s\S]*?\n\s*\]);/)?.[1];
  assert.ok(source, "MENTORS_DATA declaration is missing");
  return JSON.parse(JSON.stringify(runInNewContext(`(${source})`)));
}

test("defines the premium light-mode surface tokens", () => {
  for (const token of [
    "--surface-paper:",
    "--surface-mist:",
    "--surface-indigo:",
    "--surface-warm:",
    "--surface-track:",
  ]) {
    assert.ok(html.includes(token), `missing ${token}`);
  }
});

test("light section canvases have a visible luminance step down from white", () => {
  const maximumLightness = {
    "--surface-mist": 94,
    "--surface-indigo": 94,
    "--surface-warm": 94,
    "--surface-track": 92,
  };

  for (const [token, maximum] of Object.entries(maximumLightness)) {
    const match = html.match(new RegExp(`${token}:\\s*[\\d.]+\\s+[\\d.]+%\\s+([\\d.]+)%`));
    assert.ok(match, `missing parseable ${token} HSL value`);
    assert.ok(
      Number(match[1]) <= maximum,
      `${token} is too close to white to separate adjacent sections`,
    );
  }
});

test("scopes custom section surfaces to light mode", () => {
  for (const surface of [
    "surface-hero",
    "surface-results",
    "surface-universities",
    "surface-methodology",
    "surface-programs",
    "surface-mentors",
    "surface-track-record",
  ]) {
    assert.ok(
      html.includes(`html:not(.dark) .${surface}`),
      `${surface} is not explicitly light-mode scoped`,
    );
  }
});

test("keeps the mobile hero atmosphere continuous without changing adjacent surfaces", () => {
  const mobile = extractCssBlock(html, "@media (max-width: 767px)");

  assert.match(
    mobile,
    /html:not\(\.dark\) \.surface-hero\s*\{[^}]*background-size:\s*125vw 48rem,\s*120vw 42rem,\s*auto;[^}]*background-position:\s*50% -6rem,\s*50% 20rem,\s*0 0;[^}]*background-repeat:\s*no-repeat;/
  );
  assert.match(
    mobile,
    /html:not\(\.dark\) \.surface-methodology,\s*html:not\(\.dark\) \.surface-mentors\s*\{[^}]*background-size:\s*38rem 38rem,\s*auto;/
  );
  assert.doesNotMatch(
    mobile,
    /html:not\(\.dark\) \.surface-hero,\s*html:not\(\.dark\) \.surface-methodology/
  );
});

test("provides a full-bleed canvas for constrained sections", () => {
  assert.match(html, /\.surface-full-bleed\s*\{/);
  assert.match(html, /\.surface-full-bleed::before\s*\{/);
  assert.match(html, /inset:\s*0 calc\(50% - 50vw\)/);
  assert.match(html, /pointer-events:\s*none/);
});

const sectionMappings = [
  ["Cinematic Hero Section", "surface-hero"],
  ["By The Numbers (Success Rate)", "surface-results"],
  ["University Ribbon", "surface-universities"],
  ["Methodology", "surface-methodology"],
  ["Elite Programs", "surface-programs surface-full-bleed"],
  ["Meet The Mentors", "surface-mentors"],
  ["Verified Impact & Video Testimonials", "surface-track-record surface-full-bleed"],
];

test("maps every light section to the approved editorial sequence", () => {
  for (const [comment, classes] of sectionMappings) {
    const start = html.indexOf(comment);
    assert.notEqual(start, -1, `missing section comment: ${comment}`);
    const openingSection = html.slice(start, start + 320);
    for (const className of classes.split(" ")) {
      assert.ok(
        openingSection.includes(className),
        `${comment} is missing ${className}`,
      );
    }
  }
});

test("keeps the cinematic and closing sections dark", () => {
  for (const comment of ["Results & Quotes Ticker", "Final CTA"]) {
    const start = html.indexOf(comment);
    assert.notEqual(start, -1, `missing dark anchor: ${comment}`);
    const openingSection = html.slice(start, start + 320);
    assert.match(openingSection, /bg-(?:slate|zinc)-950/);
  }
});

test("uses one semantic testimonial group with silent loop duplicates", () => {
  const tickerStart = html.indexOf("Results & Quotes Ticker");
  const tickerEnd = html.indexOf("Verified Impact & Video Testimonials", tickerStart);
  const ticker = html.slice(tickerStart, tickerEnd);
  const extractDivsByClass = (source, className) => {
    const openingPattern = new RegExp(`<div\\b[^>]*class="[^"]*\\b${className}\\b[^"]*"[^>]*>`, "g");
    return [...source.matchAll(openingPattern)].map(openingMatch => {
      const divPattern = /<\/?div\b[^>]*>/g;
      let depth = 0;
      for (const divMatch of source.slice(openingMatch.index).matchAll(divPattern)) {
        depth += divMatch[0].startsWith("</") ? -1 : 1;
        if (depth === 0) {
          return source.slice(openingMatch.index, openingMatch.index + divMatch.index + divMatch[0].length);
        }
      }
      assert.fail(`unterminated ${className} element`);
    });
  };
  const normalizeCardMarkup = card => card
    .replace(/\srole="listitem"/, "")
    .replace(/\s+/g, " ")
    .replace(/> </g, "><")
    .trim();
  const readCardContent = card => {
    const values = [...card.matchAll(/<span(?:\s[^>]*)?>([^<]+)<\/span>/g)].map(([, value]) => value.trim());
    assert.equal(values.length, 5, "testimonial cards must expose name, assessment, before, after, and quote values");
    const [name, assessment, before, after, quote] = values;
    return { name, assessment, before, after, quote };
  };
  const canonicalTestimonials = [
    { name: "Duncan", assessment: "SAT", before: "1280", after: "1500", quote: '"Got into my dream school because of the bootcamp."' },
    { name: "Nabeel", assessment: "AP PHYS", before: "C", after: "A &bull; 5", quote: '"Went from a C to an A in five weeks—and scored a 5."' },
    { name: "Kaitlyn", assessment: "SAT", before: "1400", after: "1510", quote: '"Finally broke the 1500 barrier!"' },
    { name: "Sakina", assessment: "SAT", before: "1370", after: "1540", quote: '"My confidence went through the roof."' },
    { name: "David", assessment: "AP BIO", before: "3", after: "5", quote: '"The practice course made studying actually fun."' },
    { name: "Emma", assessment: "SAT", before: "1350", after: "1560", quote: '"Best investment my parents made for college."' },
  ];

  assert.match(ticker, /class="[^"]*testimonial-marquee-section/);
  assert.match(ticker, /class="[^"]*testimonial-marquee-viewport[^"]*"[^>]*tabindex="0"/);
  assert.equal((ticker.match(/testimonial-marquee-group/g) ?? []).length, 4);
  assert.equal((ticker.match(/testimonial-marquee-card/g) ?? []).length, 24);
  assert.equal((ticker.match(/aria-label="Student outcomes"/g) ?? []).length, 1);
  assert.equal((ticker.match(/aria-hidden="true"/g) ?? []).length, 3);
  assert.equal((ticker.match(/role="list"/g) ?? []).length, 1);
  assert.equal((ticker.match(/role="listitem"/g) ?? []).length, 6);

  const groups = extractDivsByClass(ticker, "testimonial-marquee-group");
  const cardsByGroup = groups.map(group => extractDivsByClass(group, "testimonial-marquee-card"));
  assert.match(groups[0].slice(0, groups[0].indexOf(">") + 1), /role="list"/);
  assert.doesNotMatch(groups[0].slice(0, groups[0].indexOf(">") + 1), /aria-hidden/);
  for (const [groupIndex, cards] of cardsByGroup.entries()) {
    assert.equal(cards.length, 6, `testimonial group ${groupIndex + 1} must contain six cards`);
    if (groupIndex === 0) {
      cards.forEach(card => assert.match(card.slice(0, card.indexOf(">") + 1), /role="listitem"/));
    } else {
      const groupOpening = groups[groupIndex].slice(0, groups[groupIndex].indexOf(">") + 1);
      assert.match(groupOpening, /aria-hidden="true"/);
      assert.doesNotMatch(groupOpening, /role="list"/);
      cards.forEach(card => assert.doesNotMatch(card.slice(0, card.indexOf(">") + 1), /role="listitem"/));
    }
    assert.deepEqual(
      cards.map(readCardContent),
      canonicalTestimonials,
      `testimonial group ${groupIndex + 1} changed canonical order or content`,
    );
  }

  const canonicalMarkup = cardsByGroup[0].map(normalizeCardMarkup);
  for (const [groupIndex, cards] of cardsByGroup.entries()) {
    assert.deepEqual(
      cards.map(normalizeCardMarkup),
      canonicalMarkup,
      `testimonial group ${groupIndex + 1} differs from the semantic group`,
    );
  }
});

test("keeps testimonial motion readable and reduced-motion safe", () => {
  assert.match(html, /@keyframes testimonial-marquee[\s\S]*translate3d\(-25%,\s*0,\s*0\)/);
  assert.match(html, /\.testimonial-marquee-track\s*\{[\s\S]*--testimonial-duration:\s*80s[\s\S]*animation:\s*testimonial-marquee var\(--testimonial-duration\) linear infinite/);
  assert.match(html, /\.testimonial-marquee-track\s*\{[\s\S]*flex-shrink:\s*0/);
  assert.match(html, /\.testimonial-marquee-viewport\s*\{[\s\S]*-webkit-mask-image:\s*linear-gradient\(to right,\s*transparent 0,\s*#000 4%,\s*#000 96%,\s*transparent 100%\)[\s\S]*mask-image:\s*linear-gradient\(to right,\s*transparent 0,\s*#000 4%,\s*#000 96%,\s*transparent 100%\)/);
  assert.match(html, /\.testimonial-marquee-group\s*\{[\s\S]*gap:\s*48px\s*!important[\s\S]*padding-right:\s*48px/);
  assert.match(html, /\.testimonial-marquee-card\s*\{[\s\S]*height:\s*66px/);
  assert.match(html, /testimonial-marquee-viewport:(?:hover|active)[\s\S]*animation-play-state:\s*paused/);
  assert.match(html, /testimonial-marquee-viewport:focus-within[\s\S]*animation-play-state:\s*paused/);
  assert.match(html, /@media \(max-width:\s*767px\)[\s\S]*--testimonial-duration:\s*96s[\s\S]*gap:\s*24px\s*!important[\s\S]*width:\s*280px[\s\S]*height:\s*156px/);
  assert.match(html, /@media \(max-width:\s*767px\)[\s\S]*-webkit-mask-image:\s*linear-gradient\(to right,\s*transparent 0,\s*#000 16px,\s*#000 calc\(100% - 16px\),\s*transparent 100%\)[\s\S]*mask-image:\s*linear-gradient\(to right,\s*transparent 0,\s*#000 16px,\s*#000 calc\(100% - 16px\),\s*transparent 100%\)/);
  assert.match(html, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*\.testimonial-marquee-viewport\s*\{[\s\S]*overflow-x:\s*auto[\s\S]*-webkit-mask-image:\s*none[\s\S]*mask-image:\s*none/);
  assert.match(html, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*\.testimonial-marquee-track\s*\{[\s\S]*animation:\s*none[\s\S]*transform:\s*none[\s\S]*will-change:\s*auto/);
  assert.match(html, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*\.testimonial-marquee-group\[aria-hidden="true"\]\s*\{\s*display:\s*none/);
});

test("uses a direct accessible YouTube embed in the Track Record player", () => {
  const start = html.indexOf("Verified Impact & Video Testimonials");
  const end = html.indexOf("MENTORS_AND_RESULTS_INSERTED", start);
  const section = html.slice(start, end);
  assert.match(section, /<iframe[^>]*id="main-video-iframe"/);
  assert.match(section, /src="https:\/\/www\.youtube\.com\/embed\/OXvoto-nhnY\?rel=0"/);
  assert.match(section, /title="Testimonial from Shivam Maji"/);
  assert.doesNotMatch(section, /id="testimonial-play"|testimonial-poster|testimonial-play-icon/);
  assert.doesNotMatch(section, /[?&]autoplay=1/);
  assert.equal((section.match(/aria-pressed="(?:true|false)"/g) ?? []).length, 9);
  assert.match(section, /href="results\.html"[\s\S]*View All Results/);
  assert.match(section, /onclick="openConsultationModal\(\)"[\s\S]*Book a Consultation/);
});

test("shows the Track Record position in the compact mobile controls", () => {
  const start = html.indexOf("Verified Impact & Video Testimonials");
  const end = html.indexOf("MENTORS_AND_RESULTS_INSERTED", start);
  const section = html.slice(start, end);
  assert.match(section, /id="testimonial-position"[^>]*class="testimonial-story-counter[^"]*"[^>]*aria-live="polite"[^>]*>\s*1\s*\/\s*9\s*</);
  assert.doesNotMatch(section, /id="testimonial-position"[^>]*\bsr-only\b/);
});

const trackRecordScriptStart = html.indexOf("const VIDEOS_DATA");
const trackRecordScriptEnd = html.indexOf("</script>", trackRecordScriptStart);
const trackRecordScriptSource = html.slice(trackRecordScriptStart, trackRecordScriptEnd);

function createTrackRecordHarness({ reducedMotion = true, innerWidth = 390 } = {}) {
  const createElement = tagName => ({
    tagName: tagName.toUpperCase(),
    attributes: new Map(),
    children: [],
    className: "",
    style: {},
    append(...children) { this.children.push(...children); },
    setAttribute(name, value) { this.attributes.set(name, String(value)); },
    getAttribute(name) { return this.attributes.get(name) ?? null; },
  });
  const eventTarget = () => {
    const listeners = new Map();
    return {
      addEventListener(type, listener, options) {
        listeners.set(type, [...(listeners.get(type) ?? []), { listener, options }]);
      },
      dispatch(type, event) {
        for (const { listener } of listeners.get(type) ?? []) listener(event);
      },
      optionsFor(type) {
        return (listeners.get(type) ?? []).map(({ options }) => options);
      },
    };
  };
  const textElement = () => ({ innerText: "", textContent: "", style: {} });
  const initialIframe = createElement("iframe");
  initialIframe.id = "main-video-iframe";
  initialIframe.src = "https://www.youtube.com/embed/OXvoto-nhnY?rel=0";
  initialIframe.title = "Testimonial from Shivam Maji";
  const media = {
    ...textElement(),
    children: [initialIframe],
    replaceChildren(...children) { this.children = children; },
  };
  const storySurface = {
    ...eventTarget(),
    classList: {
      names: new Set(),
      add(...names) { names.forEach(name => this.names.add(name)); },
      remove(...names) { names.forEach(name => this.names.delete(name)); },
      contains(name) { return this.names.has(name); },
    },
  };
  const thumbnails = Array.from({ length: 9 }, () => {
    const icon = { className: "" };
    const student = { className: "" };
    return {
      className: "",
      attributes: new Map(),
      setAttribute(name, value) { this.attributes.set(name, String(value)); },
      getAttribute(name) { return this.attributes.get(name) ?? null; },
      querySelector(selector) {
        return selector === ".video-thumbnail-icon" ? icon : student;
      },
    };
  });
  const elements = {
    "testimonial-media": media,
    "testimonial-story-surface": storySurface,
    "testimonial-story-content": textElement(),
    "testimonial-position": textElement(),
    "main-video-student": textElement(),
    "main-video-school": textElement(),
    "main-video-quote": textElement(),
  };
  let nextTimer = 1;
  const timers = new Map();
  const context = {
    document: {
      createElement,
      getElementById: id => elements[id] ?? null,
      querySelectorAll: selector => selector === ".video-thumbnail-item" ? thumbnails : [],
    },
    window: {
      innerWidth,
      matchMedia: () => ({ matches: reducedMotion }),
    },
    setTimeout: callback => {
      const timer = nextTimer++;
      timers.set(timer, callback);
      return timer;
    },
    clearTimeout: timer => timers.delete(timer),
  };
  context.globalThis = context;
  runInNewContext(`${trackRecordScriptSource}\nglobalThis.__trackRecordApi = { setActiveVideo, nextVideo, prevVideo };`, context);

  return {
    api: context.__trackRecordApi,
    text: id => elements[id].innerText || elements[id].textContent,
    pressed: index => thumbnails[index].getAttribute("aria-pressed"),
    iframeCount: () => media.children.filter(child => child.tagName === "IFRAME").length,
    iframeTitle: () => media.children[0]?.title,
    iframeSrc: () => media.children[0]?.src,
    isChanging: () => storySurface.classList.contains("is-changing"),
    flushTimers() {
      const pending = [...timers.values()];
      timers.clear();
      for (const callback of pending) callback();
    },
    setWidth(width) { context.window.innerWidth = width; },
    listenerOptions: type => storySurface.optionsFor(type),
    swipe({ startX, startY, endX, endY, startsInIframe = false }) {
      const target = { closest: selector => startsInIframe && selector === "iframe" ? {} : null };
      storySurface.dispatch("touchstart", { changedTouches: [{ clientX: startX, clientY: startY }], target });
      storySurface.dispatch("touchend", { changedTouches: [{ clientX: endX, clientY: endY }], target });
    },
  };
}

test("coordinates direct Track Record embeds with selection, wrapping, and swipe", () => {
  const harness = createTrackRecordHarness();
  assert.equal(harness.iframeCount(), 1);
  assert.equal(harness.iframeTitle(), "Testimonial from Shivam Maji");
  assert.match(harness.iframeSrc(), /OXvoto-nhnY\?rel=0$/);
  assert.doesNotMatch(harness.iframeSrc(), /autoplay=1/);

  harness.api.nextVideo();
  assert.equal(harness.text("main-video-student"), "Edrik");
  assert.equal(harness.text("main-video-school"), "Scored a 5 on AP Exam");
  assert.match(harness.text("main-video-quote"), /practice questions were the best/);
  assert.equal(harness.text("testimonial-position"), "2 / 9");
  assert.equal(harness.pressed(1), "true");
  assert.equal(harness.iframeCount(), 1);
  assert.equal(harness.iframeTitle(), "Testimonial from Edrik");
  assert.match(harness.iframeSrc(), /cEfGnov3ykU\?rel=0$/);
  harness.api.setActiveVideo(8, { immediate: true });
  harness.api.nextVideo();
  assert.equal(harness.text("main-video-student"), "Shivam Maji");
  harness.swipe({ startX: 300, startY: 100, endX: 220, endY: 110 });
  assert.equal(harness.text("main-video-student"), "Edrik");
  harness.swipe({ startX: 220, startY: 100, endX: 215, endY: 180 });
  assert.equal(harness.text("main-video-student"), "Edrik");
  harness.api.setActiveVideo(0, { immediate: true });
  assert.equal(harness.iframeCount(), 1);
  assert.equal(harness.iframeTitle(), "Testimonial from Shivam Maji");
  assert.match(harness.iframeSrc(), /OXvoto-nhnY\?rel=0$/);
});

test("preserves every Track Record action during normal-motion fades and protects swipe boundaries", () => {
  const harness = createTrackRecordHarness({ reducedMotion: false });
  assert.equal(harness.listenerOptions("touchstart")[0]?.passive, true);
  assert.equal(harness.listenerOptions("touchend")[0]?.passive, true);

  harness.api.nextVideo();
  harness.api.nextVideo();
  assert.equal(harness.isChanging(), true);
  harness.flushTimers();
  assert.equal(harness.isChanging(), false);
  assert.equal(harness.text("main-video-student"), "Sawar and Sanj");

  harness.api.prevVideo();
  harness.api.prevVideo();
  harness.flushTimers();
  assert.equal(harness.text("main-video-student"), "Shivam Maji");

  harness.setWidth(1023);
  harness.swipe({ startX: 300, startY: 100, endX: 220, endY: 110 });
  harness.swipe({ startX: 300, startY: 100, endX: 220, endY: 110 });
  harness.flushTimers();
  assert.equal(harness.text("main-video-student"), "Sawar and Sanj");

  harness.api.setActiveVideo(0, { immediate: true });
  harness.setWidth(1024);
  harness.swipe({ startX: 300, startY: 100, endX: 220, endY: 110 });
  harness.flushTimers();
  assert.equal(harness.text("main-video-student"), "Shivam Maji");

  harness.setWidth(390);
  harness.swipe({ startX: 300, startY: 100, endX: 220, endY: 110, startsInIframe: true });
  harness.flushTimers();
  assert.equal(harness.text("main-video-student"), "Shivam Maji");
});

test("coordinates Track Record media and copy fades with reduced-motion protection", () => {
  const cssStart = html.indexOf("/* Track Record story player */");
  assert.notEqual(cssStart, -1, "Track Record CSS marker is missing");
  const trackRecordCss = html.slice(cssStart, html.indexOf("</style>", cssStart));
  const fadingElements = extractCssBlock(trackRecordCss, ".testimonial-media,\n    .testimonial-story-content");
  const changingElements = extractCssBlock(trackRecordCss, ".testimonial-story-surface.is-changing .testimonial-media,\n    .testimonial-story-surface.is-changing .testimonial-story-content");
  const reducedMotion = extractCssBlock(trackRecordCss, "@media (prefers-reduced-motion: reduce)");

  assert.match(extractCssBlock(trackRecordCss, ".testimonial-story-surface"), /touch-action:\s*pan-y/);
  assert.match(fadingElements, /opacity:\s*1/);
  assert.match(fadingElements, /transition:\s*opacity 220ms/);
  assert.match(changingElements, /opacity:\s*0/);
  assert.match(extractCssBlock(reducedMotion, ".testimonial-media,\n      .testimonial-story-content"), /transition:\s*none/);
  assert.doesNotMatch(trackRecordCss, /testimonial-poster-shade|testimonial-play-icon/);
});

test("tightens only Track Record mobile story gaps", () => {
  const cssStart = html.indexOf("/* Track Record story player */");
  assert.notEqual(cssStart, -1, "Track Record CSS marker is missing");
  const trackRecordCss = html.slice(cssStart, html.indexOf("</style>", cssStart));
  const mobile = extractCssBlock(trackRecordCss, "@media (max-width: 767px)");

  assert.match(extractCssBlock(mobile, ".testimonial-story-media-frame"), /margin-bottom:\s*1\.5rem/);
  assert.match(extractCssBlock(mobile, ".testimonial-story-label"), /margin-bottom:\s*0\.75rem/);
  assert.match(extractCssBlock(mobile, ".testimonial-story-school"), /margin-bottom:\s*1rem/);
  assert.match(extractCssBlock(mobile, ".testimonial-story-navigation"), /margin-top:\s*1\.5rem/);
  assert.match(extractCssBlock(mobile, "#main-video-quote"), /font-size:\s*1rem;\s*line-height:\s*1\.65/);
});

test("keeps square grid textures out of methodology and the closing CTA", () => {
  const methodologyStart = html.indexOf("<!-- ----------------- Methodology");
  const mentorsStart = html.indexOf("<!-- ----------------- Meet The Mentors", methodologyStart);
  const methodology = html.slice(methodologyStart, mentorsStart);
  assert.doesNotMatch(methodology, /background-image:\s*linear-gradient/);

  const finalCtaStart = html.indexOf("Final CTA");
  const footerStart = html.indexOf("Footer", finalCtaStart);
  const finalCta = html.slice(finalCtaStart, footerStart);
  assert.doesNotMatch(finalCta, /background-image:\s*linear-gradient/);
});

test("defines the Balanced Premium responsive spacing utilities", () => {
  const style = html.slice(html.indexOf("<!-- Custom CSS classes -->"), html.indexOf("</style>", html.indexOf("<!-- Custom CSS classes -->")));

  for (const rule of [
    /\.section-space-major\s*\{[^}]*padding-block:\s*4rem;/s,
    /\.section-space-dense\s*\{[^}]*padding-block:\s*3\.5rem;/s,
    /\.section-space-band\s*\{[^}]*padding-block:\s*2\.5rem;/s,
    /\.section-intro-gap\s*\{[^}]*margin-bottom:\s*2rem;/s,
    /@media\s*\(min-width:\s*768px\)[\s\S]*?\.section-space-major\s*\{[^}]*padding-block:\s*5\.5rem;/,
    /@media\s*\(min-width:\s*1024px\)[\s\S]*?\.section-space-major\s*\{[^}]*padding-block:\s*8rem;/,
  ]) {
    assert.match(style, rule);
  }
});

test("maps sections to the Balanced Premium rhythm", () => {
  for (const surface of ["surface-methodology", "surface-programs", "surface-mentors", "surface-track-record"]) {
    assert.match(html, new RegExp(`<section[^>]*${surface}[^>]*section-space-major`));
  }
  assert.match(html, /<section[^>]*surface-results[^>]*section-space-dense/);
  assert.match(html, /<section[^>]*surface-universities[^>]*section-space-band/);
  assert.match(html, /<section[^>]*section-space-band[^>]*>[\s\S]*?Scrolling Track/);
  assert.match(html, /<section[^>]*id="closing-cta"[^>]*section-space-major[^>]*>/);
  assert.match(html.match(/<footer[^>]*>/)?.[0] ?? "", /section-space-dense/);

  const body = html.slice(html.indexOf("</style>"));
  assert.equal((body.match(/section-intro-gap/g) ?? []).length, 4);
  assert.match(html, /class="lg:hidden"/);
  assert.doesNotMatch(html, /program-selector-clearance/);
  assert.doesNotMatch(html, /class="lg:hidden pb-24"/);
});

test("keeps the page from becoming a non-scrolling overflow ancestor of the sticky program stage", () => {
  const body = html.match(/<body[^>]*>/)?.[0] ?? "";

  assert.match(body, /overflow-x-clip/);
  assert.doesNotMatch(body, /overflow-x-hidden/);
});

test("uses a compact accessible Elite Programs mobile selector", () => {
  const programsStart = html.indexOf("<!-- ----------------- Elite Programs");
  const mentorsStart = html.indexOf("<!-- ----------------- Methodology", programsStart);
  const programs = html.slice(programsStart, mentorsStart);

  assert.match(programs, /role="tablist"[^>]*aria-label="Choose a program"/);
  assert.equal((programs.match(/class="program-mobile-tab\b/g) ?? []).length, 4);
  assert.equal((programs.match(/role="tab"/g) ?? []).length, 4);
  assert.equal((programs.match(/aria-controls="program-mobile-panel"/g) ?? []).length, 4);
  assert.match(programs, /id="program-mobile-panel"[^>]*role="tabpanel"/);
  assert.doesNotMatch(programs, /Abstract geometric grid background/);
  assert.doesNotMatch(programs, /bg-\[size:24px_24px\]/);
});

test("uses the approved four Elite Programs categories across mobile and desktop", () => {
  const programsStart = html.indexOf("<!-- ----------------- Elite Programs");
  const mentorsStart = html.indexOf("<!-- ----------------- Methodology", programsStart);
  const programs = html.slice(programsStart, mentorsStart);
  const approvedTitles = ["AP Prep", "SAT Prep", "Competition Prep", "Course Tutoring"];

  assert.equal((programs.match(/class="program-mobile-tab\b/g) ?? []).length, 4);
  assert.equal((programs.match(/class="program-list-item\b/g) ?? []).length, 4);
  assert.equal((programs.match(/role="tab"/g) ?? []).length, 4);
  assert.equal((programs.match(/aria-controls="program-mobile-panel"/g) ?? []).length, 4);

  for (const title of approvedTitles) {
    assert.ok(programs.includes(`>${title}<`), `missing selector title ${title}`);
  }

  assert.match(programs, /id="mobile-program-coverage"/);
  assert.match(programs, /id="stage-coverage"/);
  assert.match(programs, /id="mobile-program-formats"/);
  assert.match(programs, /id="stage-formats"/);
  assert.doesNotMatch(programs, /class="program-acc-item\b/);
  assert.doesNotMatch(programs, />AP STEM<|>SAT Math<|>Mastery Engines<|>1-on-1 AP<|>Olympiad</);
});

test("drives Elite Programs from one guarded four-category data model", () => {
  const programsStart = html.indexOf("<!-- ----------------- Elite Programs");
  const mentorsStart = html.indexOf("<!-- ----------------- Methodology", programsStart);
  const programs = html.slice(programsStart, mentorsStart);

  const dataSource = programs.match(/const PROGRAMS_DATA = (\[[\s\S]*?\n\s*\]);/)?.[1];
  assert.ok(dataSource, "PROGRAMS_DATA declaration is missing");
  assert.deepEqual(JSON.parse(dataSource), [
    { title: "AP Prep", coverage: "22 AP courses — Sciences, Math, CS, Econ, English & History", formats: ["1-on-1 Mentorship", "Live Group Cohort", "On-Demand Practice Course"], desc: "Unit-by-unit practice courses, live exam cohorts, and private 1-on-1 mentorship engineered to turn tough AP classes into 5s.", iconColor: "text-emerald-600 dark:text-emerald-400", glowColor: "rgba(16, 185, 129, 0.12)", cta: "Explore AP Prep", href: "programs/ap-prep/", proof: "22 High-Demand AP Courses" },
    { title: "SAT Prep", coverage: "Full Digital SAT — Reading & Writing + Math", formats: ["1-on-1 Mentorship", "Live Group Cohort", "On-Demand Practice Course"], desc: "Diagnostic-driven strategy, high-yield verbal and math drills, and full-length practice courses to break 1500+.", iconColor: "text-blue-600 dark:text-blue-400", glowColor: "rgba(59, 130, 246, 0.12)", cta: "Explore SAT Prep", href: "programs/sat-prep/", proof: "Reading & Writing + Math" },
    { title: "Competition Prep", coverage: "AMC 8/10/12, AIME, USAMO, F=ma & Olympiads", formats: ["1-on-1 Mentorship", "Live Group Cohort", "On-Demand Practice Course"], desc: "Proof-level problem sets, live Olympiad cohorts, and 1-on-1 coaching that teach students to crack unfamiliar competition questions.", iconColor: "text-rose-600 dark:text-rose-400", glowColor: "rgba(244, 63, 94, 0.12)", cta: "Explore Competition Prep", href: "programs/competition-prep/", proof: "Olympiad & AMC Training" },
    { title: "Course Tutoring", coverage: "High-school Honors/AP & university STEM courses", formats: ["1-on-1 Mentorship"], desc: "Private 1-on-1 mentorship matched to your exact school or university syllabus—turning Cs and Bs into confident As.", iconColor: "text-violet-600 dark:text-violet-400", glowColor: "rgba(139, 92, 246, 0.12)", cta: "Find Your Tutor", href: "programs/course-tutoring/", proof: "High School & University" },
  ]);
  assert.match(programs, /if \(!Number\.isInteger\(idx\) \|\| idx < 0 \|\| idx >= PROGRAMS_DATA\.length\) return;/);
  assert.match(programs, /mobile-program-coverage['"]\)\.innerText = activeData\.coverage/);
  assert.match(programs, /stage-coverage['"]\)\.innerText = prog\.coverage/);
  assert.doesNotMatch(programs, /querySelectorAll\(['"]\.program-acc-item/);
  assert.doesNotMatch(programs, /SAT Math now, broader SAT later/);

});

test("renders desktop Elite Program choices as named pressed buttons", () => {
  const programsStart = html.indexOf("<!-- ----------------- Elite Programs");
  const mentorsStart = html.indexOf("<!-- ----------------- Methodology", programsStart);
  const programs = html.slice(programsStart, mentorsStart);
  const desktopSelector = programs.match(/<div class="hidden lg:grid[\s\S]*?<div class="lg:col-span-7/)?.[0] ?? "";
  const approvedTitles = ["AP Prep", "SAT Prep", "Competition Prep", "Course Tutoring"];

  assert.match(desktopSelector, /id="programs-list"[^>]*role="group"[^>]*aria-label="Choose a program"/);
  assert.equal((desktopSelector.match(/<button\b[^>]*class="program-list-item\b/g) ?? []).length, 4);
  assert.doesNotMatch(desktopSelector, /<div\b[^>]*class="program-list-item\b/);

  for (const [index, title] of approvedTitles.entries()) {
    const control = desktopSelector.match(new RegExp(`<button[^>]*class="program-list-item[^>]*data-index="${index}"[^>]*>[\\s\\S]*?<h3[^>]*>${title}</h3>`))?.[0] ?? "";
    assert.match(control, /type="button"/);
    assert.match(control, new RegExp(`aria-label="Select ${title}"`));
    assert.match(control, /aria-pressed="(?:true|false)"/);
    assert.match(control, /tabindex="(?:0|-1)"/);
    assert.match(control, new RegExp(`onkeydown="handleProgramListKeydown\\(event, ${index}, this\\)"`));
  }

  assert.match(programs, /item\.setAttribute\('aria-pressed', String\(isActive\)\);/);
  assert.match(programs, /item\.tabIndex = isActive \? 0 : -1;/);
});

test("moves desktop Elite Program selection and focus with arrow keys", () => {
  const handlerSource = html.match(/function handleProgramListKeydown\(event, idx, source\) \{[\s\S]*?\n      \}/)?.[0];
  assert.ok(handlerSource, "desktop keyboard handler is missing");

  const focused = [];
  const selected = [];
  const controls = Array.from({ length: 4 }, (_, index) => ({
    focus() { focused.push(index); },
  }));
  const handler = new Function("document", "setActiveProgram", "PROGRAMS_DATA", `${handlerSource}; return handleProgramListKeydown;`)(
    { querySelectorAll(selector) { return selector === ".program-list-item" ? controls : []; } },
    (index, source) => selected.push([index, source]),
    Array.from({ length: 4 }),
  );

  const rightEvent = { key: "ArrowRight", prevented: false, preventDefault() { this.prevented = true; } };
  handler(rightEvent, 3, controls[3]);
  assert.equal(rightEvent.prevented, true);
  assert.deepEqual(focused, [0]);
  assert.deepEqual(selected, [[0, controls[0]]]);

  const endEvent = { key: "End", prevented: false, preventDefault() { this.prevented = true; } };
  handler(endEvent, 1, controls[1]);
  assert.equal(endEvent.prevented, true);
  assert.deepEqual(focused, [0, 3]);
  assert.deepEqual(selected, [[0, controls[0]], [3, controls[3]]]);
});

test("pauses desktop Elite Program auto-advance while selector focus is retained", () => {
  const programsStart = html.indexOf("<!-- ----------------- Elite Programs");
  const mentorsStart = html.indexOf("<!-- ----------------- Methodology", programsStart);
  const programs = html.slice(programsStart, mentorsStart);
  const intervalBody = programs.match(/setInterval\(\(\) => \{([\s\S]*?)\n\s*\}, 50\);/)?.[1];
  assert.ok(intervalBody, "Elite Programs auto-advance interval is missing");

  const list = {
    focusWithin: true,
    matches(selector) {
      return selector === ':focus-within' && this.focusWithin;
    },
  };
  const controls = Array.from({ length: 4 }, () => ({
    querySelector(selector) {
      return selector === '.program-progress' ? { style: {} } : null;
    },
  }));
  let updates = 0;
  const runTick = new Function("document", "window", "PROGRAMS_DATA", "updateUI", `
    let isPaused = false;
    let isProgramsVisible = true;
    let progressVal = 99;
    let activeProgram = 1;
    return () => {
      ${intervalBody}
      return { activeProgram, progressVal };
    };
  `)(
    {
      getElementById(id) { return id === 'programs-list' ? list : null; },
      querySelectorAll(selector) { return selector === '.program-list-item' ? controls : []; },
    },
    { innerWidth: 1440 },
    Array.from({ length: 4 }),
    () => { updates += 1; },
  );

  assert.deepEqual(runTick(), { activeProgram: 1, progressVal: 99 });
  assert.equal(updates, 0);

  list.focusWithin = false;
  assert.deepEqual(runTick(), { activeProgram: 2, progressVal: 0 });
  assert.equal(updates, 1);
});

test("keeps the floating advisor from blocking content outside its visible controls", () => {
  const floatingStart = html.indexOf('id="floating-cta-container"');
  const floatingEnd = html.indexOf("// Scroll reveal observer", floatingStart);
  const floating = html.slice(floatingStart, floatingEnd);

  assert.match(floating, /id="floating-cta-container"[^>]*pointer-events-none/);
  assert.match(floating, /id="floating-cta-menu"[^>]*pointer-events-auto/);
  assert.match(floating, /aria-label="Speak with an Academic Advisor"[^>]*pointer-events-auto/);
  assert.doesNotMatch(floating, /classList\.remove\([^)]*['"]pointer-events-none['"]/);
});

test("hides the mobile advisor while Elite Programs is in view so it cannot cover the selector CTA", () => {
  const floatingStart = html.indexOf('// Floating CTA Logic');
  const floatingEnd = html.indexOf('// Scroll reveal observer', floatingStart);
  const floating = html.slice(floatingStart, floatingEnd);

  assert.match(floating, /let programsAdvisorIntersecting = false;/);
  assert.match(floating, /const shouldHideResults = resultsAdvisorMedia\.matches && resultsSectionIntersecting;/);
  assert.match(floating, /floatingCtaContainer\.classList\.toggle\('programs-advisor-hidden', programsAdvisorIntersecting\);/);
  assert.match(floating, /const programsAdvisorSection = document\.getElementById\('programs-container'\);/);
  assert.match(floating, /programsAdvisorIntersecting = entries\[0\]\.isIntersecting;/);
  assert.match(floating, /syncResultsAdvisorState\(\);/);
});

test("hides the desktop advisor while the Elite Programs stage is in view so it cannot cover its CTA", () => {
  const floatingStart = html.indexOf('// Floating CTA Logic');
  const floatingEnd = html.indexOf('// Scroll reveal observer', floatingStart);
  const floating = html.slice(floatingStart, floatingEnd);
  const sharedStyles = html.slice(0, html.indexOf('@media (max-width: 767px)'));

  assert.match(sharedStyles, /#floating-cta-container\.programs-advisor-hidden\s*\{[\s\S]*opacity:\s*0;[\s\S]*visibility:\s*hidden;[\s\S]*pointer-events:\s*none;/);
  assert.match(floating, /floatingCtaContainer\.classList\.toggle\('programs-advisor-hidden', programsAdvisorIntersecting\);/);
  assert.match(floating, /if \(programsAdvisorIntersecting && isCtaOpen\) \{/);
});

test("retains dark-mode backgrounds and accessible canonical mentor profiles", () => {
  for (const className of ["surface-results", "surface-methodology"]) {
    const section = html.match(new RegExp(`<section[^>]*${className}[^>]*>`))?.[0] ?? "";
    assert.match(section, /dark:bg-zinc-950/);
  }

  assert.deepEqual(extractMentorData(), expectedMentors);

  const mentorsSectionStart = html.indexOf("Meet The Mentors");
  const mentorsSectionEnd = html.indexOf("Results & Quotes Ticker", mentorsSectionStart);
  const mentorsSection = html.slice(mentorsSectionStart, mentorsSectionEnd);
  assert.doesNotMatch(mentorsSection, /Elena|elena zhou/i);
  assert.doesNotMatch(JSON.stringify(extractMentorData()), /Elena|elena zhou/i);
  assert.equal(expectedMentors[0].name, "Zoey");
  assert.equal(expectedMentors[0].cardImage, "mentors/zoey-card.webp");
  assert.equal(expectedMentors[0].profileImage, "mentors/zoey.png");
  assert.equal(expectedMentors[0].credentials.length, 4);
  for (const [index, mentor] of expectedMentors.entries()) {
    const cardStart = mentorsSection.indexOf(`data-mentor-index="${index}"`);
    const nextCardStart = mentorsSection.indexOf(`data-mentor-index="${index + 1}"`);
    assert.notEqual(cardStart, -1, `mentor card ${index} is missing its scoped mapping`);
    const card = mentorsSection.slice(cardStart, nextCardStart === -1 ? undefined : nextCardStart);
    const cardText = card.replaceAll("&amp;", "&");

    assert.ok(card.includes('role="button"'), `${mentor.name} card is missing button semantics`);
    assert.ok(card.includes('tabindex="0"'), `${mentor.name} card is not keyboard focusable`);
    assert.ok(
      card.includes(`aria-label="View profile for ${mentor.name}"`),
      `${mentor.name} card has an inaccurate accessible name`,
    );
    assert.ok(
      card.includes(`src="${mentor.cardImage}"`),
      `${mentor.name} card is missing its canonical portrait source`,
    );
    assert.ok(
      card.includes(`alt="Portrait of ${mentor.name}"`),
      `${mentor.name} card has an inaccurate portrait alternative text`,
    );
    assert.ok(
      card.includes(`onclick="openMentorModal(${index}, this)"`),
      `${mentor.name} card is wired to the wrong modal record`,
    );
    assert.ok(
      card.includes(`onkeydown="handleMentorCardKeydown(event, ${index}, this)"`),
      `${mentor.name} card is missing Enter/Space activation`,
    );
    for (const value of [
      mentor.name,
      mentor.role,
      expectedVisibleMentorContent[index].summary,
      ...expectedVisibleMentorContent[index].credentials,
    ]) {
      assert.ok(cardText.includes(value), `${mentor.name} card is missing canonical content: ${value}`);
    }
  }

  const modal = html.slice(html.indexOf('id="mentor-modal"'), html.indexOf("Floating Contact CTA"));
  for (const attribute of [
    'role="dialog"',
    'aria-modal="true"',
    'aria-labelledby="mentor-modal-name"',
    'aria-describedby="mentor-modal-bio"',
    'aria-hidden="true"',
    'id="mentor-modal-close"',
    'aria-label="Close mentor profile"',
  ]) {
    assert.ok(modal.includes(attribute), `mentor dialog is missing ${attribute}`);
  }

  assert.match(html, /mentorModalTrigger\?\.focus\(\)/);
  assert.match(html, /mentor-modal-close['"]\)\?\.focus\(\)/);
  assert.match(html, /event\.key === ['"]Enter['"] \|\| event\.key === ['"] ['"]/);
});

test("uses an editorial mentor desktop grid and manual mobile snap carousel", () => {
  const mentorsStart = html.indexOf("Meet The Mentors");
  const mentorsEnd = html.indexOf("Results & Quotes Ticker", mentorsStart);
  const mentors = html.slice(mentorsStart, mentorsEnd);

  assert.match(mentors, /class="mentor-carousel"/);
  assert.match(mentors, /class="mentor-track"/);
  assert.equal((mentors.match(/class="mentor-card(?:\s|")/g) ?? []).length, 3);
  assert.equal((mentors.match(/<button[^>]*data-mentor-dot/g) ?? []).length, 3);
  assert.match(mentors, /data-mentor-prev[^>]*aria-label="Previous mentor"/);
  assert.match(mentors, /data-mentor-next[^>]*aria-label="Next mentor"/);
  assert.match(html, /@media \(max-width:\s*767px\)[\s\S]*\.mentor-track\s*\{[^}]*display:\s*flex;[^}]*overflow-x:\s*auto;[^}]*scroll-snap-type:\s*x mandatory/);
  assert.match(html, /@media \(max-width:\s*767px\)[\s\S]*\.mentor-card\s*\{[^}]*flex:\s*0 0 calc\(100% - 2\.75rem\);[^}]*scroll-snap-align:\s*center/);
  assert.match(html, /@media \(min-width:\s*768px\)[\s\S]*\.mentor-track\s*\{[^}]*display:\s*grid;[^}]*grid-template-columns:\s*repeat\(3, minmax\(0, 1fr\)\)/);
  assert.match(html, /@media \(min-width:\s*768px\)[\s\S]*\.mentor-carousel-controls\s*\{\s*display:\s*none/);
  assert.doesNotMatch(mentors, /class="mentor-portrait[^\"]*rotate/);
});

test("uses clean native four-by-three mentor portraits without filler layers", () => {
  const mentorsStart = html.indexOf("Meet The Mentors");
  const mentorsEnd = html.indexOf("Results & Quotes Ticker", mentorsStart);
  const mentors = html.slice(mentorsStart, mentorsEnd);
  const expectedPortraits = {
    zoey: { source: "mentors/zoey-card.webp", alt: "Portrait of Zoey" },
    piri: { source: "mentors/piri-card.webp", alt: "Portrait of Dr. Hossein Piri" },
    sherri: { source: "mentors/sherri-card.webp", alt: "Portrait of Dr. Sherri Sadr" },
  };

  for (const [mentor, { source, alt }] of Object.entries(expectedPortraits)) {
    const frameStart = mentors.indexOf(`data-mentor-portrait="${mentor}"`);
    const frameEnd = mentors.indexOf("</div>", frameStart);
    const frame = mentors.slice(frameStart, frameEnd);

    assert.notEqual(frameStart, -1, `${mentor} portrait frame is missing its identity hook`);
    assert.match(frame, new RegExp(`<img src="${source}" srcset="[^"]+" sizes="[^"]+" width="\\d+" height="\\d+" alt="${alt}" loading="lazy" decoding="async" class="mentor-portrait">`));
    assert.doesNotMatch(frame, /mentor-portrait-backdrop|mentor-portrait-foreground|aria-hidden="true"/);
  }

  assert.match(html, /\.mentor-portrait-wrap\s*\{[^}]*aspect-ratio:\s*4\s*\/\s*5/s);
  assert.match(html, /\.mentor-portrait\s*\{[^}]*object-fit:\s*cover/s);
  assert.doesNotMatch(html, /\.mentor-portrait-backdrop\s*\{|\.mentor-portrait-foreground\s*\{/);
});

test("keeps mentor identity content in an unambiguous stacked header", () => {
  const mentorsStart = html.indexOf("Meet The Mentors");
  const mentorsEnd = html.indexOf("Results & Quotes Ticker", mentorsStart);
  const mentors = html.slice(mentorsStart, mentorsEnd);
  const headers = [...mentors.matchAll(/<div class="mentor-card-header([^\"]*)">/g)];

  assert.equal(headers.length, 3);
  for (const [, utilities] of headers) {
    assert.doesNotMatch(utilities, /\bflex(?:-row|-col)?\b/);
  }
  assert.match(html, /\.mentor-card-header\s*\{[^}]*display:\s*block;/);
  assert.match(html, /\.mentor-portrait-wrap\s*\{[^}]*width:\s*100%;/);
});

test("provides 44px mentor dot targets around restrained visual indicators", () => {
  assert.match(html, /\.mentor-carousel-dot\s*\{[^}]*width:\s*2\.75rem;[^}]*height:\s*2\.75rem;/);
  assert.match(html, /\.mentor-carousel-dot::before\s*\{[^}]*width:\s*\.5rem;[^}]*height:\s*\.5rem;/);
  assert.match(html, /\.mentor-carousel-dot\[aria-current="true"\]::before\s*\{[^}]*width:\s*1\.5rem;/);
});

test("keeps mentor carousel labels aligned with the visible mentor order", () => {
  const mentorsStart = html.indexOf("Meet The Mentors");
  const mentorsEnd = html.indexOf("Results & Quotes Ticker", mentorsStart);
  const mentors = html.slice(mentorsStart, mentorsEnd);
  const labels = [...mentors.matchAll(/data-mentor-dot aria-label="([^"]+)"/g)].map(match => match[1]);

  assert.deepEqual(labels, ["Show Zoey", "Show Dr. Hossein Piri", "Show Dr. Sherri Sadr"]);
});

test("uses a theme-aware editorial authority profile dialog", () => {
  const modalStart = html.indexOf('id="mentor-modal"');
  const modalEnd = html.indexOf("<!-- Native Qualifying Consultation Modal -->", modalStart);
  const modal = html.slice(modalStart, modalEnd);

  assert.match(modal, /mentor-modal-backdrop/);
  assert.match(modal, /mentor-modal-surface/);
  assert.match(modal, /mentor-profile-layout/);
  assert.match(modal, /mentor-profile-portrait-frame/);
  assert.match(modal, /mentor-profile-identity/);
  assert.match(modal, /mentor-profile-credentials-panel/);
  assert.match(modal, /mentor-profile-footer/);
  assert.match(modal, /mentor-modal-primary/);
  assert.match(modal, /id="mentor-modal-close"[^>]*w-11 h-11/);
  assert.match(modal, /<a href="book-consultation\.html"[^>]*mentor-modal-primary[^>]*>\s*Book a Consultation/);
  assert.match(html, /\.mentor-modal-surface\s*\{[^}]*width:\s*min\(1080px, calc\(100vw - 48px\)\);[^}]*max-height:\s*90vh;[^}]*background:\s*rgb\(255 253 249/s);
  assert.match(html, /\.dark \.mentor-modal-surface\s*\{[^}]*background:\s*rgb\(2 6 23/s);
  assert.match(html, /@media \(min-width:\s*1024px\)[\s\S]*\.mentor-profile-layout\s*\{[^}]*grid-template-columns:\s*42fr 58fr/s);
  assert.match(html, /@media \(max-width:\s*767px\)[\s\S]*\.mentor-profile-portrait-frame\s*\{[^}]*aspect-ratio:\s*3\s*\/\s*2/s);
  assert.match(html, /\.mentor-profile-portrait-frame\s*\{[^}]*aspect-ratio:\s*4\s*\/\s*5/s);
  assert.match(html, /\.mentor-profile-credentials-panel\s*\{[^}]*background:\s*rgb\(15 23 42/s);
  assert.doesNotMatch(modal, /mentor-modal-sidebar|mentor-modal-avatar-frame/);
  assert.doesNotMatch(modal, /mentor-modal-accolade(?:\s|"|')/);
  assert.doesNotMatch(modal, /mentor-profile-portrait-frame[^>]*rounded-full/);
});

test("stages the mentor authority profile with restrained reduced-motion-safe timing", () => {
  assert.match(html, /\.mentor-profile-stage[\s\S]*transition-delay:\s*var\(--mentor-profile-delay, 0ms\)/);
  assert.match(html, /#mentor-modal-content[\s\S]*translateY\(10px\)[\s\S]*scale\(\.985\)/);
  assert.match(html, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*\.mentor-profile-stage[\s\S]*transition:\s*none/);
});

test("compacts tablet mentor cards and removes modal motion when requested", () => {
  assert.match(html, /@media \(min-width:\s*768px\) and \(max-width:\s*1023px\)[\s\S]*\.mentor-card-header > div:last-child\s*\{[^}]*padding:\s*1rem 1rem 0/s);
  assert.match(html, /@media \(min-width:\s*768px\) and \(max-width:\s*1023px\)[\s\S]*\.mentor-card-credentials\s*\{[^}]*margin:\s*1rem 1rem 0;[^}]*padding-top:\s*\.75rem/s);
  assert.match(html, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*#mentor-modal[\s\S]*#mentor-modal-content\s*\{[^}]*transition:\s*none(?:\s*!important)?;/s);
  assert.match(html, /@media \(min-width:\s*1024px\)[\s\S]*#mentor-section \.section-intro-gap\s*\{[^}]*margin-bottom:\s*1\.5rem;/s);
});

test("closes the mentor dialog faster and without delay for reduced motion", () => {
  const modalLogic = html.slice(html.indexOf("// Mentor Modal Logic"), html.indexOf("  </script>", html.indexOf("// Mentor Modal Logic")));
  assert.match(html, /#mentor-modal\.mentor-modal-closing\s*\{[^}]*transition-duration:\s*200ms;/s);
  assert.match(html, /#mentor-modal\.mentor-modal-closing #mentor-modal-content\s*\{[^}]*transition-duration:\s*200ms;/s);
  assert.match(modalLogic, /mentorModalReducedMotion\s*=\s*window\.matchMedia\('\(prefers-reduced-motion: reduce\)'\)/);
  assert.match(modalLogic, /mentorModalReducedMotion\.matches\s*\?\s*0\s*:\s*200/);
});

test("removes decorative mentor hover glow layers", () => {
  const mentorsStart = html.indexOf("Meet The Mentors");
  const mentorsEnd = html.indexOf("Results & Quotes Ticker", mentorsStart);
  const mentors = html.slice(mentorsStart, mentorsEnd);

  assert.doesNotMatch(mentors, /Blooming shadow effect/);
  assert.doesNotMatch(mentors, /group-hover:opacity-100/);
});

test("uses reduced-motion-safe editorial mentor reveal and fine-pointer hover only", () => {
  assert.match(html, /@media \(prefers-reduced-motion:\s*no-preference\)[\s\S]*\.mentor-motion-ready \.mentor-card:not\(\.mentor-visible\)[\s\S]*opacity:\s*0[\s\S]*transform:\s*translateY\(16px\)/);
  assert.match(html, /@media \(hover:\s*hover\) and \(pointer:\s*fine\) and \(prefers-reduced-motion:\s*no-preference\)[\s\S]*\.mentor-card:hover\s*\{\s*transform:\s*translateY\(-2px\)/);
  assert.match(html, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*\.mentor-card[\s\S]*opacity:\s*1;[\s\S]*transform:\s*none;[\s\S]*transition:\s*none/);
});

test("neutralizes editorial mentor profile arrow motion under reduced motion", () => {
  assert.match(html, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*\.mentor-card-action svg\s*\{[^}]*transform:\s*none(?:\s*!important)?;[^}]*transition:\s*none(?:\s*!important)?/);
});

test("keeps mentor dialog keyboard focus inside the open profile", () => {
  const mentorModalScript = html.slice(html.indexOf("let mentorModalTrigger"), html.indexOf("<!-- Premium Fonts"));

  assert.match(mentorModalScript, /function getMentorModalFocusableElements\(\)/);
  assert.match(mentorModalScript, /function trapMentorModalFocus\(event\)/);
  assert.match(mentorModalScript, /event\.key !== 'Tab'/);
  assert.match(mentorModalScript, /mentorModalFocusableElements\.at\(-1\)/);
  assert.match(mentorModalScript, /first\.focus\(\)/);
});

const mentorModalLogicStart = html.indexOf("// Mentor Modal Logic");
const mentorModalLogicEnd = html.indexOf("  </script>", mentorModalLogicStart);
const mentorModalLogicSource = html.slice(mentorModalLogicStart, mentorModalLogicEnd);

function createMentorModalHarness() {
  const documentListeners = new Map();
  const style = () => {
    const customProperties = new Map();
    return {
      getPropertyValue(name) { return customProperties.get(name) ?? ""; },
      objectPosition: "",
      setProperty(name, value) { customProperties.set(name, value); },
    };
  };
  const classList = (...initial) => {
    const values = new Set(initial);
    return {
      add: (...tokens) => tokens.forEach(token => values.add(token)),
      remove: (...tokens) => tokens.forEach(token => values.delete(token)),
      contains: token => values.has(token),
    };
  };
  const documentState = { activeElement: null };
  const focusable = name => ({
    name,
    disabled: false,
    hasAttribute(attribute) { return attribute === "disabled" && this.disabled; },
    focus() { documentState.activeElement = this; },
  });
  const trigger = focusable("trigger");
  const close = focusable("close");
  const apply = focusable("apply");
  const modal = {
    classList: classList("hidden", "opacity-0"),
    attributes: new Map([["aria-hidden", "true"]]),
    offsetWidth: 0,
    setAttribute(name, value) { this.attributes.set(name, value); },
    getAttribute(name) { return this.attributes.get(name) ?? null; },
    querySelectorAll() { return [close, apply]; },
    contains(node) { return node === close || node === apply; },
  };
  const content = { classList: classList("scale-95") };
  const elements = {
    "mentor-modal": modal,
    "mentor-modal-content": content,
    "mentor-modal-close": close,
    "mentor-modal-avatar": { src: "", alt: "", style: style() },
    "mentor-modal-name": {},
    "mentor-modal-role": {},
    "mentor-modal-bio": {},
    "mentor-modal-accolades": { innerHTML: "" },
  };
  const document = {
    body: { style: {} },
    get activeElement() { return documentState.activeElement; },
    getElementById(id) { return elements[id] ?? null; },
    addEventListener(type, listener) { documentListeners.set(type, listener); },
    querySelectorAll(selector) {
      if (selector !== '.mentor-card[data-mentor-index]') return [];
      return [0, 1, 2].map(index => ({
        dataset: { mentorIndex: String(index) },
        querySelector(candidate) {
          return candidate === '.mentor-portrait' ? elements[`mentor-card-image-${index}`] : null;
        },
      }));
    },
  };
  for (let index = 0; index < 3; index += 1) {
    elements[`mentor-card-image-${index}`] = { src: "", alt: "", style: style() };
  }
  const api = runInNewContext(`${mentorModalLogicSource}; ({ MENTORS_DATA, hydrateMentorCardImages, openMentorModal, closeMentorModal })`, {
    clearTimeout() {},
    document,
    requestAnimationFrame(callback) { callback(); },
    setTimeout() { return 1; },
    window: { matchMedia() { return { matches: false }; } },
  });
  return {
    apply,
    close,
    image(index) { return elements[`mentor-card-image-${index}`]; },
    modalImage: elements["mentor-modal-avatar"],
    mentors: api.MENTORS_DATA,
    modal,
    hydrateCards() { api.hydrateMentorCardImages(); },
    open(index = 0) {
      api.openMentorModal(index, trigger);
      return elements["mentor-modal-accolades"].innerHTML;
    },
    closeModal() { api.closeMentorModal(); },
    trigger,
    keydown(key, { shiftKey = false } = {}) {
      const event = { key, shiftKey, prevented: false, preventDefault() { this.prevented = true; } };
      documentListeners.get("keydown")?.(event);
      return event;
    },
    activeElement() { return documentState.activeElement; },
  };
}

test("uses independent mentor images for cards and profiles", () => {
  assert.match(mentorModalLogicSource, /cardImage:\s*["']/);
  assert.match(mentorModalLogicSource, /profileImage:\s*["']/);
  assert.match(mentorModalLogicSource, /cardObjectPosition:\s*["']/);
  assert.match(mentorModalLogicSource, /profileObjectPosition:\s*["']/);
  assert.match(mentorModalLogicSource, /function hydrateMentorCardImages\(\)/);
  assert.match(mentorModalLogicSource, /modalImage\.src\s*=\s*mentor\.profileImage/);
  assert.match(mentorModalLogicSource, /modalImage\.style\.setProperty\(\s*["']--mentor-profile-object-position["'],\s*mentor\.profileObjectPosition\s*\)/);
  assert.doesNotMatch(mentorModalLogicSource, /modalImage\.style\.objectPosition\s*=/);
  assert.doesNotMatch(mentorModalLogicSource, /mentor\.avatar/);

  assert.match(html, /\.mentor-portrait-wrap\s*\{[\s\S]*?aspect-ratio:\s*4\s*\/\s*5/);
  assert.match(html, /\.mentor-profile-portrait-frame\s*\{[\s\S]*?aspect-ratio:\s*4\s*\/\s*5/);
  assert.match(html, /@media \(max-width:\s*767px\)[\s\S]*?\.mentor-profile-portrait-frame\s*\{[\s\S]*?aspect-ratio:\s*3\s*\/\s*2/);
  assert.match(html, /\.mentor-profile-portrait-frame img\s*\{[\s\S]*?object-position:\s*var\(--mentor-profile-object-position,\s*center 10%\)/);
  assert.match(html, /@media \(max-width:\s*767px\)[\s\S]*?\.mentor-profile-portrait-frame img\s*\{[\s\S]*?object-position:\s*center 18%/);

  const harness = createMentorModalHarness();
  harness.mentors[0].cardImage = "mentors/zoey-card.webp";
  harness.mentors[0].profileImage = "mentors/zoey-profile.webp";
  harness.hydrateCards();
  harness.open(0);

  assert.equal(harness.image(0).src, "mentors/zoey-card.webp");
  assert.equal(harness.image(0).alt, "Portrait of Zoey");
  assert.equal(harness.image(0).style.objectPosition, "center center");
  assert.equal(harness.modalImage.src, "mentors/zoey-profile.webp");
  assert.equal(harness.modalImage.alt, "Portrait of Zoey");
  assert.equal(harness.modalImage.style.getPropertyValue("--mentor-profile-object-position"), "center 10%");
});

test("renders curated semantic credentials for every mentor", () => {
  assert.match(mentorModalLogicSource, /credentials:\s*\[/);
  assert.match(mentorModalLogicSource, /const MENTOR_CREDENTIAL_ICONS/);
  assert.match(mentorModalLogicSource, /function renderMentorCredentials\(credentials\)/);
  assert.doesNotMatch(mentorModalLogicSource, /mentor\.accolades\.forEach/);
  assert.doesNotMatch(mentorModalLogicSource, /M6 9H4\.5/);

  const supportedTypes = ["award", "education", "exam", "experience", "research", "mentorship"];
  for (const type of supportedTypes) {
    assert.match(mentorModalLogicSource, new RegExp(`${type}:\\s*['\"]<svg`));
  }

  const harness = createMentorModalHarness();
  for (const [index, mentor] of expectedMentors.entries()) {
    const markup = harness.open(index);
    const types = [...markup.matchAll(/data-credential-type="([^"]+)"/g)].map(([, type]) => type);
    const featured = [...markup.matchAll(/data-featured="([^"]+)"/g)].map(([, value]) => value);

    assert.equal((markup.match(/class="mentor-profile-credential(?:\s|")/g) ?? []).length, 4, `${mentor.name} needs four credentials`);
    assert.deepEqual(types, mentor.credentials.map(credential => credential.type), `${mentor.name} credential types are out of order`);
    assert.deepEqual(featured, mentor.credentials.map(credential => String(credential.featured)), `${mentor.name} featured credential is incorrect`);
    assert.equal((markup.match(/mentor-profile-credential-icon" aria-hidden="true"/g) ?? []).length, 4, `${mentor.name} icons must be decorative`);

    for (const credential of mentor.credentials) {
      assert.ok(markup.includes(`<strong>${credential.title}</strong>`), `${mentor.name} is missing ${credential.title}`);
      if (credential.detail) assert.ok(markup.includes(`<small>${credential.detail}</small>`), `${mentor.name} is missing ${credential.detail}`);
    }
  }
});

test("restores mentor trigger focus before the close transition completes", () => {
  const harness = createMentorModalHarness();
  harness.open();
  harness.closeModal();

  assert.equal(harness.modal.getAttribute("aria-hidden"), "true");
  assert.equal(harness.activeElement(), harness.trigger);
});

test("does not trap an immediate Tab after a mentor modal starts closing", () => {
  const harness = createMentorModalHarness();
  harness.open();
  harness.closeModal();

  const tab = harness.keydown("Tab");
  assert.equal(tab.prevented, false);
  assert.equal(harness.activeElement(), harness.trigger);
});

test("uses a flex centering contract whenever the mentor modal becomes visible", () => {
  const modalMarkup = html.match(/<div id="mentor-modal"[^>]*>/)?.[0] ?? "";

  assert.match(modalMarkup, /\bflex\b/);
  assert.match(modalMarkup, /\bitems-center\b/);
  assert.match(modalMarkup, /\bjustify-center\b/);
});

test("hides the advisor trigger while mentor cards are in view to prevent overlap", () => {
  const floatingStart = html.indexOf('// Floating CTA Logic');
  const floatingEnd = html.indexOf('// Scroll reveal observer', floatingStart);
  const floating = html.slice(floatingStart, floatingEnd);

  assert.match(html, /#floating-cta-container\.mentor-advisor-hidden\s*\{[\s\S]*opacity:\s*0;[\s\S]*visibility:\s*hidden;[\s\S]*pointer-events:\s*none;/);
  assert.match(floating, /let mentorAdvisorIntersecting = false;/);
  assert.match(floating, /floatingCtaContainer\.classList\.toggle\('mentor-advisor-hidden', mentorAdvisorIntersecting\);/);
  assert.match(floating, /const mentorAdvisorSection = document\.getElementById\('mentor-section'\);/);
  assert.match(floating, /mentorAdvisorIntersecting = entries\[0\]\.isIntersecting;/);
  assert.match(floating, /mentorAdvisorObserver\.observe\(mentorAdvisorSection\);/);
});

const mentorCarouselStart = html.indexOf("function initMentorCarousel()");
const mentorCarouselEnd = html.indexOf("\n          initMentorCarousel();", mentorCarouselStart);
const mentorCarouselSource = html.slice(mentorCarouselStart, mentorCarouselEnd);

function createMentorCarouselHarness({ reducedMotion = false } = {}) {
  const trackListeners = new Map();
  const observerInstances = [];
  const controls = new Map();
  const advancementTimers = [];
  const cards = Array.from({ length: 3 }, (_, index) => ({
    dataset: { mentorIndex: String(index) },
    offsetLeft: index * 320,
    offsetWidth: 292,
    scrollIntoViewOptions: null,
    classList: { add() {} },
    style: { setProperty() {} },
  }));
  const track = {
    scrollLeft: 0,
    clientWidth: 292,
    addEventListener(type, listener) { trackListeners.set(type, listener); },
  };
  function createControl() {
    const attributes = new Map();
    const listeners = new Map();
    return {
      disabled: false,
      setAttribute(name, value) { attributes.set(name, String(value)); },
      getAttribute(name) { return attributes.get(name) ?? null; },
      addEventListener(type, listener) { listeners.set(type, listener); },
      click() { listeners.get("click")?.({ preventDefault() {} }); },
    };
  }
  const previous = createControl();
  const next = createControl();
  const dots = [createControl(), createControl(), createControl()];
  controls.set("[data-mentor-prev]", previous);
  controls.set("[data-mentor-next]", next);
  cards.forEach(card => {
    card.scrollIntoView = options => { card.scrollIntoViewOptions = options; };
  });
  class HarnessIntersectionObserver {
    constructor(callback) { this.callback = callback; observerInstances.push(this); }
    observe() {}
    unobserve() {}
  }
  const mediaQuery = { matches: reducedMotion };
  const section = { classList: { add() {} } };
  const init = runInNewContext(`${mentorCarouselSource}\ninitMentorCarousel`, {
    IntersectionObserver: HarnessIntersectionObserver,
    document: {
      getElementById: id => id === "mentor-section" ? section : null,
      querySelector: selector => selector === ".mentor-carousel" ? section : selector === ".mentor-track" ? track : controls.get(selector) ?? null,
      querySelectorAll: selector => selector === ".mentor-card" ? cards : selector === "[data-mentor-dot]" ? dots : [],
    },
    setInterval: () => advancementTimers.push("interval"),
    setTimeout: () => advancementTimers.push("timeout"),
    window: { matchMedia: () => mediaQuery },
  });
  init();
  return {
    cards,
    dots,
    previous,
    next,
    activeIndex() { return dots.findIndex(dot => dot.getAttribute("aria-current") === "true"); },
    clickNext() { next.click(); },
    clickPrevious() { previous.click(); },
    scrollTo(index) { track.scrollLeft = cards[index].offsetLeft; trackListeners.get("scroll")?.(); },
    autoAdvanceTimers() { return advancementTimers.length; },
  };
}

test("keeps mentor carousel progression manual, synchronized, and bounded", () => {
  const harness = createMentorCarouselHarness();

  assert.equal(harness.activeIndex(), 0);
  assert.equal(harness.previous.disabled, true);
  harness.clickNext();
  assert.equal(harness.activeIndex(), 1);
  harness.clickPrevious();
  assert.equal(harness.activeIndex(), 0);
  harness.scrollTo(2);
  assert.equal(harness.activeIndex(), 2);
  assert.equal(harness.next.disabled, true);
  assert.equal(harness.autoAdvanceTimers(), 0);
});

test("uses editorial mentor automatic scrolling for reduced-motion preferences", () => {
  const harness = createMentorCarouselHarness({ reducedMotion: true });
  harness.clickNext();

  assert.equal(harness.cards[1].scrollIntoViewOptions.behavior, "auto");
});

test("keeps the Olympiad preview free of graph-paper squares", () => {
  const programsStart = html.indexOf("<!-- ----------------- Elite Programs");
  const mentorsStart = html.indexOf("<!-- ----------------- Methodology", programsStart);
  const programs = html.slice(programsStart, mentorsStart);

  assert.equal((programs.match(/USAPhO Simulator/g) ?? []).length, 1);
  assert.doesNotMatch(programs, /background-size:\s*12px 12px/);
  assert.doesNotMatch(programs, /linear-gradient\(white 1px, transparent 1px\)/);
  assert.equal((programs.match(/bg-gradient-to-br from-slate-700 via-slate-700 to-slate-800/g) ?? []).length, 1);
});

test("retains the approved Elite Program previews and AP pathway chips", () => {
  const programsStart = html.indexOf("<!-- ----------------- Elite Programs");
  const mentorsStart = html.indexOf("<!-- ----------------- Methodology", programsStart);
  const programs = html.slice(programsStart, mentorsStart);

  for (const course of ["Biology", "Chemistry", "Physics", "Calculus", "Statistics", "Computer Science"]) {
    assert.match(programs, new RegExp(`<span[^>]*rounded-full[^>]*>${course}</span>`));
  }
  for (const delivery of ["1-on-1 Mentorship", "Live Group Cohort", "On-Demand Practice Course"]) {
    assert.match(programs, new RegExp(`>${delivery}<`));
  }

  for (const retainedMarker of [
    'object-[center_10%]',
    'Diagnostic to Current',
    'Goal: 1550+',
    'Reading &amp; Writing',
    'fR = Iα = (1/2 MR²) (a/R)',
  ]) {
    assert.ok(programs.includes(retainedMarker), `missing retained preview detail: ${retainedMarker}`);
  }
  assert.match(programs, /Find Your Tutor/);
  assert.doesNotMatch(programs, />Book Session</);
});

test("uses the approved calm hero motion classes", () => {
  const heroStart = html.indexOf("Cinematic Hero Section");
  const resultsStart = html.indexOf("By The Numbers", heroStart);
  const hero = html.slice(heroStart, resultsStart);

  assert.equal((hero.match(/hero-copy-enter/g) ?? []).length, 2);
  assert.equal((hero.match(/hero-badge-drift-a/g) ?? []).length, 1);
  assert.equal((hero.match(/hero-badge-drift-b/g) ?? []).length, 1);
  assert.match(hero, /hero-badge-drift-a rotate-6/);
  assert.match(hero, /hero-badge-drift-b -rotate-6/);
  assert.doesNotMatch(hero, /animate-float-(?:slow|fast)/);
  assert.doesNotMatch(hero, /hover:scale-105/);
  assert.match(hero, /hover:scale-\[1\.02\]/);

  const styles = html.slice(html.indexOf("<!-- Custom CSS classes -->"), html.indexOf("</head>"));
  assert.match(styles, /@keyframes hero-badge-drift/);
  assert.match(styles, /transform:\s*translateY\(-5px\)/);
  assert.match(styles, /animation:\s*hero-badge-drift 12s/);
  assert.match(styles, /animation:\s*hero-badge-drift 14s/);
  assert.match(styles, /\.hero-badge-drift-a\s*\{\s*--hero-badge-rotation:\s*6deg;/);
  assert.match(styles, /\.hero-badge-drift-b\s*\{\s*--hero-badge-rotation:\s*-6deg;/);
  assert.match(styles, /transform:\s*translateY\(-5px\) rotate\(var\(--hero-badge-rotation\)\)/);
  assert.match(styles, /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.hero-copy-enter/);
  assert.match(styles, /\.hero-badge-drift-a,\s*\.hero-badge-drift-b\s*\{\s*animation:\s*none;\s*transform:\s*none;/s);
});

test("releases hero entrance opacity to the scroll controller after entry", () => {
  const styles = html.slice(html.indexOf("<!-- Custom CSS classes -->"), html.indexOf("</head>"));
  const heroCopyRule = styles.match(/\.hero-copy-enter\s*\{[^}]+\}/)?.[0] ?? "";

  assert.match(heroCopyRule, /animation:\s*hero-copy-enter[^;]*\bbackwards\s*;/);
  assert.doesNotMatch(heroCopyRule, /\bboth\b/);
});

test("schedules bounded and reduced-motion-aware hero scroll growth", () => {
  const heroMotion = heroMotionSource;

  assert.match(heroMotion, /const HERO_MOTION_RANGE = 320/);
  assert.match(heroMotion, /const desktopMaxScale = 1\.06/);
  assert.match(heroMotion, /const mobileMaxScale = 1\.03/);
  assert.match(heroMotion, /const copyOpacity = 1 - progress \* 0\.65/);
  assert.match(heroMotion, /requestAnimationFrame\(updateHeroMotion\)/);
  assert.match(heroMotion, /prefers-reduced-motion:\s*reduce/);
  assert.match(heroMotion, /scale\(\$\{scale\}\)/);
  assert.doesNotMatch(heroMotion, /translateY\(/);
  assert.doesNotMatch(heroMotion, /addEventListener\('scroll',\s*\(\)\s*=>/);
});

test("does not repeat reduced-motion style writes across scheduled scroll frames", () => {
  const harness = createHeroMotionHarness({ reducedMotion: true });

  harness.flushAnimationFrames();
  assert.equal(harness.takeMutations().length, 4);

  for (const scrollY of [160, 480, 960]) {
    harness.dispatchScroll(scrollY);
    harness.flushAnimationFrames();
  }

  assert.deepEqual(harness.takeMutations(), []);
});

test("reapplies the current hero state when reduced-motion preference changes", () => {
  const harness = createHeroMotionHarness({ reducedMotion: true, scrollY: 160 });

  harness.flushAnimationFrames();
  harness.takeMutations();
  harness.setReducedMotion(false);
  harness.flushAnimationFrames();

  assert.equal(harness.elements["hero-copy"].style.opacity, "0.675");
  assert.equal(harness.elements["hero-card-container"].style.transform, "scale(1.03)");
  assert.equal(harness.takeMutations().length, 4);

  harness.setReducedMotion(true);
  harness.flushAnimationFrames();

  assert.equal(harness.elements["hero-copy"].style.opacity, "1");
  assert.equal(harness.elements["hero-card-container"].style.transform, "scale(1)");
  assert.equal(harness.takeMutations().length, 4);
});

test("keeps the hero free of a cursor-following spotlight glow", () => {
  assert.doesNotMatch(html, /id="hero-spotlight"/);
  assert.doesNotMatch(heroMotionSource, /mousemove/);

  // Moving the pointer over the hero changes nothing, even on a fine-pointer desktop
  const harness = createHeroMotionHarness({ finePointer: true, innerWidth: 1440 });
  harness.flushAnimationFrames();
  harness.takeMutations();
  harness.dispatchHeroMousemove({ clientX: 400, clientY: 300 });
  harness.flushAnimationFrames();
  assert.deepEqual(harness.takeMutations(), []);
});

test("keeps program previews free of color-changing glow orbs", () => {
  assert.doesNotMatch(html, /id="stage-orb-[12]"|id="mobile-program-glow"|id="stage-mockup-bg"/);
  assert.doesNotMatch(html, /glowColor\.replace\(/);
});

test("uses the approved optical typography only on the hero headlines", () => {
  const desktopHero = html.match(/<div id="hero-copy"[\s\S]*?<\/h1>/)?.[0] ?? "";
  const mobileHero = html.match(/<div id="hero-copy-mobile"[\s\S]*?<\/h1>/)?.[0] ?? "";

  assert.match(desktopHero, /<h1 class="[^"]*lg:text-\[68px\][^"]*xl:text-7xl[^"]*font-extrabold[^"]*leading-\[1\.02\][^"]*tracking-\[-0\.04em\][^"]*">/);
  assert.match(desktopHero, /<h1 class="[^"]*xl:leading-\[1\.02\][^"]*">/);
  assert.match(desktopHero, /<span class="[^"]*font-black[^"]*">\s*Top AP, SAT &amp;/);
  assert.match(mobileHero, /<h1 class="[^"]*text-4xl[^"]*sm:text-5xl[^"]*font-extrabold[^"]*leading-\[1\.08\][^"]*tracking-\[-0\.035em\][^"]*">/);
  assert.match(mobileHero, /<h1 class="[^"]*sm:leading-\[1\.08\][^"]*">/);
  assert.match(mobileHero, /<span class="[^"]*font-black[^"]*">\s*Top AP, SAT &amp;/);
  assert.equal((html.match(/lg:text-\[68px\]/g) ?? []).length, 1);
  assert.equal((html.match(/tracking-\[-0\.035em\]/g) ?? []).length, 1);
});

test("keeps final results values and the approved qualifier in HTML", () => {
  const results = html.match(/<section id="results-section"[\s\S]*?<\/section>/)?.[0] ?? "";
  assert.match(results, /class="count-up" data-target="1200">1,200<\/span>/);
  assert.match(results, /class="count-up" data-target="77">77<\/span>/);
  assert.match(results, /class="count-up" data-target="98">98<\/span>/);
  assert.match(results, /Based on AP exam outcomes reported by participating students\./);
});

test("uses one synchronized reduced-motion-aware results counter", () => {
  const controller = html.slice(html.indexOf("// Results Count-Up"), html.indexOf("// Floating CTA Logic"));
  assert.match(controller, /const RESULTS_COUNT_DURATION = 1400/);
  assert.match(controller, /const easedProgress = 1 - Math\.pow\(1 - progress, 3\)/);
  assert.match(controller, /new IntersectionObserver\([\s\S]*threshold:\s*0\.35/);
  assert.match(controller, /observe\(resultsSection\)/);
  assert.match(controller, /prefers-reduced-motion:\s*reduce/);
  assert.match(controller, /cancelAnimationFrame\(resultsCountFrame\)/);
  assert.doesNotMatch(controller, /forEach\([^)]*=>\s*resultsObserver\.observe/);
});

const resultsCountStart = html.indexOf("// Results Count-Up");
const resultsCountEnd = html.indexOf("// Floating CTA Logic", resultsCountStart);
const resultsCountSource = html.slice(resultsCountStart, resultsCountEnd);

function createResultsCountHarness({ reducedMotion = false } = {}) {
  const animationFrames = new Map();
  const observers = [];
  let nextAnimationFrame = 1;
  let cancelledAnimationFrame = null;
  const mediaListeners = [];
  const countElements = [1200, 77, 98].map(target => ({
    dataset: { target: String(target) },
    textContent: target.toLocaleString("en-US"),
  }));
  const resultsSection = {
    id: "results-section",
    querySelectorAll: selector => selector === ".count-up" ? countElements : [],
  };

  const mediaQuery = {
    matches: reducedMotion,
    addEventListener(type, listener) {
      if (type === "change") mediaListeners.push(listener);
    },
    setMatches(matches) {
      this.matches = matches;
      for (const listener of mediaListeners) listener({ matches });
    },
  };

  class HarnessIntersectionObserver {
    constructor(callback, options) {
      this.callback = callback;
      this.options = options;
      this.observed = [];
      this.unobserved = [];
      observers.push(this);
    }

    observe(element) {
      this.observed.push(element);
    }

    unobserve(element) {
      this.unobserved.push(element);
    }

    intersect(element = resultsSection) {
      this.callback([{ isIntersecting: true, target: element }]);
    }
  }

  function requestAnimationFrame(callback) {
    const frame = nextAnimationFrame++;
    animationFrames.set(frame, callback);
    return frame;
  }

  function cancelAnimationFrame(frame) {
    cancelledAnimationFrame = frame;
    animationFrames.delete(frame);
  }

  const window = {
    matchMedia: () => mediaQuery,
    requestAnimationFrame,
    cancelAnimationFrame,
  };

  runInNewContext(resultsCountSource, {
    IntersectionObserver: HarnessIntersectionObserver,
    document: {
      getElementById: id => id === "results-section" ? resultsSection : null,
    },
    window,
  });

  return {
    countElements,
    observer: observers[0],
    get scheduledFrameCount() {
      return animationFrames.size;
    },
    get cancelledAnimationFrame() {
      return cancelledAnimationFrame;
    },
    runNextFrame(timestamp) {
      const [frame, callback] = animationFrames.entries().next().value ?? [];
      if (frame === undefined) return;
      animationFrames.delete(frame);
      callback(timestamp);
    },
    intersect() {
      observers[0]?.intersect();
    },
    setReducedMotion(matches) {
      mediaQuery.setMatches(matches);
    },
  };
}

test("keeps final results values until the results section intersects", () => {
  const harness = createResultsCountHarness();
  assert.deepEqual(harness.countElements.map(element => element.textContent), ["1,200", "77", "98"]);
});

test("observes only the results section at the approved threshold", () => {
  const harness = createResultsCountHarness();
  assert.equal(harness.observer.options.threshold, 0.35);
  assert.equal(harness.observer.observed.length, 1);
  assert.equal(harness.observer.observed[0].id, "results-section");
});

test("counts all result metrics in one shared animation frame", () => {
  const harness = createResultsCountHarness();
  harness.intersect();
  assert.deepEqual(harness.countElements.map(element => element.textContent), ["0", "0", "0"]);
  assert.equal(harness.scheduledFrameCount, 1);

  harness.runNextFrame(0);
  harness.runNextFrame(700);
  assert.deepEqual(harness.countElements.map(element => element.textContent), ["1,050", "67", "85"]);

  harness.runNextFrame(1400);
  assert.deepEqual(harness.countElements.map(element => element.textContent), ["1,200", "77", "98"]);
  assert.equal(harness.observer.unobserved.length, 1);
  assert.equal(harness.observer.unobserved[0].id, "results-section");
});

test("does not replay the results count after its first intersection", () => {
  const harness = createResultsCountHarness();
  harness.intersect();
  harness.runNextFrame(0);
  harness.runNextFrame(1400);
  harness.intersect();
  assert.equal(harness.scheduledFrameCount, 0);
  assert.deepEqual(harness.countElements.map(element => element.textContent), ["1,200", "77", "98"]);
});

test("shows final results without observing or animating when reduced motion is initial", () => {
  const harness = createResultsCountHarness({ reducedMotion: true });
  assert.deepEqual(harness.countElements.map(element => element.textContent), ["1,200", "77", "98"]);
  assert.equal(harness.observer, undefined);
  assert.equal(harness.scheduledFrameCount, 0);
});

test("finishes the results count when reduced motion becomes active", () => {
  const harness = createResultsCountHarness();
  harness.intersect();
  harness.runNextFrame(0);
  const scheduledFrameCount = harness.scheduledFrameCount;
  harness.setReducedMotion(true);
  assert.equal(scheduledFrameCount, 1);
  assert.equal(harness.cancelledAnimationFrame, 2);
  assert.equal(harness.scheduledFrameCount, 0);
  assert.deepEqual(harness.countElements.map(element => element.textContent), ["1,200", "77", "98"]);
  assert.equal(harness.observer.unobserved.length, 2);
  assert.equal(harness.observer.unobserved.at(-1).id, "results-section");
});

test("hides the advisor over mobile results and uses a single accessible bottom sheet elsewhere", () => {
  assert.match(html, /@media \(max-width:\s*767px\)[\s\S]*\.results-advisor-hidden/);
  assert.match(html, /#floating-cta-container\.advisor-menu-open[\s\S]*#floating-cta-menu/);
  assert.match(html, /#floating-cta-container\.advisor-menu-open[\s\S]*#floating-cta-toggle[\s\S]*display:\s*none/);
  assert.match(html, /#floating-cta-container\.advisor-menu-open #floating-cta-backdrop\s*\{[\s\S]*z-index:\s*0/);
  assert.match(html, /#floating-cta-container\.advisor-menu-open #floating-cta-backdrop\s*\{[\s\S]*pointer-events:\s*auto/);
  assert.match(html, /#floating-cta-container\.advisor-menu-open #floating-cta-menu\s*\{[\s\S]*z-index:\s*1/);
  assert.match(html, /id="floating-cta-menu"[^>]*role="dialog"[^>]*aria-modal="true"[^>]*aria-labelledby="floating-cta-title"/);
  assert.match(html, /id="floating-cta-title"/);
  assert.doesNotMatch(html, /results-advisor-compact/);
});

test("uses a booking-first advisor conversion panel in the open mobile sheet", () => {
  const advisorMenuStart = html.indexOf('id="floating-cta-menu"');
  const advisorMenuEnd = html.indexOf('id="floating-cta-toggle"', advisorMenuStart);
  const advisorMenu = html.slice(advisorMenuStart, advisorMenuEnd);
  const sharedAdvisorStyles = html.slice(0, html.indexOf("@media (max-width: 767px)"));
  const bookingLinkStart = advisorMenu.indexOf('id="advisor-booking-link"');
  const bookingLink = advisorMenu.slice(bookingLinkStart, advisorMenu.indexOf("</a>", bookingLinkStart));
  const whatsappLinkStart = advisorMenu.indexOf('id="advisor-whatsapp-link"');
  const whatsappLink = advisorMenu.slice(whatsappLinkStart, advisorMenu.indexOf("</a>", whatsappLinkStart));

  assert.match(html, /id="floating-cta-handle"[^>]*aria-hidden="true"/);
  assert.match(html, /id="floating-cta-title"[^>]*>[\s\S]*class="md:hidden"[^>]*>How can we help\?<\/span>/);
  assert.match(html, /class="advisor-sheet-subtitle[^>]*>Connect with our academic team\.<\/p>/);
  assert.equal((advisorMenu.match(/id="advisor-booking-link"/g) ?? []).length, 1);
  assert.match(advisorMenu, /id="advisor-booking-link"[^>]*href="book-consultation\.html"[^>]*onclick="event\.preventDefault\(\); setFloatingCtaOpen\(false, \{ restoreFocus: false \}\); openConsultationModal\(\);"/);
  assert.match(bookingLink, /<span>Book a Consultation<\/span>/);
  assert.match(
    bookingLink,
    /<svg[^>]*class="[^"]*advisor-booking-calendar[^"]*"[^>]*aria-hidden="true"[^>]*>[\s\S]*<rect x="3" y="4" width="18" height="18" rx="2" ry="2"\/>[\s\S]*<line x1="16" y1="2" x2="16" y2="6"\/>[\s\S]*<line x1="8" y1="2" x2="8" y2="6"\/>[\s\S]*<line x1="3" y1="10" x2="21" y2="10"\/>[\s\S]*<\/svg>[\s\S]*<span>Book a Consultation<\/span>/
  );
  assert.doesNotMatch(bookingLink, /<path d="m9 18 6-6-6-6"\/>/);
  assert.match(advisorMenu, /class="advisor-booking-copy[^>]*>Choose a convenient time to discuss your student’s goals\.<\/p>/);
  assert.match(
    sharedAdvisorStyles,
    /\.advisor-booking-copy\s*\{[\s\S]*margin:\s*0\.125rem 0\.25rem;[\s\S]*font-size:\s*0\.75rem;[\s\S]*line-height:\s*1rem;[\s\S]*text-align:\s*center;/
  );
  assert.match(
    advisorMenu,
    /<p class="advisor-booking-copy text-muted-foreground">Choose a convenient time to discuss your student’s goals\.<\/p>/
  );
  assert.equal((advisorMenu.match(/id="advisor-whatsapp-link"/g) ?? []).length, 1);
  assert.match(advisorMenu, /id="advisor-whatsapp-link"[^>]*href="https:\/\/wa\.me\/\d+"[^>]*target="_blank"[^>]*rel="noopener noreferrer"/, "WhatsApp opens the chat directly in a new tab");
  assert.match(whatsappLink, /<span>Prefer to message us\? <strong>Chat on WhatsApp<\/strong><\/span>/);
  assert.doesNotMatch(advisorMenu, /tel:\+18001234567|mailto:admissions@masteryourcourses\.com|Call an Advisor|Email Admissions/);
  assert.match(html, /@media \(max-width:\s*767px\)[\s\S]*border-radius:\s*1\.5rem/);
  assert.match(html, /\.advisor-booking-primary,\s*\.advisor-booking-secondary\s*\{[\s\S]*min-height:\s*2\.75rem/);
  assert.match(html, /@media \(max-width:\s*767px\) and \(prefers-reduced-motion:\s*reduce\)[\s\S]*#floating-cta-menu[\s\S]*transition-duration:\s*0\.01ms/);
  assert.match(html, /@media \(max-width:\s*767px\) and \(prefers-reduced-motion:\s*reduce\)[\s\S]*#floating-cta-container\.advisor-menu-open #floating-cta-menu,[\s\S]*#floating-cta-container\.advisor-menu-open #floating-cta-backdrop/);
});

test("polishes the mobile concierge focus treatment and inset geometry", () => {
  assert.match(html, /#floating-cta-container\.advisor-menu-open #floating-cta-menu\s*\{[\s\S]*left:\s*0\.5rem;[\s\S]*right:\s*0\.5rem;[\s\S]*bottom:\s*0\.5rem;[\s\S]*width:\s*auto/);
  assert.match(html, /#floating-cta-container\.advisor-menu-open #floating-cta-menu\s*\{[\s\S]*border-radius:\s*1\.5rem/);
  assert.match(html, /\.advisor-booking-primary:focus-visible,[\s\S]*\.advisor-booking-secondary:focus-visible\s*\{[\s\S]*outline:\s*none;[\s\S]*box-shadow:\s*0 0 0 3px/);
  assert.match(html, /\.advisor-booking-panel\s*\{[\s\S]*border:\s*1px solid hsl\(var\(--border\) \/ 0\.6\)/);
  assert.match(html, /#floating-cta-handle\s*\{[\s\S]*top:\s*0\.375rem/);
  assert.match(html, /\.advisor-sheet-header #floating-cta-close\s*\{[\s\S]*top:\s*0/);
  assert.match(html, /class="advisor-booking-panel[^\"]*md:flex[^\"]*md:flex-col/);
});

test("centers the mobile advisor heading independently of its close control", () => {
  const mobileMarker = "@media (max-width: 767px)";
  const mobileCss = extractCssBlock(html, mobileMarker);
  const sharedCss = html.slice(0, html.indexOf(mobileMarker));

  assert.match(mobileCss, /\.advisor-sheet-header\s*\{[^}]*padding:\s*0\.5rem 3rem 0\.25rem\s*;[^}]*\}/);
  assert.doesNotMatch(mobileCss, /\.advisor-sheet-header\s*\{[^}]*padding:\s*0\.5rem 3rem 0\.25rem 0\.25rem\s*;/);
  assert.match(mobileCss, /\.advisor-sheet-header\s*>\s*div\s*\{[^}]*width:\s*100%\s*;[^}]*text-align:\s*center\s*;[^}]*\}/);
  assert.doesNotMatch(sharedCss, /\.advisor-sheet-header\s*>\s*div\s*\{/);
  assert.match(html, /\.advisor-sheet-header #floating-cta-close\s*\{[\s\S]*position:\s*absolute;[\s\S]*right:\s*0/);
  assert.match(html, /id="floating-cta-close"[^>]*class="[^"]*h-11[^"]*w-11/);
  assert.match(html, /id="floating-cta-close"[\s\S]*?<svg class="lucide w-5 h-5"/);
});

test("uses restrained focus treatments for the mobile advisor controls", () => {
  assert.match(html, /#floating-cta-close:focus-visible\s*\{[\s\S]*outline:\s*none;[\s\S]*box-shadow:\s*inset 0 0 0 2px rgb\(99 102 241 \/ 0\.5\)/);
  assert.match(html, /#floating-cta-toggle:focus-visible\s*\{[\s\S]*outline:\s*none;[\s\S]*box-shadow:[^;]*0 0 0 2px hsl\(var\(--background\)\)[^;]*0 0 0 4px rgb\(99 102 241 \/ 0\.42\)/);
  assert.doesNotMatch(html, /id="floating-cta-close"[^>]*focus-visible:ring-2/);
  assert.match(html, /id="floating-cta-close"[^>]*class="[^"]*advisor-close-control/);
  assert.match(html, /id="floating-cta-toggle"[^>]*class="[^"]*advisor-trigger-control/);
});

test("keeps the added concierge hooks constrained at desktop popup widths", () => {
  const sharedAdvisorStyles = html.slice(0, html.indexOf("@media (max-width: 767px)"));

  assert.match(html, /class="advisor-sheet-header[^"]*md:flex[^"]*md:items-center[^"]*md:justify-between/);
  assert.match(html, /class="advisor-booking-panel[^\"]*md:flex[^\"]*md:flex-col/);
  assert.doesNotMatch(html, /class="advisor-booking-panel[^"]*md:gap-3/);
  assert.doesNotMatch(html, /id="advisor-booking-link"[^>]*class="[^"]*md:min-h-\[44px\]/);
  assert.match(html, /class="advisor-booking-secondary[^\"]*md:min-h-\[44px\]/);
  assert.match(sharedAdvisorStyles, /\.advisor-booking-panel\s*\{[\s\S]*display:\s*flex;[\s\S]*border-radius:\s*1rem/);
  assert.match(sharedAdvisorStyles, /\.advisor-booking-primary,\s*\.advisor-booking-secondary\s*\{[\s\S]*display:\s*flex;[\s\S]*min-height:\s*2\.75rem;[\s\S]*border-radius:\s*0\.75rem/);
  assert.match(sharedAdvisorStyles, /\.advisor-booking-panel\s*\{[\s\S]*gap:\s*0\.375rem;[\s\S]*padding:\s*0\.5rem/);
  assert.match(sharedAdvisorStyles, /\.advisor-booking-primary\s*\{[\s\S]*justify-content:\s*center;[\s\S]*gap:\s*0\.5rem;[\s\S]*min-height:\s*3\.375rem/);
  assert.match(sharedAdvisorStyles, /\.advisor-booking-calendar\s*\{[\s\S]*flex:\s*0 0 auto/);
  assert.match(sharedAdvisorStyles, /\.advisor-booking-secondary\s*\{[\s\S]*min-height:\s*2\.75rem;[\s\S]*padding:\s*0\.25rem 0\.5rem/);
  assert.match(sharedAdvisorStyles, /\.advisor-booking-primary\s*\{[\s\S]*background:\s*rgb\(67 56 202\);[\s\S]*color:\s*white/);
  assert.match(sharedAdvisorStyles, /\.advisor-booking-secondary\s*\{[\s\S]*color:\s*hsl\(var\(--muted-foreground\)\)/);
  assert.match(sharedAdvisorStyles, /\.advisor-booking-primary:focus-visible,\s*\.advisor-booking-secondary:focus-visible\s*\{[\s\S]*outline:\s*none;[\s\S]*box-shadow:\s*0 0 0 3px/);
});

test("uses breakpoint-specific visible and accessible advisor headings", () => {
  assert.match(html, /id="floating-cta-menu"[^>]*aria-labelledby="floating-cta-title"/);
  assert.match(html, /id="floating-cta-title"[^>]*>[\s\S]*class="md:hidden"[^>]*>How can we help\?<\/span>[\s\S]*class="hidden md:inline"[^>]*>Speak with an Advisor<\/span>[\s\S]*<\/h3>/);
});

test("closes the normal-motion mobile advisor faster than it opens", () => {
  assert.match(html, /#floating-cta-container\.advisor-menu-open #floating-cta-menu\s*\{[\s\S]*transform 280ms/);
  assert.match(html, /#floating-cta-container:not\(\.advisor-menu-open\) #floating-cta-menu\s*\{[\s\S]*transition:[^;]*transform 200ms/);
  assert.match(html, /#floating-cta-container:not\(\.advisor-menu-open\) #floating-cta-backdrop\s*\{[\s\S]*transition:[^;]*opacity 180ms/);
});

test("keeps the compact concierge below the recorded mobile height target without changing the desktop popup", () => {
  const mobileCss = extractCssBlock(html, "@media (max-width: 767px)");

  assert.match(html, /\.advisor-booking-primary,\s*\.advisor-booking-secondary\s*\{[\s\S]*min-height:\s*2\.75rem/);
  assert.match(mobileCss, /\.advisor-sheet-header\s*\{[^}]*padding:\s*0\.5rem 3rem 0\.25rem\s*;[^}]*\}/);
  assert.match(html, /\.advisor-sheet-header #floating-cta-close\s*\{[\s\S]*position:\s*absolute/);
  assert.match(html, /#floating-cta-title\s*\{[\s\S]*line-height:\s*1\.125rem/);
  assert.match(html, /\.advisor-sheet-subtitle\s*\{[\s\S]*line-height:\s*0\.75rem/);
  assert.match(html, /#floating-cta-container\.advisor-menu-open #floating-cta-menu\s*\{[\s\S]*padding:\s*0 0\.75rem max\(0\.25rem, env\(safe-area-inset-bottom\)\)/);
  assert.match(html, /id="floating-cta-handle"[^>]*class="[^"]*md:hidden/);
  assert.match(html, /class="advisor-sheet-subtitle[^"]*md:hidden/);
  assert.match(html, /id="floating-cta-close"[^>]*class="[^"]*h-11[^"]*w-11/);
  assert.doesNotMatch(html, /id="floating-cta-close"[^>]*class="[^"]*md:h-auto|id="floating-cta-close"[^>]*class="[^"]*md:w-auto|id="floating-cta-close"[^>]*class="[^"]*md:p-1/);
});

test("scopes reduced concierge motion to mobile open and closing states", () => {
  assert.match(html, /@media \(max-width:\s*767px\) and \(prefers-reduced-motion:\s*reduce\)/);
  assert.match(html, /#floating-cta-container\.advisor-menu-open #floating-cta-menu,[\s\S]*#floating-cta-menu\.opacity-0,[\s\S]*#floating-cta-container\.advisor-menu-open #floating-cta-backdrop,[\s\S]*#floating-cta-backdrop\.opacity-0\s*\{[\s\S]*transition-duration:\s*0\.01ms/);
  assert.match(html, /#floating-cta-container\.advisor-menu-open #floating-cta-menu,[\s\S]*#floating-cta-menu\.opacity-0\s*\{[\s\S]*transform:\s*translateY\(0\) scale\(1\)/);
  assert.match(html, /transition-duration:\s*0\.01ms !important/);
});

test("keeps desktop consultation trigger ping positioning in the shared icon wrapper", () => {
  const mobileStart = html.indexOf('@media (max-width: 767px)');
  const nextMedia = html.indexOf('@media ', mobileStart + 1);
  const sharedStyles = html.slice(0, mobileStart);
  const mobileStyles = html.slice(mobileStart, nextMedia);

  assert.match(sharedStyles, /\.advisor-trigger-icon\s*\{[^}]*position:\s*relative;/);
  assert.match(mobileStyles, /\.advisor-trigger-icon\s*\{[^}]*display:\s*grid;[^}]*place-items:\s*center;/);
});

test("keeps the closed mobile consultation trigger circular while it transitions into the results-hidden state", () => {
  const triggerStart = html.indexOf('id="floating-cta-toggle"');
  const triggerEnd = html.indexOf('</button>', triggerStart);
  const trigger = html.slice(triggerStart, triggerEnd);
  const mobileStart = html.indexOf('@media (max-width: 767px)');
  const nextMedia = html.indexOf('@media ', mobileStart + 1);
  const mobileStyles = html.slice(mobileStart, nextMedia);

  assert.match(trigger, /class="[^"]*advisor-trigger-calendar[^"]*"[^>]*aria-hidden="true"/);
  assert.match(trigger, /class="[^"]*advisor-trigger-phone[^"]*"[^>]*aria-hidden="true"/);
  assert.match(trigger, /id="floating-cta-ping"/);
  assert.match(trigger, /id="floating-cta-toggle-content"[^>]*>[\s\S]*?<span class="advisor-trigger-icon">[\s\S]*?advisor-trigger-calendar[^>]*w-\[22px\][^>]*h-\[22px\]/);
  assert.doesNotMatch(trigger, /<div class="relative">\s*<div>\s*<svg class="lucide advisor-trigger-calendar/);
  assert.match(
    mobileStyles,
    /#floating-cta-container:not\(\.advisor-menu-open\) #floating-cta-toggle\s*\{[^}]*width:\s*3\.5rem;[^}]*height:\s*3\.5rem;[^}]*border:\s*1px solid rgb\(255 255 255 \/ 0\.76\);[^}]*box-shadow:\s*0 8px 22px rgb\(67 56 202 \/ 0\.2\);/
  );
  assert.match(mobileStyles, /#floating-cta-container:not\(\.advisor-menu-open\) #floating-cta-toggle-content\s*\{[^}]*display:\s*grid;[^}]*place-items:\s*center;/);
  assert.match(mobileStyles, /\.advisor-trigger-icon\s*\{[^}]*display:\s*grid;[^}]*place-items:\s*center;[^}]*width:\s*100%;[^}]*height:\s*100%;/);
  assert.match(mobileStyles, /\.advisor-trigger-calendar\s*\{[^}]*display:\s*block;[^}]*margin:\s*0;/);
  assert.doesNotMatch(
    mobileStyles,
    /#floating-cta-container:not\(\.advisor-menu-open\) #floating-cta-toggle\s*\{[^}]*border:\s*2px/
  );
  assert.match(mobileStyles, /\.advisor-trigger-phone,[\s\S]*#floating-cta-ping\s*\{[\s\S]*display:\s*none/);
  assert.match(
    mobileStyles,
    /#floating-cta-container:not\(\.advisor-menu-open\) #floating-cta-toggle:focus-visible\s*\{[^}]*box-shadow:\s*0 8px 22px rgb\(67 56 202 \/ 0\.2\),\s*0 0 0 3px rgb\(99 102 241 \/ 0\.5\);/
  );
  assert.match(mobileStyles, /#floating-cta-container:not\(\.advisor-menu-open\) #floating-cta-toggle:active\s*\{[\s\S]*transform:\s*scale\(0\.96\)/);
  const sharedStyles = html.slice(0, mobileStart);
  assert.match(sharedStyles, /\.advisor-trigger-calendar\s*\{\s*display:\s*none;\s*\}/);
  assert.doesNotMatch(sharedStyles, /\.advisor-trigger-phone\s*\{[\s\S]*display:\s*none|#floating-cta-ping\s*\{[\s\S]*display:\s*none/);

  const mobileCss = mobileStyles;
  assert.match(html, /@media \(max-width:\s*767px\)[\s\S]*#floating-cta-container:not\(\.advisor-menu-open\)\s*\{[\s\S]*left:\s*auto;[\s\S]*width:\s*3\.5rem/);
  assert.match(html, /#floating-cta-container:not\(\.advisor-menu-open\) #floating-cta-toggle\s*\{[\s\S]*width:\s*3\.5rem;[\s\S]*height:\s*3\.5rem/);
  assert.match(html, /#floating-cta-container:not\(\.advisor-menu-open\) #floating-cta-toggle-content\s*\{[\s\S]*width:\s*3\.5rem;[\s\S]*height:\s*3\.5rem;[\s\S]*padding:\s*0/);
  assert.match(html, /#floating-cta-container:not\(\.advisor-menu-open\) #floating-cta-label,[\s\S]*#floating-cta-chevron\s*\{[\s\S]*display:\s*none/);
  assert.doesNotMatch(mobileCss, /#floating-cta-container:not\(\.advisor-menu-open\):not\(\.results-advisor-hidden\)/);
  assert.match(html, /id="floating-cta-toggle"[^>]*aria-label="Speak with an Academic Advisor"/);
  assert.ok(mobileCss.length > 0);
});

test("coordinates results visibility, modal focus, and desktop preservation", () => {
  const controller = html.slice(html.indexOf("// Floating CTA Logic"), html.indexOf("// Scroll reveal observer"));
  assert.match(controller, /function setFloatingCtaOpen\(nextOpen/);
  assert.match(controller, /results-advisor-hidden/);
  assert.match(controller, /event\.key === 'Escape'/);
  assert.match(controller, /event\.key === 'Tab'/);
  assert.match(controller, /floatingCtaToggle\?\.focus/);
  assert.match(controller, /resultsAdvisorMedia\.matches/);
});

const floatingCtaStart = html.indexOf("// Floating CTA Logic");
const floatingCtaEnd = html.indexOf("  </script>", floatingCtaStart);
const floatingCtaSource = html.slice(floatingCtaStart, floatingCtaEnd);

function createResultsAdvisorHarness({ mobile = true } = {}) {
  const observers = [];
  const mediaListeners = [];
  const documentListeners = new Map();
  const documentState = { activeElement: null };
  const toggleAttributes = new Map([["aria-expanded", "false"]]);
  const classList = (initial = []) => {
    const classes = new Set(initial);
    return {
      add: (...tokens) => tokens.forEach(token => classes.add(token)),
      remove: (...tokens) => tokens.forEach(token => classes.delete(token)),
      toggle: (token, force) => {
        const enabled = force ?? !classes.has(token);
        if (enabled) classes.add(token); else classes.delete(token);
        return enabled;
      },
      contains: token => classes.has(token),
    };
  };
  const focusableElements = ["floating-cta-close", "advisor-booking-link", "advisor-whatsapp-link"].map(id => ({
    id,
    disabled: false,
    focused: false,
    hasAttribute(name) { return name === "disabled" && this.disabled; },
    focus() { this.focused = true; },
  }));
  const elements = {
    "results-section": { id: "results-section" },
    "floating-cta-container": { classList: classList(["opacity-0", "translate-y-8"]) },
    "floating-cta-menu": {
      classList: classList(),
      querySelectorAll: () => focusableElements,
    },
    "floating-cta-backdrop": { classList: classList() },
    "floating-cta-ping": { style: {} },
    "floating-cta-chevron": { classList: classList() },
    "floating-cta-toggle": {
      classList: classList(),
      setAttribute: (name, value) => toggleAttributes.set(name, value),
      getAttribute: name => toggleAttributes.get(name) ?? null,
      focus() { this.focused = true; },
      focused: false,
    },
  };
  const mediaQuery = {
    matches: mobile,
    addEventListener(type, listener) {
      if (type === "change") mediaListeners.push(listener);
    },
    setMatches(matches) {
      this.matches = matches;
      mediaListeners.forEach(listener => listener({ matches }));
    },
  };
  class HarnessIntersectionObserver {
    constructor(callback, options) {
      this.callback = callback;
      this.options = options;
      this.observed = [];
      observers.push(this);
    }
    observe(element) { this.observed.push(element); }
    intersect(isIntersecting, { bottom = isIntersecting ? 100 : -1 } = {}) {
      this.callback([{ isIntersecting, boundingClientRect: { bottom }, target: elements["results-section"] }]);
    }
  }
  const windowListeners = new Map();
  const scheduledTimeouts = [];
  const window = {
    scrollY: 0,
    matchMedia: () => mediaQuery,
    addEventListener(type, listener) { windowListeners.set(type, listener); },
    setTimeout() {},
  };
  runInNewContext(floatingCtaSource, {
    IntersectionObserver: HarnessIntersectionObserver,
    document: {
      getElementById: id => elements[id] ?? null,
      addEventListener(type, listener) { documentListeners.set(type, listener); },
      get activeElement() { return documentState.activeElement; },
    },
    resultsSection: elements["results-section"],
    setTimeout(callback) { scheduledTimeouts.push(callback); },
    window,
  });
  return {
    container: elements["floating-cta-container"],
    ping: elements["floating-cta-ping"],
    toggle: elements["floating-cta-toggle"],
    menu: elements["floating-cta-menu"],
    focusableElements,
    intersect(isIntersecting, geometry) { observers.at(-1)?.intersect(isIntersecting, geometry); },
    scroll(y) {
      window.scrollY = y;
      windowListeners.get("scroll")?.();
    },
    runRevealTimer() { scheduledTimeouts[0]?.(); },
    toggleMenu() { window.toggleFloatingCTA(); },
    mediaChange(matches) { mediaQuery.setMatches(matches); },
    keydown(key, { shiftKey = false, activeElement } = {}) {
      documentState.activeElement = activeElement ?? null;
      const event = { key, shiftKey, target: activeElement, prevented: false, preventDefault() { this.prevented = true; } };
      documentListeners.get("keydown")?.(event);
      return event;
    },
  };
}

test("reveals the mobile advisor only after Results has been entered and exited", () => {
  const mobile = createResultsAdvisorHarness();

  mobile.scroll(301);
  mobile.runRevealTimer();
  assert.equal(mobile.container.classList.contains("opacity-0"), true);

  mobile.intersect(true);
  assert.equal(mobile.container.classList.contains("results-advisor-hidden"), true);
  assert.equal(mobile.container.classList.contains("opacity-0"), true);

  mobile.intersect(false);
  assert.equal(mobile.container.classList.contains("results-advisor-hidden"), false);
  assert.equal(mobile.container.classList.contains("opacity-0"), false);
  assert.equal(mobile.container.classList.contains("translate-y-8"), false);
});

test("hides the mobile advisor throughout results and restores its full trigger after exit", () => {
  const mobile = createResultsAdvisorHarness();
  mobile.toggleMenu();
  assert.equal(mobile.container.classList.contains("advisor-menu-open"), true);

  mobile.intersect(true);
  assert.equal(mobile.container.classList.contains("results-advisor-hidden"), true);
  assert.equal(mobile.container.classList.contains("advisor-menu-open"), false);
  assert.equal(mobile.toggle.getAttribute("aria-expanded"), "false");
  assert.equal(mobile.toggle.focused, false);

  mobile.intersect(false);
  assert.equal(mobile.container.classList.contains("results-advisor-hidden"), false);

  mobile.toggleMenu();
  assert.equal(mobile.container.classList.contains("advisor-menu-open"), true);
  assert.equal(mobile.toggle.getAttribute("aria-expanded"), "true");
  assert.equal(mobile.focusableElements[0].focused, true);

  const tabForward = mobile.keydown("Tab", { activeElement: mobile.focusableElements.at(-1) });
  assert.equal(tabForward.prevented, true);
  assert.equal(mobile.focusableElements[0].focused, true);
  const tabBackward = mobile.keydown("Tab", { shiftKey: true, activeElement: mobile.focusableElements[0] });
  assert.equal(tabBackward.prevented, true);
  assert.equal(mobile.focusableElements.at(-1).focused, true);

  mobile.keydown("Escape");
  assert.equal(mobile.container.classList.contains("advisor-menu-open"), false);
  assert.equal(mobile.toggle.getAttribute("aria-expanded"), "false");
  assert.equal(mobile.toggle.focused, true);
});

test("keeps desktop advisor popup behavior when a media change reaches 768px", () => {
  const mobile = createResultsAdvisorHarness();
  mobile.intersect(true);
  assert.equal(mobile.container.classList.contains("results-advisor-hidden"), true);

  mobile.mediaChange(false);
  assert.equal(mobile.container.classList.contains("results-advisor-hidden"), false);
  mobile.toggleMenu();
  assert.equal(mobile.container.classList.contains("advisor-menu-open"), true);
  assert.equal(mobile.toggle.getAttribute("aria-expanded"), "true");

  const desktop = createResultsAdvisorHarness({ mobile: false });
  desktop.intersect(true);
  assert.equal(desktop.container.classList.contains("results-advisor-hidden"), false);
});

test("keeps the advisor ping hidden after mobile close and restores it at desktop width", () => {
  const mobile = createResultsAdvisorHarness();

  mobile.toggleMenu();
  assert.equal(mobile.ping.style.display, "none");

  mobile.toggleMenu();
  assert.equal(mobile.ping.style.display, "none");

  mobile.mediaChange(false);
  assert.equal(mobile.ping.style.display, "flex");
});

test("uses the premium methodology card system without saturated utility bars", () => {
  const section = html.match(/<section[^>]*id="methodology-section"[\s\S]*?<\/section>/)?.[0] ?? "";
  assert.match(section, /class="[^"]*methodology-grid/);
  assert.equal((section.match(/class="[^"]*methodology-card\b/g) ?? []).length, 6);
  assert.equal((section.match(/methodology-icon/g) ?? []).length, 6);
  assert.equal((section.match(/methodology-tier/g) ?? []).length, 0);
  assert.doesNotMatch(section, /h-2 w-full bg-(?:blue|indigo|red|emerald|pink|purple)-500/);
  assert.match(section, />Clear Progress Tracking<\/h3>/);
  assert.doesNotMatch(section, />Clear Progress Tracking Dashboard<\/h3>/);
});

test("gives methodology cards one calm icon style with no rainbow accents", () => {
  const section = html.match(/<section[^>]*id="methodology-section"[\s\S]*?<\/section>/)?.[0] ?? "";
  assert.equal((section.match(/class='methodology-icon'/g) ?? []).length, 6);
  assert.doesNotMatch(section, /methodology-card-accent|accent-(?:blue|indigo|rose|emerald|fuchsia|violet)|icon-(?:blue|rose|emerald|fuchsia|violet)/);
  assert.doesNotMatch(html, /\.(?:accent|icon)-(?:blue|rose|emerald|fuchsia|violet)\s*\{/);
  assert.match(html, /\.methodology-icon\s*\{[^}]*background:[^}]*color:\s*#4f46e5/);
  assert.match(html, /html\.dark \.methodology-icon\s*\{[^}]*color:\s*#a5b4fc/);
  assert.equal((section.match(/methodology-tier/g) ?? []).length, 0);
});

test("keeps premium card spacing after removing repeated tiers", () => {
  assert.match(html, /\.methodology-card-body\s*>\s*\.flex-1\s*\{\s*margin-top:\s*1\.25rem;/);
  const mobile = extractCssBlock(html, "@media (max-width: 767px)");
  assert.match(mobile, /\.methodology-card-body\s*>\s*\.flex-1\s*\{\s*display:\s*contents;/);
  assert.doesNotMatch(html, /\.methodology-tier\s*\{/);
});

test("keeps methodology cards balanced across responsive layouts", () => {
  assert.match(html, /\.methodology-card\s*\{[\s\S]*border-radius:[\s\S]*box-shadow:/);
  assert.match(html, /@media \(max-width:\s*767px\)[\s\S]*\.methodology-card-body\s*\{[\s\S]*padding:/);
});

test("reveals methodology cards with deterministic fail-open motion", () => {
  assert.match(html, /\.methodology-motion-ready \.methodology-card:not\(\.methodology-visible\)/);
  assert.match(html, /translateY\((?:20px|1\.25rem)\)/);
  assert.doesNotMatch(html, /\.methodology-motion-ready \.methodology-card:not\(\.methodology-visible\)[^{]*\{[^}]*scale\(/);
  assert.match(html, /--methodology-delay/);
  assert.match(html, /dataset\.methodologyIndex/);
  assert.match(html, /methodologyObserver\.unobserve\(entry\.target\)/);
});

test("limits methodology hover and neutralizes all reduced motion", () => {
  assert.match(html, /@media \(hover:\s*hover\) and \(pointer:\s*fine\)[\s\S]*\.methodology-card:hover/);
  assert.match(html, /translateY\(-2px\)/);
  assert.match(html, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*\.methodology-card[\s\S]*transition:\s*none[\s\S]*transform:\s*none/);
  assert.match(html, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*\.methodology-icon[\s\S]*transform:\s*none/);
});

const methodologyMotionStart = html.indexOf("const methodologySection = document.getElementById('methodology-section')");
const methodologyMotionEnd = html.indexOf("  </script>", methodologyMotionStart);
const methodologyMotionSource = html.slice(methodologyMotionStart, methodologyMotionEnd);

function createMethodologyMotionHarness({ width = 768, constructorThrows = false } = {}) {
  const sectionClasses = new Set();
  const cards = Array.from({ length: 6 }, (_, index) => ({
    dataset: { methodologyIndex: String(index) },
    classList: { add() {} },
    style: {
      values: new Map(),
      setProperty(name, value) { this.values.set(name, value); },
    },
  }));
  class HarnessIntersectionObserver {
    constructor() {
      if (constructorThrows) throw new Error("observer unavailable");
    }
    observe() {}
    unobserve() {}
  }
  const window = {
    IntersectionObserver: HarnessIntersectionObserver,
    matchMedia(query) {
      return { matches: query === '(prefers-reduced-motion: no-preference)' || (query === '(max-width: 767px)' ? width <= 767 : query === '(max-width: 1023px)' ? width <= 1023 : false) };
    },
  };
  let error = null;
  try {
    runInNewContext(methodologyMotionSource, {
      document: {
        getElementById: () => ({ classList: { add: token => sectionClasses.add(token), remove: token => sectionClasses.delete(token) } }),
        querySelectorAll: () => cards,
      },
      IntersectionObserver: HarnessIntersectionObserver,
      window,
    });
  } catch (caught) {
    error = caught;
  }
  return { cards, error, sectionClasses };
}

test("stages methodology cards by their visual column at mobile tablet and desktop widths", () => {
  const delays = width => createMethodologyMotionHarness({ width }).cards.map(card => card.style.values.get('--methodology-delay'));
  assert.deepEqual(delays(390), ['0ms', '20ms', '40ms', '40ms', '40ms', '40ms']);
  assert.deepEqual(delays(768), ['0ms', '70ms', '0ms', '70ms', '0ms', '70ms']);
  assert.deepEqual(delays(1440), ['0ms', '70ms', '140ms', '0ms', '70ms', '140ms']);
});

test("keeps methodology cards fail-open when observer construction fails", () => {
  const harness = createMethodologyMotionHarness({ constructorThrows: true });
  assert.equal(harness.error, null);
  assert.equal(harness.sectionClasses.has('methodology-motion-ready'), false);
});

test("constructs the methodology observer before enabling the hidden motion state", () => {
  assert.match(methodologyMotionSource, /const methodologyObserver = new IntersectionObserver[\s\S]*methodologySection\.classList\.add\('methodology-motion-ready'\)/);
});

test("keeps methodology content complete without group labels", () => {
  const section = html.match(/<section[^>]*id="methodology-section"[\s\S]*?<\/section>/)?.[0] ?? "";
  assert.equal((section.match(/methodology-description/g) ?? []).length, 6);
  assert.doesNotMatch(section, /methodology-mobile-group|Core Method|Ongoing Support/);
  assert.doesNotMatch(html, /\.methodology-mobile-group\s*\{/);
  assert.doesNotMatch(html, /methodology-description[^\n{]*(?:line-clamp|display:\s*none|visibility:\s*hidden)/);
});

test("compacts methodology cards only below the tablet breakpoint", () => {
  const mobile = extractCssBlock(html, "@media (max-width: 767px)");
  assert.match(mobile, /\.methodology-card-body\s*\{[\s\S]*display:\s*grid[\s\S]*grid-template-columns:\s*2\.75rem\s+minmax\(0,\s*1fr\)[\s\S]*padding:\s*1\.25rem/);
  assert.match(mobile, /\.methodology-icon\s*\{[\s\S]*width:\s*2\.75rem[\s\S]*height:\s*2\.75rem/);
  assert.match(mobile, /\.methodology-card-body\s*>\s*\.flex-1\s*\{\s*display:\s*contents/);
  assert.match(mobile, /\.methodology-description\s*\{[\s\S]*grid-column:\s*1\s*\/\s*-1/);
});

test("uses a functional premium closing CTA", () => {
  const start = html.indexOf("<!-- ----------------- Final CTA");
  const end = html.indexOf("<!-- ----------------- Footer", start);
  const section = html.slice(start, end);

  assert.match(section, /<section[^>]*id="closing-cta"/);
  assert.doesNotMatch(section, /\bscroll-reveal\b/);
  assert.match(section, /id="closing-cta-book"[^>]*onclick="openConsultationModal\(\)"/);
  assert.match(section, />\s*Book a Consultation\s*</);
  assert.match(section, /id="closing-cta-programs"[^>]*href="programs\/index\.html"/);
  assert.match(section, />\s*Explore Programs\s*</);
  assert.match(html, /<section[^>]*id="elite-programs"[^>]*surface-programs/);
  assert.equal((section.match(/class="closing-cta-stage\s/g) ?? []).length, 3);
  assert.match(section, /closing-cta-stage-heading/);
  assert.match(section, /closing-cta-stage-copy/);
  assert.match(section, /closing-cta-stage-actions/);
  assert.match(section, /focus-visible:ring-2[^"\n]*focus-visible:ring-indigo-300/);
  assert.doesNotMatch(section, /shadow-\[0_0_20px|hover:shadow-\[0_0_30px|hover:-translate-y-1/);
});

test("defines restrained reduced-motion-safe closing CTA stages", () => {
  const cssStart = html.indexOf("/* Closing CTA refinement */");
  assert.notEqual(cssStart, -1, "Closing CTA CSS marker is missing");
  const css = html.slice(cssStart, html.indexOf("</style>", cssStart));
  const normalMotion = extractCssBlock(css, "@media (prefers-reduced-motion: no-preference)");
  const hiddenStage = extractCssBlock(normalMotion, "#closing-cta.closing-cta-motion-ready .closing-cta-stage");
  const visibleStage = extractCssBlock(normalMotion, "#closing-cta.closing-cta-motion-ready.is-visible .closing-cta-stage");
  const reducedMotion = extractCssBlock(css, "@media (prefers-reduced-motion: reduce)");

  assert.match(hiddenStage, /opacity:\s*0/);
  assert.match(hiddenStage, /translateY\(18px\)/);
  assert.match(hiddenStage, /560ms cubic-bezier\(0\.22,\s*1,\s*0\.36,\s*1\)/);
  assert.match(visibleStage, /opacity:\s*1/);
  assert.match(visibleStage, /transform:\s*none/);
  assert.match(visibleStage, /will-change:\s*auto/);
  assert.match(extractCssBlock(normalMotion, "#closing-cta.closing-cta-motion-ready .closing-cta-stage-heading"), /transition-delay:\s*0ms/);
  assert.match(extractCssBlock(normalMotion, "#closing-cta.closing-cta-motion-ready .closing-cta-stage-copy"), /transition-delay:\s*70ms/);
  assert.match(extractCssBlock(normalMotion, "#closing-cta.closing-cta-motion-ready .closing-cta-stage-actions"), /transition-delay:\s*140ms/);
  assert.match(extractCssBlock(reducedMotion, "#closing-cta .closing-cta-stage"), /opacity:\s*1[\s\S]*transform:\s*none[\s\S]*transition:\s*none/);
});

const closingCtaMotionStart = html.indexOf("// Closing CTA staged reveal");
const closingCtaMotionEnd = html.indexOf("</script>", closingCtaMotionStart);
const closingCtaMotionSource = html.slice(closingCtaMotionStart, closingCtaMotionEnd);

function createClosingCtaHarness({ reducedMotion = false, constructorThrows = false } = {}) {
  const classes = new Set();
  const section = {
    classList: {
      add: token => classes.add(token),
      remove: token => classes.delete(token),
      contains: token => classes.has(token),
    },
  };
  let observerCallback = null;
  let observed = false;
  let unobserved = false;
  class HarnessIntersectionObserver {
    constructor(callback) {
      if (constructorThrows) throw new Error("observer unavailable");
      observerCallback = callback;
    }
    observe(target) { observed = target === section; }
    unobserve(target) { unobserved = target === section; }
  }
  let error = null;
  try {
    runInNewContext(closingCtaMotionSource, {
      document: { getElementById: id => id === "closing-cta" ? section : null },
      window: {
        IntersectionObserver: HarnessIntersectionObserver,
        matchMedia: () => ({ matches: reducedMotion }),
      },
      IntersectionObserver: HarnessIntersectionObserver,
    });
  } catch (caught) {
    error = caught;
  }
  return {
    classes,
    error,
    observed: () => observed,
    reveal() { observerCallback?.([{ isIntersecting: true, target: section }]); },
    unobserved: () => unobserved,
  };
}

test("reveals the closing CTA once and fails open", () => {
  const normal = createClosingCtaHarness();
  assert.equal(normal.error, null);
  assert.equal(normal.classes.has("closing-cta-motion-ready"), true);
  assert.equal(normal.observed(), true);
  normal.reveal();
  assert.equal(normal.classes.has("is-visible"), true);
  assert.equal(normal.unobserved(), true);

  const reduced = createClosingCtaHarness({ reducedMotion: true });
  assert.equal(reduced.error, null);
  assert.equal(reduced.classes.has("closing-cta-motion-ready"), false);
  assert.equal(reduced.observed(), false);

  const failed = createClosingCtaHarness({ constructorThrows: true });
  assert.equal(failed.error, null);
  assert.equal(failed.classes.has("closing-cta-motion-ready"), false);
});

test("places a semantic non-exclusive five-item FAQ accordion before the closing CTA", () => {
  const faqStart = html.indexOf('id="faq-section"');
  const closingStart = html.indexOf('id="closing-cta"');
  assert.notEqual(faqStart, -1, "FAQ section is missing");
  assert.ok(faqStart > html.indexOf("<!-- Facebook Review Proof End -->"));
  assert.ok(faqStart < closingStart);

  const faq = html.slice(faqStart, closingStart);
  assert.match(faq, /aria-labelledby="faq-heading"/);
  assert.equal((faq.match(/<details\b/g) ?? []).length, 5);
  assert.equal((faq.match(/<summary>/g) ?? []).length, 5);
  assert.doesNotMatch(faq, /<details[^>]*\bname=/);
  assert.doesNotMatch(faq, /<summary>[\s\S]*?<h[1-6]\b/);
});

test("includes SEO and OpenGraph share metadata and streamlined header navigation", () => {
  const head = html.slice(0, html.indexOf("</head>"));
  assert.match(head, /<meta name="description" content="[^"]+"/);
  assert.match(head, /<meta property="og:title" content="[^"]+"/);
  assert.match(head, /<meta property="og:description" content="[^"]+"/);

  const header = html.slice(html.indexOf("<header"), html.indexOf("</header>"));
  assert.doesNotMatch(header, /href="\/signup"/);
  assert.doesNotMatch(header, /Student Login/);
  const desktopHeader = header.slice(0, header.indexOf("<!-- Mobile Header -->"));
  assert.doesNotMatch(desktopHeader, /How It Works|href="mentors\.html"/);
  assert.doesNotMatch(desktopHeader, /grid-cols-\[1fr_auto_1fr\]/);
  assert.match(desktopHeader, /items-center justify-between/);
  assert.match(desktopHeader, /href="login\.html"[^>]*>\s*Sign In\s*<\/a>/);
  assert.match(header, /href="signup\.html"/);
  assert.match(header, /popovertarget="mobile-nav-menu"/);
  assert.match(header, /id="mobile-nav-menu"[^>]*popover="auto"/);
});

test("exposes a two-level Programs mega-menu with all 22 AP courses, SAT formats, Olympiads, and tutoring levels", () => {
  const header = html.slice(html.indexOf("<header"), html.indexOf("</header>"));
  assert.equal((header.match(/data-mega-track="/g) ?? []).length, 6);
  assert.equal((header.match(/data-mega-panel="/g) ?? []).length, 6);
  assert.equal((header.match(/data-resource-track="/g) ?? []).length, 6);
  assert.equal((header.match(/data-resource-panel="/g) ?? []).length, 6);
  assert.match(html, /\.resources-mega-track\[aria-selected="true"\]/);
  assert.match(html, /function setResourceTrack\(index\)/);
  assert.match(html, /function queueMegaTrack\(index\)/, "Mega-menu should buffer diagonal hover intent");
  assert.match(html, /function queueResourceTrack\(index\)/, "Free Resources menu should buffer diagonal hover intent");
  assert.match(html, /\.mega-rail-surface\b/, "Mega-menu should use recessed rail surface");
  assert.match(html, /\.mega-footer-bar\b/, "Mega-menu should use full-width bottom utility bar");
  assert.equal((header.match(/class="mega-stage /g) ?? []).length, 2, "Both mega-menu stages should stack panels so switching tabs does not jump");
  assert.match(html, /\.mega-stage\s*\{\s*display:\s*grid;/, "Mega stage should be a grid");
  assert.match(html, /\.mega-stage > \[role="tabpanel"\]\s*\{\s*grid-area:\s*1 \/ 1;/, "Tab panels should share one grid cell so the stage takes the tallest panel's height");
  assert.match(html, /\.mega-stage > \[role="tabpanel"\]\[hidden\]\s*\{\s*display:\s*block;\s*visibility:\s*hidden;/, "Hidden panels should keep layout but stay invisible and unfocusable");

  const expectedNestedRoutes = [
    "programs/ap-biology.html", "programs/ap-chemistry.html", "programs/ap-physics-1.html", "programs/ap-physics-2.html",
    "programs/ap-physics-c-mechanics.html", "programs/ap-physics-c-em.html", "programs/ap-environmental-science.html",
    "programs/ap-precalculus.html", "programs/ap-calculus-ab.html", "programs/ap-calculus-bc.html", "programs/ap-statistics.html",
    "programs/ap-computer-science-a.html", "programs/ap-computer-science-principles.html",
    "programs/ap-microeconomics.html", "programs/ap-macroeconomics.html", "programs/ap-psychology.html",
    "programs/ap-english-language.html", "programs/ap-english-literature.html", "programs/ap-us-history.html",
    "programs/ap-world-history.html", "programs/ap-us-government.html", "programs/ap-human-geography.html",
    "programs/sat-act-prep.html", "programs/sat-prep.html", "programs/psat-national-merit.html", "programs/act-prep.html",
    "programs/mcat-dat-prep.html", "programs/mcat-prep.html", "programs/dat-prep.html",
    "programs/amc-8.html", "programs/mathcounts.html", "programs/amc-10.html", "programs/amc-12.html",
    "programs/aime.html", "programs/usamo.html", "programs/waterloo-cemc-contests.html",
    "programs/fma-physics.html", "programs/usapho-physics-olympiad.html", "programs/usnco-chemistry-olympiad.html",
    "programs/usabo-biology-olympiad.html", "programs/usaco-computing-olympiad.html",
    "programs/high-school-tutoring.html", "programs/ib-diploma-prep.html", "programs/university-tutoring.html",
    "programs/stem-research-mentorship.html", "programs/science-fair-isef-mentorship.html",
    "programs/early-admissions-summer-programs.html", "programs/college-admissions-counseling.html", "programs/medical-dental-admissions.html",
  ];
  for (const route of expectedNestedRoutes) {
    assert.ok(header.includes(`href="${route}"`), `Header mega-menu missing ${route}`);
  }
  assert.doesNotMatch(header, /href="programs\/(?:1-on-1-mentorship|live-cohorts|practice-courses)\.html"/, "Format overview links should live in the footer rather than cluttering the Programs dropdown bottom bar");
  assert.doesNotMatch(header, /href="books\//, "Low-ticket textbooks should only be in the bottom footer, not the top header");
  const footer = html.slice(html.indexOf("<footer"), html.indexOf("</footer>"));
  assert.match(footer, /href="books\/index\.html"/, "Footer should include Textbooks & Workbooks");
  for (const formatRoute of ["programs/1-on-1-mentorship.html", "programs/live-cohorts.html", "programs/practice-courses.html"]) {
    assert.ok(footer.includes(`href="${formatRoute}"`), `Footer missing format overview ${formatRoute}`);
  }

  for (const companyRoute of ["about.html", "methodology.html", "mentors.html", "results.html", "pricing.html", "schools.html", "faq.html", "contact.html", "careers.html", "login.html", "signup.html"]) {
    assert.ok(html.includes(`href="${companyRoute}"`), `Homepage missing company/support route ${companyRoute}`);
  }

  for (const seoRoute of [
    "resources/index.html",
    "practice/index.html", "practice/ap-practice-questions.html", "practice/ap-flashcards.html", "practice/university-stem-problems.html",
    "mock-exams/index.html", "mock-exams/digital-sat-diagnostic.html", "mock-exams/ap-diagnostics.html",
    "solutions/index.html", "solutions/ap-frq-solutions.html", "solutions/amc-aime-solutions.html", "solutions/waterloo-euclid-solutions.html", "solutions/olympiad-solutions.html",
    "tools/index.html", "tools/ap-score-calculators.html", "tools/digital-sat-score-calculator.html",
    "tools/amc-aime-cutoff-calculator.html", "tools/gpa-calculator.html", "tools/study-schedule-planner.html",
    "guides/index.html", "guides/stem-summer-programs.html", "guides/scholarships-and-merit-aid.html", "guides/college-admissions-roadmaps.html", "guides/parent-academic-guides.html", "guides/university-stem-guides.html", "guides/video-lessons.html",
    "workshops/index.html", "blog/index.html",
  ]) {
    assert.ok(header.includes(`href="${seoRoute}"`), `Free Resources header menu missing ${seoRoute}`);
  }

  assert.match(html, /<script type="application\/ld\+json">[\s\S]*"@type":\s*"EducationalOrganization"[\s\S]*"@type":\s*"FAQPage"/);
  assert.equal(existsSync(new URL("../sitemap.xml", import.meta.url)), true, "sitemap.xml should be generated on disk");

  assert.equal((html.match(/href="sitemap\.html"/g) ?? []).length, 1, "sitemap.html should only appear once in the bottom footer bar");
  assert.doesNotMatch(header, /href="sitemap\.html"/);
});

test("opens one site-wide booking flow: native dialog, one question per step, course-aware", async () => {
  const dialogMatch = html.match(/<dialog id="consultation-modal"[^>]*>([\s\S]*?)<\/dialog>/);
  assert.ok(dialogMatch, "consultation-modal <dialog> is missing");
  const [fullDialog] = dialogMatch;
  assert.match(fullDialog, /closedby="any"/);
  assert.match(fullDialog, /aria-labelledby="consultation-modal-title"/);
  assert.doesNotMatch(fullDialog.slice(0, fullDialog.indexOf(">") + 1), /role="dialog"|aria-modal/);
  assert.match(fullDialog, /Book a Call With Our Team/);
  assert.match(html, /<script type="application\/json" id="consultation-flow-data">/);
  assert.match(html, /window\.openConsultationModal = open;/);
  assert.match(html, /dialog:modal\s*\{\s*overscroll-behavior:\s*contain;\s*\}/);
  assert.match(html, /dialog::backdrop\s*\{[\s\S]*overflow:\s*hidden;[\s\S]*overscroll-behavior:\s*contain;/);
  assert.doesNotMatch(fullDialog, /free consultation|no-obligation|—/i);

  // The homepage copy is generated: it must match what the build produces
  const { renderConsultationFlow } = await import("../consultation_flow.mjs");
  assert.ok(html.includes(renderConsultationFlow("")), "index.html booking flow must be in sync with consultation_flow.mjs");

  // Course list: Phase 1 courses only, AP 1-on-1 price shown only for AP
  const data = JSON.parse(html.match(/<script type="application\/json" id="consultation-flow-data">([\s\S]*?)<\/script>/)[1]);
  assert.deepEqual(data.tracks.map(t => t.id), ["ap", "sat-act", "competition", "tutoring", "research-admissions"]);
  assert.equal(data.tracks[0].courses.length, 22);
  assert.ok(!("mcat" in data.courses) && !("medical-dental-admissions" in data.courses), "Phase 3 programs stay out of the booking flow");
  assert.equal(data.apFrom, "$1,490");
  assert.equal(data.courses["ap-biology"].trial, "programs/ap-biology/on-demand-course/#course-pricing");
  assert.equal(data.courses["ib-diploma-prep"].oneOnOneOnly, true);

  // Pages preset their course
  const chem = readFileSync(new URL("../programs/ap-chemistry.html", import.meta.url), "utf8");
  assert.match(chem, /window\.MYC_CONSULT_DEFAULT = \{"course":"ap-chemistry"\}/);
  const one = readFileSync(new URL("../programs/ap-biology-1-on-1.html", import.meta.url), "utf8");
  assert.match(one, /window\.MYC_CONSULT_DEFAULT = \{"course":"ap-biology","format":"1-on-1 Mentorship"\}/);
  const booking = readFileSync(new URL("../book-consultation.html", import.meta.url), "utf8");
  assert.doesNotMatch(booking, /Coming Soon/i);
  assert.match(booking, /openConsultationModal\(\)/);
});

test("wires every homepage navigation and Coming Soon link to an existing file on disk", () => {
  const hrefMatches = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(([, href]) => href);
  assert.ok(hrefMatches.length >= 80, "Expected full header/body/footer sitemap links");

  for (const href of hrefMatches) {
    assert.notEqual(href, "#", "Found unwired '#' link on homepage");
    if (href.startsWith("#")) {
      const id = href.slice(1);
      assert.ok(html.includes(`id="${id}"`), `Missing in-page anchor #${id}`);
      continue;
    }
    if (/^https?:\/\//.test(href)) continue;
    if (href.startsWith("${")) continue; // runtime template value (e.g. review platform profile)
    const cleanPath = href.split("?")[0].split("#")[0];
    const targetUrl = new URL(`../${cleanPath}`, import.meta.url);
    assert.equal(existsSync(targetUrl), true, `Missing target page on disk for href="${href}"`);
  }
});

test("renders live interactive All Programs Directory at programs/index.html with shared shell", () => {
  const programsDirUrl = new URL("../programs/index.html", import.meta.url);
  assert.equal(existsSync(programsDirUrl), true, "programs/index.html should exist on disk");
  const programsHtml = readFileSync(programsDirUrl, "utf8");

  assert.doesNotMatch(programsHtml, /Coming Soon/, "programs/index.html should be a live page, not Coming Soon");
  assert.match(programsHtml, /<a href="#main-heading" class="skip-link visually-hidden">Skip to main content<\/a>/);
  assert.match(programsHtml, /<h1 id="main-heading" tabindex="-1"/);
  assert.match(programsHtml, /<search aria-label="Filter programs by subject, track, or learning format">/);
  assert.match(programsHtml, /<input[\s\S]*type="search"[\s\S]*id="program-search"/);
  assert.match(programsHtml, /id="programs-live-announcer"[^>]*role="status"[^>]*aria-live="polite"/);
  assert.equal((programsHtml.match(/data-directory-section="/g) ?? []).length, 6, "Expected 6 program directory sections");
  assert.equal((programsHtml.match(/class="program-card-item"/g) ?? []).length, 47, "Expected all 47 program cards");
  assert.match(programsHtml, /<table\b[\s\S]*<caption class="sr-only">[\s\S]*<th scope="col"[\s\S]*<th scope="row"/);
  assert.match(programsHtml, /"@type":"CollectionPage"[\s\S]*"@type":"ItemList"/);

  // Shared interactive site shell checks on nested and root inner routes
  const nestedHeader = programsHtml.slice(programsHtml.indexOf("<header"), programsHtml.indexOf("</header>"));
  assert.equal((nestedHeader.match(/data-mega-track="/g) ?? []).length, 6);
  assert.equal((nestedHeader.match(/data-resource-track="/g) ?? []).length, 6);
  assert.doesNotMatch(nestedHeader, /href="\.\.\/books\//, "Low-ticket textbooks must stay out of shared header");
  assert.match(programsHtml, /<dialog id="consultation-modal" closedby="any"/);

  for (const [pageRel, baseDir] of [
    ["../programs/index.html", "../programs/"],
    ["../programs/ap-biology.html", "../programs/"],
    ["../pricing.html", "../"],
    ["../sitemap.html", "../"]
  ]) {
    const pageHtml = readFileSync(new URL(pageRel, import.meta.url), "utf8");
    const hrefs = [...pageHtml.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(([, h]) => h);
    assert.ok(hrefs.length >= 60, `Expected full shared header/footer links in ${pageRel}`);
    for (const href of hrefs) {
      if (href.startsWith("#")) {
        const anchorId = href.slice(1);
        assert.ok(pageHtml.includes(`id="${anchorId}"`), `Missing #${anchorId} in ${pageRel}`);
        continue;
      }
      if (/^https?:\/\/|^mailto:|^tel:/.test(href)) continue;
      const cleanRel = href.split("?")[0].split("#")[0];
      const resolvedUrl = new URL(cleanRel, new URL(baseDir, import.meta.url));
      assert.equal(existsSync(resolvedUrl), true, `Broken relative href="${href}" in ${pageRel}`);
    }
  }
});

test("enforces EdTech SEO metadata, connected Schema.org graphs, and Coming Soon noindex gating", async () => {
  const head = html.slice(0, html.indexOf("</head>"));
  assert.match(head, /<link rel="canonical" href="https:\/\/masteryourcourses\.com\/"\s*\/?>/);
  assert.match(head, /<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"\s*\/?>/);
  assert.match(head, /<meta property="og:url" content="https:\/\/masteryourcourses\.com\/"\s*\/?>/);
  assert.match(head, /<meta property="og:image" content="https:\/\/masteryourcourses\.com\/[^"]+"\s*\/?>/);
  assert.match(head, /<meta name="twitter:image" content="https:\/\/masteryourcourses\.com\/[^"]+"\s*\/?>/);

  // Parse and validate Homepage JSON-LD @graph
  const ldMatch = head.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/);
  assert.ok(ldMatch, "Homepage must contain JSON-LD structured data");
  const homeLd = JSON.parse(ldMatch[1]);
  assert.equal(homeLd["@context"], "https://schema.org");
  assert.ok(Array.isArray(homeLd["@graph"]), "Homepage JSON-LD should use @graph");

  const types = new Set(homeLd["@graph"].map(node => node["@type"]));
  for (const requiredType of ["EducationalOrganization", "WebSite", "WebPage", "ItemList", "Person", "VideoObject", "FAQPage"]) {
    assert.equal(types.has(requiredType), true, `Homepage @graph missing ${requiredType}`);
  }

  const orgNode = homeLd["@graph"].find(n => n["@type"] === "EducationalOrganization");
  assert.equal(orgNode["@id"], "https://masteryourcourses.com/#organization");
  const siteNode = homeLd["@graph"].find(n => n["@type"] === "WebSite");
  assert.equal(siteNode.potentialAction?.["@type"], "SearchAction");
  assert.equal(siteNode.potentialAction?.target?.urlTemplate, "https://masteryourcourses.com/programs/?q={search_term_string}");

  const faqNode = homeLd["@graph"].find(n => n["@type"] === "FAQPage");
  const visibleFaqCount = (html.slice(html.indexOf('id="faq-section"'), html.indexOf('id="closing-cta"')).match(/<details\b/g) ?? []).length;
  assert.equal(faqNode.mainEntity.length, visibleFaqCount, "FAQPage JSON-LD must match all visible homepage FAQs");

  // Validate live vs. Coming Soon robots directives and BreadcrumbList item URLs
  const programsHtml = readFileSync(new URL("../programs/index.html", import.meta.url), "utf8");
  assert.match(programsHtml, /<meta name="robots" content="index, follow/);
  assert.match(programsHtml, /<link rel="canonical" href="https:\/\/masteryourcourses\.com\/programs\/"\s*\/?>/);
  assert.match(programsHtml, /<meta property="og:image" content="https:\/\/masteryourcourses\.com\/[^"]+"/);

  const apChemFormatSoonHtml = readFileSync(new URL("../programs/ap-chemistry-1-on-1.html", import.meta.url), "utf8");
  assert.match(apChemFormatSoonHtml, /<meta name="robots" content="noindex, follow"\s*\/?>/, "Coming Soon pages must be noindex, follow");
  const apChemSoonHtml = readFileSync(new URL("../programs/ap-chemistry.html", import.meta.url), "utf8");
  assert.match(apChemSoonHtml, /<meta name="robots" content="index, follow/, "Advisor course pages are real pages and must be indexed");
  const apChemLdMatch = apChemSoonHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(apChemLdMatch, "Nested route should include BreadcrumbList JSON-LD");
  const apChemLd = JSON.parse(apChemLdMatch[1]);
  const crumbItems = apChemLd["@graph"].find(n => n["@type"] === "BreadcrumbList").itemListElement;
  assert.equal(crumbItems.length, 4);
  for (const crumb of crumbItems) {
    assert.match(crumb.item, /^https:\/\/masteryourcourses\.com\//, `Breadcrumb item "${crumb.name}" must have an absolute URL`);
  }

  // Validate sitemap.xml indexes live AP Biology pages while excluding unfinished Coming Soon placeholders
  const sitemapXml = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
  assert.match(sitemapXml, /<loc>https:\/\/masteryourcourses\.com\/<\/loc>/);
  assert.match(sitemapXml, /<loc>https:\/\/masteryourcourses\.com\/programs\/<\/loc>/);
  assert.match(sitemapXml, /<loc>https:\/\/masteryourcourses\.com\/programs\/ap-biology\/<\/loc>/);
  assert.match(sitemapXml, /<loc>https:\/\/masteryourcourses\.com\/programs\/ap-biology\/cohort\/<\/loc>/);
  assert.match(sitemapXml, /<loc>https:\/\/masteryourcourses\.com\/programs\/ap-biology\/1-on-1\/<\/loc>/);
  assert.doesNotMatch(sitemapXml, /ap-chemistry-(1-on-1|cohort|practice-course)\.html/, "Unfinished Coming Soon pages must not bloat sitemap.xml");
  assert.match(sitemapXml, /<loc>https:\/\/masteryourcourses\.com\/programs\/ap-chemistry\/<\/loc>/, "Advisor course pages belong in sitemap.xml");
  assert.match(sitemapXml, /<loc>https:\/\/masteryourcourses\.com\/programs\/ap-biology\/on-demand-course\/<\/loc>/, "Launched AP Biology On-Demand course must be in sitemap.xml");

  // Validate reusable EdTech schema builders for upcoming Course, Book, Tool, Guide & Event pages
  const schemas = await import("../seo_schemas.mjs");
  const courseGraph = schemas.buildCoursePageGraph({
    routePath: "programs/ap-biology.html",
    breadcrumb: ["Programs", "AP Prep", "AP Biology"],
    title: "AP Biology Tutoring & Exam Prep",
    description: "First-principles AP Biology prep.",
    courseCode: "AP-BIO",
    instructorIds: ["https://masteryourcourses.com/#mentor-zoey"],
    faqs: [{ question: "When does AP Bio start?", answer: "Fall, winter, and spring." }]
  });
  assert.ok(courseGraph["@graph"].some(n => n["@type"] === "Course" && n.hasCourseInstance.length === 3));
  assert.ok(schemas.buildBookProductGraph({ routePath: "books/ap-prep-books.html", breadcrumb: ["Textbooks & Workbooks", "AP Books"], title: "AP Bio Workbook", description: "Workbook", price: "39.00" })["@graph"].some(n => Array.isArray(n["@type"]) && n["@type"].includes("Book")));
  assert.ok(schemas.buildToolAppGraph({ routePath: "tools/ap-score-calculators.html", breadcrumb: ["Free Resources", "Tools & Calculators", "AP Score Calculators"], title: "AP Score Calculator", description: "Calculator" })["@graph"].some(n => n["@type"] === "WebApplication"));
  assert.ok(schemas.buildLearningResourceGraph({ routePath: "solutions/ap-frq-solutions.html", breadcrumb: ["Free Resources", "Past Exam Solutions", "AP FRQs"], title: "AP FRQ Solutions", description: "Solutions" })["@graph"].some(n => Array.isArray(n["@type"]) && n["@type"].includes("LearningResource")));
  assert.ok(schemas.buildEducationEventGraph({ routePath: "workshops/index.html", breadcrumb: ["Free Resources", "Workshops"], title: "AP Bio Review", description: "Live review" })["@graph"].some(n => n["@type"] === "EducationEvent"));
});

test("renders live Student & Parent Sign In and Create Account pages with Masumeh Rajaie testimonial", () => {
  const loginHtml = readFileSync(new URL("../login.html", import.meta.url), "utf8");
  const signupHtml = readFileSync(new URL("../signup.html", import.meta.url), "utf8");

  for (const [name, pageHtml] of [["login.html", loginHtml], ["signup.html", signupHtml]]) {
    assert.doesNotMatch(pageHtml, /Coming Soon/, `${name} should be a live page`);
    assert.match(pageHtml, /<meta name="robots" content="noindex, follow"\s*\/?>/, `${name} should stay noindex, follow`);
    assert.match(pageHtml, /grid grid-cols-1 md:grid-cols-12/, `${name} must use side-by-side grid with dark showcase first on the left and form on the right`);
    assert.ok(pageHtml.indexOf("<aside") < pageHtml.indexOf("<main"), `${name} must place left showcase <aside> before right <main> form`);
    assert.doesNotMatch(pageHtml, /auth-showcase-grid/, `${name} should keep the dark navy showcase smooth and free of dot-grid textures`);
    assert.doesNotMatch(pageHtml, /id="programs-mega-menu"/, `${name} should use distraction-free auth header without marketing mega-menus`);
    assert.doesNotMatch(pageHtml, /Pick up right where you left off/, `${name} should omit redundant marketing copy`);
    assert.match(pageHtml, /Masumeh Rajaie/, `${name} must feature Masumeh Rajaie`);
    assert.match(pageHtml, /U of T &bull; Astronomy and Astrophysics Student/, `${name} must show U of T attribution`);
    assert.match(pageHtml, /Sumit one of the tutors helped me a lot with my work/, `${name} must include Masumeh quote`);
    assert.match(pageHtml, /src="(?:\.\/)?testimonies\/Masumeh_Rajaie\.jpeg"/, `${name} must wire Masumeh portrait slot`);
    assert.match(pageHtml, /data-toggle-password=/, `${name} must include Show/Hide password toggle`);
    assert.match(pageHtml, /:is\(:user-invalid, \.user-invalid-fallback\)/, `${name} must defer validation until interaction`);
  }

  // Sign-In specific autofill semantics
  assert.match(loginHtml, /<input[\s\S]*id="signin-email"[\s\S]*type="email"|\btype="email"[\s\S]*id="signin-email"/);
  assert.match(loginHtml, /id="signin-email"[\s\S]*autocomplete="username"/);
  assert.match(loginHtml, /id="signin-password"[\s\S]*autocomplete="current-password"/);
  assert.match(loginHtml, /href="\.\/signup\.html"/);

  // Sign-Up specific autofill, Student/Parent role radios, and non-duplicated password rules
  assert.doesNotMatch(signupHtml, /role-card-radio[^>]*visually-hidden/, "Role radio inputs must stay permanently hidden without un-clipping on :focus-within/:active");
  assert.match(signupHtml, /\.role-card-radio\s*\{[\s\S]*opacity:\s*0;[\s\S]*pointer-events:\s*none;/);
  assert.match(signupHtml, /name="account_role" value="student"/);
  assert.match(signupHtml, /name="account_role" value="parent"/);
  assert.match(signupHtml, /id="signup-name"[\s\S]*autocomplete="name"/);
  assert.match(signupHtml, /id="signup-email"[\s\S]*autocomplete="username"/);
  assert.match(signupHtml, /id="signup-password"[\s\S]*autocomplete="new-password"/);
  assert.doesNotMatch(signupHtml, /confirm-password/i, "Sign-up should not double up password inputs");
});

test("polishes Outlier Results section with tabular numerals, fluid clamp sizing, dark-mode centerpiece contrast, and proof link", () => {
  const results = html.match(/<section id="results-section"[\s\S]*?<\/section>/)?.[0] ?? "";
  assert.ok(results, "results-section must exist");
  assert.doesNotMatch(results, /dark:bg-zinc-900/, "Results cards should use distinct secondary and featured surfaces");
  assert.equal((results.match(/class="results-stat-value\b/g) ?? []).length, 3);
  assert.equal((results.match(/class="results-card-secondary\b/g) ?? []).length, 2);
  assert.equal((results.match(/class="results-card-featured\b/g) ?? []).length, 1);
  assert.match(results, /rounded-2xl sm:rounded-full/);
  assert.match(results, /href="results\.html"[^>]*>Explore student score jumps &amp; stories &rarr;<\/a>/);

  assert.match(html, /\.results-stat-value\s*\{[\s\S]*font-size:\s*clamp\(2\.75rem,\s*1\.5rem \+ 3\.4vw,\s*4\.5rem\);[\s\S]*font-variant-numeric:\s*tabular-nums;/);
  assert.match(html, /html\.dark \.results-card-featured\s*\{[\s\S]*#132142[\s\S]*rgb\(52 211 153 \/ 0\.42\)/);
});

function assertCourseHub(hubHtml, hubFile, subFile, sitemapXml, isFull, phase = 1) {
  if (isFull) {
    assert.match(hubHtml, /id="ap-delivery-paths"/, `${hubFile} must present 3-way delivery path chooser`);
    assert.ok(hubHtml.includes(`href="../programs/${subFile}"`), `${hubFile} must link to ${subFile}`);
    return;
  }
  // Advisor course page: indexed, one request pop-up tied to the course, no links to unbuilt format pages
  if (phase === 1) {
    assert.match(hubHtml, /<meta name="robots" content="index, follow/, `${hubFile} must be indexed`);
    assert.match(sitemapXml, new RegExp(`/${publicPath(`programs/${hubFile}`)}<`), `${hubFile} must be in sitemap.xml`);
  } else {
    assert.match(hubHtml, /<meta name="robots" content="noindex, follow"/, `Phase ${phase} ${hubFile} must stay out of search`);
    assert.doesNotMatch(sitemapXml, new RegExp(`/${publicPath(`programs/${hubFile}`)}<`), `Phase ${phase} ${hubFile} must stay out of sitemap.xml`);
  }
  assert.match(hubHtml, /<dialog id="consultation-modal"/, `${hubFile} must include the booking flow`);
  assert.match(hubHtml, /window\.MYC_CONSULT_DEFAULT = \{"course":"[a-z0-9-]+"\}/, `${hubFile} must preset its course in the booking flow`);
  assert.equal((hubHtml.match(/data-open-consultation data-format=/g) ?? []).length, 3, `${hubFile} must offer one booking button per format`);
  assert.ok(!hubHtml.includes(`href="../programs/${subFile}"`), `${hubFile} must not link to unbuilt ${subFile}`);
  const main = hubHtml.slice(hubHtml.indexOf("<main"), hubHtml.indexOf("</main>"));
  assert.doesNotMatch(main, /—|free consultation|no-obligation|self[- ]paced/i, `${hubFile} copy rules`);
}

test("generates 22 AP Subject Comparison Hubs and 66 dedicated AP delivery placeholder pages with two-way navigation", async () => {
  const { AP_COURSES_CATALOG } = await import("../ap_courses_catalog.mjs");
  assert.equal(AP_COURSES_CATALOG.length, 22, "Expected all 22 AP courses in catalog");

  const sitemapXml = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");

  for (const course of AP_COURSES_CATALOG) {
    const hubUrl = new URL(`../programs/${course.slug}.html`, import.meta.url);
    assert.equal(existsSync(hubUrl), true, `Missing AP comparison hub for ${course.slug}`);
    const hubHtml = readFileSync(hubUrl, "utf8");

    for (const suffix of ["1-on-1", "cohort", "practice-course"]) {
      const subFile = `${course.slug}-${suffix}.html`;
      const subUrl = new URL(`../programs/${subFile}`, import.meta.url);
      assert.equal(existsSync(subUrl), true, `Missing AP delivery page programs/${subFile}`);
      assertCourseHub(hubHtml, `${course.slug}.html`, subFile, sitemapXml, course.slug === "ap-biology");

      const subHtml = readFileSync(subUrl, "utf8");
      const isLiveApBioDelivery = course.slug === "ap-biology";
      if (isLiveApBioDelivery) {
        assert.match(subHtml, /<meta name="robots" content="index, follow/);
        assert.match(sitemapXml, new RegExp(`/${publicPath(`programs/${subFile}`)}<`));
      } else {
        assert.doesNotMatch(sitemapXml, new RegExp(`/${publicPath(`programs/${subFile}`)}<`), `Coming Soon ${subFile} must stay out of sitemap.xml`);
        assert.match(subHtml, /<meta name="robots" content="noindex, follow"\s*\/?>/);
      }
      assert.ok(subHtml.includes(`href="../programs/${course.slug}.html"`), `${subFile} must link back to ${course.slug} comparison hub`);
      if (subFile === "ap-biology-cohort.html") {
        // The live AP Biology cohort page is a focused sales page: no links out to other formats
        assert.doesNotMatch(subHtml, /id="ap-sibling-paths"/, "AP Biology cohort page must not link out to other learning formats");
      } else {
        assert.match(subHtml, /id="ap-sibling-paths"/, `${subFile} must render sibling delivery path switcher`);
      }

      const ldMatch = subHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
      assert.ok(ldMatch, `${subFile} must include BreadcrumbList JSON-LD`);
      const crumbs = JSON.parse(ldMatch[1])["@graph"].find(n => n["@type"] === "BreadcrumbList").itemListElement;
      assert.equal(crumbs.length, 5, `${subFile} should have 5-level BreadcrumbList (Home > Programs > AP Prep > Subject > Format)`);
      assert.equal(crumbs[3].item, toPublicUrl(`programs/${course.slug}.html`));
    }
  }
});

test("structures SAT, PSAT & ACT into 1 track overview, 3 exam comparison hubs, and 9 dedicated delivery placeholder pages", async () => {
  const { SAT_ACT_EXAMS_CATALOG } = await import("../sat_act_catalog.mjs");
  assert.equal(SAT_ACT_EXAMS_CATALOG.length, 3);

  const overviewUrl = new URL("../programs/sat-act-prep.html", import.meta.url);
  assert.equal(existsSync(overviewUrl), true, "Missing programs/sat-act-prep.html track overview");
  const overviewHtml = readFileSync(overviewUrl, "utf8");

  for (const exam of SAT_ACT_EXAMS_CATALOG) {
    assert.ok(overviewHtml.includes(`href="../programs/${exam.hubFile}"`), `sat-act-prep.html must link to ${exam.hubFile}`);
    const hubUrl = new URL(`../programs/${exam.hubFile}`, import.meta.url);
    assert.equal(existsSync(hubUrl), true, `Missing ${exam.hubFile}`);
    const hubHtml = readFileSync(hubUrl, "utf8");

    for (const suffix of ["1-on-1", "cohort", "practice-course"]) {
      const subFile = `${exam.slug}-${suffix}.html`;
      const subUrl = new URL(`../programs/${subFile}`, import.meta.url);
      assert.equal(existsSync(subUrl), true, `Missing programs/${subFile}`);
      assertCourseHub(hubHtml, exam.hubFile, subFile, readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8"), false);

      const subHtml = readFileSync(subUrl, "utf8");
      assert.ok(subHtml.includes(`href="../programs/${exam.hubFile}"`), `${subFile} must link back to ${exam.hubFile}`);
      assert.match(subHtml, /id="ap-sibling-paths"/, `${subFile} must show sibling path switcher`);
    }
  }
});

test("structures Competition Prep into 1 track overview, 12 contest comparison hubs, and 36 dedicated delivery placeholder pages", async () => {
  const { COMPETITION_EXAMS_CATALOG } = await import("../competition_catalog.mjs");
  assert.equal(COMPETITION_EXAMS_CATALOG.length, 12, "Expected all 12 Math, Science & Computing Olympiads in catalog");

  for (const retired of ["amc-8-mathcounts.html", "aime-usamo.html", "fma-usapho.html"]) {
    assert.equal(existsSync(new URL(`../programs/${retired}`, import.meta.url)), false, `Retired bundled route ${retired} should be removed`);
  }

  const overviewUrl = new URL("../programs/competition-prep.html", import.meta.url);
  assert.equal(existsSync(overviewUrl), true, "Missing programs/competition-prep.html track overview");
  const overviewHtml = readFileSync(overviewUrl, "utf8");
  const programsDirHtml = readFileSync(new URL("../programs/index.html", import.meta.url), "utf8");
  const sitemapXml = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");

  for (const contest of COMPETITION_EXAMS_CATALOG) {
    assert.ok(overviewHtml.includes(`href="../programs/${contest.hubFile}"`), `competition-prep.html must link to ${contest.hubFile}`);
    const hubUrl = new URL(`../programs/${contest.hubFile}`, import.meta.url);
    assert.equal(existsSync(hubUrl), true, `Missing ${contest.hubFile}`);
    const hubHtml = readFileSync(hubUrl, "utf8");

    for (const suffix of ["1-on-1", "cohort", "practice-course"]) {
      const subFile = `${contest.slug}-${suffix}.html`;
      const subUrl = new URL(`../programs/${subFile}`, import.meta.url);
      assert.equal(existsSync(subUrl), true, `Missing programs/${subFile}`);
      assertCourseHub(hubHtml, contest.hubFile, subFile, sitemapXml, false);
      assert.ok(!programsDirHtml.includes(`href="./${subFile}"`), `programs/index.html must not link unbuilt ./${subFile}`);
      assert.doesNotMatch(sitemapXml, new RegExp(`/${publicPath(`programs/${subFile}`)}<`), `Coming Soon ${subFile} must stay out of sitemap.xml`);

      const subHtml = readFileSync(subUrl, "utf8");
      assert.match(subHtml, /<meta name="robots" content="noindex, follow"\s*\/?>/);
      assert.ok(subHtml.includes(`href="../programs/${contest.hubFile}"`), `${subFile} must link back to ${contest.hubFile}`);
      assert.match(subHtml, /id="ap-sibling-paths"/, `${subFile} must show sibling path switcher`);

      const ldMatch = subHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
      assert.ok(ldMatch, `${subFile} must include BreadcrumbList JSON-LD`);
      const crumbs = JSON.parse(ldMatch[1])["@graph"].find(n => n["@type"] === "BreadcrumbList").itemListElement;
      assert.equal(crumbs.length, 5, `${subFile} should have 5-level BreadcrumbList (Home > Programs > Competition Prep > Contest > Format)`);
      assert.equal(crumbs[2].item, "https://masteryourcourses.com/programs/competition-prep/");
      assert.equal(crumbs[3].item, toPublicUrl(`programs/${contest.hubFile}`));
    }
  }
});

test("structures MCAT & DAT Prep into 1 track overview, 2 exam comparison hubs, and 6 dedicated delivery placeholder pages", async () => {
  const { MCAT_DAT_EXAMS_CATALOG } = await import("../mcat_dat_catalog.mjs");
  assert.equal(MCAT_DAT_EXAMS_CATALOG.length, 2);

  const overviewUrl = new URL("../programs/mcat-dat-prep.html", import.meta.url);
  assert.equal(existsSync(overviewUrl), true, "Missing programs/mcat-dat-prep.html track overview");
  const overviewHtml = readFileSync(overviewUrl, "utf8");
  const programsDirHtml = readFileSync(new URL("../programs/index.html", import.meta.url), "utf8");
  const sitemapXml = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");

  for (const exam of MCAT_DAT_EXAMS_CATALOG) {
    assert.ok(overviewHtml.includes(`href="../programs/${exam.hubFile}"`), `mcat-dat-prep.html must link to ${exam.hubFile}`);
    const hubUrl = new URL(`../programs/${exam.hubFile}`, import.meta.url);
    assert.equal(existsSync(hubUrl), true, `Missing ${exam.hubFile}`);
    const hubHtml = readFileSync(hubUrl, "utf8");

    for (const suffix of ["1-on-1", "cohort", "practice-course"]) {
      const subFile = `${exam.slug}-${suffix}.html`;
      const subUrl = new URL(`../programs/${subFile}`, import.meta.url);
      assert.equal(existsSync(subUrl), true, `Missing programs/${subFile}`);
      assertCourseHub(hubHtml, exam.hubFile, subFile, sitemapXml, false, 3);
      assert.ok(!programsDirHtml.includes(`href="./${subFile}"`), `programs/index.html must not link unbuilt ./${subFile}`);
      assert.doesNotMatch(sitemapXml, new RegExp(`/${publicPath(`programs/${subFile}`)}<`), `Coming Soon ${subFile} must stay out of sitemap.xml`);

      const subHtml = readFileSync(subUrl, "utf8");
      assert.match(subHtml, /<meta name="robots" content="noindex, follow"\s*\/?>/);
      assert.ok(subHtml.includes(`href="../programs/${exam.hubFile}"`), `${subFile} must link back to ${exam.hubFile}`);
      assert.match(subHtml, /id="ap-sibling-paths"/, `${subFile} must show sibling path switcher`);

      const ldMatch = subHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
      assert.ok(ldMatch, `${subFile} must include BreadcrumbList JSON-LD`);
      const crumbs = JSON.parse(ldMatch[1])["@graph"].find(n => n["@type"] === "BreadcrumbList").itemListElement;
      assert.equal(crumbs.length, 5, `${subFile} should have 5-level BreadcrumbList (Home > Programs > MCAT & DAT Prep > Exam > Format)`);
      assert.equal(crumbs[2].item, toPublicUrl("programs/mcat-dat-prep.html"));
      assert.equal(crumbs[3].item, toPublicUrl(`programs/${exam.hubFile}`));
    }
  }
});

test("keeps Course & IB Tutoring strictly 1-on-1 across overview and all 3 academic levels with zero AP overlap", () => {
  const overviewHtml = readFileSync(new URL("../programs/course-tutoring.html", import.meta.url), "utf8");
  const overviewMain = overviewHtml.slice(overviewHtml.indexOf("<main"), overviewHtml.indexOf("</main>"));
  assert.doesNotMatch(overviewMain, /\bHonors\/AP\b/, "course-tutoring.html main copy should stay distinct from AP Prep");

  for (const file of ["high-school-tutoring.html", "ib-diploma-prep.html", "university-tutoring.html"]) {
    assert.ok(overviewHtml.includes(`href="../programs/${file}"`), `course-tutoring.html must link to ${file}`);
    const pageHtml = readFileSync(new URL(`../programs/${file}`, import.meta.url), "utf8");
    const pageMain = pageHtml.slice(pageHtml.indexOf("<main"), pageHtml.indexOf("</main>"));
    assert.match(pageMain, /1-on-1 Mentorship/, `${file} must show 1-on-1 Mentorship format badge`);
    assert.doesNotMatch(pageMain, /Live Group Cohort|On-Demand Practice Course/, `${file} must be strictly 1-on-1`);
  }
});

test("structures Research & Admissions into 1 overview and 5 distinct 1-on-1 research and admissions placeholder pages", () => {
  const overviewHtml = readFileSync(new URL("../programs/research-admissions.html", import.meta.url), "utf8");
  const programsDirHtml = readFileSync(new URL("../programs/index.html", import.meta.url), "utf8");

  for (const file of [
    "stem-research-mentorship.html",
    "science-fair-isef-mentorship.html",
    "early-admissions-summer-programs.html",
    "college-admissions-counseling.html",
    "medical-dental-admissions.html"
  ]) {
    assert.ok(overviewHtml.includes(`href="../programs/${file}"`), `research-admissions.html must link to ${file}`);
    assert.ok(programsDirHtml.includes(`href="../programs/${file}"`), `programs/index.html must include ${file}`);
    const pageHtml = readFileSync(new URL(`../programs/${file}`, import.meta.url), "utf8");
    const pageMain = pageHtml.slice(pageHtml.indexOf("<main"), pageHtml.indexOf("</main>"));
    assert.match(pageMain, /1-on-1 Mentorship/, `${file} must show 1-on-1 Mentorship format badge`);
    assert.doesNotMatch(pageMain, /Live Group Cohort|On-Demand Practice Course/, `${file} must be strictly 1-on-1`);
  }
});

test("renders accessible floating 3-phase release switcher toolbar across homepage, shared-shell pages, and auth pages", () => {
  for (const [name, pageHtml] of [
    ["index.html", readFileSync(new URL("../index.html", import.meta.url), "utf8")],
    ["programs/index.html", readFileSync(new URL("../programs/index.html", import.meta.url), "utf8")],
    ["login.html", readFileSync(new URL("../login.html", import.meta.url), "utf8")]
  ]) {
    assert.match(pageHtml, /id="release-phase-init"/, `${name} must run synchronous FOUC-free phase initializer in <head>`);
    assert.match(pageHtml, /id="phase-switcher-toolbar"[^>]*role="toolbar"[^>]*focusgroup="toolbar wrap"[^>]*aria-label="Release phase preview"/, `${name} must render WAI-ARIA toolbar with focusgroup`);
    assert.match(pageHtml, /role="group" aria-label="Select public pages phase"/, `${name} must group phase buttons`);
    assert.match(pageHtml, /role="separator" aria-orientation="vertical"/, `${name} must divide toolbar groups with vertical separator`);
    assert.equal((pageHtml.match(/data-set-phase="[123]"/g) ?? []).length, 3, `${name} must expose P1, P2, and P3 toggle buttons`);
    assert.match(pageHtml, /id="phase-xray-toggle"[^>]*aria-pressed="false"/, `${name} must include X-Ray toggle button`);
    assert.match(pageHtml, /id="phase-minimize-btn"[^>]*aria-label="Minimize phase switcher"/, `${name} must include minimize button without aria-pressed`);
    assert.doesNotMatch(pageHtml.match(/<button[^>]*id="phase-minimize-btn"[^>]*>/)?.[0] ?? "", /aria-pressed/, "Action button must not set aria-pressed");
    assert.match(pageHtml, /<p id="phase-switcher-status" role="status" class="visually-hidden"><\/p>\s*<div id="phase-switcher-toolbar"/, `${name} must place live status region outside role=toolbar`);
    assert.match(pageHtml, /if \(!\("focusGroup" in HTMLElement\.prototype\)\)/, `${name} must provide roving-tabindex fallback when focusgroup is unsupported`);
    assert.match(pageHtml, /id="dashboard-phase-toolbar"[^>]*role="toolbar"[^>]*aria-label="Dashboard phase preview"/, `${name} must render a separate Dashboard phase switcher`);
  }
});

test("Phase 1 shows every course and 1-on-1 program page except MCAT/DAT and medical/dental admissions; unbuilt format pages wait for Phase 2/3", async () => {
  const { AP_COURSES_CATALOG, getApPracticeCoursePhase } = await import("../ap_courses_catalog.mjs");
  const { releasePhaseForPath } = await import("../release_phases.mjs");
  const { ALL_COURSES, ADVISOR_COURSES, FULL_COURSES } = await import("../advisor_course_pages.mjs");
  assert.equal(ALL_COURSES.length, 39, "22 APs, SAT/PSAT/ACT, 12 competitions and MCAT/DAT");
  assert.equal(ADVISOR_COURSES.length, 38);
  assert.deepEqual([...FULL_COURSES], ["ap-biology"]);

  for (const course of AP_COURSES_CATALOG) {
    const expected = course.slug === "ap-biology" ? 1 : 2;
    assert.equal(releasePhaseForPath(`programs/${course.slug}.html`), 1, `${course.slug} course page must be Phase 1`);
    assert.equal(releasePhaseForPath(`programs/${course.slug}-cohort.html`), expected, `${course.slug} format pages must be Phase ${expected}`);
    assert.equal(getApPracticeCoursePhase(course.slug), expected, `${course.slug} Practice Course must be Phase ${expected}`);
  }
  for (const c of ALL_COURSES) {
    const expected = c.track === "mcat-dat" ? 3 : 1;
    assert.equal(releasePhaseForPath(c.path), expected, `${c.path} must be Phase ${expected}`);
  }
  const { ONE_ON_ONE_SERVICES } = await import("../advisor_course_pages.mjs");
  assert.equal(ONE_ON_ONE_SERVICES.length, 8);
  for (const svc of ONE_ON_ONE_SERVICES) {
    const expected = svc.key === "medical-dental-admissions" ? 3 : 1;
    assert.equal(releasePhaseForPath(svc.path), expected, `${svc.path} must be Phase ${expected}`);
    const html = readFileSync(new URL(`../${svc.path}`, import.meta.url), "utf8");
    assert.match(html, new RegExp(`window\\.MYC_CONSULT_DEFAULT = \\{"course":"${svc.key}"\\}`), `${svc.path} must preset its program in the booking flow`);
    assert.doesNotMatch(html, /data-open-consultation data-format=/, `${svc.path} is 1-on-1 only: no format buttons`);
    assert.match(html, expected === 1 ? /content="index, follow/ : /content="noindex, follow"/);
  }
  for (const p of ["programs/mcat-dat-prep.html", "programs/medical-dental-admissions.html"]) assert.equal(releasePhaseForPath(p), 3);
  for (const p of ["programs/course-tutoring.html", "programs/research-admissions.html"]) assert.equal(releasePhaseForPath(p), 1);
  for (const p of ["programs/sat-1-on-1.html", "programs/amc-10-cohort.html", "programs/mcat-practice-course.html"]) {
    assert.equal(releasePhaseForPath(p), 3, `${p} must be Phase 3`);
  }

  const indexHtml = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const megaPanel0 = indexHtml.slice(indexHtml.indexOf('id="mega-panel-0"'), indexHtml.indexOf('id="mega-panel-1"'));
  for (const course of AP_COURSES_CATALOG) {
    assert.match(megaPanel0, new RegExp(`<li><a href="programs/${course.slug}\\.html"`), `${course.slug} must be in the Phase 1 mega-menu`);
  }
  for (const panelIdx of [1, 2, 4, 5]) {
    assert.match(indexHtml, new RegExp(`<a id="mega-tab-${panelIdx}" href=`), `mega-tab-${panelIdx} must be Phase 1`);
    assert.match(indexHtml, new RegExp(`<div id="mega-panel-${panelIdx}" role="tabpanel"`), `mega-panel-${panelIdx} must be Phase 1`);
  }
  for (const panelIdx of [3]) {
    assert.match(indexHtml, new RegExp(`id="mega-tab-${panelIdx}" data-phase="3"`), `mega-tab-${panelIdx} must be tagged data-phase="3"`);
    assert.match(indexHtml, new RegExp(`id="mega-panel-${panelIdx}" data-phase="3"`), `mega-panel-${panelIdx} must be tagged data-phase="3"`);
  }
  for (const href of ["mentors.html", "methodology.html", "pricing.html", "schools.html"]) {
    assert.doesNotMatch(indexHtml, new RegExp(`<li(?! data-phase="3")[^>]*>\\s*<a href="${href.replace(".", "\\.")}"`), `${href} links must be Phase 3`);
  }

  const programsDirHtml = readFileSync(new URL("../programs/index.html", import.meta.url), "utf8");
  for (const secId of ["ap", "sat-act", "competition", "tutoring", "research-admissions"]) {
    assert.match(programsDirHtml, new RegExp(`data-directory-section="${secId}" class=`), `Directory section ${secId} must be Phase 1`);
  }
  for (const secId of ["mcat-dat"]) {
    assert.match(programsDirHtml, new RegExp(`data-directory-section="${secId}" data-phase="3"`), `Directory section ${secId} must be Phase 3`);
  }
  assert.match(programsDirHtml, /href="\.\.\/programs\/ap-biology-practice-course\.html" class="program-format-sublink/, "AP Biology format pills link to the live pages");
  assert.doesNotMatch(programsDirHtml, /href="(?:\.\/|\.\.\/programs\/)ap-chemistry-(1-on-1|cohort|practice-course)\.html"/, "Advisor course format pills must not link to unbuilt pages");

  const apChemOverview = readFileSync(new URL("../programs/ap-prep.html", import.meta.url), "utf8");
  assert.match(apChemOverview, /<meta name="robots" content="index, follow/, "AP Prep overview is a real page");
  for (const course of AP_COURSES_CATALOG) assert.ok(apChemOverview.includes(`href="../programs/${course.slug}.html"`), `ap-prep.html must list ${course.slug}`);

  const apBioHubHtml = readFileSync(new URL("../programs/ap-biology.html", import.meta.url), "utf8");
  assert.match(apBioHubHtml, /<a href="\.\.\/programs\/ap-biology-practice-course\.html" class="/, "AP Biology Comparison Hub must keep Practice Course in Phase 1");
  assert.doesNotMatch(apBioHubHtml, /ap-biology-practice-course\.html" data-phase="2"/, "AP Biology Practice Course links must not be deferred to Phase 2");

  // Hub layout: three format cards with tuition up front, then a real side-by-side comparison
  const apBioHubMain = apBioHubHtml.slice(apBioHubHtml.indexOf("<main"), apBioHubHtml.indexOf("</main>"));
  for (const key of ["1-on-1", "cohort", "practice-course"]) {
    assert.ok(apBioHubMain.includes(`id="path-${key}"`), `Hub must render format card #path-${key}`);
    assert.ok(apBioHubMain.includes(`href="#path-${key}"`), `Hub quick guide must link to #path-${key}`);
  }
  assert.equal((apBioHubMain.match(/class="ap-path-card /g) ?? []).length, 3, "Hub must show exactly three format cards");
  assert.match(apBioHubMain, /class="ap-path-card ap-path-card-featured /, "Live Group Cohort card should be visually elevated as the featured centerpiece");
  assert.match(apBioHubHtml, /grid-template-rows:\s*subgrid/, "Format cards must use CSS subgrid on desktop so titles, tuition wells, checklists, and CTAs align horizontally");
  assert.match(apBioHubMain, /\$1,490/);
  assert.doesNotMatch(apBioHubMain, /\$495|starter pack/i, "Hub must not advertise the retired 1-on-1 starter pack");
  assert.match(apBioHubMain, /data-hub-cohort-pill[^>]*>Enrolling Now/, "Hub Cohort card must spotlight only the currently open cohort");
  assert.match(apBioHubHtml, /const HUB_COHORT = \{/, "Hub must dynamically sync its Cohort column to the active enrollment window");
  assert.match(apBioHubMain, /3-Day Free Trial/, "Practice Course card must show the free trial");
  assert.doesNotMatch(apBioHubMain, /Coming soon|Self-paced/i, "Practice Course is live: no Coming soon or self-paced wording on the hub");
  assert.equal((apBioHubMain.match(/<th scope="col">/g) ?? []).length, 3, "Comparison table must have one column per format");
  assert.equal((apBioHubMain.match(/<th scope="row">/g) ?? []).length, 9, "Comparison table must cover all 9 parent decision rows including school unit order and parent visibility");
  assert.doesNotMatch(apBioHubMain, /@container \(width < 600px\)|--col-2:/, "Comparison must stay side by side, not the stacked fallback");

  // Hub shows student results for every format instead of a single-instructor spotlight
  assert.doesNotMatch(apBioHubMain, /zoey-instructor-heading/, "Zoey's full profile belongs on the cohort page, not the comparison hub");
  assert.match(apBioHubMain, /id="ap-bio-results-heading"/);
  assert.doesNotMatch(apBioHubMain, /every two weeks/i, "Hub must not invite families to wait for a later start date");
  const { VIDEO_STORIES } = await import("../results_page.mjs");
  const { AP_BIO_VIDEO_STORIES } = await import("../ap_biology_pages.mjs");
  assert.equal(AP_BIO_VIDEO_STORIES.length, 4);
  for (const story of AP_BIO_VIDEO_STORIES) {
    const source = VIDEO_STORIES.find(v => v.id === story.id);
    assert.ok(source?.quote.includes(story.quote), `AP Biology quote for ${story.id} must be verbatim from the Results page`);
    assert.equal(story.after, source.outcomeBadge, `AP Biology outcome for ${story.id} must match the Results page`);
    assert.ok(apBioHubMain.includes(`href="../results.html#video-story-${story.id}"`), `Hub must link ${story.id} to its Results story`);
  }

  const apChemHubHtml = readFileSync(new URL("../programs/ap-chemistry.html", import.meta.url), "utf8");
  assert.match(apChemHubHtml, /window\.MYC_CONSULT_DEFAULT = \{"course":"ap-chemistry"\}/, "AP Chemistry is an advisor course page");
  assert.doesNotMatch(apChemHubHtml, /ap-chemistry-practice-course\.html/, "AP Chemistry page must not link to its unbuilt format pages");
});

test("moves Free Resources, How It Works and Meet Our Mentors to Phase 3", () => {
  const indexHtml = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(indexHtml, /<div id="resources-mega-wrapper" data-phase="3"/, "Free Resources menu must be Phase 3");
  assert.match(indexHtml, /<li data-phase="3">\s*<button[^>]*aria-controls="mobile-sub-resources"/, "Mobile Free Resources must be Phase 3");
  assert.match(indexHtml, /<!-- Column 3: Free Resources & SEO Tools -->\s*<div data-phase="3"/, "Footer Free Resources column must be Phase 3");
  assert.match(indexHtml, /<div data-phase="3" class="mt-5 text-center">\s*<a href="mentors\.html"/, "Homepage Meet All Mentors button must be Phase 3");

  const sitemapHtml = readFileSync(new URL("../sitemap.html", import.meta.url), "utf8");
  for (const path of ["mentors.html", "methodology.html", "resources/index.html", "practice/ap-practice-questions.html", "tools/ap-score-calculators.html"]) {
    assert.match(sitemapHtml, new RegExp(`<li data-phase="3">\\s*<a href="(?:\\./)?${path.replace(/[./]/g, m => "\\" + m)}"`), `${path} must be Phase 3 in the sitemap`);
  }
  for (const path of ["programs/ap-biology-practice-course.html", "about.html", "privacy.html"]) {
    assert.match(sitemapHtml, new RegExp(`<li>\\s*<a href="(?:\\./)?${path.replace(/[./]/g, m => "\\" + m)}"`), `${path} must be Phase 1 in the sitemap`);
  }

  const contactHtml = readFileSync(new URL("../contact.html", import.meta.url), "utf8");
  assert.match(contactHtml, /<span class="phase-before-3">our AP, SAT\/ACT, Olympiad, tutoring, or research and admissions programs<\/span><span data-phase="3">/);
});

test("renders live parent-focused Student Results page at results.html with videos, case studies, snapshots lightbox, and sourced Facebook/Trustpilot reviews", () => {
  const resultsUrl = new URL("../results.html", import.meta.url);
  assert.equal(existsSync(resultsUrl), true, "results.html must exist on disk");
  const resultsHtml = readFileSync(resultsUrl, "utf8");

  assert.doesNotMatch(resultsHtml, /Coming Soon/, "results.html must be a live page, not Coming Soon");
  assert.match(resultsHtml, /<meta name="robots" content="index, follow/);
  assert.match(resultsHtml, /<link rel="canonical" href="https:\/\/masteryourcourses\.com\/results\/"\s*\/?>/);
  assert.match(resultsHtml, /<a href="\.\/results\.html" aria-current="page"/, "Header link to Results must carry aria-current=page");
  assert.match(resultsHtml, /Outcome figures are based on 1,200\+ students who completed Master Your Courses programs/);

  const heroIndex = resultsHtml.indexOf("<!-- Results Hero -->");
  const videosIndex = resultsHtml.indexOf("<!-- Family Video Stories -->");
  const universitiesIndex = resultsHtml.indexOf("<!-- University Admissions -->");
  const casesIndex = resultsHtml.indexOf("<!-- Student Case Studies -->");
  assert.ok(heroIndex < universitiesIndex && universitiesIndex < videosIndex && videosIndex < casesIndex,
    "Results narrative must lead with the hero, university strip, family videos, then case studies");

  // JSON-LD graph: CollectionPage + BreadcrumbList + 10 VideoObjects + FAQPage
  const ldMatch = resultsHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, "results.html must contain JSON-LD structured data");
  const ld = JSON.parse(ldMatch[1]);
  const videoNodes = ld["@graph"].filter(n => n["@type"] === "VideoObject");
  assert.equal(videoNodes.length, 10, "All 10 video interviews must have VideoObject schema");
  assert.ok(ld["@graph"].some(n => n["@type"] === "CollectionPage"), "results.html must include CollectionPage schema");
  assert.ok(ld["@graph"].some(n => n["@type"] === "FAQPage"), "results.html must include FAQPage schema");

  // Core parent proof sections & accessible native dialog lightbox
  assert.equal((resultsHtml.match(/class="case-study-card\b/g) ?? []).length, 3, "Expected 3 featured Before->After case studies");
  assert.equal((resultsHtml.match(/data-video-story="/g) ?? []).length, 10, "Expected all 10 stories in the editorial sequence");
  assert.equal((resultsHtml.match(/data-load-video="/g) ?? []).length, 4, "Expected the 4 featured stories to expose inline click-to-load controls");
  assert.equal((resultsHtml.match(/class="featured-video-story\b/g) ?? []).length, 4, "Expected 4 fully developed featured video stories");
  assert.match(resultsHtml, /oUU0tRbVKiY/);
  assert.match(resultsHtml, /Hitaishi/);
  assert.match(resultsHtml, /USAPhO Silver/);
  assert.doesNotMatch(resultsHtml, /testimonies\/Hitu\//, "Unredacted reference chat images in testimonies/Hitu/ must not be embedded publicly");
  assert.equal((resultsHtml.match(/class="video-story-card\b/g) ?? []).length, 6, "Expected 6 always-visible testimonial cards");
  assert.doesNotMatch(resultsHtml, /more-stories-toggle|more-video-stories|data-more-stories-wrap|Show \d+ More Video Stories/,
    "All testimonial cards and message breaks must remain visible without a reveal control");
  assert.equal((resultsHtml.match(/data-open-video-modal="/g) ?? []).length, 12, "Expected thumbnail and text video controls on all 6 testimonial cards");
  assert.match(resultsHtml, /<dialog id="video-story-dialog" closedby="any" aria-labelledby="video-story-dialog-title">/);
  assert.equal((resultsHtml.match(/class="message-proof-card\b/g) ?? []).length, 8, "Expected 8 personal-message proofs across two balanced 4-card breaks");
  assert.equal((resultsHtml.match(/data-open-message-proof="/g) ?? []).length, 8, "Expected all 8 personal-message proofs to open the full message");
  assert.equal((resultsHtml.match(/class="message-proof-grid grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5"/g) ?? []).length, 2,
    "Both screenshot breaks must stack 1 -> 2x2 -> 1x4 symmetrically");
  assert.match(resultsHtml, /<dialog id="message-proof-dialog" closedby="any" aria-labelledby="message-proof-dialog-title">/);
  assert.match(resultsHtml, /src="\.\/testimonies\/pMessages1\.png"/);
  assert.match(resultsHtml, /src="\.\/testimonies\/pMessages2\.png"/);
  assert.match(resultsHtml, /src="\.\/testimonies\/pMessages3\.png"/);
  assert.match(resultsHtml, /src="\.\/testimonies\/pMessages4\.png"/);
  assert.match(resultsHtml, /src="\.\/testimonies\/AMC10\.jpg"/);
  assert.match(resultsHtml, /src="\.\/testimonies\/Aya\.jpg"/);
  assert.match(resultsHtml, /src="\.\/testimonies\/Abhiram\.jpg"/);
  assert.match(resultsHtml, /src="\.\/testimonies\/Bryce\.jpg"/);
  assert.equal((resultsHtml.match(/width="1320"\s+height="2868"/g) ?? []).length, 5,
    "The 4 PNG message previews and the full-size dialog must reserve 1320x2868 portrait dimensions");
  assert.equal((resultsHtml.match(/width="589"\s+height="1280"/g) ?? []).length, 3,
    "Abhiram, Aya, and Srikar/Satya JPEG previews must reserve their native 589x1280 portrait dimensions");
  assert.equal((resultsHtml.match(/width="719"\s+height="1280"/g) ?? []).length, 1,
    "Bryce JPEG preview must reserve its native 719x1280 portrait dimensions");
  assert.match(resultsHtml, /aspect-\[1320\/2868\][^>]*>[\s\S]*?block w-full h-full object-contain/, "Message previews must preserve the full portrait screenshot in flow without collapsing or cropping");
  assert.doesNotMatch(resultsHtml, /\.message-proof-card\s*>\s*button\s*\{[\s\S]*?subgrid/, "Button elements must not use subgrid, which collapses screenshot tracks");
  const firstVideoRowIndex = resultsHtml.indexOf('id="video-story-sawar-sanj"');
  const messageProofBreakIndex = resultsHtml.indexOf("<!-- Personal Message Proof Break -->");
  const secondVideoRowIndex = resultsHtml.indexOf('id="video-story-aryan"');
  const scoreProofBreakIndex = resultsHtml.indexOf("<!-- Score Message Proof Break -->");
  const thirdVideoRowIndex = resultsHtml.indexOf('id="video-story-esther"');
  assert.ok(firstVideoRowIndex < messageProofBreakIndex && messageProofBreakIndex < secondVideoRowIndex &&
    secondVideoRowIndex < scoreProofBreakIndex && scoreProofBreakIndex < thirdVideoRowIndex,
  "Each two-card video row must be separated by a distinct image-proof break");
  assert.doesNotMatch(resultsHtml, /<details id="video-story-|results-video-rail|data-video-filter=/, "Dropdown stories, the old playlist, and role filters must be removed");
  assert.equal((resultsHtml.match(/class="proof-snapshot-card\b/g) ?? []).length, 4, "Expected 4 featured outcome summary cards");
  assert.doesNotMatch(resultsHtml, /<!-- Outcome Summaries -->/, "Outcome summaries must be integrated into the case-study section instead of creating another full section");
  assert.match(resultsHtml, /<dialog id="proof-lightbox" closedby="any" aria-labelledby="proof-lightbox-title">/);
  assert.doesNotMatch(resultsHtml, /Inspect Full Proof|Verified Outcome Record/, "Outcome summaries must not imply attached raw proof when no source image is present");
  const dialogTag = resultsHtml.match(/<dialog id="proof-lightbox"[^>]*>/)?.[0] ?? "";
  assert.doesNotMatch(dialogTag, /role="dialog"|aria-modal/, "Native modal dialog must not add redundant role or aria-modal");
  assert.match(resultsHtml, /<h1 id="proof-lightbox-title"/, "Modal dialog heading must use h1");

  // Twelve deduplicated Google, Trustpilot, and Facebook reviews (6x2 grid) with cross-platform matching
  assert.equal((resultsHtml.match(/class="platform-review-card\b/g) ?? []).length, 12, "Expected 12 unique family review cards without duplicate names");
  // 12 reviews need no platform filter: each card shows its source once, so no filter bar, counter or cross-post chip
  assert.doesNotMatch(resultsHtml, /reviews-filter-form|results-filter-pill|reviews-visible-count|data-review-platforms=|Also reviewed on/);
  assert.doesNotMatch(resultsHtml, /Parents Only/, "Parents Only filter pill must be removed");
  assert.match(resultsHtml, /\.platform-review-card\[hidden\]\s*\{\s*display:\s*none\s*!important;/, "Hidden review cards must override Tailwind .flex so build-phase gating actually hides later-phase cards");
  assert.match(resultsHtml, /card\.classList\.toggle\("hidden",\s*!show\)/, "Build-phase gating must toggle Tailwind hidden class alongside .hidden attribute");
  assert.equal((resultsHtml.match(/data-review-platform="trustpilot"/g) ?? []).length, 4, "Expected 4 real Trustpilot primary reviews");
  assert.equal((resultsHtml.match(/data-review-platform="facebook"/g) ?? []).length, 7, "Expected 7 real Facebook primary reviews");
  assert.equal((resultsHtml.match(/data-review-platform="google"/g) ?? []).length, 1, "Expected 1 Google-exclusive review card (ItsFrozone) alongside 2 cross-posted Google reviews");
  assert.match(resultsHtml, /ItsFrozone/);
  assert.match(resultsHtml, /Bobby Kapoor/);
  assert.match(resultsHtml, /Arushi Ajmera/);
  assert.match(resultsHtml, /Tony Lim/);
  assert.match(resultsHtml, /Maggie Lau/);
  assert.match(resultsHtml, /Mauli Shah/);
  assert.match(resultsHtml, /Parsati Maji/);
  assert.match(resultsHtml, /Farhana Hanip/);
  assert.match(resultsHtml, /Velma Burke/);
  assert.match(resultsHtml, /Masumeh Rajaie/);
  assert.match(resultsHtml, /Ciara Chisholm/);
  assert.match(resultsHtml, /src="\.\/testimonies\/ciara\.jpg"/);
  assert.match(resultsHtml, /src="\.\/testimonies\/parsati\.jpg"/);
  assert.match(resultsHtml, /src="\.\/testimonies\/maulishah\.png"/);
  assert.match(resultsHtml, /src="\.\/testimonies\/miranda\.jpg"/);
  assert.match(resultsHtml, /src="\.\/testimonies\/velma\.jpg"/);
  assert.match(resultsHtml, /src="(?:\.\/)?testimonies\/Masumeh_Rajaie\.jpeg"/);
  assert.match(resultsHtml, /src="\.\/testimonies\/shivamfacebookphoto\.jpg"/);
  assert.match(resultsHtml, /Shivam Maji/);
  assert.match(resultsHtml, /Miranda Blacksmith/);
  assert.match(resultsHtml, /Official May scores reported by our students/);
  assert.match(resultsHtml, /5s in All AP Exams/);
  assert.match(resultsHtml, /MYC Portal Mentor Chat/);
  assert.match(resultsHtml, /maxresdefault\.jpg/);
  assert.equal((resultsHtml.match(/class="message-break-shell\b/g) ?? []).length, 2, "Expected two message-proof breaks");
  assert.equal((resultsHtml.match(/class="message-break-shell message-break-shell--light\b/g) ?? []).length, 1, "The first message-proof break must use the light paper treatment");
  assert.equal((resultsHtml.match(/class="case-step-list\b/g) ?? []).length, 3, "Case study cards must render the 3-step visual progress spine");
  assert.match(resultsHtml, /\.case-step-list\s*>\s*li:not\(:last-child\)::before/, "Progress spine must connect between steps 1->2 and 2->3 without extending through or past step 3");
  assert.doesNotMatch(resultsHtml, /\.case-step-list::before/, "Full-list ::before line must not bleed through or past circle 3");
  assert.equal((resultsHtml.match(/class="scorecard-ledger-top\b/g) ?? []).length, 4, "Outcome summaries must render distinct scorecard ledger headers");
  // Facebook reviews show "Recommends" (Facebook has no stars); stars only on verified Trustpilot and Google reviews
  assert.equal((resultsHtml.match(/aria-label="5 out of 5 stars"/g) ?? []).length, 5, "only verified Trustpilot and Google ratings show stars");
  assert.equal((resultsHtml.match(/Recommends Master Your Courses/g) ?? []).length, 7, "each Facebook review shows Recommends");
  assert.doesNotMatch(resultsHtml, /src="\.\/assets\/reviewer-placeholder\.svg"/, "reviewers without photos get neutral initials, not the purple placeholder");
  assert.equal((resultsHtml.match(/class="review-highlight"/g) ?? []).length, 12, "All 12 written reviews must highlight their key ROI takeaway phrase");
  // review platforms are named as plain labels for now, never outbound links (footer social icons excepted)
  const resultsMainOnly = resultsHtml.slice(resultsHtml.indexOf("<main"), resultsHtml.indexOf("</main>"));
  assert.doesNotMatch(resultsMainOnly, /href="https:\/\/(?:share\.google|ca\.trustpilot\.com|www\.trustpilot\.com|www\.facebook\.com)[^"]*"/, "Results must not link out to review profiles");
  // one source mark per review (the chip at the top of each card), not repeated in the footer or beside the heading
  assert.doesNotMatch(resultsMainOnly, /aria-label="Review platforms"|>Review on (?:Google|Trustpilot|Facebook)/);

  // sitemap.xml must now index live results.html
  const sitemapXml = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
  assert.match(sitemapXml, /<loc>https:\/\/masteryourcourses\.com\/results\/<\/loc>/);
});

test("renders live Contact Us page at contact.html with email, 888 toll-free placeholder, accessible inquiry form, and Calgary office map", () => {
  const contactUrl = new URL("../contact.html", import.meta.url);
  assert.equal(existsSync(contactUrl), true, "contact.html must exist on disk");
  const contactHtml = readFileSync(contactUrl, "utf8");

  assert.doesNotMatch(contactHtml, /Coming Soon/, "contact.html must be a live page, not Coming Soon");
  assert.match(contactHtml, /<meta name="robots" content="index, follow/);
  assert.match(contactHtml, /<link rel="canonical" href="https:\/\/masteryourcourses\.com\/contact\/"\s*\/?>/);
  assert.match(contactHtml, /<h1 id="main-heading" tabindex="-1"/);

  // Direct contact channels: email, 888 placeholder phone, and Calgary office address (Suite 3016, Canada Trust Centre)
  assert.match(contactHtml, /href="mailto:info@masteryourcourses\.com"/);
  assert.match(contactHtml, /info@masteryourcourses\.com/);
  assert.match(contactHtml, /href="tel:\+18885550199"/);
  assert.match(contactHtml, /1 \(888\) 555-0199/);
  assert.match(contactHtml, /3000-421 7th Avenue SW/);
  assert.match(contactHtml, /Suite 3016/);
  assert.match(contactHtml, /Calgary, AB T2P 4K9/);
  assert.match(contactHtml, /Canada Trust Centre/);

  // Accessible contact form with deferred validation, single name field, hints above inputs, and honeypot
  const contactMain = contactHtml.slice(contactHtml.indexOf("<main"), contactHtml.indexOf("</main>"));
  assert.doesNotMatch(contactMain, /\bonclick=/i, "Contact main markup must wire events via addEventListener rather than inline onclick");
  assert.match(contactMain, /<form\s+id="contact-inquiry-form"\s+aria-labelledby="contact-form-heading"/);
  assert.match(contactMain, /name="company_website" tabindex="-1" autocomplete="off"/);
  assert.match(contactMain, /id="contact-name"[\s\S]*autocomplete="name"/);
  assert.match(contactMain, /id="contact-email"[\s\S]*inputmode="email"[\s\S]*autocomplete="email"/);
  assert.match(contactMain, /id="contact-phone"[\s\S]*inputmode="tel"[\s\S]*autocomplete="tel"/);
  assert.match(contactMain, /<select[\s\S]*id="contact-topic"/);
  assert.match(contactMain, /<textarea[\s\S]*id="contact-message"/);
  assert.match(contactHtml, /:is\(:user-invalid, \.user-invalid-fallback\)/);
  assert.match(contactHtml, /#contact-confirmation-panel\[hidden\],\s*#contact-inquiry-form\[hidden\][\s\S]*?display:\s*none\s*!important;/);
  assert.match(contactMain, /id="contact-live-announcer" role="status" aria-live="polite"/);

  // Error IDs must be stored in data-error and not pre-wired into aria-describedby at page load
  const emailInputTag = contactMain.match(/<input[\s\S]*?id="contact-email"[\s\S]*?\/>/)?.[0] ?? "";
  assert.match(emailInputTag, /aria-describedby="contact-email-hint"/);
  assert.doesNotMatch(emailInputTag, /contact-email-error[^>]*aria-describedby|aria-describedby="[^"]*contact-email-error/);
  assert.match(emailInputTag, /data-error="contact-email-error"/);

  // Interactive embedded Calgary office map with accessible title, dark-mode glare filter, and lazy loading
  const mapIframe = contactMain.match(/<iframe[\s\S]*?id="office-google-map"[\s\S]*?<\/iframe>/)?.[0] ?? "";
  assert.ok(mapIframe, "contact.html must include an embedded Google Map iframe for the Calgary office");
  assert.match(mapIframe, /title="Map showing Master Your Courses office at Suite 3016, 3000-421 7th Avenue SW, Calgary, AB T2P 4K9"/);
  assert.match(mapIframe, /loading="lazy"/);
  assert.match(mapIframe, /421\+7\+Ave\+SW,\+Calgary,\+AB\+T2P\+4K9/);
  assert.doesNotMatch(mapIframe, /scrolling="no"|aria-hidden="true"|role="none"/);
  assert.match(contactHtml, /html\.dark \.office-map-stage:not\(\[data-map-light="true"\]\) \.office-map-iframe/);
  assert.match(contactMain, /id="toggle-map-appearance"[^>]*aria-pressed="false"/);

  // Upgraded parent UX: untouched-submit validation fallback, Gmail + Copy Message options, live Calgary timezone status, and no-call-center privacy note
  assert.match(contactHtml, /if \(state\?\.submitted\)/, "Untouched required fields must trigger .user-invalid-fallback on submit even when novalidate is set");
  assert.match(contactMain, /id="contact-gmail-launch"/);
  assert.match(contactMain, /id="contact-copy-composed"/);
  assert.match(contactHtml, /confirmSummary\.replaceChildren\(\.\.\.nodes\)/);
  assert.match(contactHtml, /timeZone:\s*"America\/Edmonton"/);
  assert.match(contactMain, /id="calgary-live-status"/);
  assert.match(contactMain, /never a call center/i);
  assert.match(contactMain, /src="\.\/mentors\/zoey\.png"/);
  assert.doesNotMatch(contactMain, /href="https:\/\/(?:share\.google|ca\.trustpilot\.com|www\.trustpilot\.com|www\.facebook\.com)[^"]*"/, "Contact must not link out to review profiles");
  assert.match(contactMain, /Reviewed by Families On/);

  // Connected ContactPage + Place + PostalAddress + FAQPage JSON-LD graph & sitemap.xml indexing
  const ldMatch = contactHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, "contact.html must include JSON-LD structured data");
  const ld = JSON.parse(ldMatch[1]);
  assert.ok(ld["@graph"].some(n => n["@type"] === "ContactPage"), "contact.html JSON-LD must include ContactPage");
  const placeNode = ld["@graph"].find(n => n["@type"] === "Place");
  assert.ok(placeNode, "contact.html JSON-LD must include Place node for Calgary office");
  assert.equal(placeNode.address.postalCode, "T2P 4K9");
  assert.equal(placeNode.address.addressLocality, "Calgary");
  assert.ok(ld["@graph"].some(n => n["@type"] === "FAQPage" && n.mainEntity.length === 4), "contact.html JSON-LD must include 4-item FAQPage");

  const sitemapXml = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
  assert.match(sitemapXml, /<loc>https:\/\/masteryourcourses\.com\/contact\/<\/loc>/);
});

test("renders live Become a Mentor page at careers.html with specialty, certification, location, YouTube demo instructions, and live YouTube link verifier", () => {
  const careersUrl = new URL("../careers.html", import.meta.url);
  assert.equal(existsSync(careersUrl), true, "careers.html must exist on disk");
  const careersHtml = readFileSync(careersUrl, "utf8");

  assert.doesNotMatch(careersHtml, /Coming Soon/, "careers.html must be a live page, not Coming Soon");
  assert.match(careersHtml, /<meta name="robots" content="index, follow/);
  assert.match(careersHtml, /<link rel="canonical" href="https:\/\/masteryourcourses\.com\/careers\/"\s*\/?>/);
  assert.match(careersHtml, /<h1 id="main-heading" tabindex="-1"/);

  const careersMain = careersHtml.slice(careersHtml.indexOf("<main"), careersHtml.indexOf("</main>"));
  assert.doesNotMatch(careersMain, /\bonclick=/i, "Become a Mentor main markup must bind interactions via addEventListener rather than inline onclick");
  assert.doesNotMatch(careersMain, /—/, "Become a Mentor main prose must stay free of AI-style editorial em-dashes");

  // Current Open Mentor Roles section (APs, AMC/AIME, F=ma/USAPhO, USNCO/USABO/USACO, SAT/IB/Pre-Health) with department filter & disambiguated Apply buttons
  assert.match(careersMain, /id="open-roles"/);
  assert.match(careersMain, /Current Open Mentor Roles/);
  assert.match(careersMain, /<search aria-label="Filter open mentor positions by subject area">/);
  // Hiring is open for every track in every release phase, so nothing on this page is phase-gated
  assert.doesNotMatch(careersMain, /data-phase=|phase-only-1/, "Become a Mentor must show all roles in every phase");
  // Mentors are specialists: one primary subject area, no "several subjects" prompts
  assert.doesNotMatch(careersMain, /Teach Several AP Subjects|Multiple Tracks|Select all that apply\) <span aria-hidden="true" class="text-rose/);
  assert.equal((careersMain.match(/type="radio"\s+id="spec-/g) ?? []).length, 8, "Primary subject area must be a single-choice radio group");
  // Pay is explained without stating a rate, and without promising paid onboarding/training or prep time
  assert.match(careersMain, /How Mentor Pay Works/);
  assert.match(careersMain, /Paid every two weeks/);
  assert.match(careersMain, /employee or a contractor, depending on where you are located/);
  assert.doesNotMatch(careersHtml, /paid (platform )?onboarding|paid training/i);
  assert.equal((careersMain.match(/class="open-role-card\b/g) ?? []).length, 9, "Expected 9 open mentor role cards");
  assert.match(careersMain, /AP Physics 1, 2 &amp; Physics C Mentor/);
  assert.match(careersMain, /AMC 8\/10\/12, AIME &amp; USAMO Math Coach/);
  assert.match(careersMain, /F=ma &amp; USAPhO Physics Olympiad Coach/);
  assert.match(careersMain, /USNCO, USABO &amp; USACO Olympiad Mentor/);
  assert.equal((careersMain.match(/Apply for This Role<span class="visually-hidden">:/g) ?? []).length, 9,
    "All 9 Apply buttons must disambiguate their accessible name with the role title");
  assert.match(careersHtml, /\.open-role-card\[hidden\][\s\S]*?display:\s*none\s*!important;/);
  assert.match(careersMain, /id="selected-role-banner"/);

  // Step-by-step YouTube Teaching Demo recording & Unlisted upload instructions
  assert.match(careersMain, /id="youtube-demo-guide"/);
  assert.match(careersMain, /How to Record Your YouTube Teaching Video/);
  assert.match(careersMain, /5–8 Minutes/);
  assert.match(careersMain, /Upload to YouTube as “Unlisted” \(Not Private\)/);

  // 5-part comprehensive mentor application form: location, specialty, certification, YouTube demo URL + live verifier, availability & setup
  assert.match(careersMain, /<form\s+id="mentor-application-form"\s+aria-labelledby="mentor-form-heading"/);
  assert.match(careersMain, /name="company_website" tabindex="-1" autocomplete="off"/);
  assert.match(careersMain, /id="mentor-name"[\s\S]*autocomplete="name"/);
  assert.match(careersMain, /id="mentor-email"[\s\S]*inputmode="email"[\s\S]*autocomplete="email"/);
  assert.match(careersMain, /id="mentor-phone"[\s\S]*inputmode="tel"[\s\S]*autocomplete="tel"/);
  assert.match(careersMain, /id="mentor-country"[\s\S]*autocomplete="country-name"/);
  assert.match(careersMain, /id="mentor-location"[\s\S]*name="city_region"/);
  assert.match(careersMain, /id="mentor-timezone"[\s\S]*name="timezone"/);
  assert.match(careersMain, /id="mentor-work-auth"[\s\S]*name="work_authorization"/);

  // Specialty multi-select (Phase 1 AP tracks + Phase 2 deferred tracks) & exact courses
  assert.match(careersMain, /id="mentor-specialty-group"/);
  assert.equal((careersMain.match(/name="specialty_tracks"/g) ?? []).length, 8, "Expected 8 subject specialty tracks");
  assert.match(careersMain, /id="mentor-exact-subjects"[\s\S]*name="exact_courses"/);

  // Certification status radios + academic degree + track record
  assert.equal((careersMain.match(/name="certification_status"/g) ?? []).length, 4, "Expected 4 certification status options");
  assert.match(careersMain, /Yes, Certified Classroom Teacher/);
  assert.match(careersMain, /Subject Specialist \(Not Classroom Certified\)/);
  assert.match(careersMain, /id="mentor-degree"[\s\S]*name="highest_degree"/);
  assert.match(careersMain, /id="mentor-university"[\s\S]*name="university_and_major"/);
  assert.match(careersMain, /id="mentor-experience-years"[\s\S]*name="years_experience"/);
  assert.match(careersMain, /id="mentor-track-record"[\s\S]*name="teaching_track_record"/);

  // Required YouTube demo URL + live YouTube ID parser & playback preview + topic field
  const ytInputTag = careersMain.match(/<input[\s\S]*?id="mentor-youtube-url"[\s\S]*?\/>/)?.[0] ?? "";
  assert.match(ytInputTag, /type="url"/);
  assert.match(ytInputTag, /required/);
  assert.match(ytInputTag, /aria-describedby="mentor-youtube-hint"/);
  assert.doesNotMatch(ytInputTag, /aria-describedby="[^"]*mentor-youtube-error/, "Error ID must stay out of initial aria-describedby markup");
  assert.match(ytInputTag, /data-error="mentor-youtube-error"/);
  assert.match(careersMain, /id="mentor-youtube-preview"/);
  assert.match(careersMain, /id="mentor-video-topic"[\s\S]*name="video_topic"/);
  assert.match(careersHtml, /extractYouTubeId/);

  // Availability, digital whiteboard/stylus setup & background-check consent
  assert.match(careersMain, /id="mentor-weekly-hours"[\s\S]*name="weekly_hours"/);
  assert.match(careersMain, /id="mentor-stylus-setup"[\s\S]*name="stylus_setup"/);
  assert.match(careersMain, /id="mentor-bg-consent"[\s\S]*name="background_check_consent"[\s\S]*required/);
  assert.match(careersHtml, /#mentor-confirmation-panel\[hidden\],\s*#mentor-application-form\[hidden\][\s\S]*?display:\s*none\s*!important;/);

  // Connected JSON-LD graph & sitemap.xml indexing
  const ldMatch = careersHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, "careers.html must include JSON-LD structured data");
  const ld = JSON.parse(ldMatch[1]);
  assert.ok(ld["@graph"].some(n => n["@type"] === "WebPage"), "careers.html JSON-LD must include WebPage");
  assert.ok(ld["@graph"].some(n => n["@type"] === "FAQPage" && n.mainEntity.length === 5), "careers.html JSON-LD must include 5-item FAQPage");

  const sitemapXml = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
  assert.match(sitemapXml, /<loc>https:\/\/masteryourcourses\.com\/careers\/<\/loc>/);
});

test("renders live About Us page at about.html with big-picture hero, vision section, founder story, three pillars, formats, mentors, and verified reviews", () => {
  const aboutUrl = new URL("../about.html", import.meta.url);
  assert.equal(existsSync(aboutUrl), true, "about.html must exist on disk");
  const aboutHtml = readFileSync(aboutUrl, "utf8");

  assert.doesNotMatch(aboutHtml, /Coming Soon/, "about.html must be a live page, not Coming Soon");
  assert.match(aboutHtml, /<meta name="robots" content="index, follow/);
  assert.match(aboutHtml, /<link rel="canonical" href="https:\/\/masteryourcourses\.com\/about\/"\s*\/?>/);
  assert.match(aboutHtml, /<h1 id="main-heading" tabindex="-1"/);
  assert.match(aboutHtml, /<a href="\.\/about\.html" aria-current="page"/, "Header About Us link must set aria-current=page");
  assert.match(aboutHtml, /#phase-switcher-dock\s*\{\s*display:\s*none\s*!important;/);

  const aboutMain = aboutHtml.slice(aboutHtml.indexOf("<main"), aboutHtml.indexOf("</main>"));
  assert.doesNotMatch(aboutMain, /href="https:\/\/(?:share\.google|ca\.trustpilot\.com|www\.trustpilot\.com|www\.facebook\.com)[^"]*"/, "About must not link out to review profiles");
  assert.doesNotMatch(aboutMain, /Read all reviews on/, "the About set is a selection, so never claim \"all\"");
  assert.doesNotMatch(aboutMain, /\bonclick=/i);

  // Big-picture Hero + Our Vision section right after, without local "Calgary-based" framing
  assert.match(aboutMain, /Empowering the Next Generation/);
  assert.match(aboutMain, /About <span class="text-brand">Master Your Courses<\/span>/);
  assert.match(aboutMain, /reach their full academic potential/);
  assert.match(aboutMain, /helped 1,200\+ students/);
  assert.doesNotMatch(aboutMain, /thousands of/i, "Use the same 1,200+ figure as the rest of the site");
  assert.match(aboutMain, /id="our-vision"/);
  assert.match(aboutMain, /Making Learning[\s\S]*Simpler[\s\S]*Personalized[\s\S]*Highly[\s\S]*Collaborative/);
  assert.match(aboutMain, /limited advancements over the past century/);
  assert.match(aboutMain, /transforming this landscape/);
  assert.match(aboutMain, /unleash their full potential/);
  // Vision is a text-only statement; the four feature cards repeated later sections and were removed
  assert.doesNotMatch(aboutMain, />(?:Smart Learning|Expert Mentors|Proven Results|Connected Support)<\/h3>/);
  assert.match(aboutMain, /Inside Our Learning Platform/);
  assert.doesNotMatch(aboutMain, /Calgary-based|Founded in Calgary|calgary-office\.jpg|Our Headquarters/i, "About Us must focus on the big picture without local headquarters framing");
  assert.doesNotMatch(aboutMain, /Small live classes/i, "Group cohorts copy must not restrict cohorts to 'small'");
  assert.doesNotMatch(aboutMain, /—/, "About Us main prose must stay free of AI-style editorial em-dashes");
  assert.match(aboutMain, /src="\.\/assets\/about\/live-session\.jpg(?:\?v=\d+)?"[^>]*width="2000" height="888"/);
  assert.doesNotMatch(aboutMain, /id="our-difference"/);

  // Founder story
  assert.match(aboutMain, /id="our-story"/);
  assert.match(aboutMain, /Masoud Habibidavijani/);
  assert.match(aboutMain, /15 years teaching math, physics &amp; computer science/);
  assert.match(aboutMain, /M\.Sc\. in Quantum Computing, University of Calgary/);
  assert.match(aboutMain, /src="\.\/assets\/about\/founder-portrait\.jpg(?:\?v=\d+)?"/);
  assert.match(aboutMain, /src="\.\/assets\/about\/live-session\.jpg(?:\?v=\d+)?"/);

  // Old Way vs. New Way comparison section
  assert.match(aboutMain, /id="why-we-built-myc"/);
  assert.match(aboutMain, /The Old Way/);
  assert.match(aboutMain, /The New Way &bull; Master Your Courses/);
  assert.match(aboutMain, /Why Traditional Classrooms and Hourly Tutoring Fall Short/);

  // Three pillars with cited sources, no unverifiable product telemetry
  assert.match(aboutMain, />Strong Foundation<\/h3>/);
  assert.match(aboutMain, />Learning by Example<\/h3>/);
  assert.match(aboutMain, />The Right Type of Support<\/h3>/);
  assert.match(aboutMain, /<cite[^>]*>What Do You Care What Other People Think\?<\/cite>/);
  assert.match(aboutMain, /<cite[^>]*>Ten Lessons I Wish I Had Been Taught<\/cite>/);
  assert.match(aboutMain, /<cite[^>]*>All Our Children Learning<\/cite>/);
  assert.doesNotMatch(aboutMain, /MYC Mastery OS|2-Sigma|98th Percentile|role="tablist"/);

  // Three core learning formats + Free Live Webinars callout, specialist mentors, selection standard
  assert.match(aboutMain, /One Platform, Three Ways to Learn/);
  for (const format of ["1-on-1 Mentorship", "Live Group Cohorts", "On-Demand Courses"]) {
    assert.match(aboutMain, new RegExp(">" + format + "</h3>"));
  }
  assert.doesNotMatch(aboutMain, />Live Webinars<\/h3>/, "Free Live Webinars should be a try-us-first callout, not a 4th paid course card");
  assert.match(aboutMain, /Free Live Webinars for Parents &amp; Students/);
  // Mentor cards use the 4:5 card crops (shared with the homepage), never the multi-MB originals
  assert.match(aboutMain, /src="\.\/mentors\/zoey-card\.webp"[^>]*srcset="[^"]*zoey-card-400\.webp 400w/);
  assert.match(aboutMain, /aspect-\[4\/5\][^"]*object-center/);
  assert.doesNotMatch(aboutMain, /src="\.\/mentors\/(?:zoey|sherri)\.png"/);
  assert.match(aboutMain, /src="\.\/mentors\/piri-card\.webp"/);
  assert.match(aboutMain, /src="\.\/mentors\/sherri-card\.webp"/);
  assert.match(aboutMain, /Killam Teaching Award, UBC/);
  assert.match(aboutMain, /Fewer than 3% of applicants join our team/);

  // Verified reviews + beyond-AP outcomes + roadmap
  assert.match(aboutMain, /Shivam Maji/);
  assert.match(aboutMain, /Bobby Kapoor/);
  assert.match(aboutMain, /Arushi Ajmera/);
  assert.match(aboutMain, /AIME and USAPhO/);
  assert.match(aboutMain, /MIT, Stanford, Johns Hopkins, NYU, U of T, UBC, and Waterloo/);
  assert.match(aboutMain, /id="our-goals"/);
  assert.doesNotMatch(aboutMain, /Regus/);

  // Scroll storytelling: founder timeline + guided reading, pillar deck, goals line, mobile swipe rails
  assert.match(aboutMain, /data-story-timeline/);
  assert.equal((aboutMain.match(/data-tl-step/g) ?? []).length, 4);
  assert.match(aboutMain, /data-story-flow/);
  assert.equal((aboutMain.match(/data-pillar-card/g) ?? []).length, 3);
  assert.match(aboutMain, /lg:sticky lg:top-\[var\(--stack-top\)\]/);
  assert.equal((aboutMain.match(/data-about-rail="/g) ?? []).length, 3);
  assert.equal((aboutMain.match(/data-rail-dots="/g) ?? []).length, 3);
  assert.equal((aboutMain.match(/data-goal-dot/g) ?? []).length, 3);
  assert.match(aboutHtml, /prefers-reduced-motion: no-preference\)"\)\?\.matches/);

  // Reduced-motion-safe reveal
  assert.match(aboutHtml, /@media \(prefers-reduced-motion: no-preference\)\s*\{\s*\.about-reveal-ready \[data-about-reveal\]:not\(\.is-revealed\)/);

  // JSON-LD: AboutPage, founder + 3 faculty, 3-item FAQPage
  const ldMatch = aboutHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, "about.html must include JSON-LD structured data");
  const ld = JSON.parse(ldMatch[1]);
  assert.ok(ld["@graph"].some(n => n["@type"] === "AboutPage"));
  assert.equal(ld["@graph"].filter(n => n["@type"] === "Person").length, 4, "founder + 3 lead faculty Person entities");
  assert.ok(ld["@graph"].some(n => n["@type"] === "Person" && n.name === "Masoud Habibidavijani" && n.jobTitle === "Founder & CEO"));
  assert.ok(ld["@graph"].some(n => n["@type"] === "EducationalOrganization" && n.foundingDate === "2021"));
  assert.ok(ld["@graph"].some(n => n["@type"] === "FAQPage" && n.mainEntity.length === 4));

  const sitemapXml = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
  assert.match(sitemapXml, /<loc>https:\/\/masteryourcourses\.com\/about\/<\/loc>/);
});

test("renders live Frequently Asked Questions page at faq.html with searchable 6-category directory, scrollspy rail, format comparison table, and 28-item FAQPage JSON-LD", () => {
  const faqUrl = new URL("../faq.html", import.meta.url);
  assert.equal(existsSync(faqUrl), true, "faq.html must exist on disk");
  const faqHtml = readFileSync(faqUrl, "utf8");

  assert.doesNotMatch(faqHtml, /Coming Soon/, "faq.html must be a live page, not Coming Soon");
  assert.match(faqHtml, /<meta name="robots" content="index, follow/);
  assert.match(faqHtml, /<link rel="canonical" href="https:\/\/masteryourcourses\.com\/faq\/"\s*\/?>/);
  assert.match(faqHtml, /<h1 id="main-heading" tabindex="-1"/);
  assert.match(faqHtml, /<a href="\.\/faq\.html" aria-current="page"/, "Footer FAQ link must carry aria-current=page");
  assert.match(faqHtml, /#phase-switcher-dock\s*\{\s*display:\s*none\s*!important;/);

  const faqMain = faqHtml.slice(faqHtml.indexOf("<main"), faqHtml.indexOf("</main>"));
  assert.doesNotMatch(faqMain, /\bonclick=/i, "FAQ main markup must wire events via addEventListener rather than inline onclick");
  assert.doesNotMatch(faqMain, /—/, "FAQ main prose must stay free of AI-style editorial em-dashes");
  assert.doesNotMatch(faqMain, /thousands of/i, "Use the verified 1,200+ figure across the site");
  assert.doesNotMatch(faqMain, /Small (?:live|group|, interactive)/i, "Cohort copy must not restrict group cohorts to 'small'");
  assert.doesNotMatch(faqMain, /free consultation|no-obligation/i, "Academic Consultation copy must stay free of 'free / no-obligation' phrasing");

  // Search landmark, topic chips, live polite status announcer, and 4 quick-jump cards
  assert.match(faqMain, /<search aria-label="Search and filter frequently asked questions"/);
  assert.match(faqMain, /<label for="faq-search-input" class="visually-hidden">/);
  assert.match(faqMain, /id="faq-live-announcer" role="status" aria-live="polite"/);
  assert.equal((faqMain.match(/data-faq-chip="/g) ?? []).length, 7, "Expected 7 topic filter chips");
  assert.equal((faqMain.match(/data-faq-jump/g) ?? []).length, 4, "Expected 4 hero quick-jump cards");

  // 6 categories, scrollspy navigation with fallback, non-exclusive <details> accordions, and per-category Expand/Collapse all
  assert.match(faqHtml, /#faq-category-nav\s*\{\s*scroll-target-group:\s*auto;/);
  assert.match(faqHtml, /#faq-category-nav a:is\(:target-current, \.target-current\)/);
  assert.equal((faqMain.match(/data-faq-category="/g) ?? []).length, 6, "Expected 6 FAQ category sections");
  assert.equal((faqMain.match(/command="--toggle-all"/g) ?? []).length, 6, "Expected Expand/Collapse all control on each category");
  assert.match(faqHtml, /Object\.hasOwn\(HTMLButtonElement\.prototype, "commandForElement"\)/, "Must provide click fallback where Invoker Commands are unsupported");
  assert.equal((faqMain.match(/class="faq-item scroll-mt-28"/g) ?? []).length, 28, "Expected 28 complete FAQ items across all 6 categories");
  assert.doesNotMatch(faqMain, /<details[^>]*\sname="/, "FAQ accordions must stay non-exclusive so families can compare multiple open answers");
  assert.doesNotMatch(faqMain, /<summary>(?:(?!<\/summary>)[\s\S])*?<h[1-6]\b/i, "Headings must never be placed inside <summary>");
  assert.equal((faqMain.match(/data-copy-faq-link="#faq-/g) ?? []).length, 28, "Every FAQ answer should offer a disambiguated Copy link control");

  // Accessible 3-format comparison table + Free Live Webinars callout & FAQ
  assert.match(faqMain, /id="format-comparison"/);
  assert.match(faqMain, /Compare Our Three Ways to Learn Side by Side/);
  assert.match(faqMain, /Are your Live Webinars free, and what happens during them\?/);
  assert.match(faqMain, /Browse Free Live Webinars/);
  assert.match(faqMain, /<table[\s\S]*?<caption class="visually-hidden">/);
  assert.equal((faqMain.match(/<th scope="col"/g) ?? []).length, 4);
  assert.equal((faqMain.match(/<th scope="row"/g) ?? []).length, 5);

  // Connected JSON-LD FAQPage graph & sitemap.xml indexing
  const ldMatch = faqHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, "faq.html must include JSON-LD structured data");
  const ld = JSON.parse(ldMatch[1]);
  const faqNode = ld["@graph"].find(n => n["@type"] === "FAQPage");
  assert.ok(faqNode, "faq.html JSON-LD must include FAQPage");
  assert.equal(faqNode.mainEntity.length, 28, "FAQPage JSON-LD must expose all 28 Q&A pairs");
  assert.ok(ld["@graph"].some(n => n["@type"] === "BreadcrumbList"));

  const sitemapXml = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
  assert.match(sitemapXml, /<loc>https:\/\/masteryourcourses\.com\/faq\/<\/loc>/);
});

test("renders live AP Biology Hub, Live Group Cohort overview with 4 program pages, and 1-on-1 Mentorship pages with public pricing, syllabi, and Course JSON-LD", async () => {
  const hubHtml = readFileSync(new URL("../programs/ap-biology.html", import.meta.url), "utf8");
  const cohortHtml = readFileSync(new URL("../programs/ap-biology-cohort.html", import.meta.url), "utf8");
  const oneOnOneHtml = readFileSync(new URL("../programs/ap-biology-1-on-1.html", import.meta.url), "utf8");

  for (const [name, pageHtml] of [
    ["ap-biology.html", hubHtml],
    ["ap-biology-cohort.html", cohortHtml],
    ["ap-biology-1-on-1.html", oneOnOneHtml]
  ]) {
    assert.doesNotMatch(pageHtml, /Coming Soon/, `${name} must be a live page`);
    assert.match(pageHtml, /<meta name="robots" content="index, follow/);
    const main = pageHtml.slice(pageHtml.indexOf("<main"), pageHtml.indexOf("</main>"));
    assert.doesNotMatch(main, /\bonclick=/i, `${name} must not use inline onclick inside <main>`);
    assert.doesNotMatch(main, /—/, `${name} main prose must stay free of AI-style editorial em-dashes`);
    assert.doesNotMatch(main, /thousands of/i, `${name} must use 1,200+ rather than 'thousands of'`);
    assert.doesNotMatch(main, /Small (?:live|group|, interactive)/i, `${name} must not restrict group cohorts to 'small'`);
    assert.doesNotMatch(main, /free consultation|no-obligation/i, `${name} must avoid 'free / no-obligation consultation' wording`);

    const ld = JSON.parse(pageHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.ok(ld["@graph"].some(n => n["@type"] === "Course"), `${name} JSON-LD must include Course`);
    assert.ok(ld["@graph"].some(n => n["@type"] === "FAQPage"), `${name} JSON-LD must include FAQPage`);
    assert.ok(ld["@graph"].some(n => n["@type"] === "EducationalOrganization"), `${name} JSON-LD must include EducationalOrganization`);
  }

  // Cohort overview: what every program includes, who is behind it, then a list of 4 programs that each open their own page
  const cohortMain = cohortHtml.slice(cohortHtml.indexOf("<main"), cohortHtml.indexOf("</main>"));
  const heroHtml = cohortMain.slice(0, cohortMain.indexOf('id="cohort-inside"'));
  assert.doesNotMatch(heroHtml, /\$\d/, "No price in the hero");
  assert.doesNotMatch(heroHtml, /youtube|<iframe/i, "No video in the hero");
  assert.match(heroHtml, /src="\.\.\/assets\/ap-biology\/class-water-hero\.webp"/, "Hero shows a real class photo");
  assert.match(heroHtml, /aria-label="This week on the student calendar"/, "Hero pairs the class photo with a calendar");
  assert.doesNotMatch(cohortMain, /href="\.\.\/programs\/ap-biology-(?:1-on-1|practice-course)\.html"/, "Cohort pages must not link out to other learning formats");
  // The overview is short enough to read top to bottom: no sticky section menu
  assert.doesNotMatch(cohortMain, /class="ap-subnav"/, "No in-page menu on the overview");
  for (const id of ["cohort-inside", "cohort-mentors", "cohort-programs", "cohort-faq"]) {
    assert.ok(cohortMain.includes(`id="${id}"`), `Missing section #${id}`);
  }
  for (const label of ["Graded FRQ with instructor feedback", "Multiple-choice practice results", "Student calendar with office hours", "Weekly progress report for parents"]) {
    assert.ok(cohortMain.includes(`aria-label="${label}"`), `Missing product view: ${label}`);
  }
  // Real platform screenshots (student names removed) for the class, community, video lessons, and MCQ practice
  for (const file of ["class-water-hero", "community-thread", "vault-lesson-full", "mcq-question", "frq-figure-2"]) {
    assert.match(cohortMain, new RegExp(`src="\\.\\./assets/ap-biology/${file}\\.webp"`), `Missing real image: ${file}`);
    assert.ok(existsSync(new URL(`../assets/ap-biology/${file}.webp`, import.meta.url)), `Missing asset file: ${file}.webp`);
  }
  assert.doesNotMatch(cohortHtml, /Pramod|Prisha|madhavoct|pratidevar|Claire Nguyen|nailak|aiza2222|cailaeunbihan/i, "No student names from the screenshots");
  assert.doesNotMatch(cohortMain, /\bsample\b|placeholder|lorem/i, "No placeholder wording on the page");
  // Each feature row carries a student quote taken word for word from the video stories
  {
    const { VIDEO_STORIES } = await import("../results_page.mjs");
    const quotes = [...cohortMain.matchAll(/<figure class="mt-7 rounded-2xl[\s\S]*?<blockquote[^>]*>&ldquo;([\s\S]*?)&rdquo;<\/blockquote>/g)].map(m => m[1].replace(/&amp;/g, "&").replace(/&#39;/g, "’"));
    assert.equal(quotes.length, 4, "Four feature rows carry a student quote");
    for (const q of quotes) assert.ok(VIDEO_STORIES.some(v => v.quote.includes(q)), `Feature quote must be verbatim: ${q}`);
    assert.doesNotMatch(cohortMain, /★/, "No star ratings on quotes that were not star reviews");
  }
  // The program stands on its own: mentors are shown as a team, never "designed by" one person
  assert.doesNotMatch(cohortMain, /designed by Zoey|Zoey’s role|Zoey designed/i);
  assert.match(cohortMain, /data-mentor-carousel/);
  assert.ok((cohortMain.match(/data-mentor-slide="/g) ?? []).length >= 2 && cohortMain.includes("Meet Zoey,") && cohortMain.includes("Meet Elena Z.,"), "Meet the Mentors has a full-width slide per mentor");
  const programs = {
    summer: "ap-biology-summer-head-start.html",
    september: "ap-biology-september-yearlong.html",
    january: "ap-biology-january-cohort.html",
    spring: "ap-biology-spring-crash-course.html"
  };
  for (const [key, file] of Object.entries(programs)) {
    assert.match(cohortMain, new RegExp(`<a href="\\.\\./programs/${file}" data-program-row="${key}"`), `Overview must list and link the ${key} program`);
  }
  assert.doesNotMatch(cohortMain, /<dialog/, "The overview sends families to a program page; enrollment happens there");
  assert.doesNotMatch(cohortHtml, /ap-biology-(?:summer-head-start|september-yearlong|january-cohort|spring-crash-course)\.html#/, "Cross-page links from the cohort overview must land at the top of the program page without a hash jump");
  assert.match(cohortMain, /id="ap-bio-results-heading"/);
  // One program is featured as "Enrolling now" by time of year; the others stay linked as "later in the school year"
  assert.match(cohortHtml, /const AP_BIO_ENROLLMENT_WINDOWS = \{"september":\{"from":\[7,1\],"to":\[10,31\]\},"january":\{"from":\[11,1\],"to":\[2,29\]\},"spring":\{"from":\[3,1\],"to":\[4,18\]\},"summer":\{"from":\[4,19\],"to":\[6,30\]\}\}/);
  for (const key of ["summer", "september", "january", "spring"]) {
    assert.match(cohortMain, new RegExp(`data-featured-card="${key}"`), `Missing featured card for ${key}`);
    assert.match(cohortMain, new RegExp(`data-later-card="${key}"`), `Missing later card for ${key}`);
  }
  assert.equal((cohortMain.match(/<article data-featured-card="[a-z]+" class=/g) ?? []).length, 1, "Exactly one program is featured without script");
  assert.doesNotMatch(cohortMain, /data-timeline|four live programs/i, "No year-round timeline or four-equal-options framing");
  assert.match(cohortMain, /Open for Enrollment/, "Featured cohort card must clearly badge Open for Enrollment");
  assert.match(cohortMain, /Why starting now matters:/, "Active cohort card must explain why starting now beats waiting");
  const drawerMatch = cohortMain.match(/<details class="ap-future-drawer[\s\S]*?<\/details>/)?.[0] ?? "";
  assert.ok(drawerMatch, "Off-season SEO links must live inside a collapsed <details class=\"ap-future-drawer\"> disclosure");
  assert.doesNotMatch(drawerMatch.match(/<details[^>]*>/)?.[0] ?? "", /\bopen\b/, "Off-season drawer must start closed by default");
  assert.doesNotMatch(drawerMatch, /\$\d/, "Off-season SEO drawer must not display prices that undercut or distract from the open cohort");
  assert.match(cohortMain, /Register for Free Webinar/, "Overview must connect hesitant visitors to Free Live Webinars");
  assert.match(cohortMain, /data-mentor-status[^>]*role="status"[^>]*aria-live="polite"/, "Mentor carousel must include a polite status region");
  assert.doesNotMatch(cohortMain, /aria-controls="help-panel-/, "Help tablist must omit redundant aria-controls and use hidden=until-found");
  assert.match(cohortMain, /id="help-panel-community"[^>]*hidden="until-found"/);
  assert.match(heroHtml, /class-water-hero\.webp"[^>]*fetchpriority="high"/, "Hero LCP class photo must set fetchpriority=high");
  assert.doesNotMatch(heroHtml, /class-water-hero\.webp"[^>]*loading="lazy"/, "Hero LCP class photo must not be lazy-loaded");
  assert.match(cohortMain, /community-thread\.webp"[^>]*fetchpriority="low"/, "Hidden community tab screenshot must deprioritize fetchpriority");
  assert.match(cohortMain, /frq-figure-2\.webp" width="1200" height="560"/, "FRQ Figure 2 must use crisp 2x dimensions");
  assert.match(cohortMain, /maxresdefault\.jpg/, "Video story cards must prefer crisp 1280x720 maxresdefault thumbnails");
  assert.doesNotMatch(cohortMain, /\b(?:bg|border)-blue-/, "Cohort page product shots must use brand role tokens rather than ad-hoc blue utilities");

  // Program pages: one sales page per program, with its own cohorts, teacher, and only its real payment options
  const sitemapXmlLive = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
  const programMain = {};
  for (const [key, file] of Object.entries(programs)) {
    const html = readFileSync(new URL(`../programs/${file}`, import.meta.url), "utf8");
    const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
    programMain[key] = main;
    assert.match(html, /<meta name="robots" content="index, follow/, `${file} is a live, indexable page`);
    assert.match(sitemapXmlLive, new RegExp(`/${publicPath(`programs/${file}`)}<`), `${file} must be in sitemap.xml`);
    assert.doesNotMatch(main, /\bonclick=/i, `${file} must not use inline onclick`);
    assert.doesNotMatch(main, /—/, `${file} must stay free of em-dashes`);
    assert.doesNotMatch(main, /thousands of|Small (?:live|group|, interactive)|free consultation|no-obligation/i, `${file} copy rules`);
    assert.doesNotMatch(main, /countdown|ends in|guarantee|20% of|80% of|\$799|\$997/i, `${file}: no fake urgency, guarantees, 80/20 claims, or retired prices`);
    assert.doesNotMatch(main.slice(0, main.indexOf("<dialog")), /\bsample\b|placeholder|lorem/i, `${file}: no placeholder wording`);
    assert.doesNotMatch(main, /href="\.\.\/programs\/ap-biology-(?:1-on-1|practice-course)\.html"/, `${file} must not link out to other learning formats`);
    const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    for (const type of ["Course", "FAQPage", "EducationalOrganization", "BreadcrumbList"]) {
      assert.ok(ld["@graph"].some(n => n["@type"] === type), `${file} JSON-LD must include ${type}`);
    }
    const crumbs = ld["@graph"].find(n => n["@type"] === "BreadcrumbList").itemListElement;
    assert.equal(crumbs[4].item, "https://masteryourcourses.com/programs/ap-biology/cohort/", `${file} breadcrumb goes through the cohort overview`);
    // Public website program pages lead with cohort dates & weekly structure in the hero (no upfront price before value is explained)
    const hero = main.slice(0, main.indexOf('<nav aria-label="On this page"'));
    assert.doesNotMatch(hero, /\$\d/, `${file}: hero must not display tuition right at the top`);
    assert.match(hero, /href="#program-enroll"/, `${file}: hero CTA leads smoothly to the dates & tuition section`);
    assert.match(hero, /Next cohort/, `${file}: hero shows the next cohort`);
    for (const id of ["program-why", "program-included", "program-mentors", "program-schedule", "program-faq", "program-enroll"]) {
      assert.ok(main.includes(`id="${id}"`) && main.includes(`href="#${id}"`), `${file} section nav must link to #${id}`);
    }
    // Cohorts and tuition close the page together in one dark section, like the webinar sales pages
    const enroll = main.slice(main.indexOf(`<section id="program-enroll"`));
    assert.match(enroll, /^<section id="program-enroll"[^>]*class="bg-navy-950/, `${file} closes on a dark enroll section`);
    assert.ok(enroll.includes(`id="program-cohorts"`) && enroll.includes(`id="program-tuition"`), `${file} enroll section holds cohorts and tuition`);
    // Sales-page sections: at a glance, mentor, why, success gallery, dated schedule, FAQ, pricing close
    assert.match(main, /data-gallery[\s>]/, `${file} has the success gallery`);
    assert.match(main, /class="ap-date-chip\b/, `${file} lists classes or weeks with dates`);
    assert.match(main, /Live Class Schedule/, `${file} has the live class schedule band`);
    if (!file.includes("january")) assert.match(main, /<article data-cohort-id="[a-z0-9-]+"[\s\S]*?<p class="text-xs text-zinc-400">Teachers?<\/p>/, `${file}: each cohort names its teacher`);
    assert.match(main, /data-mentor-carousel/, `${file} shows the mentors`);
    assert.match(main, /Teaching (?:Summer|September|January|Spring) 2027|Teaches (?:Tuesdays|Thursdays)/, `${file} marks who teaches its cohort`);
    assert.doesNotMatch(main, /designed by Zoey|taught by Zoey/i, `${file} does not rely on one person`);
    assert.match(main, /<dialog id="ap-cohort-enroll-dialog" closedby="any" aria-labelledby="ap-cohort-dialog-title"/);
    assert.doesNotMatch(main.match(/<dialog[^>]*>/)?.[0] ?? "", /role="dialog"|aria-modal/);
    assert.match(html, /<a href="\.\.\/programs\/ap-biology-cohort\.html#cohort-programs"/, `${file} links back to all cohort programs`);
  }
  const plansIn = key => [...programMain[key].matchAll(/<input type="radio" name="dialog_cohort_plan" value="([a-z0-9]+)"/g)].map(m => m[1]);
  assert.deepEqual(plansIn("september"), ["yearlong", "3pay", "3month", "monthly"]);
  assert.deepEqual(plansIn("january"), ["yearlong", "3pay"], "January is prepay or 3 payments only");
  assert.doesNotMatch(programMain.january, /\$1,247|\$447/, "January never shows the 3-month or monthly plans");
  for (const key of ["summer", "spring"]) {
    assert.deepEqual(plansIn(key), []);
    assert.match(programMain[key], /\$697[\s\S]*one payment/, `${key} is one payment of $697`);
  }
  assert.match(programMain.september, /\$2,497/);
  assert.match(programMain.september, /3 payments of \$849/);
  assert.match(programMain.september, /\$1,247/);
  assert.match(programMain.september, /\$447/);
  assert.match(programMain.january, /Tue · Semester 2/);
  assert.match(programMain.january, /Thu · Semester 1/);
  assert.equal((programMain.january.match(/<details class="ap-week-card\b/g) ?? []).length, 17, "January renders 17 expandable dual-track week cards");
  assert.match(programMain.january, /Included Progress Checkpoints[\s\S]*?8 Unit Tests[\s\S]*?3 Full-Length AP Mock Exams/, "January highlights its 8 unit tests and 3 mock exams");
  assert.doesNotMatch(programMain.january, /Personalized homework|adapts automatically/i, "January avoids unbuilt automatic homework claims");
  assert.doesNotMatch(programMain.january, /class-water-hero\.webp|frq-figure-2\.webp/, "January does not repeat overview screenshots from ap-biology-cohort.html");
  const dated = key => (programMain[key].match(/class="ap-date-chip\b/g) ?? []).length;
  assert.equal(dated("january"), 17, "January lists all 17 dual-track weeks with date badges");
  assert.equal(dated("september"), 34, "September lists all 34 weekly classes with dates");
  assert.equal(dated("summer"), 10);
  assert.equal(dated("spring"), 8);
  assert.match(programMain.spring, /3 full-length mock exams/);

  // 1-on-1 page: consultation first, plans from 10 hours, no direct-buy starter pack
  const oneMain = oneOnOneHtml.slice(oneOnOneHtml.indexOf("<main"), oneOnOneHtml.indexOf("</main>"));
  assert.match(oneMain, /data-open-consultation/);
  assert.match(oneMain, /\$1,490/);
  assert.match(oneMain, /\$3,290/);
  assert.doesNotMatch(oneMain, /\$495|Starter Pack|starter-pack-dialog/, "1-on-1 must not sell a starter pack");
});

test("booking flow takes brand, accent and success colors only from the locked site tokens", () => {
  const src = readFileSync(new URL("../consultation_flow.mjs", import.meta.url), "utf8");
  const css = src.slice(src.indexOf("const CSS"), src.indexOf("const SCRIPT"));
  // Hand-typed indigo/violet/purple/emerald values would drift from --color-brand / --color-accent / --color-success.
  const banned = /#(4f46e5|4338ca|6366f1|818cf8|7c3aed|6d28d9|5b21b6|8b5cf6|a78bfa|10b981|047857|34d399|6ee7b7)\b|rgb\((79 70 229|67 56 202|124 58 237|109 40 217|4 120 87|52 211 153|110 231 183|209 250 229)\b|gradient\(/i;
  assert.doesNotMatch(css, banned);
  assert.match(css, /\.cf-head \{[^}]*background: rgb\(var\(--color-brand\)\)/);
  assert.match(css, /\.cf-primary[^{]*\{[^}]*background: rgb\(var\(--color-brand\)\)/);
  assert.match(css, /\.cf-done-icon \{[^}]*color: rgb\(var\(--color-success\)\)/);
});

test("header swaps Sign In for the account menu when signed in, on every page", () => {
  const pages = ["index.html", "about.html", "programs/ap-biology.html", "faq.html", "terms.html"];
  for (const p of pages) {
    const src = readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
    const header = src.slice(src.indexOf("<header "), src.indexOf("</header>"));
    assert.match(header, /<a href="[^"]*login\.html" data-auth-out/, `${p}: Sign In marked signed-out only`);
    assert.match(header, /class="acct" data-acct data-auth-in/, `${p}: desktop account menu`);
    assert.match(header, /class="acct-m" data-auth-in/, `${p}: mobile account card`);
    assert.match(header, /aria-controls="mobile-sub-account"/, `${p}: phone account row expands like the program rows`);
    assert.doesNotMatch(header, /acct-menu-btn/, `${p}: phone menu button stays a plain menu icon`);
    for (const label of ["Dashboard", "Calendar", "Sign Out"]) {
      assert.ok(header.includes(`<span>${label}</span>`), `${p}: ${label}`);
    }
    const head = src.slice(0, src.indexOf("</head>"));
    assert.match(head, /id="account-menu-script"/, `${p}: session read in <head> (no Sign In flash)`);
  }
  for (const p of ["login.html", "signup.html"]) {
    const src = readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
    assert.match(src, /id="account-menu-script"/);
    assert.match(src, /window\.MYC_AUTH\?\.signIn\(/);
  }
});

test("account menu uses the locked site tokens only", () => {
  const src = readFileSync(new URL("../account_menu.mjs", import.meta.url), "utf8");
  const css = src.slice(src.indexOf("const CSS"), src.indexOf("const HEAD_SCRIPT"));
  assert.doesNotMatch(css, /#[0-9a-f]{3,6}\b|gradient\(/i);
  assert.match(css, /\.acct-avatar \{[^}]*color: rgb\(var\(--color-brand\)\)/);
});

test("AP Biology free-trial pop-up uses the locked color tokens and has sign-in mode", () => {
  const page = readFileSync(new URL("../programs/ap-biology-practice-course.html", import.meta.url), "utf8");
  const start = page.indexOf('<dialog id="ap-cohort-enroll-dialog"');
  const dialog = page.slice(start, page.indexOf("</dialog>", start));
  assert.ok(start > 0, "trial dialog present");
  assert.doesNotMatch(dialog, /emerald-|violet-|accent-\[#/, "no hand-typed greens, violets or hex accents");
  assert.match(dialog, /data-trial-mode="signup"[\s\S]*data-trial-mode="signin"/, "create account / sign in tabs");
  assert.match(dialog, /data-trial-forgot/, "forgot password in sign-in mode");
  assert.match(dialog, /class="ap-trial-pay-info[\s\S]*class="ap-trial-pay-form"/, "payment step has summary and payment columns");
  assert.match(page, /:has\(#ap-enroll-step-2:not\(\[hidden\]\)\) \{ width: min\(94vw, 56rem\); \}/, "payment step widens on desktop");
  assert.match(page, /user = window\.MYC_AUTH\?\.user\(\)\?\.email \|\| "";\s*const preset/, "session is checked when the trial window opens, so nobody reaches payment signed out");
  assert.match(page, /dialog\.ap-enroll-dialog\.ap-trial-dialog \{\s*width: 100vw;[\s\S]*?inset: auto 0 0 0;/, "phones get a bottom sheet sized to its content");
});

test("basket: header icon on every page, add buttons on AP Biology pricing, and a noindex /basket/ checkout", () => {
  for (const p of ["index.html", "about.html", "programs/ap-biology.html", "faq.html", "basket.html"]) {
    const html = readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
    const header = html.slice(html.indexOf("<header"), html.indexOf("</header>"));
    assert.match(html, /id="basket-script"/, `${p}: basket script in <head>`);
    assert.match(header, /class="hdr-basket" data-basket-link/, `${p}: desktop basket icon`);
    assert.match(header, /class="hdr-basket hdr-basket-m" data-basket-link/, `${p}: phone basket icon`);
    assert.match(header, /data-basket-hide-m[^>]*aria-label="Toggle theme"/, `${p}: phone basket takes the theme toggle's spot`);
  }
  const course = readFileSync(new URL("../programs/ap-biology-practice-course.html", import.meta.url), "utf8");
  const pricing = course.slice(course.indexOf('id="course-pricing"'));
  assert.equal((pricing.match(/data-basket-add=/g) || []).length, 2, "both course plans can go in the basket");
  assert.match(pricing, /&quot;id&quot;:&quot;course:ap-biology&quot;/);
  for (const file of ["ap-biology-summer-head-start", "ap-biology-september-yearlong", "ap-biology-january-cohort", "ap-biology-spring-crash-course"]) {
    const html = readFileSync(new URL(`../programs/${file}.html`, import.meta.url), "utf8");
    assert.match(html, /data-basket-add="\{&quot;id&quot;:&quot;cohort:ap-biology-[a-z]+:[a-z]+-\d{4}&quot;/, `${file}: cohort session can go in the basket`);
  }
  const basket = readFileSync(new URL("../basket.html", import.meta.url), "utf8");
  assert.match(basket, /<meta name="robots" content="noindex/);
  assert.doesNotMatch(readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8"), /\/basket\//, "basket stays out of sitemap.xml");
  for (const hook of ["data-bk-checkout", 'data-bk-step="account"', 'data-bk-step="payment"', "data-bk-to-parent", "data-bk-bar", "data-bk-done"]) assert.ok(basket.includes(hook), `basket page has ${hook}`);
  assert.match(basket, /window\.MYC_AUTH\?\.user\(\) \? "payment" : "account"/, "nobody reaches payment signed out");
  const css = readFileSync(new URL("../basket.mjs", import.meta.url), "utf8") + readFileSync(new URL("../basket_page.mjs", import.meta.url), "utf8");
  const styles = css.replace(/GOOGLE_G = `[^`]*`/, "");
  assert.doesNotMatch(styles, /emerald-|violet-|#4f46e5|linear-gradient/i, "basket uses the locked color tokens");
  assert.doesNotMatch(css, /—|free consultation|no-obligation|self[- ]paced/i, "basket copy rules");
});
