<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<!-- Security policy: the page may not load anything from the internet or send data anywhere.
     Inline code is allowed so the single file keeps working after you edit it. -->
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; font-src 'none'; object-src 'none'; media-src 'none'; frame-src 'none'; worker-src 'none'; manifest-src 'none'; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="OneStep gives you one small, achievable challenge each day. Build positive habits, learn something useful and track your progress. Free, private, no account needed.">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#f6f7f2" id="meta-theme-color">
<title>OneStep — One small step. A better you.</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%231f5a47'/%3E%3Cpath d='M18 42h10V32h10V22h8' fill='none' stroke='%23c9e86f' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E">
<script>
  /* Apply the saved theme before the page paints, so there is no light/dark flash. */
  (function () {
    var theme = 'system';
    try {
      var saved = JSON.parse(localStorage.getItem('onestep:v2') || 'null');
      if (saved && saved.settings && /^(light|dark|system)$/.test(saved.settings.theme)) theme = saved.settings.theme;
    } catch (e) { /* storage blocked or damaged: fall back to the system theme */ }
    var dark = theme === 'dark' || (theme === 'system' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  })();
</script>
<style>
/* ==========================================================================
   1. Design tokens
   ========================================================================== */
:root {
  --bg: #f6f7f2;
  --surface: #ffffff;
  --surface-2: #f1f4ec;
  --surface-3: #e8ede2;
  --ink: #17211d;
  --muted: #55625b;
  --line: #e0e6da;
  --line-strong: #c9d2c3;
  --brand: #1f5a47;
  --brand-hover: #174536;
  --on-brand: #ffffff;
  --brand-soft: #e1efe6;
  --brand-text: #1f5a47;
  --accent: #c9e86f;
  --danger: #a8261c;
  --danger-soft: #fbe9e7;
  --warning-soft: #fdf3dc;
  --warning-ink: #6b4a00;
  --focus: #2f7a5f;
  --shadow-sm: 0 1px 2px rgba(23, 33, 29, .05);
  --shadow: 0 1px 2px rgba(23, 33, 29, .04), 0 10px 30px rgba(23, 33, 29, .06);
  --radius-lg: 22px;
  --radius: 16px;
  --radius-sm: 11px;
  --font: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji";
  --nav-h: 0px;

  /* Category colours: soft background + readable text */
  --c-growth-bg: #e3f1e7;   --c-growth-fg: #1d5a3d;
  --c-health-bg: #fbe7e7;   --c-health-fg: #8a2a2a;
  --c-learning-bg: #e4ecfb; --c-learning-fg: #24467f;
  --c-productivity-bg: #fbefd9; --c-productivity-fg: #6e4708;
  --c-creativity-bg: #efe6fa;   --c-creativity-fg: #5a2f86;
  --c-social-bg: #ddf2f1;   --c-social-fg: #155654;
}
[data-theme="dark"] {
  --bg: #0f1412;
  --surface: #161d1a;
  --surface-2: #1c2521;
  --surface-3: #24302a;
  --ink: #e6ede8;
  --muted: #a5b2ab;
  --line: #2a3530;
  --line-strong: #3a4842;
  --brand: #7fd0a8;
  --brand-hover: #9adcbb;
  --on-brand: #0b1d15;
  --brand-soft: #1b3a2d;
  --brand-text: #8fd8b3;
  --accent: #c9e86f;
  --danger: #ff8f85;
  --danger-soft: #3a1f1d;
  --warning-soft: #3a3020;
  --warning-ink: #f3d79a;
  --focus: #9adcbb;
  --shadow-sm: none;
  --shadow: 0 1px 2px rgba(0, 0, 0, .3), 0 10px 30px rgba(0, 0, 0, .25);

  --c-growth-bg: #1c3528;   --c-growth-fg: #9fdcb5;
  --c-health-bg: #3a2224;   --c-health-fg: #f2b3b3;
  --c-learning-bg: #1d2a42; --c-learning-fg: #a9c3f5;
  --c-productivity-bg: #3a2e18; --c-productivity-fg: #f1cf8d;
  --c-creativity-bg: #2e2340;   --c-creativity-fg: #d2b6f3;
  --c-social-bg: #163634;   --c-social-fg: #9fe0dc;
}

/* ==========================================================================
   2. Base
   ========================================================================== */
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font: 16px/1.55 var(--font);
  -webkit-font-smoothing: antialiased;
  padding-bottom: calc(var(--nav-h) + env(safe-area-inset-bottom, 0px));
  transition: background-color .2s ease, color .2s ease;
}
h1, h2, h3, h4 { line-height: 1.2; margin: 0; letter-spacing: -0.015em; }
p { margin: 0; }
a { color: var(--brand-text); }
button, input, textarea, select { font: inherit; color: inherit; }
button { cursor: pointer; }
button:disabled { cursor: not-allowed; }
img, svg { display: block; }
.icon { width: 20px; height: 20px; flex: none; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.icon-sm { width: 16px; height: 16px; }
.icon-lg { width: 26px; height: 26px; }
:focus-visible { outline: 3px solid var(--focus); outline-offset: 2px; border-radius: 6px; }
.visually-hidden {
  position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
}
.skip-link {
  position: absolute; left: 12px; top: -60px; z-index: 100;
  background: var(--brand); color: var(--on-brand); padding: 10px 14px; border-radius: 10px; text-decoration: none; font-weight: 700;
}
.skip-link:focus { top: 12px; }
[hidden] { display: none !important; }
.icon-sprite { position: absolute; width: 0; height: 0; overflow: hidden; }

.container { width: 100%; max-width: 1120px; margin: 0 auto; padding: 0 24px; }

/* ==========================================================================
   3. Header & navigation
   ========================================================================== */
.site-header {
  position: sticky; top: 0; z-index: 20;
  background: color-mix(in srgb, var(--bg) 88%, transparent);
  backdrop-filter: saturate(160%) blur(10px);
  -webkit-backdrop-filter: saturate(160%) blur(10px);
  border-bottom: 1px solid transparent;
}
@supports not (background: color-mix(in srgb, red 50%, blue)) {
  .site-header { background: var(--bg); }
}
.header-inner { display: flex; align-items: center; gap: 20px; height: 68px; }
.brand { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; color: var(--ink); font-weight: 800; font-size: 20px; letter-spacing: -0.03em; }
.brand-mark { width: 36px; height: 36px; border-radius: 11px; background: #1f5a47; display: grid; place-items: center; }
.brand-mark svg { width: 22px; height: 22px; stroke: #c9e86f; stroke-width: 3; fill: none; stroke-linecap: round; stroke-linejoin: round; }

.main-nav { margin-left: auto; }
.nav-list { list-style: none; display: flex; gap: 4px; margin: 0; padding: 4px; background: var(--surface-2); border: 1px solid var(--line); border-radius: 14px; }
.nav-link {
  display: inline-flex; align-items: center; gap: 7px; padding: 8px 13px; border-radius: 10px;
  color: var(--muted); text-decoration: none; font-weight: 650; font-size: 14px; white-space: nowrap;
  transition: background-color .15s ease, color .15s ease;
}
.nav-link .icon { width: 17px; height: 17px; }
.nav-link:hover { color: var(--ink); background: var(--surface-3); }
.nav-link[aria-current="page"] { background: var(--surface); color: var(--ink); box-shadow: var(--shadow-sm); }
[data-theme="dark"] .nav-link[aria-current="page"] { background: var(--surface-3); }

.privacy-pill { display: inline-flex; align-items: center; gap: 7px; font-size: 12.5px; color: var(--muted); white-space: nowrap; }
.privacy-pill .icon { width: 15px; height: 15px; color: var(--brand-text); }

/* ==========================================================================
   4. Layout pieces
   ========================================================================== */
main { padding: 28px 0 56px; min-height: 60vh; }
.view:focus { outline: none; }
.view-head { margin-bottom: 22px; }
.view-head h1 { font-size: clamp(28px, 4vw, 38px); font-weight: 800; letter-spacing: -0.03em; }
.view-head p { color: var(--muted); margin-top: 6px; max-width: 640px; }

.card { background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-lg); box-shadow: var(--shadow); }
.card-pad { padding: 22px; }
.card-title { font-size: 15px; font-weight: 750; letter-spacing: -0.01em; }
.card-sub { color: var(--muted); font-size: 13.5px; margin-top: 3px; }
.eyebrow { font-size: 12px; text-transform: uppercase; letter-spacing: .09em; font-weight: 750; color: var(--muted); }

/* Buttons */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 44px; padding: 10px 18px; border-radius: 12px; border: 1px solid transparent;
  font-weight: 700; font-size: 15px; line-height: 1.2; text-decoration: none;
  transition: background-color .15s ease, border-color .15s ease, transform .15s ease, box-shadow .15s ease;
}
.btn .icon { width: 18px; height: 18px; }
.btn-primary { background: var(--brand); color: var(--on-brand); box-shadow: 0 6px 16px rgba(31, 90, 71, .18); }
.btn-primary:hover:not(:disabled) { background: var(--brand-hover); transform: translateY(-1px); }
.btn-primary:disabled { opacity: .55; box-shadow: none; }
.btn-secondary { background: var(--surface-2); color: var(--ink); border-color: var(--line); }
.btn-secondary:hover:not(:disabled) { background: var(--surface-3); }
.btn-secondary:disabled { opacity: .55; }
.btn-ghost { background: transparent; color: var(--ink); border-color: var(--line-strong); }
.btn-ghost:hover:not(:disabled) { background: var(--surface-2); }
.btn-danger { background: var(--danger); color: #fff; }
[data-theme="dark"] .btn-danger { color: #2a0d0a; }
.btn-danger:hover:not(:disabled) { filter: brightness(.95); }
.btn-sm { min-height: 36px; padding: 7px 12px; font-size: 13.5px; border-radius: 10px; }
.btn-link { background: none; border: 0; padding: 6px 4px; color: var(--brand-text); font-weight: 700; font-size: 14px; text-decoration: underline; text-underline-offset: 3px; min-height: 36px; }
.btn-text-danger { color: var(--danger); }

/* Category badge */
.cat-badge {
  display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px 5px 8px; border-radius: 999px;
  font-size: 12.5px; font-weight: 750; white-space: nowrap;
}
.cat-badge .icon { width: 15px; height: 15px; }
.cat-growth { background: var(--c-growth-bg); color: var(--c-growth-fg); }
.cat-health { background: var(--c-health-bg); color: var(--c-health-fg); }
.cat-learning { background: var(--c-learning-bg); color: var(--c-learning-fg); }
.cat-productivity { background: var(--c-productivity-bg); color: var(--c-productivity-fg); }
.cat-creativity { background: var(--c-creativity-bg); color: var(--c-creativity-fg); }
.cat-social { background: var(--c-social-bg); color: var(--c-social-fg); }
.cat-none { background: var(--surface-2); color: var(--muted); }

.chip-row { display: flex; flex-wrap: wrap; gap: 8px; }
.chip {
  display: inline-flex; align-items: center; gap: 7px; min-height: 40px; padding: 8px 14px; border-radius: 999px;
  border: 1px solid var(--line-strong); background: var(--surface); color: var(--ink); font-weight: 650; font-size: 14px;
  transition: background-color .15s ease, border-color .15s ease, color .15s ease;
}
.chip .icon { width: 16px; height: 16px; }
.chip:hover { background: var(--surface-2); }
.chip[aria-pressed="true"] { background: var(--brand); border-color: var(--brand); color: var(--on-brand); }

/* Banners */
.banner-area { display: grid; gap: 10px; }
.banner-area:not(:empty) { margin-top: 14px; }
.banner {
  display: flex; align-items: flex-start; gap: 12px; padding: 13px 15px; border-radius: 14px; font-size: 14px;
  background: var(--warning-soft); color: var(--warning-ink); border: 1px solid color-mix(in srgb, var(--warning-ink) 18%, transparent);
}
.banner .icon { margin-top: 1px; }
.banner p { flex: 1; }
.banner .btn-link { color: inherit; padding: 0 4px; min-height: 0; }

/* ==========================================================================
   5. Today view
   ========================================================================== */
.today-intro { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px 32px; margin-bottom: 24px; }
.today-intro h1 { font-size: clamp(32px, 5.4vw, 54px); font-weight: 820; letter-spacing: -0.04em; line-height: 1.02; }
.today-intro h1 span { color: var(--brand-text); }
.today-date { color: var(--muted); font-weight: 650; margin-bottom: 10px; }
.motivation { max-width: 360px; display: flex; gap: 12px; align-items: flex-start; color: var(--muted); font-size: 15px; }
.motivation .icon { color: var(--brand-text); margin-top: 3px; }

.welcome { padding: 20px 22px; margin-bottom: 18px; display: grid; grid-template-columns: 1fr auto; gap: 14px 20px; align-items: start; background: var(--brand-soft); border-color: transparent; box-shadow: none; }
.welcome h2 { font-size: 18px; }
.welcome ol { margin: 10px 0 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; counter-reset: step; }
.welcome li { counter-increment: step; display: flex; gap: 10px; font-size: 14px; color: var(--ink); }
.welcome li::before {
  content: counter(step); flex: none; width: 24px; height: 24px; border-radius: 50%; background: var(--brand); color: var(--on-brand);
  display: grid; place-items: center; font-size: 12.5px; font-weight: 800;
}

.today-grid { display: grid; grid-template-columns: minmax(0, 1.65fr) minmax(280px, 1fr); gap: 20px; align-items: start; }
.side-stack { display: grid; gap: 20px; }

.challenge-card { padding: 28px; position: relative; overflow: hidden; }
.challenge-card::after {
  content: ""; position: absolute; width: 260px; height: 260px; border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 40%, transparent), transparent 70%);
  right: -120px; top: -140px; pointer-events: none; opacity: .7;
}
.challenge-card > * { position: relative; z-index: 1; }
.challenge-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
.challenge-card h2 { font-size: clamp(24px, 3.2vw, 32px); font-weight: 800; letter-spacing: -0.03em; margin: 22px 0 10px; }
.meta-row { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; padding: 0; margin: 0 0 18px; }
.meta-row li { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 650; color: var(--muted); background: var(--surface-2); border: 1px solid var(--line); padding: 5px 10px; border-radius: 999px; }
.meta-row .icon { width: 15px; height: 15px; }
.challenge-desc { font-size: 17px; color: var(--ink); max-width: 640px; }
.why-box { margin-top: 18px; padding: 14px 16px; border-radius: 14px; background: var(--surface-2); border: 1px solid var(--line); font-size: 14.5px; color: var(--muted); }
.why-box strong { display: block; color: var(--ink); font-size: 13px; margin-bottom: 2px; }
.inline-note { margin-top: 14px; font-size: 13.5px; color: var(--muted); display: flex; gap: 8px; }
.inline-note .icon { width: 16px; height: 16px; margin-top: 2px; }
.actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px; }

.done-panel { margin-top: 24px; border-top: 1px solid var(--line); padding-top: 22px; }
.done-head { display: flex; align-items: center; gap: 14px; }
.done-check { width: 52px; height: 52px; flex: none; }
.done-check circle { fill: var(--brand); }
.done-check path { fill: none; stroke: var(--on-brand); stroke-width: 3.2; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 30; stroke-dashoffset: 0; }
.done-title { font-weight: 800; font-size: 18px; }
.done-sub { color: var(--muted); font-size: 14.5px; }
.is-celebrating .done-check { animation: pop .55s cubic-bezier(.2, 1.4, .4, 1) both; }
.is-celebrating .done-check path { animation: draw .5s .2s ease-out both; }
.is-celebrating .done-title, .is-celebrating .done-sub { animation: rise .45s .15s ease-out both; }
@keyframes pop { 0% { transform: scale(.4); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
@keyframes draw { from { stroke-dashoffset: 30; } to { stroke-dashoffset: 0; } }
@keyframes rise { from { transform: translateY(6px); opacity: 0; } to { transform: none; opacity: 1; } }

.reflection-form { margin-top: 20px; }
.field-label { display: block; font-weight: 700; font-size: 14.5px; }
.field-help { color: var(--muted); font-size: 13.5px; margin: 2px 0 10px; }
textarea {
  width: 100%; min-height: 104px; resize: vertical; padding: 12px 14px; border-radius: 12px;
  border: 1px solid var(--line-strong); background: var(--surface); color: var(--ink); line-height: 1.55; font-size: 15px;
}
textarea:focus { outline: 2px solid var(--focus); outline-offset: 1px; border-color: var(--focus); }
.form-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 10px; flex-wrap: wrap; }
.counter { font-size: 12.5px; color: var(--muted); font-variant-numeric: tabular-nums; }
.status-line { font-size: 13px; color: var(--muted); display: inline-flex; align-items: center; gap: 6px; min-height: 20px; }
.status-line .icon { width: 15px; height: 15px; color: var(--brand-text); }

/* Streak card */
.streak-card { padding: 22px; }
.streak-head { display: flex; justify-content: space-between; align-items: center; }
.streak-icon { width: 38px; height: 38px; border-radius: 12px; display: grid; place-items: center; background: var(--brand-soft); color: var(--brand-text); }
.big-number { font-size: 48px; font-weight: 820; letter-spacing: -0.04em; line-height: 1; margin-top: 14px; font-variant-numeric: tabular-nums; }
.big-number small { font-size: 17px; font-weight: 650; color: var(--muted); letter-spacing: 0; margin-left: 4px; }
.streak-msg { color: var(--muted); font-size: 14px; margin-top: 8px; }
.mini-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 16px; }
.mini-stat { background: var(--surface-2); border: 1px solid var(--line); border-radius: 12px; padding: 10px 12px; }
.mini-stat b { display: block; font-size: 20px; font-variant-numeric: tabular-nums; }
.mini-stat span { font-size: 12.5px; color: var(--muted); }

.week-strip { list-style: none; padding: 0; margin: 18px 0 0; display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; }
.week-strip li { display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; color: var(--muted); }
.week-dot {
  width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center;
  border: 1.5px solid var(--line-strong); background: var(--surface-2); color: var(--muted); font-size: 12.5px; font-variant-numeric: tabular-nums;
}
.week-dot .icon { width: 16px; height: 16px; stroke-width: 3; }
.week-strip li.is-done .week-dot { background: var(--brand); border-color: var(--brand); color: var(--on-brand); }
.week-strip li.is-today .week-dot { box-shadow: 0 0 0 3px var(--surface), 0 0 0 5px var(--accent); }
.week-strip li.is-today { color: var(--ink); }

.milestone { margin-top: 16px; }
.progress-track { height: 8px; border-radius: 99px; background: var(--surface-3); overflow: hidden; margin-top: 8px; }
.progress-fill { height: 100%; background: var(--brand); border-radius: 99px; width: 0; transition: width .4s ease; }
.milestone-label { font-size: 13px; color: var(--muted); display: flex; justify-content: space-between; gap: 10px; }

/* ==========================================================================
   6. Explore view
   ========================================================================== */
.explore-tools { display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px; }
.result-count { color: var(--muted); font-size: 14px; }
.challenge-list { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 16px; }
.ex-item { padding: 20px; display: flex; flex-direction: column; gap: 10px; }
.ex-item.is-current { border-color: var(--brand); box-shadow: 0 0 0 1px var(--brand), var(--shadow); }
.ex-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
.ex-time { font-size: 13px; color: var(--muted); display: inline-flex; gap: 5px; align-items: center; font-weight: 650; }
.ex-time .icon { width: 15px; height: 15px; }
.ex-item h2 { font-size: 17.5px; font-weight: 760; }
.ex-desc { font-size: 14.5px; color: var(--ink); }
.ex-why { font-size: 13.5px; color: var(--muted); }
.ex-foot { margin-top: auto; padding-top: 8px; display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
.ex-done { font-size: 13px; color: var(--muted); display: inline-flex; gap: 5px; align-items: center; }
.ex-done .icon { width: 15px; height: 15px; color: var(--brand-text); }

/* Empty states */
.empty {
  text-align: center; padding: 44px 24px; display: flex; flex-direction: column; align-items: center; gap: 10px;
}
.empty-art { width: 76px; height: 76px; border-radius: 24px; background: var(--brand-soft); color: var(--brand-text); display: grid; place-items: center; margin-bottom: 6px; }
.empty-art .icon { width: 34px; height: 34px; stroke-width: 1.8; }
.empty h2, .empty h3 { font-size: 19px; }
.empty p { color: var(--muted); max-width: 420px; }

/* ==========================================================================
   7. Progress view
   ========================================================================== */
.stats-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 14px; margin-bottom: 20px; }
.stat { padding: 18px; }
.stat-label { font-size: 13px; color: var(--muted); font-weight: 650; }
.stat-value { font-size: 32px; font-weight: 820; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; margin-top: 4px; line-height: 1.1; }
.stat-value small { font-size: 14px; color: var(--muted); font-weight: 650; letter-spacing: 0; }
.progress-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 20px; align-items: stretch; }
.progress-grid > .card { display: flex; flex-direction: column; }
.progress-grid .week-bars { flex: 1; min-height: 120px; height: auto; }
.cal-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 14px; }
.cal-nav { display: flex; gap: 6px; }
.icon-btn {
  width: 40px; height: 40px; display: grid; place-items: center; border-radius: 10px;
  border: 1px solid var(--line-strong); background: var(--surface); color: var(--ink);
}
.icon-btn:hover:not(:disabled) { background: var(--surface-2); }
.icon-btn:disabled { opacity: .4; }
.calendar { width: 100%; border-collapse: separate; border-spacing: 4px; table-layout: fixed; }
.calendar th { font-size: 12px; font-weight: 700; color: var(--muted); padding: 4px 0; }
.calendar td { text-align: center; padding: 0; }
.cal-day {
  aspect-ratio: 1; max-width: 44px; margin: 0 auto; border-radius: 10px; display: grid; place-items: center;
  font-size: 13.5px; font-variant-numeric: tabular-nums; color: var(--ink); background: var(--surface-2);
}
.cal-day.is-done { background: var(--brand); color: var(--on-brand); font-weight: 750; }
.cal-day.is-today { box-shadow: inset 0 0 0 2px var(--accent); }
.cal-day.is-future { background: transparent; color: var(--muted); border: 1px dashed var(--line); }
.cal-summary { font-size: 14px; color: var(--muted); margin-top: 12px; }

.week-bars { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; align-items: end; height: 120px; margin-top: 16px; list-style: none; padding: 0; }
.week-bars li { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 6px; height: 100%; font-size: 12px; color: var(--muted); font-weight: 700; }
.bar { width: 100%; max-width: 34px; border-radius: 8px; background: var(--surface-3); height: 18%; }
.week-bars li.is-done .bar { background: var(--brand); height: 100%; }
.week-bars li.is-today { color: var(--ink); }

details.explainer { margin-top: 20px; }
details.explainer summary {
  cursor: pointer; list-style: none; display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 16px 20px; font-weight: 750;
}
details.explainer summary::-webkit-details-marker { display: none; }
details.explainer summary .icon { transition: transform .2s ease; }
details.explainer[open] summary .icon { transform: rotate(180deg); }
details.explainer .explainer-body { padding: 0 20px 18px; color: var(--muted); font-size: 14.5px; }
.explainer-body ul { margin: 6px 0 0; padding-left: 20px; display: grid; gap: 6px; }

.history { margin-top: 20px; }
.history-list { list-style: none; padding: 0; margin: 14px 0 0; display: grid; gap: 0; }
.history-item { display: grid; grid-template-columns: 74px 1fr; gap: 14px; align-items: center; padding: 12px 0; border-top: 1px solid var(--line); }
.history-item:first-child { border-top: 0; }
.h-date { font-size: 13px; color: var(--muted); font-weight: 650; line-height: 1.3; }
.h-date b { display: block; color: var(--ink); font-size: 15px; }
.h-title { font-weight: 700; font-size: 15px; }
.h-meta { font-size: 13px; color: var(--muted); display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-top: 2px; }
.h-note { font-size: 12.5px; color: var(--brand-text); display: inline-flex; gap: 4px; align-items: center; font-weight: 700; }
.h-note .icon { width: 14px; height: 14px; }
.list-foot { margin-top: 12px; display: flex; justify-content: center; }

/* ==========================================================================
   8. Journal view
   ========================================================================== */
.journal-list { list-style: none; padding: 0; margin: 0; display: grid; gap: 14px; max-width: 760px; }
.note-card { padding: 20px 22px; }
#journal-sub:not(:empty) { margin: -8px 0 14px; }
.journal-foot { max-width: 760px; justify-content: center; margin-top: 16px; }
.note-head { display: flex; justify-content: space-between; gap: 12px; align-items: flex-start; flex-wrap: wrap; }
.note-date { font-size: 13px; color: var(--muted); font-weight: 650; }
.note-challenge { font-weight: 750; font-size: 16px; margin-top: 2px; }
.note-text { margin-top: 12px; white-space: pre-wrap; overflow-wrap: anywhere; font-size: 15.5px; }
.note-edited { font-size: 12.5px; color: var(--muted); margin-top: 8px; }
.note-actions { display: flex; gap: 6px; }
.note-edit { margin-top: 12px; }

/* ==========================================================================
   9. Settings view
   ========================================================================== */
.settings-stack { display: grid; gap: 18px; max-width: 760px; }
.settings-section { padding: 22px; }
.settings-section h2 { font-size: 18px; }
.settings-section > p { color: var(--muted); font-size: 14.5px; margin-top: 4px; }
fieldset { border: 0; padding: 0; margin: 16px 0 0; min-width: 0; }
legend { padding: 0; font-weight: 700; font-size: 14.5px; margin-bottom: 10px; }
.check-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.check-tile {
  position: relative; display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 12px;
  border: 1px solid var(--line-strong); background: var(--surface); cursor: pointer; font-weight: 650; font-size: 14.5px;
}
.check-tile:hover { background: var(--surface-2); }
.check-tile input { width: 18px; height: 18px; accent-color: var(--brand); margin: 0; flex: none; }
.check-tile:has(input:checked) { border-color: var(--brand); background: var(--brand-soft); }
.check-tile:has(input:focus-visible) { outline: 3px solid var(--focus); outline-offset: 2px; }
.check-tile .tile-icon { width: 30px; height: 30px; border-radius: 9px; display: grid; place-items: center; flex: none; }
.check-tile .tile-icon .icon { width: 17px; height: 17px; }
.segmented { display: inline-flex; gap: 4px; padding: 4px; border-radius: 13px; background: var(--surface-2); border: 1px solid var(--line); flex-wrap: wrap; }
.segmented label { position: relative; }
.segmented input { position: absolute; opacity: 0; inset: 0; margin: 0; cursor: pointer; }
.segmented span { display: inline-flex; align-items: center; gap: 7px; padding: 8px 14px; border-radius: 10px; font-weight: 650; font-size: 14px; color: var(--muted); }
.segmented span .icon { width: 16px; height: 16px; }
.segmented input:checked + span { background: var(--surface); color: var(--ink); box-shadow: var(--shadow-sm); }
[data-theme="dark"] .segmented input:checked + span { background: var(--surface-3); }
.segmented input:focus-visible + span { outline: 3px solid var(--focus); outline-offset: 1px; }
.settings-note { font-size: 13.5px; color: var(--muted); margin-top: 10px; }
.data-facts { list-style: none; padding: 0; margin: 14px 0 0; display: grid; gap: 10px; }
.data-facts li { display: flex; gap: 10px; font-size: 14.5px; }
.data-facts .icon { color: var(--brand-text); margin-top: 2px; width: 18px; height: 18px; }
.button-row { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px; }
.danger-zone { border-color: color-mix(in srgb, var(--danger) 35%, var(--line)); }
.storage-meta { font-size: 13px; color: var(--muted); margin-top: 12px; }

/* ==========================================================================
   10. Dialog, toast, loading, footer
   ========================================================================== */
dialog {
  border: 1px solid var(--line); border-radius: 20px; padding: 0; width: min(440px, calc(100vw - 32px));
  background: var(--surface); color: var(--ink); box-shadow: 0 30px 80px rgba(0, 0, 0, .25);
}
dialog::backdrop { background: rgba(10, 18, 14, .45); }
.dialog-body { padding: 24px; }
.dialog-body h2 { font-size: 19px; }
.dialog-body p { color: var(--muted); margin-top: 8px; font-size: 15px; }
.dialog-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 22px; flex-wrap: wrap; }
@media (max-width: 480px) {
  .dialog-actions { flex-direction: column-reverse; }
  .dialog-actions .btn { width: 100%; }
}

.toast-region { position: fixed; left: 50%; bottom: calc(22px + var(--nav-h) + env(safe-area-inset-bottom, 0px)); transform: translateX(-50%); z-index: 60; width: max-content; max-width: calc(100vw - 32px); pointer-events: none; }
.toast {
  display: flex; align-items: center; gap: 10px; background: #18241f; color: #f2f6f3; padding: 12px 16px; border-radius: 14px;
  font-size: 14.5px; font-weight: 600; box-shadow: 0 14px 40px rgba(0, 0, 0, .22);
  opacity: 0; transform: translateY(12px); transition: opacity .2s ease, transform .2s ease;
}
[data-theme="dark"] .toast { background: #e6ede8; color: #0f1412; }
.toast.is-visible { opacity: 1; transform: none; }
.toast.is-error { background: #7a1d16; color: #fff; }
.toast .icon { width: 18px; height: 18px; }

.app-loading { display: grid; place-items: center; gap: 12px; padding: 80px 20px; color: var(--muted); text-align: center; }
.spinner { width: 28px; height: 28px; border-radius: 50%; border: 3px solid var(--line-strong); border-top-color: var(--brand); animation: spin .8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.fatal { max-width: 560px; margin: 40px auto; padding: 28px; }
.fatal h1 { font-size: 22px; }
.fatal p { color: var(--muted); margin-top: 8px; }

.site-footer { border-top: 1px solid var(--line); padding: 22px 0 34px; color: var(--muted); font-size: 13px; }
.footer-inner { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px 20px; }

/* ==========================================================================
   11. Responsive
   ========================================================================== */
@media (max-width: 1000px) {
  .stats-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .progress-grid { grid-template-columns: 1fr; }
}
@media (max-width: 880px) {
  .today-grid { grid-template-columns: 1fr; }
  .side-stack { grid-template-columns: 1fr 1fr; }
  .privacy-pill { display: none; }
}
@media (max-width: 720px) {
  :root { --nav-h: 66px; }
  .container { padding: 0 16px; }
  .header-inner { height: 60px; }
  /* A backdrop-filter on the header would make the fixed bottom navigation
     position itself inside the header (at the top of the screen). */
  .site-header { backdrop-filter: none; -webkit-backdrop-filter: none; background: var(--bg); }
  .main-nav {
    position: fixed; left: 0; right: 0; bottom: 0; z-index: 40; margin: 0;
    background: color-mix(in srgb, var(--surface) 94%, transparent);
    backdrop-filter: saturate(160%) blur(12px); -webkit-backdrop-filter: saturate(160%) blur(12px);
    border-top: 1px solid var(--line); padding-bottom: env(safe-area-inset-bottom, 0px);
  }
  .nav-list { border: 0; border-radius: 0; background: transparent; padding: 6px 6px; justify-content: space-around; gap: 0; height: calc(var(--nav-h) - 1px); }
  .nav-list li { flex: 1; }
  .nav-link { flex-direction: column; gap: 3px; padding: 6px 2px; font-size: 11.5px; width: 100%; justify-content: center; border-radius: 12px; }
  .nav-link .icon { width: 22px; height: 22px; }
  .nav-link[aria-current="page"] { background: var(--brand-soft); color: var(--brand-text); box-shadow: none; }
  [data-theme="dark"] .nav-link[aria-current="page"] { background: var(--brand-soft); }
  main { padding-top: 18px; }
  .welcome { grid-template-columns: 1fr; }
  .welcome ol { grid-template-columns: 1fr; }
  .side-stack { grid-template-columns: 1fr; }
  .stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .stats-grid .stat:first-child { grid-column: 1 / -1; }
  .challenge-card { padding: 22px; }
  .actions .btn { flex: 1 1 180px; }
  .check-grid { grid-template-columns: 1fr; }
  .history-item { grid-template-columns: 62px 1fr; }
}
@media (max-width: 380px) {
  .nav-link { font-size: 10.5px; }
  .big-number { font-size: 42px; }
  .week-dot { width: 28px; height: 28px; }
}
/* Touch screens: every control at least 44px tall/wide */
@media (pointer: coarse) {
  .btn-sm, .chip, .btn-link, .nav-link, .brand { min-height: 44px; }
  .icon-btn { width: 44px; height: 44px; }
  .segmented span { min-height: 44px; }
  details.explainer summary { min-height: 52px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; scroll-behavior: auto !important; }
}
@media print {
  .site-header, .main-nav, .site-footer, .toast-region { display: none !important; }
}
</style>
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>

<!-- Icon set (inline, so there are no external image requests) -->
<svg class="icon-sprite" width="0" height="0" aria-hidden="true" focusable="false">
  <defs>
    <symbol id="i-growth" viewBox="0 0 24 24"><path d="M12 21v-9"/><path d="M12 12c0-4 3-7 8-7 0 4-3 7-8 7Z"/><path d="M12 14c0-3.5-2.5-6-7-6 0 3.5 2.5 6 7 6Z"/></symbol>
    <symbol id="i-health" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z"/><path d="M7.5 12h2.5l1.5-2.5 2 4.5 1.5-2h1.5"/></symbol>
    <symbol id="i-learning" viewBox="0 0 24 24"><path d="M3.5 5.5A2 2 0 0 1 5.5 4H11v15H5.5a2 2 0 0 0-2 1.5Z"/><path d="M20.5 5.5A2 2 0 0 0 18.5 4H13v15h5.5a2 2 0 0 1 2 1.5Z"/></symbol>
    <symbol id="i-productivity" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8.5 12.2 2.4 2.4 4.6-5"/></symbol>
    <symbol id="i-creativity" viewBox="0 0 24 24"><path d="M12 3.5 13.8 9l5.7.2-4.5 3.5 1.6 5.5L12 15l-4.6 3.2L9 12.7 4.5 9.2l5.7-.2Z"/></symbol>
    <symbol id="i-social" viewBox="0 0 24 24"><circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="16.8" cy="9.5" r="2.5"/><path d="M15.6 14.6c2.6-.3 4.4 1.3 4.9 4.4"/></symbol>
    <symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></symbol>
    <symbol id="i-moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/></symbol>
    <symbol id="i-monitor" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2.5"/><path d="M8.5 20h7M12 16v4"/></symbol>
    <symbol id="i-compass" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/></symbol>
    <symbol id="i-chart" viewBox="0 0 24 24"><path d="M4 20h16"/><rect x="5.5" y="11" width="3" height="6" rx="1"/><rect x="10.5" y="7" width="3" height="10" rx="1"/><rect x="15.5" y="4" width="3" height="13" rx="1"/></symbol>
    <symbol id="i-journal" viewBox="0 0 24 24"><path d="M6 3.5h11a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6Z"/><path d="M6 3.5v17M9.5 8h6M9.5 11.5h6"/></symbol>
    <symbol id="i-settings" viewBox="0 0 24 24"><path d="M4 6.5h9M17 6.5h3M4 12h3M11 12h9M4 17.5h11M19 17.5h1"/><circle cx="15" cy="6.5" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17.5" r="2"/></symbol>
    <symbol id="i-flame" viewBox="0 0 24 24"><path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.4-5.4 3.7-8.3.4 1.9 1.4 3 2.6 3.6C11.6 7.3 12.9 4.8 15.5 3c-.4 3.1 3 5.6 3 10.3 0 4.6-2.9 7.7-6.5 7.7Z"/><path d="M12 21c-1.6 0-2.8-1.1-2.8-2.8 0-1.9 1.8-2.8 2.4-4.4 1.6 1 3.2 2.4 3.2 4.4 0 1.7-1.2 2.8-2.8 2.8Z"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.2 4.2L19 7"/></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></symbol>
    <symbol id="i-shuffle" viewBox="0 0 24 24"><path d="M3.5 7h3c4.5 0 6.5 10 11 10h3"/><path d="M3.5 17h3c1.6 0 2.8-1.3 3.8-3M14 9.6c1-1.5 2.1-2.6 3.5-2.6h3"/><path d="m18 4.5 2.5 2.5L18 9.5M18 14.5l2.5 2.5-2.5 2.5"/></symbol>
    <symbol id="i-lock" viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></symbol>
    <symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.2"/></symbol>
    <symbol id="i-alert" viewBox="0 0 24 24"><path d="M10.3 4.3 2.9 17.2A2 2 0 0 0 4.6 20h14.8a2 2 0 0 0 1.7-2.8L13.7 4.3a2 2 0 0 0-3.4 0Z"/><path d="M12 9.5v4.5M12 17v.2"/></symbol>
    <symbol id="i-chev-left" viewBox="0 0 24 24"><path d="m14.5 6-6 6 6 6"/></symbol>
    <symbol id="i-chev-right" viewBox="0 0 24 24"><path d="m9.5 6 6 6-6 6"/></symbol>
    <symbol id="i-chev-down" viewBox="0 0 24 24"><path d="m6 9.5 6 6 6-6"/></symbol>
    <symbol id="i-pencil" viewBox="0 0 24 24"><path d="M15.5 4.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></symbol>
    <symbol id="i-trash" viewBox="0 0 24 24"><path d="M4.5 7h15M9.5 7V5h5v2M6.5 7l1 12.5h9l1-12.5M10 10.5v6M14 10.5v6"/></symbol>
    <symbol id="i-download" viewBox="0 0 24 24"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/></symbol>
    <symbol id="i-upload" viewBox="0 0 24 24"><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 19.5h14"/></symbol>
    <symbol id="i-sparkle" viewBox="0 0 24 24"><path d="M12 4c.6 3.8 2.2 5.4 6 6-3.8.6-5.4 2.2-6 6-.6-3.8-2.2-5.4-6-6 3.8-.6 5.4-2.2 6-6Z"/><path d="M18.5 15.5c.3 1.6 1 2.3 2.5 2.5-1.5.3-2.2 1-2.5 2.5-.3-1.5-1-2.2-2.5-2.5 1.5-.2 2.2-.9 2.5-2.5Z"/></symbol>
    <symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></symbol>
    <symbol id="i-device" viewBox="0 0 24 24"><rect x="6.5" y="3" width="11" height="18" rx="2.5"/><path d="M11 17.5h2"/></symbol>
    <symbol id="i-cloud-off" viewBox="0 0 24 24"><path d="M7 18.5h10.5a3.5 3.5 0 0 0 .9-6.9A5.5 5.5 0 0 0 8.2 9.4 4.5 4.5 0 0 0 7 18.5Z"/><path d="m4 4 16 16"/></symbol>
  </defs>
</svg>

<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="#today" aria-label="OneStep, go to today">
      <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 17h4.5v-4.5H14V8h5"/></svg></span>
      <span>OneStep</span>
    </a>
    <nav class="main-nav" aria-label="Main">
      <ul class="nav-list">
        <li><a class="nav-link" href="#today" data-view="today"><svg class="icon" aria-hidden="true"><use href="#i-sun"/></svg><span>Today</span></a></li>
        <li><a class="nav-link" href="#explore" data-view="explore"><svg class="icon" aria-hidden="true"><use href="#i-compass"/></svg><span>Explore</span></a></li>
        <li><a class="nav-link" href="#progress" data-view="progress"><svg class="icon" aria-hidden="true"><use href="#i-chart"/></svg><span>Progress</span></a></li>
        <li><a class="nav-link" href="#journal" data-view="journal"><svg class="icon" aria-hidden="true"><use href="#i-journal"/></svg><span>Journal</span></a></li>
        <li><a class="nav-link" href="#settings" data-view="settings"><svg class="icon" aria-hidden="true"><use href="#i-settings"/></svg><span>Settings</span></a></li>
      </ul>
    </nav>
    <span class="privacy-pill"><svg class="icon" aria-hidden="true"><use href="#i-lock"/></svg>Your data stays on this device</span>
  </div>
</header>

<main id="main" tabindex="-1">
  <div class="container">
    <noscript>
      <div class="card fatal">
        <h1>OneStep needs JavaScript</h1>
        <p>Please turn on JavaScript in your browser settings to see your daily challenge and track your progress.</p>
      </div>
    </noscript>

    <div class="app-loading" id="app-loading" role="status">
      <div class="spinner" aria-hidden="true"></div>
      <p>Getting today's step ready…</p>
    </div>

    <div class="card fatal" id="app-fatal" role="alert" hidden>
      <h1>Something went wrong while loading OneStep</h1>
      <p>Your browser ran into an unexpected problem. Reloading usually fixes it. If it keeps happening, you can clear OneStep's saved data on this device and start fresh.</p>
      <p class="storage-meta" id="fatal-detail"></p>
      <div class="button-row">
        <button class="btn btn-primary" type="button" id="fatal-reload">Reload the page</button>
        <button class="btn btn-ghost" type="button" id="fatal-reset">Clear OneStep data and reload</button>
      </div>
    </div>

    <div class="banner-area" id="banner-area" aria-live="polite"></div>

    <!-- ================= TODAY ================= -->
    <section class="view" id="view-today" data-view="today" aria-labelledby="today-heading" hidden>
      <div class="today-intro">
        <div>
          <p class="today-date" id="today-date"></p>
          <h1 id="today-heading" tabindex="-1">One small step.<br><span>A better you.</span></h1>
        </div>
        <p class="motivation"><svg class="icon" aria-hidden="true"><use href="#i-sparkle"/></svg><span id="motivation-text"></span></p>
      </div>

      <section class="card welcome" id="welcome-card" aria-labelledby="welcome-heading" hidden>
        <div>
          <h2 id="welcome-heading">Welcome to OneStep</h2>
          <ol>
            <li><span>Read today's step. Each one takes about 2–20 minutes.</span></li>
            <li><span>Do it whenever it fits your day, then mark it as done.</span></li>
            <li><span>Add a short reflection if you like, and watch your progress grow.</span></li>
          </ol>
        </div>
        <button class="btn btn-secondary btn-sm" type="button" id="welcome-dismiss">Got it</button>
      </section>

      <div class="today-grid">
        <article class="card challenge-card" id="challenge-card" aria-labelledby="challenge-title">
          <div class="challenge-top">
            <span class="eyebrow" id="challenge-eyebrow">Today's step</span>
            <span class="cat-badge" id="challenge-cat"></span>
          </div>
          <h2 id="challenge-title">Today’s step</h2>
          <ul class="meta-row">
            <li><svg class="icon" aria-hidden="true"><use href="#i-clock"/></svg><span id="challenge-time"></span></li>
          </ul>
          <p class="challenge-desc" id="challenge-desc"></p>
          <div class="why-box"><strong>Why it helps</strong><span id="challenge-why"></span></div>
          <p class="inline-note" id="challenge-notice" hidden><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg><span></span></p>

          <div class="actions" id="challenge-actions">
            <button class="btn btn-primary" type="button" id="complete-btn"><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg><span>Mark as done</span></button>
            <button class="btn btn-ghost" type="button" id="swap-btn"><svg class="icon" aria-hidden="true"><use href="#i-shuffle"/></svg><span>Try a different step</span></button>
          </div>

          <div class="done-panel" id="done-panel" hidden>
            <div class="done-head">
              <svg class="done-check" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="26"/><path d="m16 26.5 7 7 13-14"/></svg>
              <div>
                <p class="done-title" id="done-title" tabindex="-1">Step complete</p>
                <p class="done-sub" id="done-sub"></p>
              </div>
            </div>
            <form class="reflection-form" id="reflection-form" novalidate>
              <label class="field-label" for="reflection-input">A quick reflection <span class="counter">(optional)</span></label>
              <p class="field-help" id="reflection-help">What did you notice or learn? Your notes are saved only on this device and are never shared.</p>
              <textarea id="reflection-input" maxlength="500" placeholder="Today I noticed…" aria-describedby="reflection-help reflection-counter"></textarea>
              <div class="form-foot">
                <span class="status-line" id="reflection-status" role="status"></span>
                <span class="counter" id="reflection-counter">0 / 500</span>
              </div>
              <div class="button-row">
                <button class="btn btn-primary btn-sm" type="submit" id="reflection-save">Save reflection</button>
                <a class="btn btn-ghost btn-sm" href="#progress">See your progress</a>
              </div>
            </form>
          </div>
        </article>

        <div class="side-stack">
          <section class="card streak-card" aria-labelledby="streak-heading">
            <div class="streak-head">
              <h2 class="card-title" id="streak-heading">Current streak</h2>
              <span class="streak-icon" aria-hidden="true"><svg class="icon"><use href="#i-flame"/></svg></span>
            </div>
            <p class="big-number"><span id="streak-number">0</span><small id="streak-unit">days</small></p>
            <p class="streak-msg" id="streak-msg"></p>
            <ol class="week-strip" id="week-strip" aria-label="Your last 7 days"></ol>
            <div class="milestone" id="milestone">
              <div class="milestone-label"><span id="milestone-text"></span><span id="milestone-count"></span></div>
              <div class="progress-track" aria-hidden="true"><div class="progress-fill" id="milestone-fill"></div></div>
            </div>
          </section>

          <section class="card card-pad" aria-labelledby="glance-heading">
            <h2 class="card-title" id="glance-heading">At a glance</h2>
            <div class="mini-stats">
              <div class="mini-stat"><b id="glance-longest">0</b><span>Longest streak</span></div>
              <div class="mini-stat"><b id="glance-total">0</b><span>Steps completed</span></div>
            </div>
            <div class="button-row"><a class="btn-link" href="#progress">How streaks work</a></div>
          </section>
        </div>
      </div>
    </section>

    <!-- ================= EXPLORE ================= -->
    <section class="view" id="view-explore" data-view="explore" aria-labelledby="explore-heading" hidden>
      <div class="view-head">
        <h1 id="explore-heading" tabindex="-1">Explore challenges</h1>
        <p>Browse every challenge by category. Found one you like? Make it today's step.</p>
      </div>
      <div class="explore-tools">
        <div class="chip-row" id="explore-filters" role="group" aria-label="Filter by category"></div>
        <p class="result-count" id="explore-count" aria-live="polite"></p>
      </div>
      <ul class="challenge-list" id="explore-list"></ul>
      <div class="card empty" id="explore-empty" hidden>
        <div class="empty-art"><svg class="icon" aria-hidden="true"><use href="#i-compass"/></svg></div>
        <h2>No challenges here yet</h2>
        <p>This category doesn't have any challenges at the moment. Try another category.</p>
      </div>
    </section>

    <!-- ================= PROGRESS ================= -->
    <section class="view" id="view-progress" data-view="progress" aria-labelledby="progress-heading" hidden>
      <div class="view-head">
        <h1 id="progress-heading" tabindex="-1">Your progress</h1>
        <p>Every completed step is counted here. Missed days never erase what you've already done.</p>
      </div>

      <div class="stats-grid">
        <div class="card stat"><p class="stat-label">Current streak</p><p class="stat-value"><span id="stat-current">0</span> <small>days</small></p></div>
        <div class="card stat"><p class="stat-label">Longest streak</p><p class="stat-value"><span id="stat-longest">0</span> <small>days</small></p></div>
        <div class="card stat"><p class="stat-label">Total completed</p><p class="stat-value" id="stat-total">0</p></div>
        <div class="card stat"><p class="stat-label">Last 7 days</p><p class="stat-value"><span id="stat-week">0</span> <small>/ 7</small></p></div>
        <div class="card stat"><p class="stat-label">This month</p><p class="stat-value"><span id="stat-month">0</span> <small id="stat-month-of">/ 0</small></p></div>
      </div>

      <div class="progress-grid">
        <section class="card card-pad" aria-labelledby="week-heading">
          <h2 class="card-title" id="week-heading">Weekly progress</h2>
          <p class="card-sub" id="week-sub"></p>
          <ol class="week-bars" id="week-bars" aria-label="Completed days in the last 7 days"></ol>
        </section>

        <section class="card card-pad" aria-labelledby="month-heading">
          <div class="cal-head">
            <div>
              <h2 class="card-title" id="month-heading">Monthly progress</h2>
              <p class="card-sub" id="month-label"></p>
            </div>
            <div class="cal-nav">
              <button class="icon-btn" type="button" id="month-prev" aria-label="Previous month"><svg class="icon" aria-hidden="true"><use href="#i-chev-left"/></svg></button>
              <button class="icon-btn" type="button" id="month-next" aria-label="Next month"><svg class="icon" aria-hidden="true"><use href="#i-chev-right"/></svg></button>
            </div>
          </div>
          <table class="calendar" id="calendar" aria-describedby="month-summary">
            <thead><tr id="calendar-head"></tr></thead>
            <tbody id="calendar-body"></tbody>
          </table>
          <p class="cal-summary" id="month-summary" aria-live="polite"></p>
        </section>
      </div>

      <details class="card explainer" id="streak-explainer">
        <summary>How streaks work <svg class="icon" aria-hidden="true"><use href="#i-chev-down"/></svg></summary>
        <div class="explainer-body">
          <ul>
            <li>A day counts when you mark that day's step as done. Each day counts once.</li>
            <li>Your streak is the number of calendar days in a row with a completed step, based on your device's local date.</li>
            <li>If today isn't done yet, yesterday's streak stays safe until midnight, so there's no rush.</li>
            <li>Missing a day starts a fresh streak. Your longest streak and full history are always kept.</li>
            <li>Daylight-saving changes don't affect your streak, because OneStep counts calendar dates, not hours.</li>
            <li>If you travel to another time zone, days follow your device's local date at the moment you complete a step.</li>
          </ul>
        </div>
      </details>

      <section class="card card-pad history" aria-labelledby="history-heading">
        <h2 class="card-title" id="history-heading">Completion history</h2>
        <p class="card-sub" id="history-sub"></p>
        <ul class="history-list" id="history-list"></ul>
        <div class="empty" id="history-empty" hidden>
          <div class="empty-art"><svg class="icon" aria-hidden="true"><use href="#i-calendar"/></svg></div>
          <h3>Your history starts with one step</h3>
          <p>When you complete a daily step, it will appear here with its date and category.</p>
          <a class="btn btn-primary btn-sm" href="#today">Go to today's step</a>
        </div>
        <div class="list-foot" id="history-more-wrap" hidden><button class="btn btn-secondary btn-sm" type="button" id="history-more">Show more</button></div>
      </section>
    </section>

    <!-- ================= JOURNAL ================= -->
    <section class="view" id="view-journal" data-view="journal" aria-labelledby="journal-heading" hidden>
      <div class="view-head">
        <h1 id="journal-heading" tabindex="-1">Your journal</h1>
        <p>Reflections you've written after completing a step. They're private and stored only in this browser.</p>
      </div>
      <p class="card-sub" id="journal-sub" aria-live="polite"></p>
      <ul class="journal-list" id="journal-list"></ul>
      <div class="list-foot journal-foot" id="journal-more-wrap" hidden><button class="btn btn-secondary btn-sm" type="button" id="journal-more">Show more reflections</button></div>
      <div class="card empty" id="journal-empty" hidden>
        <div class="empty-art"><svg class="icon" aria-hidden="true"><use href="#i-journal"/></svg></div>
        <h2>No reflections yet</h2>
        <p>After you complete a step, you can write a sentence or two about it. Your reflections will be collected here.</p>
        <a class="btn btn-primary btn-sm" href="#today">Go to today's step</a>
      </div>
    </section>

    <!-- ================= SETTINGS ================= -->
    <section class="view" id="view-settings" data-view="settings" aria-labelledby="settings-heading" hidden>
      <div class="view-head">
        <h1 id="settings-heading" tabindex="-1">Settings</h1>
        <p>Make OneStep fit you. Changes are saved automatically on this device.</p>
      </div>

      <div class="settings-stack">
        <section class="card settings-section" aria-labelledby="pref-heading">
          <h2 id="pref-heading">Challenge preferences</h2>
          <p>Choose the kinds of steps you'd like. Your daily step will come from these categories.</p>
          <fieldset>
            <legend>Categories</legend>
            <div class="check-grid" id="pref-categories"></div>
          </fieldset>
          <p class="settings-note" id="pref-note" role="status"></p>
        </section>

        <section class="card settings-section" aria-labelledby="theme-heading">
          <h2 id="theme-heading">Appearance</h2>
          <fieldset>
            <legend>Theme</legend>
            <div class="segmented" id="theme-options">
              <label><input type="radio" name="theme" value="system"><span><svg class="icon" aria-hidden="true"><use href="#i-monitor"/></svg>System</span></label>
              <label><input type="radio" name="theme" value="light"><span><svg class="icon" aria-hidden="true"><use href="#i-sun"/></svg>Light</span></label>
              <label><input type="radio" name="theme" value="dark"><span><svg class="icon" aria-hidden="true"><use href="#i-moon"/></svg>Dark</span></label>
            </div>
          </fieldset>
        </section>

        <section class="card settings-section" aria-labelledby="data-heading">
          <h2 id="data-heading">Your data and privacy</h2>
          <ul class="data-facts">
            <li><svg class="icon" aria-hidden="true"><use href="#i-device"/></svg><span>Your progress, reflections and settings are stored only in this browser on this device, using your browser's local storage.</span></li>
            <li><svg class="icon" aria-hidden="true"><use href="#i-lock"/></svg><span>Nothing is sent to a server. There are no accounts, ads or tracking scripts.</span></li>
            <li><svg class="icon" aria-hidden="true"><use href="#i-cloud-off"/></svg><span>There is no cloud sync. Clearing your browser data, using private browsing, or switching to another browser or device means your progress won't be there.</span></li>
            <li><svg class="icon" aria-hidden="true"><use href="#i-download"/></svg><span>To keep a copy, export a backup file. You can import it later in this or another browser.</span></li>
          </ul>
          <div class="button-row">
            <button class="btn btn-secondary" type="button" id="export-btn"><svg class="icon" aria-hidden="true"><use href="#i-download"/></svg>Export backup</button>
            <button class="btn btn-secondary" type="button" id="import-btn"><svg class="icon" aria-hidden="true"><use href="#i-upload"/></svg>Import backup</button>
            <input type="file" id="import-file" accept="application/json,.json" hidden>
          </div>
          <p class="storage-meta" id="storage-meta"></p>
        </section>

        <section class="card settings-section danger-zone" aria-labelledby="reset-heading">
          <h2 id="reset-heading">Reset progress</h2>
          <p>Permanently delete all completions, streaks, reflections and settings stored by OneStep in this browser. This can't be undone, so consider exporting a backup first.</p>
          <div class="button-row">
            <button class="btn btn-danger" type="button" id="reset-btn"><svg class="icon" aria-hidden="true"><use href="#i-trash"/></svg>Reset all local progress</button>
          </div>
        </section>
      </div>
    </section>
  </div>
</main>

<footer class="site-footer">
  <div class="container footer-inner">
    <span>OneStep · One small step. A better you.</span>
    <span id="footer-version">Free · Private · No account needed</span>
  </div>
</footer>

<dialog id="confirm-dialog" aria-labelledby="confirm-title" aria-describedby="confirm-text">
  <form method="dialog" class="dialog-body">
    <h2 id="confirm-title">Are you sure?</h2>
    <p id="confirm-text"></p>
    <div class="dialog-actions">
      <button class="btn btn-secondary" value="cancel" type="submit" id="confirm-cancel">Cancel</button>
      <button class="btn btn-danger" value="confirm" type="submit" id="confirm-ok">Confirm</button>
    </div>
  </form>
</dialog>

<div class="toast-region" id="toast-region" role="status" aria-live="polite" aria-atomic="true"></div>

<script>
(function () {
  'use strict';

  /* ==========================================================================
     1. Configuration
     Everything that a future version might change (packs, languages, cloud
     storage) is kept in clearly separated sections.
     ========================================================================== */
  var APP_VERSION = '2.0.1';
  var SCHEMA_VERSION = 2;
  var STORAGE_KEY = 'onestep:v2';
  var BACKUP_KEY = 'onestep:v2:damaged-backup';
  var LEGACY_KEY = 'onestep_v1_progress';
  var LEGACY_NOTE_PREFIX = 'onestep_v1_note_';
  var NOTE_MAX = 500;
  var HISTORY_PAGE = 20;
  var JOURNAL_PAGE = 30;
  var MILESTONES = [3, 7, 14, 30, 60, 100, 180, 365];
  var VIEWS = ['today', 'explore', 'progress', 'journal', 'settings'];

  var CATEGORIES = [
    { id: 'growth',       label: 'Personal growth',     icon: 'i-growth' },
    { id: 'health',       label: 'Health & wellness',   icon: 'i-health' },
    { id: 'learning',     label: 'Learning',            icon: 'i-learning' },
    { id: 'productivity', label: 'Productivity',        icon: 'i-productivity' },
    { id: 'creativity',   label: 'Creativity',          icon: 'i-creativity' },
    { id: 'social',       label: 'Social connections',  icon: 'i-social' }
  ];

  /* ==========================================================================
     2. Challenge catalogue
     Each challenge has a permanent unique id. Never reuse or renumber ids:
     completions refer to them. New collections or premium packs can be
     added later with a different "pack" value.
     Format: c(id, category, minMinutes, maxMinutes, title, instructions, benefit)
     ========================================================================== */
  function c(id, cat, min, max, title, desc, why) {
    return { id: id, cat: cat, min: min, max: max, title: title, desc: desc, why: why, pack: 'core' };
  }

  var CHALLENGES = [
    /* ---- Personal growth ---- */
    c('gr-01', 'growth', 3, 5, 'Name one thing that went well', 'Write down one thing that went well today, however small. Then add a sentence about what helped it happen.', 'Noticing what works gives you something you can repeat on purpose.'),
    c('gr-02', 'growth', 2, 5, 'Choose a word for the week', 'Pick one word that describes how you want this week to feel, such as “steady”, “curious” or “patient”. Write it where you will see it often.', 'A short, visible reminder makes an intention easier to remember on busy days.'),
    c('gr-03', 'growth', 5, 10, 'Rewrite an unhelpful thought', 'Notice one critical thought you have had about yourself recently. Write it down, then rewrite it the way a fair and kind friend would say it.', 'Practising a balanced inner voice can make setbacks feel more manageable.'),
    c('gr-04', 'growth', 5, 15, 'Try one small new thing', 'Do one ordinary thing differently today: listen to a style of music you rarely choose, take a different safe route, or read something outside your usual interests.', 'Small doses of novelty keep your mind flexible and curious.'),
    c('gr-05', 'growth', 5, 10, 'Write a note to your future self', 'Write three sentences to yourself one year from now: what you hope you have kept doing, and one thing you are working on today.', 'Connecting today to your future makes small actions feel more meaningful.'),
    c('gr-06', 'growth', 5, 10, 'List three strengths with proof', 'Write down three of your strengths. Next to each one, note a real moment when you used it.', 'Concrete examples make your strengths easier to believe and to use again.'),
    c('gr-07', 'growth', 5, 10, 'Look at a mistake kindly', 'Pick a small recent mistake. Write what happened, what you learned, and one thing you would try next time, without blaming yourself.', 'Treating mistakes as information turns them into progress instead of regret.'),
    c('gr-08', 'growth', 2, 5, 'Decide what “enough” means today', 'Write one or two realistic things that would make today a good-enough day. When they are done, let that count as success.', 'A clear finish line reduces pressure and helps you notice what you achieved.'),
    c('gr-09', 'growth', 3, 5, 'Notice your energy pattern', 'Rate your energy from 1 to 5 for this morning, afternoon and evening. Note when you felt most focused.', 'Knowing your natural rhythm helps you plan important things for your best hours.'),
    c('gr-10', 'growth', 5, 10, 'Ask a more useful question', 'Think of something you are finding difficult. Instead of “Why can\u2019t I do this?”, ask “What is one small way I could make progress?” Write three possible answers.', 'Solution-focused questions open up options instead of closing them down.'),
    c('gr-11', 'growth', 5, 10, 'Name what matters to you', 'Finish the sentence “I want to be someone who\u2026” three different ways. Circle the one that matters most to you right now.', 'Knowing your values makes everyday choices clearer and easier.'),
    c('gr-12', 'growth', 2, 5, 'Celebrate a small win', 'Think of something you finished recently, even something small. Mark it in a way that feels good: write it down, tell someone, or simply pause to enjoy it.', 'Acknowledging progress strengthens the habits that created it.'),
    c('gr-13', 'growth', 3, 5, 'Plan a gentle restart', 'Choose a habit you have drifted away from. Shrink it to a two-minute version and decide exactly when you will do it tomorrow.', 'Restarting small is much easier than restarting big.'),
    c('gr-14', 'growth', 2, 5, 'Name a feeling precisely', 'Pause and name what you are feeling right now as precisely as you can, such as “restless”, “content” or “uneasy”. Write down one possible reason.', 'Putting feelings into precise words can make them easier to understand and manage.'),
    c('gr-15', 'growth', 5, 10, 'Borrow a habit from someone you admire', 'Think of a person you admire. Write down one specific habit or quality of theirs, and one small way you could practise it this week.', 'Admiration becomes useful when it turns into a small action.'),
    c('gr-16', 'growth', 5, 10, 'Let go of one small drain', 'Identify one minor habit, notification or commitment that takes time without giving you much back. Decide how you will reduce it this week.', 'Protecting a little time creates room for what matters more.'),
    c('gr-17', 'growth', 3, 5, 'Write your own encouragement', 'Write one encouraging sentence you would like to hear on a difficult day. Save it somewhere you can find it quickly.', 'Encouragement in your own words can be easier to believe when you need it.'),
    c('gr-18', 'growth', 10, 15, 'Look back on the past month', 'Look through your calendar, messages or photos from the past month. Note one moment you are glad happened and one thing you would like more of.', 'Regular reflection helps you steer your life instead of drifting.'),

    /* ---- Health & wellness ---- */
    c('he-01', 'health', 2, 3, 'Drink a glass of water slowly', 'Pour a glass of water and drink it slowly, away from screens. Then choose a time later today for another one.', 'Regular drinking water is an easy way to support your energy and concentration.'),
    c('he-02', 'health', 3, 5, 'Release your neck and shoulders', 'Slowly roll your shoulders backwards five times, then gently tilt your head towards each shoulder. Move only within a comfortable range and stop if anything hurts.', 'Gentle movement can ease tension that builds up while sitting.'),
    c('he-03', 'health', 10, 15, 'Take a ten-minute walk', 'Walk at a comfortable pace for about ten minutes, indoors or somewhere safe outside. If walking is not comfortable for you, try gentle seated movement instead.', 'Light movement breaks up long periods of sitting and can lift your mood.'),
    c('he-04', 'health', 3, 5, 'Try a calm breathing pause', 'Sit comfortably. Breathe in gently for a count of four and out for a count of six. Continue for about three minutes, and breathe normally if counting feels uncomfortable.', 'Slower breathing out can help many people feel calmer.'),
    c('he-05', 'health', 15, 20, 'Have a screen-free wind-down', 'Choose 15 minutes before bed tonight without screens. Read, stretch gently, tidy up, or talk with someone instead.', 'A calmer evening routine can make it easier to fall asleep.'),
    c('he-06', 'health', 2, 3, 'Give your eyes a break', 'Three times today during screen time, look at something far away for about 20 seconds and let your eyes relax.', 'Changing focus gives your eyes a short rest from close-up work.'),
    c('he-07', 'health', 5, 10, 'Add one colourful food', 'Add one fruit or vegetable you already have, or can easily get, to a meal or snack today. No strict rules, just one addition.', 'Adding variety is a simple, positive change that does not require a diet.'),
    c('he-08', 'health', 3, 5, 'Adjust how you sit', 'Notice how you are sitting right now. Adjust so your feet are supported, your back is comfortable and your screen is roughly at eye level.', 'A comfortable setup can reduce strain during long tasks.'),
    c('he-09', 'health', 5, 10, 'Get some daylight', 'Spend five to ten minutes outside or next to a bright window, ideally earlier in the day.', 'Daylight helps your body keep track of the time of day.'),
    c('he-10', 'health', 2, 5, 'Plan tonight\u2019s bedtime', 'Choose a realistic bedtime for tonight and set a gentle reminder 30 minutes before it.', 'A regular sleep time is one of the simplest ways to support good rest.'),
    c('he-11', 'health', 5, 8, 'Do a body check-in', 'Close your eyes or lower your gaze. Slowly notice each part of your body from head to feet for about five minutes, without trying to change anything.', 'Checking in can help you notice tension or tiredness early.'),
    c('he-12', 'health', 2, 4, 'Take a stand-and-stretch break', 'Stand up, or sit tall, and reach your arms gently overhead. Stretch in a way that feels good for a minute or two, then repeat once later today.', 'Short movement breaks help counter long periods of stillness.'),
    c('he-13', 'health', 2, 4, 'Give your hands a rest', 'Slowly open and close your hands ten times, then gently circle your wrists in both directions. Keep every movement comfortable.', 'Hands and wrists do a lot of work with phones and keyboards and appreciate a break.'),
    c('he-14', 'health', 5, 10, 'Enjoy the first bites of a meal', 'For the first few bites of one meal today, put screens away and notice the flavour, texture and temperature of your food.', 'Eating with attention helps you enjoy food and notice how you feel.'),
    c('he-15', 'health', 3, 5, 'Move to one song', 'Play a song you like and move to it however feels good: dance, sway, stretch, or tap along while seated.', 'Movement you enjoy is movement you are more likely to repeat.'),
    c('he-16', 'health', 3, 5, 'Make water easy to reach', 'Fill a bottle or glass of water and put it where you will spend most of your time tomorrow.', 'Making a healthy choice convenient helps when you are busy.'),
    c('he-17', 'health', 5, 10, 'Spend a few minutes with nature', 'Water a plant, look at trees or the sky, or sit near something green for five minutes. Just notice what you see.', 'Even brief time with nature can feel refreshing.'),
    c('he-18', 'health', 2, 3, 'Listen closely for two minutes', 'Sit quietly and listen to the sounds around you for two minutes. Silently name each sound you notice.', 'Focusing on one sense gives a busy mind a short, restful break.'),

    /* ---- Learning ---- */
    c('le-01', 'learning', 5, 10, 'Learn one new thing', 'Pick a topic you have been curious about. Spend five minutes learning one new fact, then explain it in your own words.', 'Explaining something in your own words helps you remember it.'),
    c('le-02', 'learning', 5, 10, 'Find the answer to one question', 'Write down a question you have wondered about. Find a reliable source that answers it and note the clearest explanation you find.', 'Checking who wrote the information, and whether another trusted source agrees, builds good research habits.'),
    c('le-03', 'learning', 5, 5, 'Teach one idea back', 'Choose something you already know and explain it in three simple sentences, as if you were helping a beginner.', 'If you can explain an idea simply, you probably understand it well.'),
    c('le-04', 'learning', 3, 5, 'Learn a useful keyboard shortcut', 'Look up a keyboard shortcut for something you do often, such as search, undo or switching windows. Try it a few times.', 'Small skills like this save a surprising amount of time over weeks and months.'),
    c('le-05', 'learning', 5, 10, 'Explore a place on a map', 'Choose a place you have heard about but never seen. Explore it on a map and find one interesting landmark or natural feature.', 'Exploring geography builds a richer picture of the world. Remember not to share your own location publicly.'),
    c('le-06', 'learning', 5, 10, 'Sample a new subject', 'Choose a short lesson, article or audio explanation about a subject you do not usually explore. Write down one thing that surprised you.', 'Stepping outside familiar topics often sparks new interests.'),
    c('le-07', 'learning', 5, 10, 'Learn five words in another language', 'Pick a language you are curious about. Learn five everyday words or a common greeting and say them out loud.', 'Small, regular exposure is how vocabulary grows.'),
    c('le-08', 'learning', 5, 10, 'Read one page and summarise it', 'Read one page of a book or article carefully. Then write a one-sentence summary without looking back.', 'Summarising trains attention and shows you what you really understood.'),
    c('le-09', 'learning', 10, 15, 'Learn a practical skill from a tutorial', 'Find a short guide that teaches a practical skill, such as tying a useful knot or using a phone feature. Try it once yourself.', 'Learning sticks best when you use it straight away.'),
    c('le-10', 'learning', 5, 10, 'Discover the story of an everyday object', 'Pick an everyday object, such as a zip, pencil or bicycle. Find out how or when it was invented.', 'Curiosity about ordinary things keeps learning enjoyable.'),
    c('le-11', 'learning', 5, 10, 'Trace a claim to its source', 'Find one claim you saw online recently. Look for where it originally came from and whether reliable sources support it.', 'Checking claims protects you from misinformation.'),
    c('le-12', 'learning', 5, 10, 'Make three flashcards', 'Choose something you want to remember. Make three flashcards on paper or in an app, then test yourself once.', 'Testing yourself is one of the most effective ways to remember things.'),
    c('le-13', 'learning', 5, 10, 'Practise a mental maths trick', 'Learn a quick trick, such as doubling and halving to multiply, or finding 10% to estimate a tip. Practise it on five examples.', 'Practice with numbers builds everyday confidence.'),
    c('le-14', 'learning', 3, 5, 'Find out where a word comes from', 'Choose a word you use often and look up its origin. Note anything surprising.', 'Knowing a word\u2019s history makes language more memorable and interesting.'),
    c('le-15', 'learning', 10, 15, 'Learn about a tradition from another culture', 'Read about a celebration or custom from a culture different from your own. Note one thing you found meaningful.', 'Learning about others builds understanding and respect.'),
    c('le-16', 'learning', 5, 10, 'Draw what you learned', 'Take an idea you learned recently and sketch it as a simple diagram with labels.', 'Turning words into pictures can deepen your understanding.'),
    c('le-17', 'learning', 5, 5, 'Observe something for five minutes', 'Watch how something ordinary behaves, such as a shadow moving, rain falling or a plant in the breeze. Write one question it makes you wonder about.', 'Careful observation is where scientific thinking begins.'),
    c('le-18', 'learning', 5, 10, 'Learn one first-aid basic', 'Check the emergency phone number where you live, then read one basic first-aid tip from an official health or Red Cross / Red Crescent source.', 'A little preparation can help you stay calm if someone ever needs help.'),

    /* ---- Productivity ---- */
    c('pr-01', 'productivity', 5, 10, 'Make one small space easier to use', 'Choose one small area, such as a bag pocket, one shelf or one folder on your computer, and spend a few minutes putting it in order.', 'Organising just one area is achievable and makes daily life a little smoother.'),
    c('pr-02', 'productivity', 3, 5, 'Choose tomorrow\u2019s first task', 'Write down one useful task to start tomorrow. Make it small enough that you know exactly what to do first.', 'A clear first step makes it much easier to begin.'),
    c('pr-03', 'productivity', 3, 5, 'Give one file a clear home', 'Choose one document or file and move it into a folder with a clear name that will help you find it later.', 'A simple filing habit saves time searching.'),
    c('pr-04', 'productivity', 5, 5, 'Break a big task into three steps', 'Choose a task that feels unclear. Write three small actions that would move it forward, starting with the easiest.', 'Smaller steps make big tasks feel possible.'),
    c('pr-05', 'productivity', 2, 5, 'Try the two-minute start', 'Pick a task you have been putting off and work on it for just two minutes. After that, stop or continue, whichever you prefer.', 'Starting is often the hardest part. Momentum usually follows.'),
    c('pr-06', 'productivity', 5, 10, 'Clear ten old messages', 'Archive, delete or reply to ten old emails, messages or notifications you no longer need.', 'Less clutter makes important things easier to see.'),
    c('pr-07', 'productivity', 15, 15, 'Do one focused 15-minute session', 'Choose one task, silence notifications, set a 15-minute timer, and work only on that task until it ends.', 'Short, focused sessions often achieve more than long, distracted ones.'),
    c('pr-08', 'productivity', 3, 5, 'Write a “done” list', 'List everything you have already completed today, including small things.', 'Seeing your progress builds motivation and gives a fairer picture of your day.'),
    c('pr-09', 'productivity', 5, 10, 'Pick this week\u2019s top three', 'Write the three most important things you want to accomplish this week, in order of priority.', 'Fewer priorities lead to clearer choices.'),
    c('pr-10', 'productivity', 2, 3, 'Set one helpful reminder', 'Create a reminder for something you often forget, such as returning a borrowed item or a weekly chore.', 'Reminders free your memory for more important things.'),
    c('pr-11', 'productivity', 3, 5, 'Silence one interrupting app', 'Find one app that interrupts you often and turn off or reduce its notifications.', 'Fewer interruptions make it easier to focus.'),
    c('pr-12', 'productivity', 5, 10, 'Prepare tomorrow morning tonight', 'Get one thing ready that will make tomorrow morning easier, such as your bag, clothes or keys in one place.', 'Decisions made in advance reduce morning stress.'),
    c('pr-13', 'productivity', 10, 15, 'Batch similar small tasks', 'Gather several small tasks of the same type, such as quick replies or short errands, and do them together in one sitting.', 'Grouping similar tasks reduces the time lost switching between them.'),
    c('pr-14', 'productivity', 3, 5, 'Make a “waiting for” list', 'Write down anything you are waiting for from other people, such as replies, deliveries or decisions, so nothing slips through the cracks.', 'Tracking open loops lowers background worry.'),
    c('pr-15', 'productivity', 5, 10, 'Write a simple checklist', 'For a task you repeat often, such as packing or a weekly routine, write a short checklist you can reuse.', 'Checklists save mental effort and prevent missed steps.'),
    c('pr-16', 'productivity', 5, 15, 'Estimate, then time it', 'Before a small task, guess how long it will take. Time it, then compare the result with your guess.', 'Better estimates lead to more realistic plans.'),
    c('pr-17', 'productivity', 2, 3, 'Name the very next action', 'For one ongoing project, write the next physical action, for example “Open the document and write the title”.', 'A specific next action makes starting almost automatic.'),
    c('pr-18', 'productivity', 3, 5, 'Set a stopping time', 'Decide when you will finish work or study today. When that time comes, do one small closing action, such as tidying your desk or writing tomorrow\u2019s first task.', 'A clear end to the day helps you rest properly.'),

    /* ---- Creativity ---- */
    c('cr-01', 'creativity', 5, 10, 'Make a tiny piece of something', 'Write a three-sentence story, sketch a simple object, or design a small pattern. The goal is to make something, not to make it perfect.', 'Finishing small creative pieces builds confidence and momentum.'),
    c('cr-02', 'creativity', 5, 10, 'Try a new colour combination', 'Choose three colours and use them to make a small design on paper or screen, such as a bookmark, title card or simple pattern.', 'Experimenting with colour trains your eye for design.'),
    c('cr-03', 'creativity', 5, 5, 'Brainstorm five ideas', 'Pick a topic you enjoy and list five ideas for it: books to read, projects to try or places to learn about. Do not judge them yet.', 'Collecting ideas before judging them leads to more creative options.'),
    c('cr-04', 'creativity', 5, 10, 'Invent a new ending', 'Think of a familiar story or make up a new one. Write a different ending in four or five sentences.', 'There is no single right answer in a creative exercise, which makes it a great place to experiment.'),
    c('cr-05', 'creativity', 5, 10, 'Write a six-word story', 'Write a complete story using exactly six words. Try three different versions and choose your favourite.', 'Tight limits can spark surprisingly creative ideas.'),
    c('cr-06', 'creativity', 5, 5, 'Draw with your other hand', 'Sketch a simple object using the hand you do not usually write with. Enjoy the wobbly lines.', 'Letting go of perfection makes creating more playful.'),
    c('cr-07', 'creativity', 5, 10, 'Collect three patterns', 'Find three interesting patterns around you, such as tiles, leaves or fabric, and photograph or sketch them.', 'Looking for patterns trains you to notice beauty in ordinary places.'),
    c('cr-08', 'creativity', 5, 5, 'Find ten uses for one object', 'Pick an everyday object, such as a spoon or a paper clip, and list ten unusual ways it could be used.', 'Generating many ideas strengthens creative problem-solving.'),
    c('cr-09', 'creativity', 5, 10, 'Rewrite a sentence three ways', 'Take one sentence from a book, sign or your own writing. Rewrite it three ways: funnier, shorter and more dramatic.', 'Playing with words makes your writing more flexible.'),
    c('cr-10', 'creativity', 3, 5, 'Make up a rhythm', 'Tap or hum a short rhythm or melody for a minute, then try changing it. Record it if you like.', 'Making sound is a quick, screen-free creative outlet.'),
    c('cr-11', 'creativity', 10, 15, 'Design a tiny logo', 'Design a simple logo for an imaginary club or business using only basic shapes and one or two colours.', 'Working with simple shapes is a core design skill.'),
    c('cr-12', 'creativity', 5, 10, 'Describe a place with five senses', 'Write a short paragraph about a place you like, using all five senses: sight, sound, smell, touch and taste.', 'Sensory detail makes writing vivid and memorable.'),
    c('cr-13', 'creativity', 5, 10, 'Combine two random ideas', 'Pick two unrelated words, such as “umbrella” and “library”, and invent a product, story or game that combines them.', 'New ideas often come from unexpected combinations.'),
    c('cr-14', 'creativity', 5, 5, 'Doodle freely for five minutes', 'Set a five-minute timer and doodle shapes, lines or patterns with no goal at all.', 'Unstructured drawing can relax and refresh your mind.'),
    c('cr-15', 'creativity', 5, 10, 'Write a four-line poem', 'Write a short four-line poem about something you saw or felt today. It does not need to rhyme.', 'Short poems capture moments you might otherwise forget.'),
    c('cr-16', 'creativity', 5, 10, 'Rearrange something familiar', 'Rearrange a few items on a shelf or desk, or change your phone wallpaper, to give a familiar space a fresh look.', 'Small visual changes can make familiar places feel new.'),
    c('cr-17', 'creativity', 5, 10, 'Build a playlist for a mood', 'Create a short playlist of five songs for a specific mood or activity, such as focusing, cooking or relaxing.', 'Choosing and arranging things is a creative skill too.'),
    c('cr-18', 'creativity', 5, 15, 'Sketch something in front of you', 'Draw a simple object in front of you, looking at the object more often than at the paper.', 'Drawing from observation sharpens your attention to detail.'),

    /* ---- Social connections ---- */
    c('so-01', 'social', 2, 5, 'Send a thoughtful thank-you', 'Send someone a sincere thank-you, or tell them one specific thing you appreciate about their help. A short message is enough.', 'Expressing gratitude strengthens relationships for both people.'),
    c('so-02', 'social', 5, 5, 'Listen with full attention', 'Have a short conversation with someone you know. Ask an open question and listen without planning your reply while they speak.', 'Being truly listened to is rare, and people notice it.'),
    c('so-03', 'social', 2, 10, 'Offer a small, practical help', 'Ask someone whether there is one small thing you can help with today. Respect their answer if they do not need help.', 'Asking first lets the other person choose, and small help still matters.'),
    c('so-04', 'social', 2, 5, 'Recognise someone\u2019s effort', 'Notice a helpful effort someone made and acknowledge it kindly, in person or with a short message.', 'Recognising effort, rather than appearance, encourages people in a meaningful way.'),
    c('so-05', 'social', 3, 5, 'Reconnect with one person', 'Send a short, friendly message to someone you have not talked to in a while.', 'Small check-ins keep relationships alive over time.'),
    c('so-06', 'social', 2, 10, 'Include someone', 'Invite someone who seems left out into a conversation, game or activity, in person or online.', 'Feeling included can make a big difference to someone\u2019s day.'),
    c('so-07', 'social', 2, 5, 'Remember and use a name', 'When someone tells you their name today, use it once kindly during the conversation. If you have forgotten someone\u2019s name, politely ask again.', 'People feel respected when they are remembered.'),
    c('so-08', 'social', 2, 3, 'Give a specific compliment', 'Compliment someone on something they did or chose, not on their appearance, and be specific about what you liked.', 'Specific praise feels more genuine and is easier to accept.'),
    c('so-09', 'social', 3, 5, 'Share something useful', 'Send someone a tip, article or resource you think would genuinely help or interest them.', 'Sharing helpful things shows you were thinking of them.'),
    c('so-10', 'social', 5, 10, 'Suggest a simple get-together', 'Suggest a free or low-cost activity to a friend or family member, such as a walk, a shared meal at home or a video call.', 'Making a plan makes connection far more likely to happen.'),
    c('so-11', 'social', 2, 5, 'Thank someone who is often overlooked', 'Thank someone whose work often goes unnoticed, such as a cleaner, driver or helper, in person or with a short note.', 'A sincere thank-you can brighten both people\u2019s day.'),
    c('so-12', 'social', 5, 10, 'Write what you appreciate about someone', 'List three things you appreciate about someone close to you. Share one of them if it feels right.', 'Noticing the good in others strengthens your relationships.'),
    c('so-13', 'social', 5, 15, 'Have a phone-free conversation', 'Have one conversation today with your phone out of sight and out of reach.', 'Undivided attention shows people they matter to you.'),
    c('so-14', 'social', 5, 15, 'Contribute to a community', 'Help in a positive way in a group you belong to: answer a question respectfully, share useful knowledge, or take part in a local activity. Avoid sharing personal details online.', 'Contributing builds a sense of belonging.'),
    c('so-15', 'social', 2, 5, 'Follow up on something someone shared', 'Recall something a friend or family member mentioned recently, such as a test, trip or project, and ask how it went.', 'Following up shows that you were really listening.'),
    c('so-16', 'social', 2, 2, 'Be the first to say hello', 'Greet someone first today, such as a neighbour, classmate or colleague, with a smile or a simple hello.', 'Small greetings make shared spaces feel friendlier.'),
    c('so-17', 'social', 5, 10, 'Ask for someone\u2019s advice', 'Ask someone you trust for their view on a small decision, and thank them for their perspective.', 'Asking for advice shows respect and can strengthen trust.'),
    c('so-18', 'social', 2, 5, 'Share a light moment', 'Share a kind joke, a funny memory or a harmless funny picture with someone who would enjoy it.', 'Laughing together is one of the simplest ways to connect.')
  ];

  /* ==========================================================================
     3. Motivation messages (original, encouraging, never judgmental)
     ========================================================================== */
  var MESSAGES = {
    start: [
      'You don\u2019t need a perfect day to take a good step.',
      'Small steps count. Today\u2019s is ready whenever you are.',
      'Progress is often quiet. It still adds up.',
      'Start where you are, with the time you have.',
      'A few minutes of care for yourself is never wasted.',
      'Curiosity is a great place to begin.',
      'Today is a fresh page. One small line is enough.',
      'Done gently is better than not done at all.',
      'The best step is one you can actually take.',
      'Little actions, repeated, can become part of who you are.'
    ],
    done: [
      'That\u2019s today\u2019s step. Enjoy the rest of your day.',
      'Nicely done. Small wins are still wins.',
      'You made time for yourself today.',
      'Step taken. A new one arrives tomorrow.',
      'Well done. Notice how that felt.'
    ],
    returning: [
      'Welcome back. Any day is a good day to begin again.',
      'Good to see you. Start right where you are.',
      'No catching up needed, just today\u2019s small step.',
      'Breaks happen. What matters is the next step.'
    ]
  };

  /* ==========================================================================
     4. Small utilities
     ========================================================================== */
  var $ = function (id) { return document.getElementById(id); };
  var CHALLENGE_BY_ID = {};
  CHALLENGES.forEach(function (ch) { CHALLENGE_BY_ID[ch.id] = ch; });
  var CATEGORY_BY_ID = {};
  CATEGORIES.forEach(function (cat) { CATEGORY_BY_ID[cat.id] = cat; });

  function uid(prefix) {
    var rand;
    if (window.crypto && typeof window.crypto.randomUUID === 'function') rand = window.crypto.randomUUID();
    else rand = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
    return prefix + '_' + rand;
  }
  function deepCopy(obj) { return JSON.parse(JSON.stringify(obj)); }
  function isObject(x) { return x !== null && typeof x === 'object' && !Array.isArray(x); }
  function plural(n, one, many) { return n === 1 ? one : many; }
  function pick(list, seed) { return list[((seed % list.length) + list.length) % list.length]; }
  function hashString(str) {
    var h = 5381;
    for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
    return h >>> 0;
  }
  function seededRandom(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  /* Removes control characters (except new lines and tabs), normalises line
     endings and enforces the maximum length of a note. */
  function cleanText(text) {
    if (typeof text !== 'string') return '';
    return text.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').slice(0, NOTE_MAX);
  }
  function formatMinutes(ch) {
    if (ch.min === ch.max) return 'About ' + ch.min + ' minutes';
    return ch.min + '\u2013' + ch.max + ' minutes';
  }
  /* Safe DOM builder: user text is only ever set via textContent. */
  function el(tag, props) {
    var node = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (key) {
        var value = props[key];
        if (value === undefined || value === null || value === false) return;
        if (key === 'text') node.textContent = value;
        else if (key === 'className') node.className = value;
        else if (key === 'dataset') Object.keys(value).forEach(function (d) { node.dataset[d] = value[d]; });
        else if (key.indexOf('on') === 0 && typeof value === 'function') node.addEventListener(key.slice(2), guard(value));
        else node.setAttribute(key, value === true ? '' : String(value));
      });
    }
    for (var i = 2; i < arguments.length; i++) {
      var child = arguments[i];
      if (child === null || child === undefined || child === false) continue;
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    }
    return node;
  }
  function svgIcon(id, extraClass) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'icon' + (extraClass ? ' ' + extraClass : ''));
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var use = document.createElementNS(ns, 'use');
    use.setAttribute('href', '#' + id);
    svg.appendChild(use);
    return svg;
  }
  function categoryBadge(catId) {
    var cat = CATEGORY_BY_ID[catId];
    if (!cat) return el('span', { className: 'cat-badge cat-none', text: 'Earlier step' });
    return el('span', { className: 'cat-badge cat-' + cat.id }, svgIcon(cat.icon), cat.label);
  }

  /* ==========================================================================
     5. Calendar dates
     A day is stored as a local calendar date string "YYYY-MM-DD".
     Arithmetic converts the date to a whole "day number" using UTC, which
     has no daylight-saving changes, so every calendar day is exactly one
     step apart no matter what the local clock does.
     ========================================================================== */
  var Dates = {
    pattern: /^(\d{4})-(\d{2})-(\d{2})$/,
    pad: function (n) { return (n < 10 ? '0' : '') + n; },
    fromDate: function (d) { return d.getFullYear() + '-' + Dates.pad(d.getMonth() + 1) + '-' + Dates.pad(d.getDate()); },
    today: function () { return Dates.fromDate(new Date()); },
    parse: function (key) {
      if (typeof key !== 'string') return null;
      var m = Dates.pattern.exec(key);
      if (!m) return null;
      var y = +m[1], mo = +m[2], d = +m[3];
      if (y < 2000 || y > 2200 || mo < 1 || mo > 12 || d < 1) return null;
      var check = new Date(Date.UTC(y, mo - 1, d));
      if (check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) return null;
      return { y: y, m: mo, d: d };
    },
    isValid: function (key) { return Dates.parse(key) !== null; },
    dayNumber: function (key) {
      var p = Dates.parse(key);
      return Math.round(Date.UTC(p.y, p.m - 1, p.d) / 86400000);
    },
    fromDayNumber: function (n) {
      var d = new Date(n * 86400000);
      return d.getUTCFullYear() + '-' + Dates.pad(d.getUTCMonth() + 1) + '-' + Dates.pad(d.getUTCDate());
    },
    addDays: function (key, n) { return Dates.fromDayNumber(Dates.dayNumber(key) + n); },
    /* Noon local time is safe for display: it exists on every calendar day,
       including days when clocks jump forward or back. */
    toLocalNoon: function (key) { var p = Dates.parse(key); return new Date(p.y, p.m - 1, p.d, 12, 0, 0); },
    format: function (key, options) { return Dates.toLocalNoon(key).toLocaleDateString(undefined, options); },
    weekdayIndexMon0: function (key) { return (Dates.toLocalNoon(key).getDay() + 6) % 7; },
    daysInMonth: function (y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); },
    monthKey: function (key) { return key.slice(0, 7); },
    msUntilNextMidnight: function () {
      var now = new Date();
      var next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1);
      return Math.max(1000, next.getTime() - now.getTime());
    }
  };

  /* ==========================================================================
     6. Data model, validation and migration
     ========================================================================== */
  function defaultState() {
    return {
      schema: SCHEMA_VERSION,
      app: APP_VERSION,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completions: [],   // { id, date, challengeId, completedAt }
      notes: [],         // { id, completionId, date, challengeId, text, createdAt, updatedAt }
      settings: { categories: [], theme: 'system' },   // empty categories = all
      today: { date: null, challengeId: null },        // a challenge the user chose for a specific day
      ui: { welcomed: false, exploreCategory: 'all' }
    };
  }

  function validIso(value) { return typeof value === 'string' && value.length < 40 && !isNaN(Date.parse(value)); }

  /* Takes anything (possibly damaged) and returns a clean, valid state plus a
     list of the problems that were repaired. Never throws. */
  function validateState(raw) {
    var issues = [];
    var state = defaultState();
    if (!isObject(raw)) {
      issues.push('Saved data was not in the expected format.');
      return { state: state, issues: issues };
    }
    if (validIso(raw.createdAt)) state.createdAt = raw.createdAt;
    if (validIso(raw.updatedAt)) state.updatedAt = raw.updatedAt;

    // Completions: valid dates only, one per calendar day, unique ids.
    var seenDates = {}, seenIds = {}, droppedCompletions = 0;
    var rawCompletions = Array.isArray(raw.completions) ? raw.completions.slice(0, 50000) : [];
    if (raw.completions !== undefined && !Array.isArray(raw.completions)) issues.push('Completion history was damaged.');
    rawCompletions
      .filter(function (item) { return isObject(item) && Dates.isValid(item.date); })
      .sort(function (a, b) {
        if (a.date !== b.date) return a.date < b.date ? -1 : 1;
        return String(a.completedAt || '') < String(b.completedAt || '') ? -1 : 1;
      })
      .forEach(function (item) {
        if (seenDates[item.date]) { droppedCompletions++; return; }
        var id = (typeof item.id === 'string' && item.id.length < 100 && !seenIds[item.id]) ? item.id : uid('cmp');
        seenIds[id] = true; seenDates[item.date] = true;
        state.completions.push({
          id: id,
          date: item.date,
          challengeId: (typeof item.challengeId === 'string' && item.challengeId.length < 60) ? item.challengeId : null,
          completedAt: validIso(item.completedAt) ? item.completedAt : null
        });
      });
    droppedCompletions += rawCompletions.length - rawCompletions.filter(function (i) { return isObject(i) && Dates.isValid(i.date); }).length;
    if (droppedCompletions > 0) issues.push(droppedCompletions + ' invalid or duplicate ' + plural(droppedCompletions, 'entry was', 'entries were') + ' removed from your history.');

    // Notes: non-empty text, valid date, linked to a completion when possible.
    var completionById = {}, completionByDate = {};
    state.completions.forEach(function (cmp) { completionById[cmp.id] = cmp; completionByDate[cmp.date] = cmp; });
    var noteIds = {}, noteForCompletion = {}, droppedNotes = 0;
    var rawNotes = Array.isArray(raw.notes) ? raw.notes.slice(0, 50000) : [];
    if (raw.notes !== undefined && !Array.isArray(raw.notes)) issues.push('Reflection notes were damaged.');
    rawNotes.forEach(function (item) {
      if (!isObject(item)) { droppedNotes++; return; }
      var text = cleanText(item.text).trim();
      if (!text || !Dates.isValid(item.date)) { droppedNotes++; return; }
      var completion = completionById[item.completionId] || completionByDate[item.date] || null;
      var completionId = completion ? completion.id : null;
      if (completionId && noteForCompletion[completionId]) { droppedNotes++; return; }
      var id = (typeof item.id === 'string' && item.id.length < 100 && !noteIds[item.id]) ? item.id : uid('note');
      noteIds[id] = true;
      if (completionId) noteForCompletion[completionId] = true;
      state.notes.push({
        id: id,
        completionId: completionId,
        date: completion ? completion.date : item.date,
        challengeId: completion ? completion.challengeId : (typeof item.challengeId === 'string' ? item.challengeId : null),
        text: text,
        createdAt: validIso(item.createdAt) ? item.createdAt : new Date().toISOString(),
        updatedAt: validIso(item.updatedAt) ? item.updatedAt : null
      });
    });
    if (droppedNotes > 0) issues.push(droppedNotes + ' damaged ' + plural(droppedNotes, 'note was', 'notes were') + ' removed.');

    // Settings
    if (isObject(raw.settings)) {
      if (Array.isArray(raw.settings.categories)) {
        var cats = [];
        raw.settings.categories.forEach(function (id) { if (CATEGORY_BY_ID[id] && cats.indexOf(id) === -1) cats.push(id); });
        state.settings.categories = cats;
      }
      if (raw.settings.theme === 'light' || raw.settings.theme === 'dark' || raw.settings.theme === 'system') state.settings.theme = raw.settings.theme;
    }
    if (isObject(raw.today) && Dates.isValid(raw.today.date) && CHALLENGE_BY_ID[raw.today.challengeId]) {
      state.today = { date: raw.today.date, challengeId: raw.today.challengeId };
    }
    if (isObject(raw.ui)) {
      state.ui.welcomed = raw.ui.welcomed === true;
      if (raw.ui.exploreCategory === 'all' || CATEGORY_BY_ID[raw.ui.exploreCategory]) state.ui.exploreCategory = raw.ui.exploreCategory;
    }
    return { state: state, issues: issues };
  }

  /* Converts data saved by the original prototype (version 1) */
  function migrateLegacy() {
    var raw = Storage.get(LEGACY_KEY);
    if (raw === null) return null;
    var legacy;
    try { legacy = JSON.parse(raw); } catch (e) { legacy = {}; }
    var state = defaultState();
    var dates = (isObject(legacy) && Array.isArray(legacy.completed)) ? legacy.completed : [];
    dates.forEach(function (date) {
      if (Dates.isValid(date)) state.completions.push({ id: uid('cmp'), date: date, challengeId: null, completedAt: null });
    });
    Storage.keys().forEach(function (key) {
      if (key.indexOf(LEGACY_NOTE_PREFIX) !== 0) return;
      var date = key.slice(LEGACY_NOTE_PREFIX.length);
      var text = cleanText(Storage.get(key) || '').trim();
      if (text && Dates.isValid(date)) state.notes.push({ id: uid('note'), completionId: null, date: date, challengeId: null, text: text, createdAt: new Date().toISOString(), updatedAt: null });
    });
    state.ui.welcomed = state.completions.length > 0;
    return validateState(state).state;
  }

  /* ==========================================================================
     7. Storage adapter
     All persistence goes through this object. A future cloud-sync adapter
     can implement the same load/save methods.
     ========================================================================== */
  var Storage = {
    available: (function () {
      try {
        var probe = '__onestep_probe__';
        window.localStorage.setItem(probe, '1');
        window.localStorage.removeItem(probe);
        return true;
      } catch (e) { return false; }
    })(),
    get: function (key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } },
    set: function (key, value) { try { window.localStorage.setItem(key, value); return true; } catch (e) { return false; } },
    remove: function (key) { try { window.localStorage.removeItem(key); } catch (e) { /* ignore */ } },
    keys: function () {
      var list = [];
      try { for (var i = 0; i < window.localStorage.length; i++) { var k = window.localStorage.key(i); if (k) list.push(k); } } catch (e) { /* ignore */ }
      return list;
    }
  };

  var memoryState = null;     // used only when browser storage is unavailable
  var loadNotices = [];       // problems found while loading, shown as a banner
  function addNotice(id, text) {
    for (var i = 0; i < loadNotices.length; i++) if (loadNotices[i].id === id) { loadNotices[i].text = text; return; }
    loadNotices.push({ id: id, text: text });
  }

  /* Reads, repairs and returns the current saved state. */
  function loadState() {
    if (!Storage.available) return memoryState ? deepCopy(memoryState) : defaultState();
    var raw = Storage.get(STORAGE_KEY);
    if (raw === null) {
      var migrated = migrateLegacy();
      if (migrated) {
        if (Storage.set(STORAGE_KEY, JSON.stringify(migrated))) {
          Storage.remove(LEGACY_KEY);
          Storage.keys().forEach(function (k) { if (k.indexOf(LEGACY_NOTE_PREFIX) === 0) Storage.remove(k); });
          addNotice('migrated', 'We upgraded OneStep and kept your earlier progress and reflections.');
        }
        return migrated;
      }
      return defaultState();
    }
    var parsed;
    try { parsed = JSON.parse(raw); }
    catch (e) {
      Storage.set(BACKUP_KEY, raw.slice(0, 500000));
      var fresh = defaultState();
      Storage.set(STORAGE_KEY, JSON.stringify(fresh));
      addNotice('corrupt', 'Your saved OneStep data was damaged and couldn\u2019t be read, so OneStep started fresh. A copy of the damaged data was kept in this browser.');
      return fresh;
    }
    var result = validateState(parsed);
    if (result.issues.length) {
      Storage.set(STORAGE_KEY, JSON.stringify(result.state));
      addNotice('repaired', 'Some saved data was damaged and has been repaired. ' + result.issues.join(' '));
    }
    return result.state;
  }

  /* Every change goes through update(): it re-reads the latest saved data
     (which may have been changed in another tab), applies the change, and
     saves. This stops two tabs from overwriting each other. */
  function update(change) {
    var fresh = loadState();
    var draft = deepCopy(fresh);
    var outcome = change(draft);
    if (outcome === false) { state = fresh; renderAll(); return false; }
    draft.updatedAt = new Date().toISOString();
    draft.app = APP_VERSION;
    if (Storage.available) {
      if (!Storage.set(STORAGE_KEY, JSON.stringify(draft))) {
        state = fresh;
        renderAll();
        toast('Couldn\u2019t save. Your browser storage may be full or blocked.', 'error');
        return false;
      }
    } else {
      memoryState = deepCopy(draft);
    }
    state = draft;
    renderAll();
    return true;
  }

  /* ==========================================================================
     8. Challenge selection
     ========================================================================== */
  function activeCategories(st) {
    return st.settings.categories.length ? st.settings.categories : CATEGORIES.map(function (x) { return x.id; });
  }
  /* Returns the challenges the user can receive. If the chosen categories are
     empty, it falls back to all challenges and says so. */
  function challengePool(st) {
    var cats = activeCategories(st);
    var pool = CHALLENGES.filter(function (ch) { return cats.indexOf(ch.cat) !== -1; });
    if (pool.length) return { list: pool, fallback: false };
    return { list: CHALLENGES.slice(), fallback: true };
  }
  var orderCache = {};
  function shuffledIds(ids, cycle, signature) {
    var cacheKey = signature + ':' + cycle;
    if (orderCache[cacheKey]) return orderCache[cacheKey];
    var order = ids.slice();
    var rand = seededRandom(hashString(signature) + cycle * 7919);
    for (var i = order.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = order[i]; order[i] = order[j]; order[j] = tmp;
    }
    orderCache[cacheKey] = order;
    return order;
  }
  /* Deterministic daily challenge: everyone with the same preferences gets
     the same step on the same date, every challenge appears once per cycle,
     and the same challenge never appears two days in a row. */
  function featuredChallengeId(dateKey, pool) {
    if (!pool.length) return null;
    if (pool.length === 1) return pool[0].id;
    var ids = pool.map(function (ch) { return ch.id; }).sort();
    var signature = ids.join(',');
    var n = Dates.dayNumber(dateKey);
    var L = ids.length;
    var cycle = Math.floor(n / L);
    var pos = ((n % L) + L) % L;
    var order = shuffledIds(ids, cycle, signature).slice();
    if (L >= 3) {
      var previousLast = shuffledIds(ids, cycle - 1, signature)[L - 1];
      if (order[0] === previousLast) { var t = order[0]; order[0] = order[1]; order[1] = t; }
    }
    return order[pos];
  }
  function completionOn(st, dateKey) {
    for (var i = 0; i < st.completions.length; i++) if (st.completions[i].date === dateKey) return st.completions[i];
    return null;
  }
  function noteForCompletion(st, completionId) {
    for (var i = 0; i < st.notes.length; i++) if (st.notes[i].completionId === completionId) return st.notes[i];
    return null;
  }
  /* What should be shown on a given day */
  function resolveToday(st, dateKey) {
    var done = completionOn(st, dateKey);
    var pool = challengePool(st);
    if (done) return { challenge: CHALLENGE_BY_ID[done.challengeId] || null, completion: done, pool: pool, chosen: false };
    if (st.today.date === dateKey && CHALLENGE_BY_ID[st.today.challengeId]) {
      return { challenge: CHALLENGE_BY_ID[st.today.challengeId], completion: null, pool: pool, chosen: true };
    }
    var id = featuredChallengeId(dateKey, pool.list);
    return { challenge: id ? CHALLENGE_BY_ID[id] : null, completion: null, pool: pool, chosen: false };
  }

  /* ==========================================================================
     9. Statistics
     ========================================================================== */
  function computeStats(st, todayKey) {
    var todayN = Dates.dayNumber(todayKey);
    var set = {};
    var days = [];
    st.completions.forEach(function (cmp) {
      var n = Dates.dayNumber(cmp.date);
      if (!set[n]) { set[n] = true; days.push(n); }
    });
    days.sort(function (a, b) { return a - b; });

    // Current streak: ends today, or yesterday if today is not done yet.
    var anchor = set[todayN] ? todayN : (set[todayN - 1] ? todayN - 1 : null);
    var current = 0;
    if (anchor !== null) { var d = anchor; while (set[d]) { current++; d--; } }

    // Longest streak across the whole history.
    var longest = 0, run = 0, prev = null;
    days.forEach(function (n) { run = (prev !== null && n === prev + 1) ? run + 1 : 1; if (run > longest) longest = run; prev = n; });

    var last7 = 0;
    for (var i = 0; i < 7; i++) if (set[todayN - i]) last7++;

    var monthPrefix = Dates.monthKey(todayKey);
    var thisMonth = st.completions.filter(function (cmp) { return cmp.date.indexOf(monthPrefix) === 0 && Dates.dayNumber(cmp.date) <= todayN; }).length;
    var lastDay = days.length ? days[days.length - 1] : null;
    var pastDays = days.filter(function (n) { return n <= todayN; });
    var lastPast = pastDays.length ? pastDays[pastDays.length - 1] : null;

    return {
      current: current,
      longest: longest,
      total: days.length,
      last7: last7,
      thisMonth: thisMonth,
      dayOfMonth: Dates.parse(todayKey).d,
      doneToday: !!set[todayN],
      doneYesterday: !!set[todayN - 1],
      daysSinceLast: lastPast === null ? null : todayN - lastPast,
      lastDay: lastDay,
      set: set
    };
  }

  /* ==========================================================================
     10. Rendering
     ========================================================================== */
  var state = null;
  var currentDay = Dates.today();
  var currentView = 'today';
  var celebrate = false;
  var reflectionDirty = false;
  var reflectionCompletionId = null;
  var editingNoteId = null;
  var editingDraft = '';
  var historyLimit = HISTORY_PAGE;
  var journalLimit = JOURNAL_PAGE;
  var calendarMonth = null; // { y, m }
  var staleViews = {};      // views that need redrawing the next time they are shown

  /* Redraws what is on screen now. Other views are only marked as stale and
     redrawn when opened, so long histories stay fast on slower phones. */
  function renderAll() {
    var todayKey = Dates.today();
    var stats = computeStats(state, todayKey);
    applyTheme(state.settings.theme);
    renderToday(todayKey, stats);
    renderStreakCard(todayKey, stats);
    renderBanners();
    VIEWS.forEach(function (v) { if (v !== 'today') staleViews[v] = true; });
    renderView(currentView, todayKey, stats);
  }
  function renderView(name, todayKey, stats) {
    if (name === 'today') return;
    todayKey = todayKey || Dates.today();
    if (name === 'explore') renderExplore(todayKey);
    else if (name === 'progress') renderProgress(todayKey, stats || computeStats(state, todayKey));
    else if (name === 'journal') renderJournal();
    else if (name === 'settings') renderSettings();
    staleViews[name] = false;
  }

  function motivation(stats, todayKey) {
    var seed = Dates.dayNumber(todayKey);
    if (stats.doneToday) return pick(MESSAGES.done, seed);
    if (stats.total > 0 && stats.daysSinceLast !== null && stats.daysSinceLast > 1) return pick(MESSAGES.returning, seed);
    return pick(MESSAGES.start, seed);
  }

  function renderToday(todayKey, stats) {
    $('today-date').textContent = Dates.format(todayKey, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    $('motivation-text').textContent = motivation(stats, todayKey);
    $('welcome-card').hidden = state.ui.welcomed || stats.total > 0;

    var info = resolveToday(state, todayKey);
    var ch = info.challenge;
    var card = $('challenge-card');
    card.dataset.date = todayKey;
    card.dataset.challengeId = ch ? ch.id : '';

    var badge = $('challenge-cat');
    badge.replaceChildren();
    if (ch) {
      var catBadge = categoryBadge(ch.cat);
      badge.className = catBadge.className;
      while (catBadge.firstChild) badge.appendChild(catBadge.firstChild);
      $('challenge-title').textContent = ch.title;
      $('challenge-time').textContent = formatMinutes(ch);
      $('challenge-desc').textContent = ch.desc;
      $('challenge-why').textContent = ch.why;
    } else {
      // Only happens for completions saved by the earlier prototype version.
      badge.className = 'cat-badge cat-none';
      badge.textContent = 'Earlier version';
      $('challenge-title').textContent = 'Today\u2019s step is done';
      $('challenge-time').textContent = 'Completed';
      $('challenge-desc').textContent = 'You completed today\u2019s step in an earlier version of OneStep.';
      $('challenge-why').textContent = 'Every completed step counts towards your streak and history.';
    }
    $('challenge-eyebrow').textContent = info.chosen ? 'Your chosen step for today' : 'Today\u2019s step';

    // Notices about the pool
    var notice = $('challenge-notice');
    var noticeText = '';
    if (!info.completion) {
      if (info.pool.fallback) noticeText = 'Your chosen categories have no challenges right now, so you\u2019re seeing challenges from every category.';
      else if (info.pool.list.length === 1) noticeText = 'This is the only challenge in your chosen categories. Add more categories in Settings for more variety.';
    }
    notice.hidden = !noticeText;
    notice.querySelector('span').textContent = noticeText;

    var done = !!info.completion;
    $('challenge-actions').hidden = done;
    $('done-panel').hidden = !done;
    var completeBtn = $('complete-btn');
    completeBtn.disabled = done || !ch;
    var swapBtn = $('swap-btn');
    var canSwap = !done && info.pool.list.length > 1;
    swapBtn.disabled = !canSwap;
    swapBtn.title = canSwap ? '' : 'There are no other challenges in your chosen categories.';

    if (done) {
      var streakText = stats.current > 1 ? 'That\u2019s ' + stats.current + ' days in a row.' : 'Come back tomorrow for a new step.';
      $('done-sub').textContent = 'Completed today. ' + streakText;
      card.classList.toggle('is-celebrating', celebrate);
      // Reflection form
      var note = noteForCompletion(state, info.completion.id);
      if (reflectionCompletionId !== info.completion.id) { reflectionDirty = false; reflectionCompletionId = info.completion.id; }
      var input = $('reflection-input');
      if (!reflectionDirty) {
        input.value = note ? note.text : '';
        setReflectionStatus(note ? 'Saved on this device' : '', !!note);
      }
      $('reflection-save').textContent = note ? 'Update reflection' : 'Save reflection';
      updateCounter(input, $('reflection-counter'));
    } else {
      card.classList.remove('is-celebrating');
      reflectionCompletionId = null;
      reflectionDirty = false;
    }
    celebrate = false;
  }

  function setReflectionStatus(text, saved) {
    var line = $('reflection-status');
    line.replaceChildren();
    if (!text) return;
    if (saved) line.appendChild(svgIcon('i-check'));
    line.appendChild(document.createTextNode(text));
  }
  function updateCounter(input, counter) {
    counter.textContent = input.value.length + ' / ' + NOTE_MAX;
  }

  function renderStreakCard(todayKey, stats) {
    $('streak-number').textContent = stats.current;
    $('streak-unit').textContent = plural(stats.current, 'day', 'days');
    var msg;
    if (stats.current === 0 && stats.total === 0) msg = 'Complete your first step to start a streak.';
    else if (stats.current === 0) msg = 'Your next step starts a new streak. Everything you\u2019ve done is still saved.';
    else if (!stats.doneToday) msg = 'Complete today\u2019s step to keep it going. You have until midnight.';
    else msg = stats.current === 1 ? 'A great start. See you tomorrow.' : 'Lovely consistency. Today is counted.';
    $('streak-msg').textContent = msg;

    // Last 7 days strip
    var strip = $('week-strip');
    strip.replaceChildren();
    for (var i = 6; i >= 0; i--) {
      var key = Dates.addDays(todayKey, -i);
      var isDone = !!stats.set[Dates.dayNumber(key)];
      var isToday = i === 0;
      var label = Dates.format(key, { weekday: 'long', month: 'long', day: 'numeric' }) + (isToday ? ' (today)' : '') + ': ' + (isDone ? 'completed' : 'not completed');
      var dot = el('span', { className: 'week-dot', 'aria-hidden': 'true' }, isDone ? svgIcon('i-check') : String(Dates.parse(key).d));
      strip.appendChild(el('li', { className: (isDone ? 'is-done ' : '') + (isToday ? 'is-today' : '') },
        dot,
        el('span', { 'aria-hidden': 'true', text: Dates.format(key, { weekday: 'narrow' }) }),
        el('span', { className: 'visually-hidden', text: label })
      ));
    }

    // Next milestone
    var next = null;
    for (var m = 0; m < MILESTONES.length; m++) if (MILESTONES[m] > stats.current) { next = MILESTONES[m]; break; }
    if (next === null) next = Math.ceil((stats.current + 1) / 100) * 100;
    $('milestone-text').textContent = 'Next milestone: ' + next + ' days';
    $('milestone-count').textContent = stats.current + ' / ' + next;
    $('milestone-fill').style.width = Math.min(100, Math.round(stats.current / next * 100)) + '%';

    $('glance-longest').textContent = stats.longest;
    $('glance-total').textContent = stats.total;
  }

  function renderExplore(todayKey) {
    var filter = state.ui.exploreCategory;
    var filters = $('explore-filters');
    if (!filters.childElementCount) {
      var options = [{ id: 'all', label: 'All', icon: 'i-sparkle' }].concat(CATEGORIES);
      options.forEach(function (opt) {
        filters.appendChild(el('button', {
          type: 'button', className: 'chip', dataset: { category: opt.id }, 'aria-pressed': 'false',
          onclick: function () { setExploreCategory(opt.id); }
        }, svgIcon(opt.icon), opt.label));
      });
    }
    Array.prototype.forEach.call(filters.children, function (btn) { btn.setAttribute('aria-pressed', String(btn.dataset.category === filter)); });

    var list = $('explore-list');
    var items = CHALLENGES.filter(function (ch) { return filter === 'all' || ch.cat === filter; });
    var info = resolveToday(state, todayKey);
    var doneToday = !!info.completion;
    var counts = {};
    state.completions.forEach(function (cmp) { if (cmp.challengeId) counts[cmp.challengeId] = (counts[cmp.challengeId] || 0) + 1; });

    var catLabel = filter === 'all' ? 'all categories' : CATEGORY_BY_ID[filter].label;
    $('explore-count').textContent = items.length + ' ' + plural(items.length, 'challenge', 'challenges') + ' in ' + catLabel + '.' +
      (doneToday ? ' Today\u2019s step is done, so you can choose a new one tomorrow.' : '');
    $('explore-empty').hidden = items.length > 0;

    var fragment = document.createDocumentFragment();
    items.forEach(function (ch) {
      var isCurrent = info.challenge && info.challenge.id === ch.id;
      var button;
      if (isCurrent) button = el('span', { className: 'cat-badge cat-none', text: doneToday ? 'Completed today' : 'Today\u2019s step' });
      else if (doneToday) button = null;
      else button = el('button', {
        type: 'button', className: 'btn btn-secondary btn-sm',
        'aria-label': 'Make this today\u2019s step: ' + ch.title,
        onclick: function () { chooseForToday(ch.id); }
      }, 'Make this today\u2019s step');
      var timesDone = counts[ch.id] || 0;
      fragment.appendChild(el('li', { className: 'card ex-item' + (isCurrent ? ' is-current' : '') },
        el('div', { className: 'ex-top' }, categoryBadge(ch.cat), el('span', { className: 'ex-time' }, svgIcon('i-clock'), formatMinutes(ch))),
        el('h2', { text: ch.title }),
        el('p', { className: 'ex-desc', text: ch.desc }),
        el('p', { className: 'ex-why', text: ch.why }),
        el('div', { className: 'ex-foot' },
          el('span', { className: 'ex-done' }, timesDone ? svgIcon('i-check') : null, timesDone ? 'Done ' + timesDone + ' ' + plural(timesDone, 'time', 'times') : 'Not tried yet'),
          button)
      ));
    });
    list.replaceChildren(fragment);
  }

  function renderProgress(todayKey, stats) {
    $('stat-current').textContent = stats.current;
    $('stat-longest').textContent = stats.longest;
    $('stat-total').textContent = stats.total;
    $('stat-week').textContent = stats.last7;
    $('stat-month').textContent = stats.thisMonth;
    $('stat-month-of').textContent = '/ ' + stats.dayOfMonth;

    // Weekly bars (last 7 calendar days, today included)
    var bars = $('week-bars');
    bars.replaceChildren();
    for (var i = 6; i >= 0; i--) {
      var key = Dates.addDays(todayKey, -i);
      var isDone = !!stats.set[Dates.dayNumber(key)];
      bars.appendChild(el('li', { className: (isDone ? 'is-done ' : '') + (i === 0 ? 'is-today' : '') },
        el('span', { className: 'bar', 'aria-hidden': 'true' }),
        el('span', { 'aria-hidden': 'true', text: Dates.format(key, { weekday: 'short' }) }),
        el('span', { className: 'visually-hidden', text: Dates.format(key, { weekday: 'long', month: 'long', day: 'numeric' }) + ': ' + (isDone ? 'completed' : 'not completed') })
      ));
    }
    $('week-sub').textContent = stats.last7 + ' of the last 7 days completed, including today.';

    renderCalendar(todayKey, stats);
    renderHistory();
  }

  function renderCalendar(todayKey, stats) {
    var today = Dates.parse(todayKey);
    if (!calendarMonth) calendarMonth = { y: today.y, m: today.m };
    // Never show a month after the current one
    if (calendarMonth.y > today.y || (calendarMonth.y === today.y && calendarMonth.m > today.m)) calendarMonth = { y: today.y, m: today.m };
    var y = calendarMonth.y, m = calendarMonth.m;
    var firstKey = y + '-' + Dates.pad(m) + '-01';
    $('month-label').textContent = Dates.format(firstKey, { month: 'long', year: 'numeric' });

    var head = $('calendar-head');
    if (!head.childElementCount) {
      // 2024-01-01 was a Monday; build localised weekday names from it.
      for (var w = 0; w < 7; w++) {
        var wk = Dates.addDays('2024-01-01', w);
        head.appendChild(el('th', { scope: 'col', abbr: Dates.format(wk, { weekday: 'long' }), text: Dates.format(wk, { weekday: 'narrow' }) }));
      }
    }
    var body = $('calendar-body');
    body.replaceChildren();
    var offset = Dates.weekdayIndexMon0(firstKey);
    var total = Dates.daysInMonth(y, m);
    var todayN = Dates.dayNumber(todayKey);
    var row = el('tr');
    for (var b = 0; b < offset; b++) row.appendChild(el('td'));
    var count = 0;
    for (var d = 1; d <= total; d++) {
      var key = y + '-' + Dates.pad(m) + '-' + Dates.pad(d);
      var n = Dates.dayNumber(key);
      var isDone = !!stats.set[n];
      if (isDone) count++;
      var cls = 'cal-day' + (isDone ? ' is-done' : '') + (n === todayN ? ' is-today' : '') + (n > todayN ? ' is-future' : '');
      var label = Dates.format(key, { weekday: 'long', month: 'long', day: 'numeric' }) + (isDone ? ', completed' : '') + (n === todayN ? ', today' : '');
      row.appendChild(el('td', null, el('div', { className: cls, 'aria-label': label, role: 'img' }, String(d))));
      if ((offset + d) % 7 === 0) { body.appendChild(row); row = el('tr'); }
    }
    if (row.childElementCount) { while (row.childElementCount < 7) row.appendChild(el('td')); body.appendChild(row); }

    var isCurrentMonth = y === today.y && m === today.m;
    var daysCounted = isCurrentMonth ? today.d : total;
    $('month-summary').textContent = count + ' ' + plural(count, 'day', 'days') + ' completed in ' + Dates.format(firstKey, { month: 'long' }) + (isCurrentMonth ? ' so far (' + daysCounted + ' ' + plural(daysCounted, 'day', 'days') + ' have passed).' : '.');
    $('month-next').disabled = isCurrentMonth;
    // Allow browsing back to the month of the first completion (or this month).
    var earliest = state.completions.length ? Dates.parse(state.completions[0].date) : today;
    $('month-prev').disabled = (y < earliest.y) || (y === earliest.y && m <= earliest.m);
  }

  function renderHistory() {
    var list = $('history-list');
    list.replaceChildren();
    var items = state.completions.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    $('history-empty').hidden = items.length > 0;
    $('history-sub').textContent = items.length ? items.length + ' ' + plural(items.length, 'step', 'steps') + ' completed. Newest first.' : '';
    var notesByCompletion = {};
    state.notes.forEach(function (note) { if (note.completionId) notesByCompletion[note.completionId] = true; });
    items.slice(0, historyLimit).forEach(function (cmp) {
      var ch = CHALLENGE_BY_ID[cmp.challengeId];
      var title = ch ? ch.title : (cmp.challengeId ? 'A retired challenge' : 'Daily step (earlier version)');
      list.appendChild(el('li', { className: 'history-item' },
        el('div', { className: 'h-date' }, el('b', { text: Dates.format(cmp.date, { day: 'numeric', month: 'short' }) }), Dates.format(cmp.date, { year: 'numeric' })),
        el('div', null,
          el('p', { className: 'h-title', text: title }),
          el('div', { className: 'h-meta' }, ch ? categoryBadge(ch.cat) : categoryBadge(null),
            notesByCompletion[cmp.id] ? el('span', { className: 'h-note' }, svgIcon('i-journal'), 'Reflection saved') : null)
        )
      ));
    });
    $('history-more-wrap').hidden = items.length <= historyLimit;
  }

  function renderJournal() {
    var list = $('journal-list');
    var notes = state.notes.slice().sort(function (a, b) {
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return (a.createdAt || '') < (b.createdAt || '') ? 1 : -1;
    });
    $('journal-empty').hidden = notes.length > 0;
    // Keep an in-progress edit if the note still exists
    if (editingNoteId && !notes.some(function (n) { return n.id === editingNoteId; })) { editingNoteId = null; editingDraft = ''; }
    // Keep the note being edited visible even if it is beyond the current page
    if (editingNoteId) {
      var editIndex = notes.map(function (n) { return n.id; }).indexOf(editingNoteId);
      if (editIndex >= journalLimit) journalLimit = editIndex + 1;
    }
    $('journal-more-wrap').hidden = notes.length <= journalLimit;
    $('journal-sub').textContent = notes.length > journalLimit ? 'Showing ' + journalLimit + ' of ' + notes.length + ' reflections, newest first.' : '';
    var fragment = document.createDocumentFragment();
    notes.slice(0, journalLimit).forEach(function (note) {
      var ch = CHALLENGE_BY_ID[note.challengeId];
      var title = ch ? ch.title : 'Reflection';
      var header = el('div', { className: 'note-head' },
        el('div', null,
          el('p', { className: 'note-date', text: Dates.format(note.date, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) }),
          el('h2', { className: 'note-challenge', text: title })),
        editingNoteId === note.id ? null : el('div', { className: 'note-actions' },
          el('button', { type: 'button', className: 'btn btn-ghost btn-sm', 'aria-label': 'Edit reflection from ' + Dates.format(note.date, { month: 'long', day: 'numeric' }), onclick: function () { startEdit(note.id); } }, svgIcon('i-pencil', 'icon-sm'), 'Edit'),
          el('button', { type: 'button', className: 'btn btn-ghost btn-sm btn-text-danger', 'aria-label': 'Delete reflection from ' + Dates.format(note.date, { month: 'long', day: 'numeric' }), onclick: function () { deleteNote(note.id); } }, svgIcon('i-trash', 'icon-sm'), 'Delete'))
      );
      var body;
      if (editingNoteId === note.id) {
        var areaId = 'edit-' + note.id;
        var counterId = 'counter-' + note.id;
        var area = el('textarea', { id: areaId, maxlength: NOTE_MAX, 'aria-label': 'Edit your reflection', 'aria-describedby': counterId });
        area.value = editingDraft;
        var counter = el('span', { className: 'counter', id: counterId });
        updateCounter(area, counter);
        area.addEventListener('input', function () { editingDraft = area.value; updateCounter(area, counter); });
        area.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); cancelEdit(); } });
        body = el('div', { className: 'note-edit' }, area,
          el('div', { className: 'form-foot' }, el('span', { className: 'status-line', text: 'Press Esc to cancel' }), counter),
          el('div', { className: 'button-row' },
            el('button', { type: 'button', className: 'btn btn-primary btn-sm', onclick: function () { saveEdit(note.id); } }, 'Save changes'),
            el('button', { type: 'button', className: 'btn btn-secondary btn-sm', onclick: cancelEdit }, 'Cancel')));
      } else {
        body = el('div', null,
          el('p', { className: 'note-text', text: note.text }),
          note.updatedAt ? el('p', { className: 'note-edited', text: 'Edited ' + new Date(note.updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) }) : null);
      }
      fragment.appendChild(el('li', { className: 'card note-card', dataset: { noteId: note.id } }, header, body));
    });
    list.replaceChildren(fragment);
  }

  function renderSettings() {
    var wrap = $('pref-categories');
    if (!wrap.childElementCount) {
      CATEGORIES.forEach(function (cat) {
        var count = CHALLENGES.filter(function (ch) { return ch.cat === cat.id; }).length;
        var input = el('input', { type: 'checkbox', name: 'pref-category', value: cat.id });
        input.addEventListener('change', guard(onCategoryPrefChange));
        wrap.appendChild(el('label', { className: 'check-tile' }, input,
          el('span', { className: 'tile-icon cat-' + cat.id, 'aria-hidden': 'true' }, svgIcon(cat.icon)),
          el('span', null, cat.label, el('span', { className: 'visually-hidden', text: ', ' + count + ' challenges' }))));
      });
    }
    var selected = state.settings.categories;
    Array.prototype.forEach.call(wrap.querySelectorAll('input'), function (input) {
      input.checked = selected.length === 0 || selected.indexOf(input.value) !== -1;
    });
    var pool = challengePool(state);
    $('pref-note').textContent = selected.length === 0 || selected.length === CATEGORIES.length
      ? 'All six categories are on. You\u2019ll get a varied mix of ' + pool.list.length + ' challenges.'
      : selected.length + ' of 6 categories selected (' + pool.list.length + ' challenges). If today\u2019s step isn\u2019t done yet, it updates to match.';

    Array.prototype.forEach.call(document.querySelectorAll('input[name="theme"]'), function (r) { r.checked = r.value === state.settings.theme; });

    var bytes = 0;
    if (Storage.available) { var raw = Storage.get(STORAGE_KEY); bytes = raw ? raw.length : 0; }
    $('storage-meta').textContent = Storage.available
      ? 'Currently stored: ' + state.completions.length + ' ' + plural(state.completions.length, 'completion', 'completions') + ', ' + state.notes.length + ' ' + plural(state.notes.length, 'reflection', 'reflections') + ' (about ' + Math.max(1, Math.round(bytes / 1024)) + ' KB). OneStep version ' + APP_VERSION + '.'
      : 'Browser storage is unavailable, so nothing can be saved in this session. OneStep version ' + APP_VERSION + '.';
  }

  var dismissedBanners = {};
  function renderBanners() {
    var area = $('banner-area');
    area.replaceChildren();
    var banners = loadNotices.filter(function (n) { return !dismissedBanners[n.id]; });
    if (!Storage.available && !dismissedBanners.nostorage) banners.unshift({ id: 'nostorage', text: 'Your browser is blocking storage (this can happen in private browsing). OneStep works, but your progress won\u2019t be saved after you close this page.' });
    banners.forEach(function (b) {
      area.appendChild(el('div', { className: 'banner', role: 'note' }, svgIcon('i-alert'), el('p', { text: b.text }),
        el('button', { type: 'button', className: 'btn-link', 'aria-label': 'Dismiss message', onclick: function () { dismissedBanners[b.id] = true; renderBanners(); } }, 'Dismiss')));
    });
  }

  /* ==========================================================================
     11. Actions
     ========================================================================== */
  function completeToday() {
    var todayKey = Dates.today();
    var card = $('challenge-card');
    // The day may have changed since the card was drawn (page left open overnight).
    if (card.dataset.date !== todayKey) {
      checkForNewDay();
      toast('A new day has started. Here\u2019s today\u2019s step.');
      return;
    }
    var challengeId = card.dataset.challengeId;
    if (!CHALLENGE_BY_ID[challengeId]) return;
    var already = false;
    $('complete-btn').disabled = true; // prevents double clicks
    var saved = update(function (st) {
      if (completionOn(st, todayKey)) { already = true; return false; }
      st.completions.push({ id: uid('cmp'), date: todayKey, challengeId: challengeId, completedAt: new Date().toISOString() });
      st.ui.welcomed = true;
      if (st.today.date && st.today.date !== todayKey) st.today = { date: null, challengeId: null };
    });
    if (already) { toast('Today\u2019s step is already complete. See you tomorrow!'); return; }
    if (!saved) return;
    celebrate = true;
    renderToday(todayKey, computeStats(state, todayKey));
    var stats = computeStats(state, todayKey);
    var milestone = MILESTONES.indexOf(stats.current) !== -1;
    toast(milestone ? 'Milestone reached: ' + stats.current + ' days in a row!' : 'Nice work. That\u2019s one small step.', 'success');
    // The button that was clicked is now hidden, so focus would be lost.
    // Move it to the success message, unless the user has already moved on.
    var doneTitle = $('done-title');
    var active = document.activeElement;
    if (!active || active === document.body || active === $('complete-btn')) doneTitle.focus();
  }

  function swapChallenge() {
    var todayKey = Dates.today();
    if (completionOn(state, todayKey)) return;
    var info = resolveToday(state, todayKey);
    var options = info.pool.list.filter(function (ch) { return !info.challenge || ch.id !== info.challenge.id; });
    if (!options.length) { toast('There are no other challenges in your chosen categories.'); return; }
    var next = options[Math.floor(Math.random() * options.length)];
    update(function (st) {
      if (completionOn(st, todayKey)) return false;
      st.today = { date: todayKey, challengeId: next.id };
    });
    toast('Here\u2019s a different step for today.');
  }

  function chooseForToday(challengeId) {
    var todayKey = Dates.today();
    if (!CHALLENGE_BY_ID[challengeId]) return;
    var blocked = false;
    update(function (st) {
      if (completionOn(st, todayKey)) { blocked = true; return false; }
      st.today = { date: todayKey, challengeId: challengeId };
    });
    if (blocked) { toast('Today\u2019s step is already complete. You can choose again tomorrow.'); return; }
    toast('Done! \u201c' + CHALLENGE_BY_ID[challengeId].title + '\u201d is today\u2019s step.', 'success');
    navigate('today');
  }

  function saveReflection(event) {
    event.preventDefault();
    var completionId = reflectionCompletionId;
    var text = cleanText($('reflection-input').value).trim();
    if (!completionId) return;
    if (!text) { setReflectionStatus('Write a few words first. Reflections are optional.', false); return; }
    var missing = false;
    var ok = update(function (st) {
      var cmp = null;
      st.completions.forEach(function (x) { if (x.id === completionId) cmp = x; });
      if (!cmp) { missing = true; return false; }
      var existing = null;
      st.notes.forEach(function (n) { if (n.completionId === completionId) existing = n; });
      if (existing) {
        if (existing.text === text) return false;
        existing.text = text; existing.updatedAt = new Date().toISOString();
      } else {
        st.notes.push({ id: uid('note'), completionId: completionId, date: cmp.date, challengeId: cmp.challengeId, text: text, createdAt: new Date().toISOString(), updatedAt: null });
      }
    });
    if (missing) { toast('That completion no longer exists. It may have been reset in another tab.', 'error'); return; }
    reflectionDirty = false;
    renderAll();
    setReflectionStatus('Saved on this device', true);
    if (ok) toast('Reflection saved.', 'success');
  }

  function startEdit(noteId) {
    var note = state.notes.filter(function (n) { return n.id === noteId; })[0];
    if (!note) return;
    editingNoteId = noteId;
    editingDraft = note.text;
    renderJournal();
    var area = document.getElementById('edit-' + noteId);
    if (area) { area.focus(); area.setSelectionRange(area.value.length, area.value.length); }
  }
  function cancelEdit() {
    var id = editingNoteId;
    editingNoteId = null; editingDraft = '';
    renderJournal();
    focusNoteButton(id, 'Edit');
  }
  function focusNoteButton(noteId, label) {
    if (!noteId) return;
    var card = document.querySelector('[data-note-id="' + (window.CSS && CSS.escape ? CSS.escape(noteId) : noteId) + '"]');
    if (!card) return;
    var buttons = card.querySelectorAll('button');
    for (var i = 0; i < buttons.length; i++) if (buttons[i].textContent.trim() === label) { buttons[i].focus(); return; }
  }
  function saveEdit(noteId) {
    var text = cleanText(editingDraft).trim();
    if (!text) { toast('A reflection can\u2019t be empty. Use Delete to remove it.', 'error'); return; }
    var missing = false;
    update(function (st) {
      var note = null;
      st.notes.forEach(function (n) { if (n.id === noteId) note = n; });
      if (!note) { missing = true; return false; }
      if (note.text === text) return false;
      note.text = text; note.updatedAt = new Date().toISOString();
    });
    editingNoteId = null; editingDraft = '';
    renderJournal();
    reflectionDirty = false;
    renderAll();
    if (missing) toast('That reflection was deleted in another tab.', 'error');
    else { toast('Reflection updated.', 'success'); focusNoteButton(noteId, 'Edit'); }
  }
  function deleteNote(noteId) {
    confirmDialog({
      title: 'Delete this reflection?',
      text: 'This permanently removes the reflection from this browser. The completed step stays in your history.',
      confirmLabel: 'Delete reflection'
    }).then(function (ok) {
      if (!ok) return;
      update(function (st) {
        var before = st.notes.length;
        st.notes = st.notes.filter(function (n) { return n.id !== noteId; });
        if (st.notes.length === before) return false;
      });
      if (editingNoteId === noteId) { editingNoteId = null; editingDraft = ''; }
      reflectionDirty = false;
      renderAll();
      toast('Reflection deleted.');
      var first = document.querySelector('#journal-list button');
      if (first) first.focus(); else $('journal-heading').focus();
    });
  }

  function setExploreCategory(catId) {
    if (catId !== 'all' && !CATEGORY_BY_ID[catId]) catId = 'all';
    update(function (st) { if (st.ui.exploreCategory === catId) return false; st.ui.exploreCategory = catId; });
  }

  function onCategoryPrefChange() {
    var checked = Array.prototype.filter.call(document.querySelectorAll('input[name="pref-category"]'), function (i) { return i.checked; })
      .map(function (i) { return i.value; });
    if (checked.length === 0) {
      // Keep at least one category: undo the change that emptied the list.
      if (this && this.tagName === 'INPUT') this.checked = true;
      toast('Keep at least one category selected.', 'error');
      return;
    }
    var all = checked.length === CATEGORIES.length;
    update(function (st) { st.settings.categories = all ? [] : checked; });
  }

  function onThemeChange(e) {
    var value = e.target.value;
    update(function (st) { if (st.settings.theme === value) return false; st.settings.theme = value; });
  }

  var systemDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function applyTheme(setting) {
    var dark = setting === 'dark' || (setting === 'system' && systemDark && systemDark.matches);
    var theme = dark ? 'dark' : 'light';
    if (document.documentElement.getAttribute('data-theme') !== theme) document.documentElement.setAttribute('data-theme', theme);
    $('meta-theme-color').setAttribute('content', dark ? '#0f1412' : '#f6f7f2');
  }

  function exportBackup() {
    var data = JSON.stringify({ type: 'onestep-backup', exportedAt: new Date().toISOString(), data: state }, null, 2);
    var blob = new Blob([data], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = el('a', { href: url, download: 'onestep-backup-' + Dates.today() + '.json' });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    toast('Backup file downloaded.', 'success');
  }

  function importBackup(file) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast('That file is too large to be a OneStep backup.', 'error'); return; }
    var reader = new FileReader();
    reader.onerror = function () { toast('The file couldn\u2019t be read.', 'error'); };
    reader.onload = guard(function () {
      var parsed;
      try { parsed = JSON.parse(String(reader.result)); } catch (e) { toast('That file isn\u2019t a valid OneStep backup.', 'error'); return; }
      var payload = isObject(parsed) && parsed.type === 'onestep-backup' ? parsed.data : parsed;
      if (!isObject(payload) || !Array.isArray(payload.completions)) { toast('That file isn\u2019t a valid OneStep backup.', 'error'); return; }
      var result = validateState(payload);
      confirmDialog({
        title: 'Replace your current progress?',
        text: 'The backup contains ' + result.state.completions.length + ' completed ' + plural(result.state.completions.length, 'step', 'steps') + ' and ' + result.state.notes.length + ' ' + plural(result.state.notes.length, 'reflection', 'reflections') + '. Importing it replaces everything currently stored in this browser.',
        confirmLabel: 'Import backup'
      }).then(function (ok) {
        if (!ok) return;
        update(function (st) {
          var next = result.state;
          Object.keys(st).forEach(function (k) { delete st[k]; });
          Object.keys(next).forEach(function (k) { st[k] = next[k]; });
        });
        calendarMonth = null; historyLimit = HISTORY_PAGE;
        toast('Backup imported.' + (result.issues.length ? ' Some damaged entries were skipped.' : ''), 'success');
      });
    });
    reader.readAsText(file);
  }

  function resetProgress() {
    confirmDialog({
      title: 'Reset all local progress?',
      text: 'This permanently deletes your completed steps, streaks, reflections and settings from this browser. It can\u2019t be undone.',
      confirmLabel: 'Yes, reset everything'
    }).then(function (ok) {
      if (!ok) return;
      Storage.keys().forEach(function (k) { if (k.indexOf('onestep') === 0) Storage.remove(k); });
      memoryState = null;
      var fresh = defaultState();
      if (Storage.available) Storage.set(STORAGE_KEY, JSON.stringify(fresh));
      else memoryState = deepCopy(fresh);
      state = fresh;
      loadNotices = [];
      reflectionDirty = false; editingNoteId = null; editingDraft = '';
      calendarMonth = null; historyLimit = HISTORY_PAGE; journalLimit = JOURNAL_PAGE;
      renderAll();
      toast('Your local progress has been reset.');
    });
  }

  /* ==========================================================================
     12. Dialog and toast
     ========================================================================== */
  function confirmDialog(opts) {
    var dialog = $('confirm-dialog');
    if (!dialog || typeof dialog.showModal !== 'function') {
      return Promise.resolve(window.confirm(opts.title + '\n\n' + opts.text));
    }
    return new Promise(function (resolve) {
      $('confirm-title').textContent = opts.title;
      $('confirm-text').textContent = opts.text;
      $('confirm-ok').textContent = opts.confirmLabel || 'Confirm';
      var opener = document.activeElement;
      dialog.returnValue = 'cancel';
      var onClose = function () {
        dialog.removeEventListener('close', onClose);
        resolve(dialog.returnValue === 'confirm');
        // Browsers already return focus to the opener when a modal dialog closes.
        // The 'close' event arrives later, so only restore focus if it was lost
        // (for example to <body>); never pull it back from where the user moved it.
        var active = document.activeElement;
        var focusLost = !active || active === document.body || dialog.contains(active);
        if (focusLost && opener && document.contains(opener) && typeof opener.focus === 'function') opener.focus();
      };
      dialog.addEventListener('close', onClose);
      dialog.showModal();
      $('confirm-cancel').focus(); // safest default for destructive actions
    });
  }

  var toastTimer = null;
  function toast(message, kind) {
    var region = $('toast-region');
    if (!region) return;
    region.replaceChildren();
    var node = el('div', { className: 'toast' + (kind === 'error' ? ' is-error' : '') },
      svgIcon(kind === 'error' ? 'i-alert' : (kind === 'success' ? 'i-check' : 'i-info')), message);
    region.appendChild(node);
    requestAnimationFrame(function () { requestAnimationFrame(function () { node.classList.add('is-visible'); }); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      node.classList.remove('is-visible');
      setTimeout(function () { if (node.parentNode) node.remove(); }, 300);
    }, 3200);
  }

  /* ==========================================================================
     13. Navigation
     ========================================================================== */
  function viewFromHash() {
    var name = (location.hash || '').replace(/^#\/?/, '');
    return VIEWS.indexOf(name) !== -1 ? name : 'today';
  }
  function showView(name, moveFocus) {
    currentView = name;
    if (staleViews[name]) renderView(name);
    VIEWS.forEach(function (v) { $('view-' + v).hidden = v !== name; });
    Array.prototype.forEach.call(document.querySelectorAll('.nav-link'), function (a) {
      if (a.dataset.view === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = (name === 'today' ? 'OneStep \u2014 One small step. A better you.' : 'OneStep \u2014 ' + name.charAt(0).toUpperCase() + name.slice(1));
    if (moveFocus) {
      window.scrollTo(0, 0);
      var heading = $(name + '-heading');
      if (heading) heading.focus({ preventScroll: true });
    }
  }
  function navigate(name) {
    if (location.hash !== '#' + name) location.hash = name; else showView(name, true);
  }

  /* ==========================================================================
     14. Day changes, other tabs and system theme
     ========================================================================== */
  var midnightTimer = null;
  function scheduleMidnightCheck() {
    clearTimeout(midnightTimer);
    midnightTimer = setTimeout(function () { checkForNewDay(); scheduleMidnightCheck(); }, Math.min(Dates.msUntilNextMidnight(), 3600000));
  }
  function checkForNewDay() {
    var key = Dates.today();
    if (key === currentDay) return false;
    // Save an unsaved reflection to the completion it was written for.
    if (reflectionDirty && reflectionCompletionId) {
      var text = cleanText($('reflection-input').value).trim();
      if (text) {
        var id = reflectionCompletionId;
        update(function (st) {
          var cmp = null; st.completions.forEach(function (x) { if (x.id === id) cmp = x; });
          if (!cmp) return false;
          var existing = null; st.notes.forEach(function (n) { if (n.completionId === id) existing = n; });
          if (existing) { existing.text = text; existing.updatedAt = new Date().toISOString(); }
          else st.notes.push({ id: uid('note'), completionId: id, date: cmp.date, challengeId: cmp.challengeId, text: text, createdAt: new Date().toISOString(), updatedAt: null });
        });
      }
      reflectionDirty = false;
    }
    currentDay = key;
    calendarMonth = null;
    state = loadState();
    renderAll();
    if (currentView === 'today') toast('A new day has started. Here\u2019s your next small step.');
    return true;
  }

  /* A light check every 30 seconds, only while the page is visible, so a
     background tab never does unnecessary work. */
  var dayCheckTimer = null;
  function startDayChecks() { if (!dayCheckTimer) dayCheckTimer = setInterval(guard(checkForNewDay), 30000); }
  function stopDayChecks() { clearInterval(dayCheckTimer); dayCheckTimer = null; }

  /* True when the person has typed something that isn't saved yet. */
  function hasUnsavedText() {
    if (reflectionDirty && reflectionCompletionId) {
      var typed = cleanText($('reflection-input').value).trim();
      var note = noteForCompletion(state, reflectionCompletionId);
      if (typed !== (note ? note.text : '')) return true;
    }
    if (editingNoteId) {
      var editing = state.notes.filter(function (n) { return n.id === editingNoteId; })[0];
      if (editing && cleanText(editingDraft).trim() !== editing.text) return true;
    }
    return false;
  }

  function onStorageEvent(e) {
    if (e.storageArea && e.storageArea !== window.localStorage) return;
    if (e.key !== null && e.key !== STORAGE_KEY) return;
    state = loadState();
    renderAll();
  }

  /* ==========================================================================
     15. Error handling
     ========================================================================== */
  function guard(fn) {
    return function () {
      try { return fn.apply(this, arguments); }
      catch (err) {
        if (window.console) console.error('[OneStep]', err);
        toast('Something went wrong. Your saved progress is safe, so please try again.', 'error');
      }
    };
  }
  function showFatal(err) {
    if (window.console) console.error('[OneStep] Failed to start', err);
    $('app-loading').hidden = true;
    VIEWS.forEach(function (v) { var node = $('view-' + v); if (node) node.hidden = true; });
    $('app-fatal').hidden = false;
    $('fatal-detail').textContent = 'Technical detail: ' + (err && err.message ? err.message : String(err));
  }

  /* ==========================================================================
     16. Start-up
     ========================================================================== */
  function bindEvents() {
    $('complete-btn').addEventListener('click', guard(completeToday));
    $('swap-btn').addEventListener('click', guard(swapChallenge));
    $('welcome-dismiss').addEventListener('click', guard(function () {
      update(function (st) { st.ui.welcomed = true; });
      $('challenge-title').setAttribute('tabindex', '-1');
      $('challenge-title').focus();
    }));
    var input = $('reflection-input');
    input.addEventListener('input', function () {
      reflectionDirty = true;
      updateCounter(input, $('reflection-counter'));
      setReflectionStatus('Not saved yet', false);
    });
    $('reflection-form').addEventListener('submit', guard(saveReflection));
    $('history-more').addEventListener('click', guard(function () { historyLimit += HISTORY_PAGE; renderHistory(); }));
    $('journal-more').addEventListener('click', guard(function () {
      var firstNew = journalLimit;
      journalLimit += JOURNAL_PAGE;
      renderJournal();
      var next = document.querySelectorAll('#journal-list .note-card')[firstNew];
      var target = next && next.querySelector('button');
      if (target) target.focus(); // keyboard users continue where the new notes start
    }));
    /* If a month button becomes disabled while focused (first or current
       month reached), move focus to the other button so it isn't lost. */
    function keepCalendarFocus(pressed, other) {
      if ($(pressed).disabled && document.activeElement !== $(other)) $(other).focus();
    }
    $('month-prev').addEventListener('click', guard(function () {
      calendarMonth = calendarMonth.m === 1 ? { y: calendarMonth.y - 1, m: 12 } : { y: calendarMonth.y, m: calendarMonth.m - 1 };
      renderCalendar(Dates.today(), computeStats(state, Dates.today()));
      keepCalendarFocus('month-prev', 'month-next');
    }));
    $('month-next').addEventListener('click', guard(function () {
      calendarMonth = calendarMonth.m === 12 ? { y: calendarMonth.y + 1, m: 1 } : { y: calendarMonth.y, m: calendarMonth.m + 1 };
      renderCalendar(Dates.today(), computeStats(state, Dates.today()));
      keepCalendarFocus('month-next', 'month-prev');
    }));
    Array.prototype.forEach.call(document.querySelectorAll('input[name="theme"]'), function (r) { r.addEventListener('change', guard(onThemeChange)); });
    $('export-btn').addEventListener('click', guard(exportBackup));
    $('import-btn').addEventListener('click', function () { $('import-file').click(); });
    $('import-file').addEventListener('change', guard(function (e) { importBackup(e.target.files && e.target.files[0]); e.target.value = ''; }));
    $('reset-btn').addEventListener('click', guard(resetProgress));

    window.addEventListener('hashchange', guard(function () {
      var name = (location.hash || '').replace(/^#\/?/, '');
      if (name === '' || VIEWS.indexOf(name) !== -1) showView(viewFromHash(), true);
    }));
    document.querySelector('.skip-link').addEventListener('click', function (e) {
      e.preventDefault();
      var main = $('main');
      main.focus();
      main.scrollIntoView();
    });
    window.addEventListener('storage', guard(onStorageEvent));
    document.addEventListener('visibilitychange', guard(function () {
      if (document.hidden) { stopDayChecks(); return; }
      checkForNewDay();
      startDayChecks();
    }));
    window.addEventListener('focus', guard(checkForNewDay));
    window.addEventListener('beforeunload', function (e) {
      if (!hasUnsavedText()) return;
      e.preventDefault();
      e.returnValue = ''; // shows the browser's own "leave site?" prompt
    });
    if (!document.hidden) startDayChecks();
    scheduleMidnightCheck();
    if (systemDark) {
      var onSystemTheme = guard(function () { applyTheme(state.settings.theme); });
      if (systemDark.addEventListener) systemDark.addEventListener('change', onSystemTheme);
      else if (systemDark.addListener) systemDark.addListener(onSystemTheme);
    }
  }

  function start() {
    state = loadState();
    currentDay = Dates.today();
    bindEvents();
    renderAll();
    $('app-loading').hidden = true;
    showView(viewFromHash(), false);
  }

  $('fatal-reload').addEventListener('click', function () { location.reload(); });
  $('fatal-reset').addEventListener('click', function () {
    Storage.keys().forEach(function (k) { if (k.indexOf('onestep') === 0) Storage.remove(k); });
    location.reload();
  });

  try { start(); } catch (err) { showFatal(err); }
})();
</script>
</body>
</html>
