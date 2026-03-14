import { useState, useEffect, useRef } from "react";

// ── FONTS ─────────────────────────────────────────────────────────────────────
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&family=Nunito:wght@300;400;500;600;700&family=Dancing+Script:wght@600;700&display=swap');`;

// ── PALETTE ───────────────────────────────────────────────────────────────────
// Verde suave + blanco + crema — natural, orgánico, moderno
const css = `
${FONTS}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --green-deep:   #2d6a4f;
  --green-mid:    #52b788;
  --green-light:  #95d5b2;
  --green-pale:   #d8f3dc;
  --cream:        #faf7f0;
  --cream-dark:   #f0ebe0;
  --white:        #ffffff;
  --text-dark:    #1a2e1f;
  --text-mid:     #3d5a47;
  --text-light:   #6b8f71;
  --text-muted:   #a0b4a5;
  --gold:         #c9a84c;
  --gold-light:   #e8d5a3;
  --err:          #e63946;
  --ok:           #52b788;
  --shadow-sm:    0 2px 8px rgba(45,106,79,.08);
  --shadow-md:    0 8px 32px rgba(45,106,79,.12);
  --shadow-lg:    0 20px 60px rgba(45,106,79,.18);
  --radius-sm:    8px;
  --radius-md:    16px;
  --radius-lg:    24px;
  --radius-xl:    40px;
  --transition:   all .3s cubic-bezier(.4,0,.2,1);
}

html { scroll-behavior: smooth; }

body {
  font-family: 'Nunito', sans-serif;
  background: var(--cream);
  color: var(--text-dark);
  overflow-x: hidden;
}

h1,h2,h3,h4,h5 {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  line-height: 1.2;
}

/* ── SCROLLBAR ── */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--cream); }
::-webkit-scrollbar-thumb { background: var(--green-light); border-radius: 3px; }

/* ── UTILITIES ── */
.container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
.gold-line { width: 48px; height: 3px; background: var(--gold); border-radius: 2px; margin: .6rem 0 1.2rem; }
.section { padding: 6rem 0; }
.section-alt { background: var(--white); }
.fade-in { opacity: 0; transform: translateY(28px); transition: opacity .7s ease, transform .7s ease; }
.fade-in.visible { opacity: 1; transform: translateY(0); }

/* ── NAV ── */
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
  padding: 1.2rem 0;
  transition: var(--transition);
}
.nav.scrolled {
  background: rgba(255,255,255,.96);
  backdrop-filter: blur(12px);
  box-shadow: var(--shadow-sm);
  padding: .8rem 0;
}
.nav-inner {
  max-width: 1200px; margin: 0 auto; padding: 0 2rem;
  display: flex; align-items: center; justify-content: space-between; gap: 1rem;
}
.nav-logo {
  display: flex; align-items: center; gap: .5rem;
  text-decoration: none;
}
.nav-logo-leaf { font-size: 1.5rem; }
.nav-logo-text { display: flex; flex-direction: column; line-height: 1.1; }
.nav-logo-name {
  font-family: 'Montserrat', sans-serif;
  font-weight: 800; font-size: .95rem;
  color: var(--green-deep);
  transition: var(--transition);
}
.nav.scrolled .nav-logo-name { color: var(--green-deep); }
.nav:not(.scrolled) .nav-logo-name { color: var(--white); }
.nav-logo-sub {
  font-size: .65rem; font-weight: 500; letter-spacing: .08em;
  color: var(--green-light);
  text-transform: uppercase;
}
.nav:not(.scrolled) .nav-logo-sub { color: rgba(255,255,255,.7); }

.nav-links { display: flex; align-items: center; gap: .25rem; }
.nav-link {
  background: none; border: none; cursor: pointer;
  font-family: 'Nunito', sans-serif; font-weight: 600; font-size: .88rem;
  padding: .5rem .9rem; border-radius: 20px;
  transition: var(--transition);
  color: var(--white);
}
.nav.scrolled .nav-link { color: var(--text-mid); }
.nav-link:hover { background: rgba(255,255,255,.15); }
.nav.scrolled .nav-link:hover { background: var(--green-pale); color: var(--green-deep); }

.nav-actions { display: flex; align-items: center; gap: .6rem; }

.nav-wa {
  display: flex; align-items: center; gap: .4rem;
  background: #25d366; color: #fff; border: none;
  padding: .5rem 1rem; border-radius: 20px;
  font-family: 'Nunito', sans-serif; font-weight: 700; font-size: .82rem;
  cursor: pointer; transition: var(--transition);
  white-space: nowrap;
}
.nav-wa:hover { background: #1ebe5d; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(37,211,102,.3); }

.nav-cart {
  position: relative;
  background: none; border: none; cursor: pointer;
  width: 40px; height: 40px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.2rem; transition: var(--transition);
  color: var(--white);
}
.nav.scrolled .nav-cart { color: var(--text-dark); }
.nav-cart:hover { background: rgba(255,255,255,.15); transform: scale(1.1); }
.nav.scrolled .nav-cart:hover { background: var(--green-pale); }

.nav-cart-badge {
  position: absolute; top: 2px; right: 2px;
  background: var(--gold); color: var(--text-dark);
  width: 17px; height: 17px; border-radius: 50%;
  font-size: .62rem; font-weight: 800;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Montserrat', sans-serif;
}

.nav-admin {
  background: none; border: 1.5px solid rgba(255,255,255,.3);
  color: rgba(255,255,255,.7); padding: .38rem .75rem; border-radius: 8px;
  font-size: .72rem; font-weight: 600; cursor: pointer; transition: var(--transition);
  font-family: 'Nunito', sans-serif;
}
.nav.scrolled .nav-admin { border-color: var(--cream-dark); color: var(--text-muted); }
.nav-admin:hover { opacity: .8; }

/* ── HERO ── */
.hero {
  position: relative; min-height: 100vh;
  display: flex; align-items: center;
  overflow: hidden;
}
.hero-bg {
  position: absolute; inset: 0;
  background: linear-gradient(135deg, #1a3d2b 0%, #2d6a4f 45%, #3d8b68 100%);
}
.hero-bg-img {
  position: absolute; inset: 0;
  background-size: cover; background-position: center;
  opacity: .35;
  transition: transform .1s linear;
}
/* overlay texture */
.hero-bg::after {
  content: '';
  position: absolute; inset: 0;
  background: radial-gradient(ellipse at 70% 50%, rgba(82,183,136,.15) 0%, transparent 70%),
              radial-gradient(ellipse at 20% 80%, rgba(201,168,76,.1) 0%, transparent 50%);
}
/* floating circles deco */
.hero-deco {
  position: absolute; border-radius: 50%;
  background: rgba(255,255,255,.04);
  border: 1px solid rgba(255,255,255,.06);
}
.hero-deco-1 { width: 500px; height: 500px; top: -100px; right: -100px; }
.hero-deco-2 { width: 300px; height: 300px; bottom: 50px; left: -80px; }
.hero-deco-3 { width: 180px; height: 180px; top: 40%; right: 15%; }

.hero-inner {
  position: relative; z-index: 2;
  max-width: 1200px; margin: 0 auto; padding: 8rem 2rem 5rem;
  display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center;
}
@media (max-width: 768px) {
  .hero-inner { grid-template-columns: 1fr; gap: 2.5rem; padding: 6rem 1.5rem 4rem; }
  .hero-right { display: none; }
}

.hero-left { color: #fff; }
.hero-eyebrow {
  display: inline-flex; align-items: center; gap: .5rem;
  background: rgba(255,255,255,.1);
  border: 1px solid rgba(255,255,255,.2);
  padding: .4rem 1rem; border-radius: 20px;
  font-size: .78rem; font-weight: 600; letter-spacing: .06em;
  text-transform: uppercase; color: var(--green-light);
  margin-bottom: 1.5rem;
}
.hero-title {
  font-size: clamp(2.4rem, 5vw, 3.8rem);
  font-weight: 900; line-height: 1.1;
  color: #fff; margin-bottom: .6rem;
}
.hero-title span {
  color: var(--green-light);
  display: block;
}
.hero-script {
  font-family: 'Dancing Script', cursive;
  font-size: clamp(1.8rem, 3.5vw, 2.8rem);
  color: var(--gold-light);
  display: block; margin-bottom: 1.5rem;
  line-height: 1.3;
}
.hero-sub {
  font-size: 1.05rem; line-height: 1.75;
  color: rgba(255,255,255,.78);
  max-width: 480px; margin-bottom: 2.5rem;
  font-weight: 400;
}
.hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; margin-bottom: 3rem; }

.btn-primary {
  background: var(--gold);
  color: var(--text-dark);
  border: none; padding: .9rem 2rem; border-radius: var(--radius-xl);
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: .9rem;
  cursor: pointer; transition: var(--transition); letter-spacing: .02em;
  display: inline-flex; align-items: center; gap: .5rem;
}
.btn-primary:hover { background: var(--gold-light); transform: translateY(-3px); box-shadow: 0 12px 32px rgba(201,168,76,.4); }

.btn-outline-white {
  background: transparent;
  color: #fff; border: 2px solid rgba(255,255,255,.5);
  padding: .9rem 2rem; border-radius: var(--radius-xl);
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: .9rem;
  cursor: pointer; transition: var(--transition); letter-spacing: .02em;
  display: inline-flex; align-items: center; gap: .5rem;
}
.btn-outline-white:hover { background: rgba(255,255,255,.1); border-color: rgba(255,255,255,.8); transform: translateY(-3px); }

.hero-trust { display: flex; gap: 1.5rem; flex-wrap: wrap; }
.trust-item {
  display: flex; align-items: center; gap: .5rem;
  color: rgba(255,255,255,.75); font-size: .82rem; font-weight: 600;
}
.trust-icon {
  width: 32px; height: 32px; border-radius: 50%;
  background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.2);
  display: flex; align-items: center; justify-content: center; font-size: .9rem;
}

.hero-right {
  display: flex; align-items: center; justify-content: center;
  position: relative;
}
.hero-img-wrap {
  position: relative; width: 100%; max-width: 460px;
}
.hero-img-circle {
  width: 400px; height: 400px; border-radius: 50%;
  background: rgba(255,255,255,.08);
  border: 2px solid rgba(255,255,255,.15);
  display: flex; align-items: center; justify-content: center;
  position: relative; overflow: hidden;
}
.hero-img-circle img {
  width: 100%; height: 100%; object-fit: cover; border-radius: 50%;
}
.hero-img-placeholder {
  font-size: 8rem; opacity: .4;
}
.hero-float-card {
  position: absolute;
  background: rgba(255,255,255,.95);
  backdrop-filter: blur(12px);
  border-radius: var(--radius-md);
  padding: .9rem 1.2rem;
  box-shadow: var(--shadow-lg);
  display: flex; align-items: center; gap: .75rem;
}
.hero-float-card-1 { bottom: 30px; left: -20px; }
.hero-float-card-2 { top: 40px; right: -10px; }
.hero-float-icon { font-size: 1.5rem; }
.hero-float-text p:first-child { font-family: 'Montserrat', sans-serif; font-size: .78rem; font-weight: 700; color: var(--text-dark); }
.hero-float-text p:last-child { font-size: .7rem; color: var(--text-light); }

/* hero scroll indicator */
.hero-scroll {
  position: absolute; bottom: 2rem; left: 50%; transform: translateX(-50%);
  z-index: 2; display: flex; flex-direction: column; align-items: center; gap: .4rem;
  color: rgba(255,255,255,.5); font-size: .72rem; letter-spacing: .1em; text-transform: uppercase;
}
.hero-scroll-line {
  width: 1px; height: 40px;
  background: linear-gradient(to bottom, rgba(255,255,255,.5), transparent);
  animation: scrollPulse 2s ease infinite;
}
@keyframes scrollPulse { 0%,100%{opacity:.5;transform:scaleY(1)} 50%{opacity:1;transform:scaleY(1.2)} }

/* ── PRODUCTS HOME SECTION ── */
.products-home { padding: 6rem 0; background: var(--cream); }
.products-home-header { text-align: center; margin-bottom: 3.5rem; }
.section-eyebrow {
  display: inline-block;
  font-size: .72rem; font-weight: 700; letter-spacing: .12em;
  text-transform: uppercase; color: var(--green-mid);
  margin-bottom: .75rem;
}
.section-title {
  font-size: clamp(1.8rem, 3.5vw, 2.6rem);
  font-weight: 800; color: var(--text-dark);
  margin-bottom: .5rem;
}
.section-sub {
  font-size: 1rem; color: var(--text-light); max-width: 500px; margin: 0 auto;
  line-height: 1.7;
}

/* ── SEARCH + CATEGORY FILTER ── */
.products-search-bar {
  position: relative; max-width: 520px; margin: 0 auto 1.5rem;
}
.search-input-wrap {
  display: flex; align-items: center;
  background: var(--white); border: 2px solid var(--cream-dark);
  border-radius: var(--radius-xl); padding: .7rem 1.2rem; gap: .6rem;
  transition: var(--transition); box-shadow: var(--shadow-sm);
}
.search-input-wrap:focus-within { border-color: var(--green-mid); box-shadow: 0 0 0 4px rgba(82,183,136,.12); }
.search-icon { font-size: 1rem; color: var(--text-muted); flex-shrink: 0; }
.search-input {
  flex: 1; border: none; outline: none; background: transparent;
  font-family: 'Nunito', sans-serif; font-size: .95rem; color: var(--text-dark);
}
.search-input::placeholder { color: var(--text-muted); }
.search-clear {
  background: var(--cream-dark); border: none; border-radius: 50%;
  width: 22px; height: 22px; cursor: pointer; font-size: .8rem;
  display: flex; align-items: center; justify-content: center;
  color: var(--text-mid); transition: var(--transition); flex-shrink: 0;
}
.search-clear:hover { background: var(--green-pale); color: var(--green-deep); }

/* Suggestions dropdown */
.search-suggestions {
  position: absolute; top: calc(100% + .5rem); left: 0; right: 0;
  background: var(--white); border: 1.5px solid var(--green-pale);
  border-radius: var(--radius-md); box-shadow: var(--shadow-md);
  z-index: 200; overflow: hidden;
  animation: suggFadeIn .15s ease;
}
@keyframes suggFadeIn { from{opacity:0;transform:translateY(-6px)} to{opacity:1;transform:translateY(0)} }
.sugg-group-label {
  font-size: .65rem; font-weight: 800; letter-spacing: .1em; text-transform: uppercase;
  color: var(--text-muted); padding: .6rem 1rem .3rem; background: var(--cream);
}
.sugg-item {
  display: flex; align-items: center; gap: .75rem;
  padding: .6rem 1rem; cursor: pointer; transition: var(--transition);
  border-bottom: 1px solid var(--cream);
}
.sugg-item:last-child { border-bottom: none; }
.sugg-item:hover { background: var(--green-pale); }
.sugg-item-icon { font-size: .9rem; opacity: .7; }
.sugg-item-name { font-size: .88rem; font-weight: 600; color: var(--text-dark); }
.sugg-item-sub { font-size: .72rem; color: var(--text-muted); margin-left: auto; }
.sugg-item-tag {
  font-size: .68rem; font-weight: 700; padding: .15rem .5rem; border-radius: 10px;
  background: var(--green-pale); color: var(--green-deep); margin-left: auto;
  text-transform: uppercase; letter-spacing: .05em;
}

/* Category pills */
.category-pills {
  display: flex; gap: .5rem; flex-wrap: wrap; justify-content: center;
  margin-bottom: 2.5rem;
}
.cat-pill {
  padding: .48rem 1.1rem; border-radius: var(--radius-xl);
  border: 2px solid var(--cream-dark); background: var(--white);
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: .78rem;
  color: var(--text-mid); cursor: pointer; transition: var(--transition);
  display: flex; align-items: center; gap: .35rem; white-space: nowrap;
}
.cat-pill:hover { border-color: var(--green-light); color: var(--green-deep); background: var(--green-pale); }
.cat-pill.active { background: var(--green-deep); border-color: var(--green-deep); color: #fff; box-shadow: 0 4px 12px rgba(45,106,79,.2); }
.cat-pill-count {
  background: rgba(255,255,255,.25); color: inherit;
  font-size: .65rem; font-weight: 800; padding: .1rem .4rem; border-radius: 10px;
}
.cat-pill.active .cat-pill-count { background: rgba(255,255,255,.2); }
.cat-pill:not(.active) .cat-pill-count { background: var(--green-pale); color: var(--green-deep); }

/* no results */
.no-results {
  text-align: center; padding: 3rem 1rem; grid-column: 1/-1;
}
.no-results-icon { font-size: 2.5rem; margin-bottom: .75rem; }
.no-results p { color: var(--text-muted); font-size: .95rem; }
.no-results strong { color: var(--green-deep); }

/* Featured + grid layout */
.products-featured-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto auto;
  gap: 1.5rem;
}
@media (max-width: 900px) { .products-featured-layout { grid-template-columns: 1fr; } }

/* FEATURED CARD — large */
.product-card-featured {
  grid-row: 1 / 3;
  background: var(--white);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  transition: var(--transition);
  cursor: pointer;
  position: relative;
  display: flex; flex-direction: column;
}
.product-card-featured:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); }

.featured-img-wrap {
  position: relative; overflow: hidden;
  height: 320px;
}
.featured-img-wrap img {
  width: 100%; height: 100%; object-fit: cover;
  transition: transform .6s ease;
}
.product-card-featured:hover .featured-img-wrap img { transform: scale(1.05); }

.featured-badge {
  position: absolute; top: 1rem; left: 1rem;
  background: var(--gold); color: var(--text-dark);
  font-family: 'Montserrat', sans-serif;
  font-size: .7rem; font-weight: 700; letter-spacing: .04em;
  padding: .28rem .7rem; border-radius: 20px;
  text-transform: uppercase;
}
.featured-label {
  position: absolute; top: 1rem; right: 1rem;
  background: var(--green-deep); color: #fff;
  font-size: .68rem; font-weight: 700; letter-spacing: .06em;
  padding: .25rem .65rem; border-radius: 20px; text-transform: uppercase;
}

.featured-body { padding: 1.75rem; flex: 1; display: flex; flex-direction: column; }
.featured-cat {
  font-size: .72rem; font-weight: 700; letter-spacing: .1em;
  text-transform: uppercase; color: var(--green-mid); margin-bottom: .4rem;
}
.featured-name {
  font-size: 1.6rem; font-weight: 800; color: var(--text-dark);
  margin-bottom: .6rem; line-height: 1.2;
}
.featured-desc {
  font-size: .9rem; color: var(--text-light); line-height: 1.7;
  margin-bottom: 1.25rem; flex: 1;
}
.featured-price-row {
  display: flex; align-items: baseline; gap: .75rem; margin-bottom: 1.25rem;
}
.price-new { font-family: 'Montserrat', sans-serif; font-size: 1.6rem; font-weight: 800; color: var(--green-deep); }
.price-old { font-size: .95rem; color: var(--text-muted); text-decoration: line-through; }
.price-off {
  background: rgba(82,183,136,.12); color: var(--green-deep);
  font-size: .72rem; font-weight: 700; padding: .2rem .55rem; border-radius: 12px;
  border: 1px solid rgba(82,183,136,.25);
}

.featured-actions { display: flex; gap: .75rem; }
.btn-cart {
  flex: 1; background: var(--green-deep); color: #fff;
  border: none; padding: .8rem 1.25rem; border-radius: var(--radius-xl);
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: .85rem;
  cursor: pointer; transition: var(--transition); letter-spacing: .02em;
  display: flex; align-items: center; justify-content: center; gap: .4rem;
}
.btn-cart:hover { background: var(--green-mid); transform: translateY(-2px); box-shadow: 0 8px 20px rgba(45,106,79,.25); }
.btn-cart.added { background: var(--ok); }

.btn-detail {
  background: transparent; color: var(--green-deep);
  border: 2px solid var(--green-pale); padding: .8rem 1.1rem; border-radius: var(--radius-xl);
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: .85rem;
  cursor: pointer; transition: var(--transition);
  white-space: nowrap;
}
.btn-detail:hover { background: var(--green-pale); border-color: var(--green-light); }

/* SMALL CARD */
.product-card-small {
  background: var(--white);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: var(--transition);
  cursor: pointer;
  display: flex; gap: 0;
  position: relative;
}
.product-card-small:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }

.small-img-wrap {
  width: 130px; flex-shrink: 0; overflow: hidden; position: relative;
}
.small-img-wrap img {
  width: 100%; height: 100%; object-fit: cover;
  transition: transform .5s ease;
}
.product-card-small:hover .small-img-wrap img { transform: scale(1.07); }

.small-badge {
  position: absolute; top: .5rem; left: .5rem;
  background: var(--gold); color: var(--text-dark);
  font-size: .62rem; font-weight: 700; padding: .18rem .5rem; border-radius: 10px;
  text-transform: uppercase; letter-spacing: .04em;
}

.small-body {
  padding: 1rem 1.1rem; flex: 1; display: flex; flex-direction: column; justify-content: center;
}
.small-cat {
  font-size: .65rem; font-weight: 700; letter-spacing: .1em;
  text-transform: uppercase; color: var(--green-mid); margin-bottom: .25rem;
}
.small-name {
  font-size: 1rem; font-weight: 700; color: var(--text-dark);
  margin-bottom: .3rem; line-height: 1.3;
}
.small-desc {
  font-size: .78rem; color: var(--text-light); line-height: 1.5;
  margin-bottom: .6rem;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.small-price-row { display: flex; align-items: baseline; gap: .5rem; margin-bottom: .75rem; }
.small-price { font-family: 'Montserrat', sans-serif; font-size: 1.1rem; font-weight: 800; color: var(--green-deep); }
.small-price-old { font-size: .78rem; color: var(--text-muted); text-decoration: line-through; }

.small-actions { display: flex; gap: .5rem; }
.btn-cart-sm {
  flex: 1; background: var(--green-deep); color: #fff;
  border: none; padding: .55rem .75rem; border-radius: var(--radius-xl);
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: .75rem;
  cursor: pointer; transition: var(--transition);
  display: flex; align-items: center; justify-content: center; gap: .3rem;
}
.btn-cart-sm:hover { background: var(--green-mid); }
.btn-cart-sm.added { background: var(--ok); }
.btn-detail-sm {
  background: transparent; color: var(--green-deep);
  border: 1.5px solid var(--green-pale); padding: .55rem .75rem; border-radius: var(--radius-xl);
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: .75rem;
  cursor: pointer; transition: var(--transition); white-space: nowrap;
}
.btn-detail-sm:hover { background: var(--green-pale); }

/* see all products button */
.products-home-footer { text-align: center; margin-top: 3rem; }
.btn-see-all {
  display: inline-flex; align-items: center; gap: .6rem;
  background: transparent; color: var(--green-deep);
  border: 2px solid var(--green-deep); padding: .9rem 2.2rem; border-radius: var(--radius-xl);
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: .9rem;
  cursor: pointer; transition: var(--transition); letter-spacing: .02em;
}
.btn-see-all:hover { background: var(--green-deep); color: #fff; transform: translateY(-3px); box-shadow: var(--shadow-md); }
.btn-see-all-arrow { transition: transform .3s ease; }
.btn-see-all:hover .btn-see-all-arrow { transform: translateX(5px); }

/* ── FLOATING CART BUTTON ── */
.float-cart {
  position: fixed; bottom: 2rem; right: 2rem; z-index: 900;
  background: var(--white); color: var(--green-deep);
  border: 2px solid var(--green-pale);
  border-radius: var(--radius-xl);
  padding: .85rem 1.4rem; cursor: pointer;
  display: flex; align-items: center; gap: .65rem;
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: .9rem;
  box-shadow: 0 8px 28px rgba(0,0,0,.18), 0 2px 8px rgba(0,0,0,.12);
  transition: var(--transition);
  animation: floatIn .4s ease;
}
.float-cart:hover { background: var(--green-pale); transform: translateY(-3px); box-shadow: 0 12px 36px rgba(0,0,0,.22); }
@keyframes floatIn { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
.float-cart-badge {
  background: var(--gold); color: #fff;
  width: 22px; height: 22px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: .7rem; font-weight: 800;
}

/* ── CART DRAWER ── */
.cart-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,.45);
  z-index: 1100; animation: fadeIn .25s ease;
}
@keyframes fadeIn { from{opacity:0} to{opacity:1} }

.cart-drawer {
  position: fixed; top: 0; right: 0; bottom: 0;
  width: min(420px, 100vw);
  background: var(--white); z-index: 1200;
  display: flex; flex-direction: column;
  box-shadow: -8px 0 40px rgba(0,0,0,.15);
  animation: slideIn .3s cubic-bezier(.4,0,.2,1);
}
@keyframes slideIn { from{transform:translateX(100%)} to{transform:translateX(0)} }

.cart-header {
  padding: 1.5rem; border-bottom: 1px solid var(--cream-dark);
  display: flex; align-items: center; justify-content: space-between;
}
.cart-title { font-size: 1.2rem; font-weight: 800; color: var(--text-dark); }
.cart-close {
  background: var(--cream); border: none; width: 36px; height: 36px;
  border-radius: 50%; cursor: pointer; font-size: 1rem;
  display: flex; align-items: center; justify-content: center;
  transition: var(--transition); color: var(--text-mid);
}
.cart-close:hover { background: var(--green-pale); }

.cart-items { flex: 1; overflow-y: auto; padding: 1rem; display: flex; flex-direction: column; gap: .75rem; }

.cart-item {
  display: flex; gap: .9rem; align-items: center;
  background: var(--cream); border-radius: var(--radius-md); padding: .75rem;
}
.cart-item-img { width: 64px; height: 64px; border-radius: var(--radius-sm); object-fit: cover; flex-shrink: 0; }
.cart-item-info { flex: 1; min-width: 0; }
.cart-item-name { font-weight: 700; font-size: .88rem; color: var(--text-dark); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cart-item-price { font-family: 'Montserrat', sans-serif; font-size: .85rem; font-weight: 700; color: var(--green-deep); margin-top: .15rem; }
.cart-item-actions { display: flex; align-items: center; gap: .4rem; margin-top: .4rem; }
.qty-btn {
  width: 26px; height: 26px; border-radius: 50%; border: 1.5px solid var(--green-pale);
  background: var(--white); cursor: pointer; font-size: .9rem; font-weight: 700;
  color: var(--green-deep); display: flex; align-items: center; justify-content: center;
  transition: var(--transition);
}
.qty-btn:hover { background: var(--green-pale); border-color: var(--green-light); }
.qty-num { font-family: 'Montserrat', sans-serif; font-size: .85rem; font-weight: 700; min-width: 20px; text-align: center; }
.cart-item-del { background: none; border: none; cursor: pointer; color: var(--text-muted); font-size: .9rem; margin-left: .25rem; transition: var(--transition); }
.cart-item-del:hover { color: var(--err); }
.cart-item-sub { font-family: 'Montserrat', sans-serif; font-size: .8rem; font-weight: 700; color: var(--text-mid); white-space: nowrap; }

.cart-footer { padding: 1.25rem; border-top: 1px solid var(--cream-dark); }
.cart-coupon-row { display: flex; gap: .5rem; margin-bottom: 1rem; }
.cart-coupon-input {
  flex: 1; border: 1.5px solid var(--cream-dark); border-radius: var(--radius-sm);
  padding: .55rem .85rem; font-family: 'Nunito', sans-serif; font-size: .85rem;
  outline: none; transition: var(--transition); background: var(--cream);
}
.cart-coupon-input:focus { border-color: var(--green-light); background: var(--white); }
.btn-coupon {
  background: var(--cream-dark); border: none; padding: .55rem 1rem; border-radius: var(--radius-sm);
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: .8rem;
  color: var(--text-mid); cursor: pointer; transition: var(--transition); white-space: nowrap;
}
.btn-coupon:hover { background: var(--green-pale); color: var(--green-deep); }
.coupon-ok { font-size: .78rem; color: var(--ok); font-weight: 600; margin-bottom: .75rem; }
.coupon-err { font-size: .78rem; color: var(--err); font-weight: 600; margin-bottom: .75rem; }

.cart-total-row {
  display: flex; justify-content: space-between; align-items: baseline;
  margin-bottom: 1rem;
}
.cart-total-label { font-size: .9rem; font-weight: 600; color: var(--text-mid); }
.cart-total-amount { font-family: 'Montserrat', sans-serif; font-size: 1.4rem; font-weight: 800; color: var(--green-deep); }
.cart-discount-row {
  display: flex; justify-content: space-between; font-size: .82rem;
  color: var(--ok); font-weight: 600; margin-bottom: .6rem;
}

.btn-checkout {
  width: 100%; background: var(--green-deep); color: #fff;
  border: none; padding: 1rem; border-radius: var(--radius-xl);
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: .95rem;
  cursor: pointer; transition: var(--transition); letter-spacing: .02em;
  margin-bottom: .5rem;
}
.btn-checkout:hover { background: var(--green-mid); transform: translateY(-2px); box-shadow: var(--shadow-md); }
.btn-clear-cart {
  width: 100%; background: transparent; color: var(--text-muted);
  border: none; padding: .5rem; font-family: 'Nunito', sans-serif;
  font-size: .8rem; cursor: pointer; transition: var(--transition);
}
.btn-clear-cart:hover { color: var(--err); }

/* ── CHECKOUT MODAL ── */
.modal-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,.5);
  z-index: 1300; display: flex; align-items: center; justify-content: center;
  padding: 1rem; animation: fadeIn .25s ease;
}
.checkout-modal {
  background: var(--white); border-radius: var(--radius-lg);
  width: 100%; max-width: 580px; max-height: 90vh; overflow-y: auto;
  animation: scaleIn .3s cubic-bezier(.4,0,.2,1);
  box-shadow: var(--shadow-lg);
}
@keyframes scaleIn { from{opacity:0;transform:scale(.95)} to{opacity:1;transform:scale(1)} }

.checkout-header {
  padding: 1.75rem 1.75rem 1rem;
  border-bottom: 1px solid var(--cream-dark);
  display: flex; align-items: center; justify-content: space-between; position: sticky; top: 0; background: var(--white); z-index: 1;
}
.checkout-title { font-size: 1.3rem; font-weight: 800; color: var(--text-dark); }
.checkout-body { padding: 1.5rem 1.75rem; }
.checkout-section-title {
  font-size: .72rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase;
  color: var(--green-mid); margin: 1.25rem 0 .75rem;
}
.checkout-section-title:first-child { margin-top: 0; }

.delivery-toggle { display: flex; gap: .5rem; margin-bottom: 1rem; }
.delivery-btn {
  flex: 1; padding: .75rem; border-radius: var(--radius-md);
  border: 2px solid var(--cream-dark); background: var(--white);
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: .85rem;
  color: var(--text-mid); cursor: pointer; transition: var(--transition);
  display: flex; align-items: center; justify-content: center; gap: .4rem;
}
.delivery-btn.active { border-color: var(--green-mid); background: var(--green-pale); color: var(--green-deep); }

.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: .75rem; }
.form-grid .full { grid-column: 1/-1; }
.fg { display: flex; flex-direction: column; gap: .35rem; }
.fg label { font-size: .78rem; font-weight: 700; color: var(--text-mid); }
.fg input, .fg select, .fg textarea {
  border: 1.5px solid var(--cream-dark); border-radius: var(--radius-sm);
  padding: .65rem .9rem; font-family: 'Nunito', sans-serif; font-size: .9rem;
  outline: none; transition: var(--transition); background: var(--cream);
  color: var(--text-dark);
}
.fg input:focus, .fg select:focus, .fg textarea:focus {
  border-color: var(--green-light); background: var(--white); box-shadow: 0 0 0 3px rgba(82,183,136,.12);
}
.fg textarea { resize: vertical; min-height: 70px; }

.checkout-summary {
  background: var(--cream); border-radius: var(--radius-md);
  padding: 1rem 1.1rem; margin: 1.25rem 0;
}
.checkout-summary-title { font-size: .75rem; font-weight: 700; color: var(--text-mid); margin-bottom: .75rem; text-transform: uppercase; letter-spacing: .08em; }
.checkout-summary-item {
  display: flex; justify-content: space-between; align-items: center;
  font-size: .85rem; padding: .3rem 0; border-bottom: 1px solid var(--cream-dark);
}
.checkout-summary-item:last-child { border-bottom: none; }
.checkout-summary-total {
  display: flex; justify-content: space-between; align-items: baseline;
  margin-top: .5rem; padding-top: .5rem; border-top: 2px solid var(--green-pale);
}
.checkout-summary-total span:first-child { font-weight: 700; color: var(--text-mid); }
.checkout-summary-total span:last-child { font-family: 'Montserrat', sans-serif; font-size: 1.2rem; font-weight: 800; color: var(--green-deep); }

.btn-whatsapp {
  width: 100%; background: #25d366; color: #fff;
  border: none; padding: 1rem; border-radius: var(--radius-xl);
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1rem;
  cursor: pointer; transition: var(--transition); letter-spacing: .02em;
  display: flex; align-items: center; justify-content: center; gap: .5rem;
  margin-top: .5rem;
}
.btn-whatsapp:hover { background: #1ebe5d; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(37,211,102,.35); }

/* Peru ubigeo selects */
.ubigeo-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: .75rem; }
@media(max-width:500px) { .ubigeo-grid{grid-template-columns:1fr} }

/* ── DISTRIBUTOR SECTION ── */
.distributor-section {
  padding: 4rem 0 3rem; background: var(--white);
}
.distributor-inner {
  display: grid; grid-template-columns: 1fr 1.4fr; gap: 5rem; align-items: center;
}
@media (max-width: 768px) { .distributor-inner { grid-template-columns: 1fr; gap: 2.5rem; text-align: center; } }

.distributor-img-wrap { position: relative; }
.distributor-img-ring {
  width: 300px; height: 300px; border-radius: 50%;
  overflow: hidden; border: 5px solid var(--green-pale);
  box-shadow: var(--shadow-lg);
  margin: 0 auto;
}
.distributor-img-ring img { width: 100%; height: 100%; object-fit: cover; }
.distributor-img-placeholder {
  width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;
  font-size: 5rem; background: var(--cream);
}
.distributor-badge-wrap {
  display: inline-flex; align-items: center; gap: .5rem;
  background: var(--green-deep); color: #fff;
  border-radius: var(--radius-md); padding: .55rem 1rem;
  box-shadow: var(--shadow-md);
  margin: 1rem auto 0; width: fit-content;
}
.distributor-badge-icon { font-size: 1rem; }
.distributor-badge-text p:first-child { font-family: 'Montserrat', sans-serif; font-size: .75rem; font-weight: 800; }
.distributor-badge-text p:last-child { font-size: .62rem; opacity: .75; }

.distributor-stats {
  display: flex; gap: 1rem; margin-top: 1rem; justify-content: center;
}
.dist-stat {
  text-align: center; background: var(--cream); border-radius: var(--radius-md);
  padding: .9rem 1.2rem; flex: 1;
}
.dist-stat-num { font-family: 'Montserrat', sans-serif; font-size: 1.6rem; font-weight: 900; color: var(--green-deep); }
.dist-stat-label { font-size: .72rem; color: var(--text-light); font-weight: 600; }

.distributor-content {}
.distributor-name {
  font-size: clamp(1.6rem, 3vw, 2.2rem); font-weight: 900;
  color: var(--text-dark); margin-bottom: .3rem;
}
.distributor-title-badge {
  display: inline-flex; align-items: center; gap: .4rem;
  background: var(--green-pale); color: var(--green-deep);
  border: 1px solid var(--green-light);
  font-size: .75rem; font-weight: 700; padding: .35rem .9rem; border-radius: 20px;
  margin-bottom: 1.5rem; letter-spacing: .04em;
}
.distributor-bio {
  font-size: 1rem; line-height: 1.85; color: var(--text-mid);
  margin-bottom: 2rem; max-width: 520px;
}
.distributor-socials {
  display: flex; gap: .6rem; flex-wrap: wrap; margin-bottom: 1.75rem;
}
@media (max-width: 768px) { .distributor-socials { justify-content: center; } }
.social-btn {
  width: 40px; height: 40px; border-radius: 50%;
  border: 2px solid var(--cream-dark); background: var(--white);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.1rem; cursor: pointer; transition: var(--transition); text-decoration: none;
}
.social-btn:hover { border-color: var(--green-mid); background: var(--green-pale); transform: translateY(-2px); }
.distributor-wa {
  display: inline-flex; align-items: center; gap: .5rem;
  background: #25d366; color: #fff; border: none;
  padding: .85rem 1.75rem; border-radius: var(--radius-xl);
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: .9rem;
  cursor: pointer; transition: var(--transition);
}
.distributor-wa:hover { background: #1ebe5d; transform: translateY(-3px); box-shadow: 0 8px 24px rgba(37,211,102,.3); }

/* ── PRODUCT DETAIL PAGE ── */
.detail-back {
  display: inline-flex; align-items: center; gap: .5rem;
  background: var(--white); border: 1.5px solid var(--cream-dark);
  color: var(--text-mid); padding: .5rem 1.1rem; border-radius: var(--radius-xl);
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: .82rem;
  cursor: pointer; transition: var(--transition); box-shadow: var(--shadow-sm);
}
.detail-back:hover { background: var(--green-pale); border-color: var(--green-light); color: var(--green-deep); transform: translateX(-3px); }

.detail-grid {
  display: grid; grid-template-columns: 1fr 1fr; gap: 4rem;
  padding: 2rem 0 4rem; align-items: start;
}
@media (max-width: 860px) { .detail-grid { grid-template-columns: 1fr; gap: 2rem; } }

/* Gallery */
.detail-gallery { position: sticky; top: 5rem; }
.detail-main-img-wrap {
  position: relative; border-radius: var(--radius-lg); overflow: hidden;
  background: var(--cream-dark); aspect-ratio: 1;
  box-shadow: var(--shadow-md);
}
.detail-main-img {
  width: 100%; height: 100%; object-fit: cover;
  animation: imgFade .5s ease forwards;
}
@keyframes imgFade { from{opacity:0} to{opacity:1} }
.detail-main-video { width: 100%; height: 100%; border: none; }
.detail-main-badge {
  position: absolute; top: 1rem; left: 1rem;
  background: var(--gold); color: var(--text-dark);
  font-family: 'Montserrat', sans-serif; font-size: .7rem; font-weight: 700;
  padding: .28rem .75rem; border-radius: 20px; text-transform: uppercase;
}
.detail-main-off {
  position: absolute; top: 1rem; right: 1rem;
  background: var(--green-deep); color: #fff;
  font-family: 'Montserrat', sans-serif; font-size: .75rem; font-weight: 800;
  padding: .3rem .75rem; border-radius: 20px;
}
.detail-thumbs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: .5rem; margin-top: .5rem;
}
.detail-thumb {
  aspect-ratio: 1;
  width: 100%; border-radius: var(--radius-sm);
  overflow: hidden; border: 2.5px solid transparent; cursor: pointer;
  transition: var(--transition); background: var(--cream-dark);
  box-shadow: var(--shadow-sm); padding: 0;
}
.detail-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.detail-thumb.active { border-color: var(--green-mid); box-shadow: 0 0 0 3px rgba(82,183,136,.2); }
.detail-thumb:hover:not(.active) { border-color: var(--green-pale); }
.thumb-video-icon {
  width: 100%; height: 100%; background: var(--green-pale);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.4rem; color: var(--green-deep);
}

/* Info */
.detail-cat {
  font-size: .72rem; font-weight: 700; letter-spacing: .12em;
  text-transform: uppercase; color: var(--green-mid); margin-bottom: .35rem;
}
.detail-name {
  font-size: clamp(1.7rem, 3vw, 2.4rem); font-weight: 900;
  color: var(--text-dark); line-height: 1.15; margin-bottom: .5rem;
}
.detail-price-row {
  display: flex; align-items: baseline; gap: 1rem;
  margin: 1.25rem 0;
}
.detail-price-new { font-family: 'Montserrat', sans-serif; font-size: 2rem; font-weight: 900; color: var(--green-deep); }
.detail-price-old { font-size: 1.1rem; color: var(--text-muted); text-decoration: line-through; }
.detail-price-off {
  background: rgba(82,183,136,.12); color: var(--green-deep);
  font-size: .75rem; font-weight: 700; padding: .25rem .65rem; border-radius: 12px;
  border: 1px solid rgba(82,183,136,.25);
}
.detail-stock-warn {
  font-size: .82rem; font-weight: 700; color: var(--gold);
  background: rgba(201,168,76,.08); border: 1px solid rgba(201,168,76,.2);
  padding: .45rem .85rem; border-radius: var(--radius-sm); margin-bottom: 1rem;
  display: inline-block;
}
.detail-desc {
  font-size: .97rem; line-height: 1.8; color: var(--text-mid);
  margin-bottom: 1.5rem;
}
.detail-features { list-style: none; margin-bottom: 1.75rem; display: flex; flex-direction: column; gap: .5rem; }
.detail-feature-item { display: flex; align-items: center; gap: .65rem; font-size: .92rem; color: var(--text-mid); }
.detail-feature-check {
  width: 20px; height: 20px; border-radius: 50%;
  background: var(--green-pale); color: var(--green-deep);
  display: flex; align-items: center; justify-content: center;
  font-size: .7rem; font-weight: 800; flex-shrink: 0;
}

.detail-actions-wrap {
  background: var(--white); border-radius: var(--radius-md);
  padding: 1.25rem; margin-bottom: 1.25rem; box-shadow: var(--shadow-sm);
}
.detail-qty-row {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 1rem; padding-bottom: 1rem;
  border-bottom: 1px solid var(--cream-dark);
}
.detail-qty-label { font-weight: 700; font-size: .9rem; color: var(--text-mid); }
.detail-qty-ctrl { display: flex; align-items: center; gap: .6rem; }
.detail-btns { display: flex; flex-direction: column; gap: .75rem; }
.detail-btn-cart {
  width: 100%; justify-content: center; padding: 1.05rem;
  font-size: 1rem; letter-spacing: .03em;
  box-shadow: 0 6px 20px rgba(45,106,79,.25);
}
.detail-btn-cart:hover { box-shadow: 0 10px 28px rgba(45,106,79,.35); }
.detail-btn-wa {
  width: 100%; background: transparent; color: #25d366;
  border: 2px solid #25d366;
  padding: .8rem; border-radius: var(--radius-xl);
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: .88rem;
  cursor: pointer; transition: var(--transition); letter-spacing: .02em;
  display: flex; align-items: center; justify-content: center; gap: .4rem;
}
.detail-btn-wa:hover { background: #25d366; color: #fff; transform: translateY(-2px); box-shadow: 0 6px 20px rgba(37,211,102,.25); }
.detail-btn-wa-hint {
  text-align: center; font-size: .72rem; color: var(--text-muted); margin-top: -.3rem;
}

.detail-trust {
  display: flex; gap: 1rem; flex-wrap: wrap;
  font-size: .78rem; font-weight: 600; color: var(--text-light);
}
.detail-trust span { display: flex; align-items: center; gap: .3rem; }

/* ── OFFER BANNER ── */
.offer-banner {
  background: linear-gradient(135deg, var(--green-deep) 0%, #1a3d2b 100%);
  padding: 2.5rem 0; text-align: center; position: relative; overflow: hidden;
}
.offer-banner::before {
  content: ''; position: absolute; inset: 0;
  background: radial-gradient(ellipse at 30% 50%, rgba(82,183,136,.15) 0%, transparent 60%),
              radial-gradient(ellipse at 70% 50%, rgba(201,168,76,.1) 0%, transparent 60%);
}
.offer-banner-inner { position: relative; z-index: 1; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:1rem; }
.offer-banner-text {
  font-family: 'Montserrat', sans-serif; font-size: 1rem; font-weight: 700;
  color: var(--gold-light); letter-spacing: .06em; text-transform: uppercase; margin-bottom: .5rem;
}
.offer-banner-title {
  font-size: clamp(1.4rem, 3vw, 2rem); font-weight: 900; color: #fff; margin-bottom: 1rem;
}
.offer-countdown {
  display: flex; gap: .75rem; justify-content: center; align-items: center; flex-wrap: wrap;
}
.countdown-unit {
  display: flex; flex-direction: column; align-items: center;
  background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.15);
  border-radius: var(--radius-md); padding: .75rem 1.1rem; min-width: 72px;
}
.countdown-num {
  font-family: 'Montserrat', sans-serif; font-size: 2rem; font-weight: 900;
  color: #fff; line-height: 1;
}
.countdown-label { font-size: .65rem; font-weight: 700; color: rgba(255,255,255,.6); letter-spacing: .08em; text-transform: uppercase; margin-top: .25rem; }
.countdown-sep { font-size: 1.5rem; font-weight: 900; color: rgba(255,255,255,.4); margin-top: -.5rem; }

/* ── PROMO BANNERS ── */
.promo-banners { padding: 3rem 0; background: var(--cream); }
.promo-banners-wrap { position: relative; }
.promo-banners-track {
  display: flex; gap: 1.25rem; overflow-x: auto; padding-bottom: .5rem;
  scrollbar-width: none; scroll-behavior: smooth;
}
.promo-banners-track::-webkit-scrollbar { display: none; }
.promo-banner-card {
  flex-shrink: 0; width: calc(50% - 0.625rem);
  border-radius: var(--radius-lg); overflow: hidden;
  box-shadow: var(--shadow-md); position: relative; cursor: pointer;
  transition: var(--transition);
}
@media (max-width: 640px) { .promo-banner-card { width: calc(85vw); } }
.promo-banner-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-lg); }
.promo-banner-card img { width: 100%; height: 220px; object-fit: cover; display: block; }
.promo-banner-caption {
  position: absolute; bottom: 0; left: 0; right: 0;
  background: linear-gradient(to top, rgba(26,46,31,.85) 0%, transparent 100%);
  padding: 1.5rem 1.25rem .9rem;
  color: #fff; font-weight: 600; font-size: .9rem; line-height: 1.4;
}
.carousel-arrow {
  position: absolute; top: 50%; transform: translateY(-50%);
  width: 40px; height: 40px; border-radius: 50%; border: none;
  background: var(--white); box-shadow: var(--shadow-md);
  color: var(--green-deep); font-size: 1rem; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: var(--transition); z-index: 10;
}
.carousel-arrow:hover { background: var(--green-deep); color: #fff; transform: translateY(-50%) scale(1.08); }
.carousel-arrow.left { left: -16px; }
.carousel-arrow.right { right: -16px; }

/* ── TESTIMONIALS ── */
.testimonials-section { padding: 3rem 0 6rem; background: var(--white); }
.testimonials-carousel-wrap { position: relative; margin-top: 3rem; }
.testimonials-track {
  display: flex; gap: 1.5rem; overflow-x: auto; padding-bottom: .5rem;
  scrollbar-width: none; scroll-behavior: smooth;
}
.testimonials-track::-webkit-scrollbar { display: none; }
.testimonial-card {
  flex-shrink: 0; width: calc(33.333% - 1rem);
  background: var(--cream); border-radius: var(--radius-lg);
  overflow: hidden; box-shadow: var(--shadow-sm); transition: var(--transition);
}
@media (max-width: 900px) { .testimonial-card { width: calc(50% - .75rem); } }
@media (max-width: 560px) { .testimonial-card { width: 85vw; } }
.testimonial-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
.testimonial-media-wrap {
  position: relative; cursor: pointer;
}
.testimonial-media-wrap img { width: 100%; height: auto; display: block; }
.testimonial-media-placeholder {
  width: 100%; aspect-ratio: 1; background: var(--green-pale);
  display: flex; align-items: center; justify-content: center; font-size: 3rem;
}
.testimonial-play-btn {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  background: rgba(26,46,31,.35);
}
.testimonial-play-icon {
  width: 52px; height: 52px; border-radius: 50%;
  background: rgba(255,255,255,.9); display: flex; align-items: center; justify-content: center;
  font-size: 1.3rem; transition: var(--transition);
}
.testimonial-media-wrap:hover .testimonial-play-icon { transform: scale(1.1); background: #fff; }
.testimonial-body { padding: 1.25rem; }
.testimonial-stars { display: flex; gap: .15rem; margin-bottom: .6rem; }
.testimonial-text {
  font-size: .92rem; line-height: 1.7; color: var(--text-mid);
  margin-bottom: .85rem; font-style: italic;
}
.testimonial-text::before { content: '"'; }
.testimonial-text::after  { content: '"'; }
.testimonial-author {
  display: flex; align-items: center; gap: .6rem;
}
.testimonial-avatar {
  width: 36px; height: 36px; border-radius: 50%;
  background: var(--green-deep); color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Montserrat', sans-serif; font-size: .8rem; font-weight: 800; flex-shrink: 0;
}
.testimonial-name { font-weight: 700; font-size: .88rem; color: var(--text-dark); }
.testimonial-verified { font-size: .7rem; color: var(--green-mid); font-weight: 600; }

/* ── FOOTER ── */
.footer {
  background: var(--green-deep); color: #fff;
  padding: 4rem 0 0;
}
.footer-grid {
  max-width: 1200px; margin: 0 auto; padding: 0 2rem;
  display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 3rem;
}
@media (max-width: 768px) { .footer-grid { grid-template-columns: 1fr; gap: 2rem; } }
.footer-brand-name {
  font-family: 'Montserrat', sans-serif; font-size: 1.3rem; font-weight: 800;
  margin-bottom: .25rem;
}
.footer-brand-sub { font-size: .8rem; color: rgba(255,255,255,.5); margin-bottom: 1rem; }
.footer-brand-desc { font-size: .85rem; color: rgba(255,255,255,.65); line-height: 1.7; margin-bottom: 1.25rem; }
.footer-wa-btn {
  display: inline-flex; align-items: center; gap: .4rem;
  background: #25d366; color: #fff; border: none;
  padding: .6rem 1.2rem; border-radius: 20px;
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: .8rem;
  cursor: pointer; transition: var(--transition);
}
.footer-wa-btn:hover { background: #1ebe5d; }
.footer-col-title {
  font-family: 'Montserrat', sans-serif; font-size: .75rem; font-weight: 800;
  letter-spacing: .1em; text-transform: uppercase; color: var(--green-light);
  margin-bottom: 1rem;
}
.footer-links { display: flex; flex-direction: column; gap: .5rem; }
.footer-link {
  color: rgba(255,255,255,.65); font-size: .85rem; cursor: pointer;
  background: none; border: none; text-align: left; padding: 0;
  transition: var(--transition); font-family: 'Nunito', sans-serif;
}
.footer-link:hover { color: #fff; padding-left: .25rem; }
.footer-contact-item {
  display: flex; align-items: flex-start; gap: .6rem;
  font-size: .85rem; color: rgba(255,255,255,.65); margin-bottom: .6rem;
}
.footer-contact-icon { flex-shrink: 0; margin-top: .1rem; }
.footer-socials { display: flex; gap: .5rem; margin-top: 1rem; flex-wrap: wrap; }
.footer-social {
  width: 36px; height: 36px; border-radius: 50%;
  background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.15);
  display: flex; align-items: center; justify-content: center;
  font-size: .95rem; cursor: pointer; transition: var(--transition);
  text-decoration: none; color: #fff;
}
.footer-social:hover { background: rgba(255,255,255,.2); transform: translateY(-2px); }
.footer-bottom {
  margin-top: 3rem; border-top: 1px solid rgba(255,255,255,.1);
  padding: 1.25rem 2rem; max-width: 1200px; margin-left: auto; margin-right: auto;
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: .5rem;
}
.footer-copy { font-size: .75rem; color: rgba(255,255,255,.4); }
.footer-fullness { font-size: .75rem; color: rgba(255,255,255,.35); }

/* ── WA FLOAT CHAT ── */
.wa-float {
  position: fixed; bottom: 5.5rem; right: 2rem; z-index: 900;
  width: 52px; height: 52px; border-radius: 50%;
  background: #25d366; border: none; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.5rem; box-shadow: 0 6px 20px rgba(37,211,102,.4);
  transition: var(--transition);
}
.wa-float:hover { background: #1ebe5d; transform: scale(1.1); }

/* ── ALL PRODUCTS PAGE ── */
.all-products-page { min-height: 100vh; background: var(--cream); padding-top: 5rem; }
.all-products-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 1.25rem;
  margin-top: 2rem;
}
.product-card-grid {
  background: var(--white); border-radius: var(--radius-md);
  overflow: hidden; box-shadow: var(--shadow-sm); transition: var(--transition); cursor: pointer;
}
.product-card-grid:hover { transform: translateY(-5px); box-shadow: var(--shadow-md); }
.product-card-grid-img { position: relative; height: 200px; overflow: hidden; }
.product-card-grid-img img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
.product-card-grid:hover .product-card-grid-img img { transform: scale(1.06); }
.product-card-grid-body { padding: 1rem; }

/* ── LIGHTBOX ── */
.lightbox-overlay {
  position: fixed; inset: 0; z-index: 2000;
  background: rgba(26, 46, 31, 0.92);
  backdrop-filter: blur(8px);
  display: flex; align-items: center; justify-content: center;
  padding: 1.5rem;
  animation: lbFade .25s ease;
}
@keyframes lbFade { from{opacity:0} to{opacity:1} }
.lightbox-inner {
  position: relative; width: 100%; max-width: 820px;
  display: flex; flex-direction: column; align-items: center; gap: 1rem;
}
.lightbox-close {
  position: absolute; top: -48px; right: 0;
  background: rgba(255,255,255,.12); border: none;
  width: 38px; height: 38px; border-radius: 50%;
  color: #fff; font-size: 1.1rem; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: var(--transition);
}
.lightbox-close:hover { background: rgba(255,255,255,.25); }
.lightbox-media {
  width: 100%; border-radius: var(--radius-lg); overflow: hidden;
  box-shadow: 0 32px 80px rgba(0,0,0,.5);
  max-height: 80vh; display: flex; align-items: center; justify-content: center;
  background: #000;
}
.lightbox-media img {
  max-width: 100%; max-height: 80vh;
  width: auto; height: auto;
  object-fit: contain; display: block;
}
.lightbox-media iframe { width: 100%; aspect-ratio: 16/9; border: none; display: block; }
.lightbox-media video { max-width: 100%; max-height: 80vh; display: block; }
.lightbox-caption {
  text-align: center; color: rgba(255,255,255,.85);
  font-size: .92rem; line-height: 1.6; max-width: 600px;
  font-weight: 500;
}

/* Aprende más */
.detail-learn-section {
  padding: 5rem 0; background: var(--white);
}
.detail-learn-header { text-align: center; margin-bottom: 2.5rem; }
.detail-learn-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
}
.detail-learn-card {
  border-radius: var(--radius-md); overflow: hidden;
  background: var(--cream); box-shadow: var(--shadow-sm);
  transition: var(--transition); cursor: pointer;
}
.detail-learn-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
.detail-learn-img { width: 100%; height: auto; display: block; }
.detail-learn-video { width: 100%; aspect-ratio: 16/9; border: none; display: block; }
.detail-learn-caption {
  padding: .75rem 1rem; font-size: .85rem; color: var(--text-mid); font-weight: 500; line-height: 1.5;
}

/* Related */
.detail-related-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem;
}
@media (max-width: 700px) { .detail-related-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 440px) { .detail-related-grid { grid-template-columns: 1fr; } }
.detail-related-card {
  background: var(--white); border-radius: var(--radius-md);
  overflow: hidden; box-shadow: var(--shadow-sm); transition: var(--transition); cursor: pointer;
}
.detail-related-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
.detail-related-img-wrap { position: relative; height: 160px; overflow: hidden; }
.detail-related-img-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
.detail-related-card:hover .detail-related-img-wrap img { transform: scale(1.05); }
.detail-related-body { padding: .85rem; }
.detail-related-name { font-weight: 700; font-size: .9rem; color: var(--text-dark); margin-bottom: .35rem; line-height: 1.3; }
.detail-related-price-row { display: flex; align-items: baseline; gap: .4rem; margin-bottom: .65rem; }

/* ── FOOTER PLACEHOLDER ── */
.footer {
  background: var(--green-deep); color: #fff;
  padding: 3rem 0 1.5rem;
}
.footer-inner {
  max-width: 1200px; margin: 0 auto; padding: 0 2rem;
  text-align: center;
}
.footer-name { font-family: 'Montserrat', sans-serif; font-size: 1.2rem; font-weight: 800; margin-bottom: .4rem; }
.footer-sub { font-size: .85rem; color: rgba(255,255,255,.6); }
/* ── ADMIN GRIDS (responsive) ── */
.adm-grid2 { display:grid; grid-template-columns:1fr 1fr; gap:1rem; }
.adm-grid3 { display:grid; grid-template-columns:1fr 1fr 1fr; gap:1rem; }
@media(max-width:600px) {
  .adm-grid2 { grid-template-columns:1fr; }
  .adm-grid3 { grid-template-columns:1fr; }
}

/* ── STORE RESPONSIVE FIXES ── */

/* Navbar mobile */
@media(max-width:768px) {
  .nav-inner { padding:0 1rem; }
  .nav-links { display:none; }
  .nav-logo-text { font-size:1rem; }
  .nav-actions { gap:.5rem; }
  .nav-wa span { display:none; }
  .nav-wa { padding:.5rem .75rem; font-size:.8rem; }
}

/* Products home section */
@media(max-width:640px) {
  .products-home { padding:3.5rem 0; }
  .products-home-header { margin-bottom:2rem; }
  .category-pills { gap:.4rem; }
  .cat-pill { font-size:.72rem; padding:.4rem .85rem; }
}

/* Featured layout — stack on mobile */
@media(max-width:640px) {
  .products-featured-layout { grid-template-columns:1fr !important; }
  .product-card-featured { min-height:auto; }
  .featured-img-wrap { height:220px !important; }
}

/* Small product cards horizontal */
@media(max-width:500px) {
  .product-card-small { flex-direction:column; }
  .small-img-wrap { width:100% !important; height:160px !important; }
}

/* All products grid */
@media(max-width:640px) {
  .all-products-grid { grid-template-columns:repeat(2,1fr) !important; gap:.85rem !important; }
}
@media(max-width:360px) {
  .all-products-grid { grid-template-columns:1fr !important; }
}

/* Product detail */
@media(max-width:600px) {
  .detail-thumbs { gap:.4rem; }
  .detail-thumb { height:60px; }
  .detail-actions-wrap { flex-direction:column; }
  .detail-actions-wrap button { width:100%; justify-content:center; }
}

/* Offer banner */
@media(max-width:560px) {
  .offer-banner-inner { flex-direction:column; gap:.5rem; text-align:center; }
  .offer-timer { justify-content:center; }
}

/* Distributor section */
@media(max-width:480px) {
  .distributor-stats { grid-template-columns:repeat(2,1fr); }
  .distributor-socials { flex-wrap:wrap; justify-content:center; }
}

/* Footer */
@media(max-width:480px) {
  .footer-grid { gap:1.5rem; }
  .footer-brand { text-align:center; }
  .footer-links { text-align:center; }
  .footer-contact { text-align:center; }
}

/* Cart drawer */
@media(max-width:480px) {
  .cart-drawer { width:100vw !important; }
}

/* Checkout modal */
@media(max-width:540px) {
  .checkout-modal { border-radius:20px 20px 0 0 !important; margin-top:auto; max-height:92vh; }
  .modal-overlay { align-items:flex-end !important; }
}

/* Float buttons */
@media(max-width:480px) {
  .float-cart { font-size:.78rem; padding:.55rem .9rem; }
  .wa-float { width:50px; height:50px; font-size:1.3rem; }
}

/* Hero */
@media(max-width:480px) {
  .hero-inner { padding:5rem 1rem 3.5rem; }
  .hero-title { font-size:2rem; }
  .hero-script { font-size:1.6rem; }
  .hero-actions { flex-direction:column; }
  .hero-actions button { width:100%; justify-content:center; }
  .hero-trust { gap:1rem; }
}

/* Testimonials */
@media(max-width:480px) {
  .testimonials-section { padding:2rem 0 4rem; }
}

/* Admin panel main content padding on mobile */
@media(max-width:768px) {
  .admin-main { margin-left:0 !important; }
  .admin-main > div:last-child { padding:1rem !important; }
}
`;

// ── PERU UBIGEO (condensed — main departments/provinces/districts) ──────────
const PERU_UBIGEO = {
  "Amazonas": { "Chachapoyas": ["Chachapoyas","Asunción","Balsas","Cheto","Chiliquín","Chuquibamba","Granada","Huancas","La Jalca","Leimebamba","Levanto","Magdalena","Mariscal Castilla","Molinopampa","Montevideo","Olleros","Quinjalca","San Francisco de Daguas","San Isidro de Maino","Soloco","Sonche"], "Bagua": ["Bagua","Carmen de la Frontera","Copallín","El Parco","Imaza","La Peca"], "Bongará": ["Jumbilla","Chisquilla","Churuja","Corosha","Cuispes","Florida","Jazán","Recta","San Carlos","Shipasbamba","Valera","Yambrasbamba"], "Condorcanqui": ["Santa María de Nieva","El Cenepa","Río Santiago"], "Luya": ["Lamud","Camporredondo","Cocabamba","Colcamar","Conila","Inguilpata","Longuita","Lonya Chico","Luya","Luya Viejo","María","Ocalli","Ocumal","Pisuquia","Providencia","San Cristóbal","San Francisco del Yeso","San Jerónimo","San Juan de Lopecancha","Santa Catalina","Santo Tomás","Tingo","Trita"], "Rodríguez de Mendoza": ["San Nicolás","Cochamal","Huambo","Limabamba","Longar","Mariscal Benavides","Milpuc","Omia","Santa Rosa","Totora","Vista Alegre"], "Utcubamba": ["Bagua Grande","Cajaruro","Cumba","El Milagro","Jamalca","Lonya Grande","Yamón"]},
  "Áncash": { "Huaraz": ["Huaraz","Cochabamba","Colcabamba","Huanchay","Independencia","Jangas","La Libertad","Olleros","Pampas","Paria","Tarica"], "Aija": ["Aija","Coris","Huacllan","La Merced","Succha"], "Antonio Raymondi": ["Llamellín","Aczo","Chaccho","Chingas","Mirgas","San Juan de Rontoy"], "Asunción": ["Chacas","Acochaca"], "Bolognesi": ["Chiquián","Abelardo Pardo Lezameta","Antonio Raimondi","Aquia","Cajacay","Canis","Colquioc","Huallanca","Huasta","Huayllacayán","La Primavera","Mangas","Pacllon","San Miguel de Corpanqui","Ticllos"], "Carhuaz": ["Carhuaz","Acopampa","Amashca","Anta","Ataquero","Marcará","Pampayacu","San Miguel de Aco","Shilla","Tinco","Yungar"], "Carlos Fermín Fitzcarrald": ["San Luis","San Nicolás","Yauya"], "Casma": ["Casma","Buena Vista Alta","Comandante Noel","Monte Peruano","Namballe","San Marcos","Yautan"], "Corongo": ["Corongo","Aco","Bambas","Cusca","La Pampa","Pampas","Yanac"], "Huari": ["Huari","Anra","Cajay","Chavin de Huantar","Huacachi","Huacchis","Huachis","Huantar","Masin","Paucas","Ponto","Rahuapampa","Rapayan","San Marcos","San Pedro de Chana","Uco"], "Huarmey": ["Huarmey","Cochapetí","Huayan","Malvas","Puerto Casma"], "Huaylas": ["Caraz","Huallanca","Huata","Huaylas","Mato","Pamparomas","Pueblo Libre","Santa Cruz","Santo Toribio","Yuracmarca"], "Mariscal Luzuriaga": ["Piscobamba","Casca","Eleazar Guzmán Barrón","Fidel Olivas Escudero","Llumpa","Lucma","Musga"], "Ocros": ["Ocros","Acas","Cajamarquilla","Carhuapampa","Cochas","Congas","Llipa","San Cristóbal de Raján","San Pedro","Santiago de Chilcas"], "Pallasca": ["Cabana","Bolognesi","Conchucos","Huacaschuque","Huandoval","Lacabamba","Llapo","Pallasca","Pampas","Santa Rosa","Tauca"], "Pomabamba": ["Pomabamba","Huayllan","Parobamba","Quinuabamba"], "Recuay": ["Recuay","Catac","Cotaparaco","Huayllapampa","Llacllin","Pampas Chico","Pampas Grande","Pátap","Puntayoc","Tapacocha","Ticapampa"], "Santa": ["Chimbote","Cáceres del Perú","Coishco","Macate","Moro","Nepeña","Samanco","Santa","Vinzos"], "Sihuas": ["Sihuas","Acobamba","Alfonso Ugarte","Cashapampa","Chingalpo","Huayllabamba","Quiches","Ragash","San Juan","Sicsibamba"], "Yungay": ["Yungay","Cascapara","Mancos","Matacoto","Quillo","Ranrahirca","Shupluy","Yanama"]},
  "Apurímac": { "Abancay": ["Abancay","Chacoche","Circa","Curahuasi","Huanipaca","Lambrama","Pichirhua","San Pedro de Cachora","Tamburco"], "Andahuaylas": ["Andahuaylas","Andarapa","Chiara","Huancarama","Huancaray","Huayana","Kishuara","Pacobamba","Pacucha","Pampachiri","Pomacocha","San Antonio de Cachi","San Jerónimo","San Miguel de Chaccrampa","Santa María de Chicmo","Talavera","Tumay Huaraca","Turpo","Kaquiabamba"], "Aymaraes": ["Chalhuanca","Capaya","Caraybamba","Chapimarca","Colcabamba","Cotaruse","Huayllo","Justo Apu Sahuaraura","Lucre","Pocohuanca","San Juan de Chaquibamba","Sañayca","Soraya","Tapairihua","Tintay","Toraya","Yanaca"], "Cotabambas": ["Tambobamba","Cotabambas","Coyllurqui","Haquira","Mara","Challhuahuacho"], "Chincheros": ["Chincheros","Anco-Huallo","Cocharcas","Huaccana","Ocobamba","Ongoy","Uranmarca","Ranracancha"], "Grau": ["Chuquibambilla","Curpahuasi","Gamarra","Huayllati","Mamara","Micaela Bastidas","Pataypampa","Progreso","San Antonio","Santa Rosa","Turpay","Vilcabamba","Virundo","Curasco"]},
  "Arequipa": { "Arequipa": ["Arequipa","Alto Selva Alegre","Cayma","Cerro Colorado","Characato","Chiguata","Jacobo Hunter","José Luis Bustamante y Rivero","La Joya","Mariano Melgar","Miraflores","Mollebaya","Paucarpata","Pocsi","Polobaya","Quequeña","Sabandia","Sachaca","San Juan de Siguas","San Juan de Tarucani","Santa Isabel de Siguas","Santa Rita de Siguas","Socabaya","Tiabaya","Uchumayo","Vítor","Yanahuara","Yarabamba","Yura"], "Camaná": ["Camaná","José María Quimper","Mariano Nicolás Valcárcel","Mariscal Cáceres","Nicolás de Piérola","Ocoña","Quilca","Samuel Pastor"], "Caravelí": ["Caravelí","Acarí","Atico","Atiquipa","Bella Unión","Cahuacho","Chala","Chaparra","Huanuhuanu","Jaquí","Lomas","Quicacha","Yauca"], "Castilla": ["Aplao","Andagua","Ayo","Chachas","Chilcaymarca","Choco","Huancarqui","Machaguay","Orcopampa","Pampacolca","Tipan","Uñon","Uraca","Viraco"], "Caylloma": ["Chivay","Achoma","Cabanaconde","Callalli","Caylloma","Coporaque","Huambo","Huanca","Ichupampa","Lari","Lluta","Maca","Madrigal","San Antonio de Chuca","Sibayo","Tapay","Tisco","Tuti","Yanque","Majes"], "Condesuyos": ["Chuquibamba","Andaray","Cayarani","Chichas","Iray","Río Grande","Salamanca","Yanaquihua"], "Islay": ["Mollendo","Cocachacra","Dean Valdivia","Islay","Mejía","Punta de Bombón"], "La Unión": ["Cotahuasi","Alca","Charcana","Huaynacotas","Pampamarca","Puyca","Quechualla","Sayla","Tauria","Tomepampa","Toro"]},
  "Ayacucho": { "Huamanga": ["Ayacucho","Acocro","Acos Vinchos","Carmen Alto","Chiara","Ocros","Pacaycasa","Quinua","San José de Ticllas","San Juan Bautista","Santiago de Pischa","Socos","Tambillo","Vinchos","Jesús Nazareno"], "Cangallo": ["Cangallo","Chuschi","Los Morochucos","María Parado de Bellido","Paras","Totos"], "Huanca Sancos": ["Sancos","Carapo","Sacsamarca","Santiago de Lucanamarca"], "Huanta": ["Huanta","Ayahuanco","Huamanguilla","Iguaín","Luricocha","Santillana","Sivia","Llochegua","Canayre","Uchur"], "La Mar": ["San Miguel","Anco","Ayna","Chilcas","Chungui","Luis Carranza","Santa Rosa","Tambo","Samugari","Anchihuay"], "Lucanas": ["Puquio","Aucara","Cabana","Carmen Salcedo","Chaviña","Chipao","Huac-Huas","Laramate","Leoncio Prado","Llauta","Lucanas","Ocaña","Otoca","Saisa","San Cristóbal","San Juan","San Pedro","San Pedro de Palco","Sancos","Santa Ana de Huaycahuacho","Santa Lucía"], "Parinacochas": ["Coracora","Chumpi","Coronel Castañeda","Pacapausa","Pullo","Puyusca","San Francisco de Ravacayco","Upahuacho"], "Páucar del Sara Sara": ["Pausa","Colta","Corculla","Lampa","Marcabamba","Oyolo","Pararca","San Javier de Alpabamba","San José de Ushua","Sara Sara"], "Sucre": ["Querobamba","Belen","Chalcos","Chilcayoc","Huacaña","Morcolla","Paico","San Salvador de Quije","Santiago de Paucaray","Soras"], "Víctor Fajardo": ["Huancapi","Alcamenca","Apongo","Asquipata","Canaria","Cayara","Colca","Huaya","Sarhua","Vilcanchos"], "Vilcas Huamán": ["Vilcas Huamán","Accomarca","Carhuanca","Concepción","Huambalpa","Independencia","Saurama","Vischongo"]},
  "Cajamarca": { "Cajamarca": ["Cajamarca","Asunción","Chetilla","Cospan","Encañada","Jesús","Llacanora","Los Baños del Inca","Magdalena","Matara","Namora","San Juan"], "Cajabamba": ["Cajabamba","Cachachi","Condebamba","Sitacocha"], "Celendín": ["Celendín","Chumuch","Cortegana","Huasmin","Jorge Chávez","José Gálvez","Miguel Iglesias","Oxamarca","Sorochuco","Sucre","Utco","La Libertad de Pallán"], "Chota": ["Chota","Anguia","Chadin","Chiguirip","Chimban","Choropampa","Cochabamba","Conchan","Huambos","Lajas","Llama","Miracosta","Paccha","Pion","Querocoto","San Juan de Licupis","Tacabamba","Tocmoche","Chalamarca"], "Contumazá": ["Contumazá","Chilete","Cupisnique","Guzmango","San Benito","Santa Cruz de Toled","Tantarica","Yonan"], "Cutervo": ["Cutervo","Callayuc","Cujillo","La Ramada","Pimpingos","Querocotillo","San Andrés de Cutervo","San Juan de Cutervo","San Luis de Lucma","Santa Cruz","Santo Domingo de la Capilla","Santo Tomás","Socota","Toribio Casanova"], "Hualgayoc": ["Bambamarca","Chugur","Hualgayoc"], "Jaén": ["Jaén","Bellavista","Chontali","Colasay","Huabal","Las Pirias","Pomahuaca","Pucará","Sallique","San Felipe","San José del Alto","Santa Rosa"], "San Ignacio": ["San Ignacio","Chirinos","Huarango","La Coipa","Namballe","San José de Lourdes","Tabaconas"], "San Marcos": ["Pedro Gálvez","Chancay","Eduardo Villanueva","Gregorio Pita","Ichocan","José Manuel Quiroz","José Sabogal"], "San Miguel": ["San Miguel","Bolívar","Calquis","Catilluc","El Prado","La Florida","Llapa","Nanchoc","Niepos","San Gregorio","San Silvestre de Cochán","Tongod","Unión Agua Blanca"], "San Pablo": ["San Pablo","San Bernardino","San Luis","Tumbaden"], "Santa Cruz": ["Santa Cruz","Andabamba","Catache","Chancaybaños","La Esperanza","Ninabamba","Pulan","Saucepampa","Sexi","Uticyacu","Yauyucán"]},
  "Callao": { "Callao": ["Callao","Bellavista","Carmen de La Legua Reynoso","La Perla","La Punta","Ventanilla","Mi Perú"]},
  "Cusco": { "Cusco": ["Cusco","Ccorca","Poroy","San Jerónimo","San Sebastián","Santiago","Saylla","Wanchaq"], "Acomayo": ["Acomayo","Acopia","Acos","Mosoc Llacta","Pomacanchi","Rondocan","Sangarará"], "Anta": ["Anta","Ancahuasi","Cachimayo","Chinchaypujio","Huarocondo","Limatambo","Mollepata","Pucyura","Zurite"], "Calca": ["Calca","Coya","Lamay","Lares","Pisac","San Salvador","Taray","Yanatile"], "Canas": ["Yanaoca","Checca","Kunturkanki","Langui","Layo","Pampamarca","Quehue","Tupac Amaru"], "Canchis": ["Sicuani","Checacupe","Combapata","Marangani","Pitumarca","San Pablo","San Pedro","Tinta"], "Chumbivilcas": ["Santo Tomás","Capacmarca","Chamaca","Colquemarca","Livitaca","Llusco","Quiñota","Velille"], "Espinar": ["Espinar","Condoroma","Coporaque","Ocoruro","Pallpata","Pichigua","Suyckutambo","Alto Pichigua"], "La Convención": ["Santa Ana","Echarate","Huayopata","Huanipaca","Kimbiri","Maranura","Megantoni","Ocobamba","Quellouno","Kimbiri","Santa Teresa","Vilcabamba","Pichari"], "Paruro": ["Paruro","Accha","Ccapi","Colcha","Huanoquite","Omacha","Paccaritambo","Pillpinto","Yaurisque"], "Paucartambo": ["Paucartambo","Caicay","Challabamba","Colquepata","Huancarani","Kosñipata"], "Quispicanchi": ["Urcos","Andahuaylillas","Camanti","Ccarhuayo","Ccatca","Cusipata","Huaro","Lucre","Marcapata","Ocongate","Oropesa","Quiquijana"], "Urubamba": ["Urubamba","Chinchero","Huayllabamba","Machupicchu","Maras","Ollantaytambo","Yucay"]},
  "Huancavelica": { "Huancavelica": ["Huancavelica","Acobambilla","Acoria","Conayca","Cuenca","Huachocolpa","Huayllahuara","Izcuchaca","Laria","Manta","Mariscal Cáceres","Moya","Nuevo Occoro","Palca","Pilchaca","Vilca","Yauli","Ascensión","Huando"], "Acobamba": ["Acobamba","Andabamba","Anta","Caja","Marcas","Paucara","Pomacocha","Rosario"], "Angaraes": ["Lircay","Anchonga","Callanmarca","Ccochaccasa","Chincho","Congalla","Huanca-Huanca","Huayllay Grande","Julcamarca","San Antonio de Antaparco","Santo Tomás de Pata","Secclla"], "Castrovirreyna": ["Castrovirreyna","Arma","Aurahua","Capillas","Chupamarca","Cocas","Huachos","Huamatambo","Mollepampa","San Juan","Santa Ana","Tantará","Ticrapo"], "Churcampa": ["Churcampa","Anco","Chinchihuasi","El Carmen","La Merced","Locroja","Paucarbamba","San Miguel de Mayocc","San Pedro de Coris","Pachamarca","Cosme"], "Huaytará": ["Huaytará","Ayavi","Córdova","Huayacundo Arma","Laramarca","Ocoyo","Pilpichaca","Querco","Quito-Arma","San Antonio de Cusicancha","San Francisco de Sangayaico","San Isidro","Santiago de Chocorvos","Santiago de Quirahuara","Santo Domingo de Capillas","Tambo"], "Tayacaja": ["Pampas","Acostambo","Acraquia","Ahuaycha","Colcabamba","Daniel Hernández","Huachocolpa","Huaribamba","Ñahuimpuquio","Pazos","Quishuar","Salcabamba","Salcahuasi","San Marcos de Rocchac","Surcubamba","Tintay Puncu"]},
  "Huánuco": { "Huánuco": ["Huánuco","Amarilis","Chinchao","Churubamba","Margos","Quisqui","San Francisco de Cayrán","San Pedro de Chaulán","Santa María del Valle","Yarumayo","Pillco Marca"], "Ambo": ["Ambo","Cayna","Colpas","Conchamarca","Huacar","San Francisco","San Rafael","Tomay Kichwa"], "Dos de Mayo": ["La Unión","Chuquis","Marias","Pachas","Quivilla","Ripan","Shunqui","Sillapata","Yanas"], "Huacaybamba": ["Huacaybamba","Canchabamba","Cochabamba","Pinra"], "Huamalíes": ["Llata","Arancay","Chavín de Pariarca","Jacas Grande","Jircán","Miraflores","Monzón","Punchao","Puños","Singa","Tantamayo"], "Leoncio Prado": ["Rupa-Rupa","Daniel Alomía Robles","Hermilio Valdizán","José Crespo y Castillo","Luyando","Mariano Dámaso Beraún","Pucayacu","Castillo Grande","Hermilio Valdizán"], "Marañón": ["Huacrachuco","Cholon","San Buenaventura"], "Pachitea": ["Panao","Chaglla","Molino","Umari"], "Puerto Inca": ["Puerto Inca","Codo del Pozuzo","Honoria","Tournavista","Yuyapichis"], "Lauricocha": ["Jesús","Baños","Jivia","Queropalca","Rondos","San Francisco de Asís","San Miguel de Cauri"], "Yarowilca": ["Chavinillo","Cahuac","Chacabamba","Aparicio Pomares","Jacas Chico","Obas","Pampamarca","Choras"]},
  "Ica": { "Ica": ["Ica","La Tinguiña","Los Aquijes","Ocucaje","Pachacutec","Parcona","Pueblo Nuevo","Salas","San José de Los Molinos","San Juan Bautista","Santiago","Subtanjalla","Tate","Yauca del Rosario"], "Chincha": ["Chincha Alta","Alto Larán","Chavín","Chincha Baja","El Carmen","Grocio Prado","Pueblo Nuevo","San Juan de Yanac","San Pedro de Huacarpana","Sunampe","Tambo de Mora"], "Nazca": ["Nazca","Changuillo","El Ingenio","Marcona","Vista Alegre"], "Palpa": ["Palpa","Llipata","Río Grande","Santa Cruz","Tibillo"], "Pisco": ["Pisco","Huancano","Humay","Independencia","Paracas","San Andrés","San Clemente","Tupac Amaru Inca"]},
  "Junín": { "Huancayo": ["Huancayo","Carhuacallanga","Chacapampa","Chicche","Chilca","Chongos Alto","Chupuro","Colca","Cullhuas","El Tambo","Huacrapuquio","Hualhuas","Huancan","Huasicancha","Huayucachi","Ingenio","Pariahuanca","Pilcomayo","Pucara","Quichuay","Quilcas","San Agustín","San Jerónimo de Tunán","Saño","Sapallanga","Sicaya","Santo Domingo de Acobamba","Viques"], "Chanchamayo": ["Chanchamayo","Perené","Pichanaqui","San Luis de Shuaro","San Ramón","Vitoc"], "Chupaca": ["Chupaca","Ahuac","Chongos Bajo","Huachac","Huamancaca Chico","San Juan de Iscos","San Juan de Jarpa","Tres de Diciembre","Yanacancha"], "Concepción": ["Concepción","Aco","Andamarca","Chambara","Cochas","Comas","Heroínas Toledo","Manzanares","Mariscal Castilla","Matahuasi","Mito","Nueve de Julio","Orcotuna","San José de Quero","Santa Rosa de Ocopa"], "Huancané": [], "Jauja": ["Jauja","Acolla","Apata","Ataura","Canchayllo","Curicaca","El Mantaro","Huamalí","Huaripampa","Huertas","Janjaillo","Julcán","Leonor Ordóñez","Llocllapampa","Marco","Masma","Masma Chicche","Molinos","Monobamba","Muqui","Muquiyauyo","Paca","Paccha","Pancan","Parco","Pomacancha","Ricran","San Lorenzo","San Pedro de Chunan","Sausa","Sincos","Tunan Marca","Yauli","Yauyos"], "Junín": ["Junín","Carhuamayo","Ondores","Ulcumayo"], "Oroya": [], "Satipo": ["Satipo","Coviriali","Llaylla","Mazamari","Pampa Hermosa","Pangoa","Río Negro","Río Tambo","Vizcatan del Ene"], "Tarma": ["Tarma","Acobamba","Huaricolca","Huasahuasi","La Unión","Palca","Palcamayo","San Pedro de Cajas","Tapo"], "Yauli": ["La Oroya","Chacapalpa","Huay-Huay","Marcapomacocha","Morococha","Paccha","Santa Bárbara de Carhuacayán","Santa Rosa de Sacco","Suitucancha","Yauli"]},
  "La Libertad": { "Trujillo": ["Trujillo","El Porvenir","Florencia de Mora","Huanchaco","La Esperanza","Laredo","Moche","Poroto","Salaverry","Simbal","Victor Larco Herrera"], "Ascope": ["Ascope","Chocope","Chicama","Magdalena de Cao","Paiján","Rázuri","Santiago de Cao","Casa Grande"], "Bolívar": ["Bolívar","Bambamarca","Condormarca","Longotea","Uchumarca","Ucuncha"], "Chepén": ["Chepén","Pacanga","Pueblo Nuevo"], "Julcán": ["Julcán","Calamarca","Carabamba","Huaso"], "Otuzco": ["Otuzco","Agallpampa","Charat","Huaranchal","La Cuesta","Mache","Paranday","Salpo","Sinsicap","Usquil"], "Pacasmayo": ["San Pedro de Lloc","Guadalupe","Jequetepeque","Pacasmayo","San José"], "Pataz": ["Tayabamba","Buldibuyo","Chillia","Huaylillas","Huancaspata","Huayo","Ongon","Parcoy","Pataz","Pías","Santiago de Challas","Taurija","Urpay"], "Sánchez Carrión": ["Huamachuco","Chugay","Cochorco","Curgos","Marcabal","Sanagoran","Sarin","Sartimbamba"], "Santiago de Chuco": ["Santiago de Chuco","Angasmarca","Cachicadan","Mollebamba","Mollepata","Quiruvilca","Santa Cruz de Chuca","Sitabamba"], "Gran Chimú": ["Cascas","Lucma","Marmot","Sayapullo"], "Virú": ["Virú","Chao","Guadalupito"]},
  "Lambayeque": { "Chiclayo": ["Chiclayo","Cayaltí","Chongoyape","Eten","Eten Puerto","José Leonardo Ortiz","La Victoria","Lagunas","Monsefú","Nueva Arica","Oyotún","Picsi","Pimentel","Reque","Santa Rosa","Saña","Zaña","Tumán","Pomalca","Pátapo","Pucalá"], "Ferreñafe": ["Ferreñafe","Cañaris","Incahuasi","Manuel Antonio Mesones Muro","Pitipo","Pueblo Nuevo"], "Lambayeque": ["Lambayeque","Chochope","Illimo","Jayanca","Mochumí","Mórrope","Motupe","Olmos","Pacora","Salas","San José","Túcume"]},
  "Lima": { "Lima": ["Lima","Ancón","Ate","Barranco","Breña","Carabayllo","Chaclacayo","Chorrillos","Cieneguilla","Comas","El Agustino","Independencia","Jesús María","La Molina","La Victoria","Lince","Los Olivos","Lurigancho","Lurín","Magdalena del Mar","Magdalena Vieja","Miraflores","Pachacámac","Pucusana","Pueblo Libre","Puente Piedra","Punta Hermosa","Punta Negra","Rímac","San Bartolo","San Borja","San Isidro","San Juan de Lurigancho","San Juan de Miraflores","San Luis","San Martín de Porres","San Miguel","Santa Anita","Santa María del Mar","Santa Rosa","Santiago de Surco","Surquillo","Villa El Salvador","Villa María del Triunfo"], "Barranca": ["Barranca","Ámbar","Barranca","Paramonga","Pativilca","Supe","Supe Puerto"], "Cajatambo": ["Cajatambo","Copa","Gorgor","Huancapon","Manas"], "Cañete": ["San Vicente de Cañete","Asia","Calango","Cerro Azul","Chilca","Coayllo","Imperial","Lunahuaná","Mala","Nuevo Imperial","Pacaran","Quilmaná","San Antonio","San Luis","Santa Cruz de Flores","Zúñiga"], "Canta": ["Canta","Arahuay","Huamantanga","Huaros","Lachaqui","San Buenaventura","Santa Rosa de Quives"], "Huaral": ["Huaral","Atavillos Alto","Atavillos Bajo","Aucallama","Chancay","Ihuarí","Lampian","Pacaraos","San Miguel de Acos","Santa Cruz de Andamarca","Sumbilca","Veintisiete de Noviembre"], "Huarochirí": ["Matucana","Antioquía","Callahuanca","Carampoma","Chicla","Cuenca","Huachupampa","Huanza","Huarochirí","Lahuaytambo","Langa","Laraos","Mariatana","Ricardo Palma","San Andrés de Tupicocha","San Antonio","San Damián","San Juan de Iris","San Juan de Tantaranche","San Lorenzo de Quinti","San Mateo","San Mateo de Otao","San Pedro de Casta","San Pedro de Huancayre","Sangallaya","Santa Cruz de Cocachacra","Santa Eulalia","Santiago de Anchucaya","Santiago de Tuna","Santo Domingo de Los Olleros","Surco"], "Huaura": ["Huacho","Ambar","Caleta de Carquín","Checras","Hualmay","Huaura","Leoncio Prado","Paccho","Santa Leonor","Santa María","Sayan","Vegueta"], "Oyón": ["Oyón","Andajes","Caujul","Cochamarca","Navan","Pachangara"], "Yauyos": ["Yauyos","Alis","Allauca","Ayauca","Ayaviri","Azángaro","Cacra","Carania","Catahuasi","Chocos","Cochas","Colonia","Hongos","Huampará","Huancaya","Huángascar","Huantán","Huañec","Laraos","Lincha","Madeán","Miraflores","Omas","Putinza","Quinches","Quinocay","San Joaquín","San Pedro de Pilas","Tanta","Tauripampa","Tomas","Tupe","Viñac","Vitis"]},
  "Loreto": { "Maynas": ["Iquitos","Alto Nanay","Fernando Lores","Indiana","Las Amazonas","Mazan","Napo","Punchana","Torres Causana","Belén","San Juan Bautista"], "Alto Amazonas": ["Yurimaguas","Balsapuerto","Jeberos","Lagunas","Santa Cruz","Teniente César López Rojas"], "Loreto": ["Nauta","Parinari","Tigre","Trompeteros","Urarinas"], "Mariscal Ramón Castilla": ["Ramón Castilla","Pebas","Yavari","San Pablo"], "Putumayo": ["Putumayo","Rosa Panduro","Teniente Manuel Clavero","Yaguas"], "Requena": ["Requena","Alto Tapiche","Capelo","Emilio San Martín","Maquia","Puinahua","Saquena","Soplin","Tapiche","Jenaro Herrera","Yaquerana"], "Ucayali": ["Contamana","Inahuaya","Padre Márquez","Pampa Hermosa","Sarayacu","Vargas Guerra"], "Datem del Marañón": ["San Lorenzo","Andoas","Barranca","Cahuapanas","Manseriche","Morona"], "Putumayo": []},
  "Madre de Dios": { "Tambopata": ["Tambopata","Inambari","Las Piedras","Laberinto"], "Manu": ["Manu","Fitzcarrald","Madre de Dios","Huepetuhe"], "Tahuamanu": ["Iñapari","Iberia","Tahuamanu"]},
  "Moquegua": { "Mariscal Nieto": ["Moquegua","Carumas","Cuchumbaya","Samegua","San Cristóbal","Torata"], "General Sánchez Cerro": ["Omate","Chojata","Coalaque","Ichuña","La Capilla","Lloque","Matalaque","Puquina","Quinistaquillas","Ubinas","Yunga"], "Ilo": ["Ilo","El Algarrobal","Pacocha"]},
  "Pasco": { "Pasco": ["Chaupimarca","Huachón","Huariaca","Huayllay","Ninacaca","Pallanchacra","Paucartambo","San Francisco de Asís de Yarusyacán","Simón Bolívar","Ticlacayán","Tinyahuarco","Vicco","Yanacancha"], "Daniell Alcides Carrión": ["Yanahuanca","Chacayan","Goyllarisquizga","Paucar","San Pedro de Pillao","Santa Ana de Tusi","Tapuc","Vilcabamba"], "Oxapampa": ["Oxapampa","Chontabamba","Huancabamba","Palcazu","Pozuzo","Puerto Bermúdez","Villa Rica","Constitución"]},
  "Piura": { "Piura": ["Piura","Castilla","Catacaos","Cura Mori","El Tallán","La Arena","La Unión","Las Lomas","Tambo Grande","Veintiséis de Octubre"], "Ayabaca": ["Ayabaca","Frias","Jilili","Lagunas","Montero","Pacaipampa","Paimas","Sapillica","Sicchez","Suyo"], "Huancabamba": ["Huancabamba","Canchaque","El Carmen de la Frontera","Huarmaca","Lalaquiz","San Miguel del Faique","Sondor","Sondorillo"], "Morropón": ["Chulucanas","Buenos Aires","Chalaco","La Matanza","Morropón","Salitral","San Juan de Bigote","Santa Catalina de Mossa","Santo Domingo","Yamango"], "Paita": ["Paita","Amotape","Arenal","Colan","La Huaca","Tamarindo","Vichayal"], "Sullana": ["Sullana","Bellavista","Ignacio Escudero","Lancones","Marcavelica","Miguel Checa","Querecotillo","Salitral"], "Talara": ["Pariñas","El Alto","La Brea","Lobitos","Los Órganos","Mancora"], "Sechura": ["Sechura","Bellavista de la Unión","Bernal","Cristo Nos Valga","Rinconada Llicuar","Vice"]},
  "Puno": { "Puno": ["Puno","Acora","Amantani","Atuncolla","Capachica","Chucuito","Coata","Huata","Mañazo","Paucarcolla","Pichacani","Plateria","San Antonio","Tiquillaca","Vilque"], "Azángaro": ["Azángaro","Achaya","Arapa","Asillo","Caminaca","Chupa","José Domingo Choquehuanca","Muñani","Potoni","Saman","San Antón","San José","San Juan de Salinas","Santiago de Pupuja","Tirapata"], "Carabaya": ["Macusani","Ajoyani","Ayapata","Coasa","Corani","Crucero","Ituata","Ollachea","San Gabán","Usicayos"], "Chucuito": ["Juli","Desaguadero","Huacullani","Kelluyo","Pisacoma","Pomata","Zepita"], "El Collao": ["Ilave","Capazo","Pilcuyo","Santa Rosa","Conduriri"], "Huancané": ["Huancané","Cojata","Huatasani","Inchupalla","Pusi","Rosaspata","Taraco","Vilquechico"], "Lampa": ["Lampa","Cabanilla","Calapuja","Nicasio","Ocuviri","Palca","Paratia","Pucara","Santa Lucía","Vilavila"], "Melgar": ["Ayaviri","Antauta","Cupi","Llalli","Macari","Nuñoa","Orurillo","Santa Rosa","Umachiri"], "Moho": ["Moho","Conima","Huayrapata","Tilali"], "San Antonio de Putina": ["Putina","Ananea","Pedro Vilca Apaza","Quilcapuncu","Sina"], "San Román": ["Juliaca","Cabana","Cabanillas","Caracoto","San Miguel"], "Sandia": ["Sandia","Cuyocuyo","Limbani","Patambuco","Phara","Quiaca","San Juan del Oro","Yanahuaya","Alto Inambari","Sandia"], "Yunguyo": ["Yunguyo","Anapia","Copani","Cuturapi","Ollaraya","Tinicachi","Unicachi"]},
  "San Martín": { "Moyobamba": ["Moyobamba","Calzada","Habana","Jepelacio","Soritor","Yantalo"], "Bellavista": ["Bellavista","Alto Biavo","Bajo Biavo","Huallaga","San Pablo","Sinsicap"], "El Dorado": ["San José de Sisa","Agua Blanca","San Martín","Santa Rosa","Shatoja"], "Huallaga": ["Saposoa","Alto Saposoa","El Eslabón","Piscoyacu","Sacanche","Tingo de Saposoa"], "Lamas": ["Lamas","Alonso de Alvarado","Barranquita","Caynarachi","Cuñumbuqui","Pinto Recodo","Rumisapa","San Roque de Cumbaza","Shanao","Tabalosos","Zapatero"], "Mariscal Cáceres": ["Juanjuí","Campanilla","Huicungo","Pachiza","Pajarillo"], "Picota": ["Picota","Buenos Aires","Caspizapa","Pilluana","Pucacaca","San Cristóbal","San Hilarión","Shapaja","Tingo de Ponaza"], "Rioja": ["Rioja","Awajún","Elías Soplin Vargas","Nueva Cajamarca","Pardo Miguel","Posic","San Fernando","Yuracyacu"], "San Martín": ["Tarapoto","Alberto Leveau","Cacatachi","Chazuta","Chipurana","El Porvenir","Huimbayoc","Juan Guerra","La Banda de Shilcayo","Morales","Papaplaya","San Antonio","Sauce","Shapaja"], "Tocache": ["Tocache","Nuevo Progreso","Pólvora","Shunte","Uchiza"]},
  "Tacna": { "Tacna": ["Tacna","Alto de la Alianza","Calana","Ciudad Nueva","Inclán","Pachia","Palca","Pocollay","Sama","Coronel Gregorio Albarracín Lanchipa"], "Candarave": ["Candarave","Cairani","Camilaca","Curibaya","Huanuara","Quilahuani"], "Jorge Basadre": ["Locumba","Ilabaya","Ite"], "Tarata": ["Tarata","Estique","Estique-Pampa","Sitajara","Susapaya","Tarucachi","Ticaco"]},
  "Tumbes": { "Tumbes": ["Tumbes","Corrales","La Cruz","Pampas de Hospital","San Jacinto","San Juan de la Virgen"], "Contralmirante Villar": ["Zorritos","Casitas","Canoas de Punta Sal"], "Zarumilla": ["Zarumilla","Aguas Verdes","Matapalo","Papayal"]},
  "Ucayali": { "Coronel Portillo": ["Callería","Campoverde","Iparía","Masisea","Yarinacocha","Nueva Requena","Manantay"], "Atalaya": ["Raymondi","Sepahua","Tahuania","Yurúa"], "Padre Abad": ["Padre Abad","Irazola","Curimaná","Neshuya","Alexander Von Humboldt"], "Purús": ["Purus"]}
};

// ── INITIAL DATA ──────────────────────────────────────────────────────────────
const ADMIN_USER = "admin";
const ADMIN_PASS = "fullness2024";

const INITIAL_DATA = {
  storeName: "Vida Natural",
  distributorName: "Ana Torres",
  whatsapp: "51987654321",
  address: "Av. Los Jardines 245, Lima",
  instagram: "",
  facebook: "",
  tiktok: "",
  twitter: "",
  linkedin: "",
  heroImage: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=1600&h=900&fit=crop",
  heroTitle: "Cuida tu piel con lo mejor de la naturaleza",
  heroScript: "transforma tu bienestar",
  heroSubtitle: "Productos 100% naturales de Fullness Global para tu belleza y salud. Sin químicos, sin compromiso con tu bienestar.",
  heroTrust: [
    { icon: "🌿", text: "100% Natural" },
    { icon: "✓", text: "Sin químicos" },
    { icon: "🚚", text: "Envío seguro" },
    { icon: "⭐", text: "Garantizado" },
  ],
  banners: [
    { id: 1, url: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200&h=400&fit=crop", caption: "Nuevos productos de temporada — hasta 30% de descuento" },
    { id: 2, url: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&h=400&fit=crop", caption: "Envíos a todo el Perú" },
  ],
  testimonials: [
    { id: 1, name: "María García", text: "El FullFit cambió mi vida. En 3 semanas noté más energía y bajé 4 kilos. Lo recomiendo a todas mis amigas.", rating: 5, mediaUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=750&fit=crop", mediaType: "image" },
    { id: 2, name: "Lucía Ríos", text: "El Colágeno Hidrolizado es increíble. Mi piel se ve más firme y luminosa. Sigo pidiéndolo cada mes.", rating: 5, mediaUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=800&fit=crop", mediaType: "image" },
    { id: 3, name: "Carmen Torres", text: "Excelente atención y productos de calidad. El envío fue rapidísimo y todo llegó perfectamente empacado.", rating: 5, mediaUrl: "", mediaType: "none" },
  ],
  distributor: {
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=600&fit=crop",
    name: "Ana Torres",
    title: "Distribuidora Oficial Fullness Global",
    bio: "Hola, soy Ana 👋 Empecé con Fullness Global hace 3 años buscando soluciones naturales para mi familia. Hoy ayudo a cientos de personas a transformar su bienestar con productos que realmente funcionan. Mi misión es acompañarte en cada paso de tu camino hacia una vida más saludable.",
    yearsExp: 3,
    clients: 200,
    certified: true,
    instagram: "",
    facebook: "",
    tiktok: "",
  },
  offerEndDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
  offerText: "¡Oferta especial de lanzamiento!",
  coupons: [
    { code: "NATURAL10", discount: 10, type: "percent" },
    { code: "BIENVENIDA", discount: 20, type: "soles" },
  ],
  products: [
    { id: 1, name: "FullFit", category: "Nutrición", price: 89, originalPrice: 120, image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=600&fit=crop", description: "Suplemento con L-carnitina y fibra para potenciar tu entrenamiento y metabolismo de grasas.", features: ["L-carnitina natural", "Fibra vegetal", "Sin azúcar añadida", "30 porciones"], badge: "Más vendido", visible: true, featured: true, stock: 24, media: [
      { type: "image", url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop", caption: "Resultados visibles desde la primera semana de uso constante" },
      { type: "image", url: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=600&fit=crop", caption: "Combínalo con una alimentación balanceada para mejores resultados" },
      { type: "youtube", url: "https://www.youtube.com/embed/dQw4w9WgXcQ", caption: "Mira cómo preparar tu batido FullFit paso a paso" },
    ] },
    { id: 2, name: "Colágeno Hidrolizado", category: "Nutrición", price: 75, originalPrice: 99, image: "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=600&h=600&fit=crop", description: "Colágeno de alta absorción para piel, uñas y articulaciones con vitamina C.", features: ["Alta biodisponibilidad", "Con vitamina C", "Piel radiante", "Articulaciones fuertes"], badge: "Nuevo", visible: true, featured: false, stock: 15, media: [] },
    { id: 3, name: "Crema de Árnica", category: "Cuidado Personal", price: 45, originalPrice: 60, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=600&fit=crop", description: "Crema natural a base de árnica para alivio de dolores musculares y venas cansadas.", features: ["Árnica natural", "Alivio inmediato", "Anti-inflamatorio", "Para todo tipo de piel"], badge: "", visible: true, featured: false, stock: 8, media: [] },
    { id: 4, name: "Perfume Prestige", category: "Perfumería", price: 110, originalPrice: 150, image: "https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&h=600&fit=crop", description: "Fragancia exclusiva con notas florales y amaderadas de larga duración.", features: ["50ml", "Duración 8+ horas", "Notas florales", "Certificado natural"], badge: "Exclusivo", visible: true, featured: false, stock: 20, media: [] },
  ],
  orders: [
    { id: "ORD-001", client: "Pedro Lara", phone: "51912345678", items: [{name:"FullFit",qty:2,price:89}], total: 178, date: "2026-03-01", status: "Cerrado", notes: "", delivery: "Delivery", address: "Av. Lima 123", district: "Miraflores", province: "Lima", department: "Lima" },
    { id: "ORD-002", client: "Lucía Vera", phone: "51923456789", items: [{name:"Colágeno Hidrolizado",qty:1,price:75}], total: 75, date: "2026-03-05", status: "Pendiente", notes: "", delivery: "Recojo", address: "", district: "San Isidro", province: "Lima", department: "Lima" },
  ],
  clients: [
    { id: "CLI-001", name: "Pedro Lara", phone: "51912345678", email: "pedro@email.com", city: "Lima", orders: 1 },
    { id: "CLI-002", name: "Lucía Vera", phone: "51923456789", email: "lucia@email.com", city: "Arequipa", orders: 2 },
  ],
};

// ── HELPERS ───────────────────────────────────────────────────────────────────
function compressImage(file, maxW = 1200, quality = 0.78) {
  return new Promise((res) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, maxW / img.width);
      const w = img.width * scale;
      const h = img.height * scale;
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      canvas.toBlob((blob) => {
        const out = URL.createObjectURL(blob);
        res({ url: out, size: blob.size, savedKB: Math.round((file.size - blob.size) / 1024) });
      }, "image/jpeg", quality);
    };
    img.src = url;
  });
}

function Star({ filled }) {
  return <span style={{ color: filled ? "#F59E0B" : "#D1FAE5", fontSize: "1rem" }}>★</span>;
}

function useScrollFadeIn() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-in");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  });
}

// ── CHECKOUT MODAL ────────────────────────────────────────────────────────────
function CheckoutModal({ cart, whatsapp, appliedCoupon, onClose, onOrderPlaced }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", dni: "", delivery: "Delivery", dept: "", prov: "", dist: "", address: "", reference: "", notes: "" });
  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = appliedCoupon ? (appliedCoupon.type === "percent" ? subtotal * appliedCoupon.discount / 100 : appliedCoupon.discount) : 0;
  const total = Math.max(0, subtotal - discount);

  const provinces = form.dept ? Object.keys(PERU_UBIGEO[form.dept] || {}) : [];
  const districts = form.dept && form.prov ? PERU_UBIGEO[form.dept][form.prov] || [] : [];

  const send = () => {
    if (!form.name || !form.phone || !form.dept || !form.prov || !form.dist) { alert("Completa los campos obligatorios."); return; }
    const items = cart.map(i => `  • ${i.name} x${i.qty} — S/ ${(i.price * i.qty).toFixed(2)}`).join("\n");
    const loc = `${form.dist}, ${form.prov}, ${form.dept}`;
    const msg = `🛒 *NUEVO PEDIDO*\n\n*Productos:*\n${items}\n\n*Subtotal:* S/ ${subtotal.toFixed(2)}${discount > 0 ? `\n*Descuento:* -S/ ${discount.toFixed(2)}` : ""}\n*TOTAL: S/ ${total.toFixed(2)}*\n\n*Cliente:*\n• Nombre: ${form.name}\n• WhatsApp: ${form.phone}${form.email ? `\n• Email: ${form.email}` : ""}${form.dni ? `\n• DNI: ${form.dni}` : ""}\n\n*Entrega:* ${form.delivery}\n• Ubicación: ${loc}${form.address ? `\n• Dirección: ${form.address}` : ""}${form.reference ? `\n• Referencia: ${form.reference}` : ""}${form.notes ? `\n\n*Notas:* ${form.notes}` : ""}`;
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");

    // Save order + client to data
    const orderId = `PED-${Date.now()}`;
    const now = new Date().toLocaleDateString("es-PE");
    const order = {
      id: orderId,
      date: now,
      client: form.name,
      phone: form.phone,
      email: form.email,
      address: form.address,
      district: form.dist,
      province: form.prov,
      department: form.dept,
      delivery: form.delivery,
      items: cart.map(i => ({ name: i.name, qty: i.qty, price: i.price })),
      total: total.toFixed(2),
      status: "Pendiente",
      coupon: appliedCoupon?.code || null,
    };
    const client = { name: form.name, phone: form.phone, email: form.email, dni: form.dni };
    if (onOrderPlaced) onOrderPlaced(order, client);

    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="checkout-modal">
        <div className="checkout-header">
          <p className="checkout-title">Finalizar Pedido</p>
          <button className="cart-close" onClick={onClose}>✕</button>
        </div>
        <div className="checkout-body">
          {/* Delivery toggle */}
          <p className="checkout-section-title">Tipo de entrega</p>
          <div className="delivery-toggle">
            {["Delivery","Recojo en tienda"].map(t => (
              <button key={t} className={`delivery-btn${form.delivery === t ? " active" : ""}`} onClick={() => setF("delivery", t)}>
                {t === "Delivery" ? "🚚" : "🏪"} {t}
              </button>
            ))}
          </div>

          {/* Personal data */}
          <p className="checkout-section-title">Datos personales</p>
          <div className="form-grid">
            <div className="fg full"><label>Nombre completo *</label><input value={form.name} onChange={e => setF("name", e.target.value)} placeholder="Tu nombre completo" /></div>
            <div className="fg"><label>WhatsApp *</label><input value={form.phone} onChange={e => setF("phone", e.target.value)} placeholder="987654321" /></div>
            <div className="fg"><label>Email</label><input type="email" value={form.email} onChange={e => setF("email", e.target.value)} placeholder="tucorreo@email.com" /></div>
            <div className="fg"><label>DNI</label><input value={form.dni} onChange={e => setF("dni", e.target.value.replace(/\D/g,"").slice(0,8))} placeholder="12345678" maxLength={8} /></div>
          </div>

          {/* Ubigeo */}
          <p className="checkout-section-title">Ubicación *</p>
          <div className="ubigeo-grid">
            <div className="fg">
              <label>Departamento</label>
              <select value={form.dept} onChange={e => setF("dept", e.target.value) || setF("prov","") || setF("dist","")}>
                <option value="">Seleccionar</option>
                {Object.keys(PERU_UBIGEO).map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="fg">
              <label>Provincia</label>
              <select value={form.prov} onChange={e => setF("prov", e.target.value) || setF("dist","")} disabled={!form.dept}>
                <option value="">Seleccionar</option>
                {provinces.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div className="fg">
              <label>Distrito</label>
              <select value={form.dist} onChange={e => setF("dist", e.target.value)} disabled={!form.prov}>
                <option value="">Seleccionar</option>
                {districts.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
          </div>

          {/* Address if delivery */}
          {form.delivery === "Delivery" && (
            <>
              <p className="checkout-section-title">Dirección de entrega</p>
              <div className="form-grid">
                <div className="fg full"><label>Dirección exacta</label><input value={form.address} onChange={e => setF("address", e.target.value)} placeholder="Av. Los Jardines 245, Dpto 3B" /></div>
                <div className="fg full"><label>Referencia</label><input value={form.reference} onChange={e => setF("reference", e.target.value)} placeholder="Frente al parque, edificio azul" /></div>
              </div>
            </>
          )}

          {/* Notes */}
          <p className="checkout-section-title">Notas adicionales</p>
          <div className="fg"><textarea value={form.notes} onChange={e => setF("notes", e.target.value)} placeholder="Alguna indicación especial para tu pedido..." /></div>

          {/* Summary */}
          <div className="checkout-summary">
            <p className="checkout-summary-title">Resumen del pedido</p>
            {cart.map(i => (
              <div key={i.id} className="checkout-summary-item">
                <span>{i.name} x{i.qty}</span>
                <span style={{ fontWeight: 700 }}>S/ {(i.price * i.qty).toFixed(2)}</span>
              </div>
            ))}
            {discount > 0 && (
              <div className="checkout-summary-item" style={{ color: "var(--ok)" }}>
                <span>Descuento cupón</span><span>-S/ {discount.toFixed(2)}</span>
              </div>
            )}
            <div className="checkout-summary-total">
              <span>Total</span><span>S/ {total.toFixed(2)}</span>
            </div>
          </div>

          <button className="btn-whatsapp" onClick={send}>
            <span>💬</span> Confirmar por WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}

// ── CART DRAWER ───────────────────────────────────────────────────────────────
function CartDrawer({ cart, onClose, onQty, onRemove, onClear, onCheckout, coupons }) {
  const [couponInput, setCouponInput] = useState("");
  const [applied, setApplied] = useState(null);
  const [couponMsg, setCouponMsg] = useState(null);

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = applied ? (applied.type === "percent" ? subtotal * applied.discount / 100 : applied.discount) : 0;
  const total = Math.max(0, subtotal - discount);

  const applyCoupon = () => {
    const found = coupons.find(c => c.code.toUpperCase() === couponInput.toUpperCase().trim());
    if (found) { setApplied(found); setCouponMsg({ ok: true, text: `✓ Cupón aplicado: ${found.type === "percent" ? `${found.discount}%` : `S/ ${found.discount}`} de descuento` }); }
    else { setApplied(null); setCouponMsg({ ok: false, text: "Cupón no válido" }); }
  };

  return (
    <>
      <div className="cart-overlay" onClick={onClose} />
      <div className="cart-drawer">
        <div className="cart-header">
          <p className="cart-title">🛒 Mi carrito <span style={{ color: "var(--text-muted)", fontWeight: 400, fontSize: ".85rem" }}>({cart.reduce((s,i)=>s+i.qty,0)} productos)</span></p>
          <button className="cart-close" onClick={onClose}>✕</button>
        </div>
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div className="cart-item-info">
                <p className="cart-item-name">{item.name}</p>
                <p className="cart-item-price">S/ {item.price.toFixed(2)}</p>
                <div className="cart-item-actions">
                  <button className="qty-btn" onClick={() => onQty(item.id, item.qty - 1)}>−</button>
                  <span className="qty-num">{item.qty}</span>
                  <button className="qty-btn" onClick={() => onQty(item.id, item.qty + 1)}>+</button>
                  <button className="cart-item-del" onClick={() => onRemove(item.id)}>🗑</button>
                </div>
              </div>
              <span className="cart-item-sub">S/ {(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="cart-footer">
          <div className="cart-coupon-row">
            <input className="cart-coupon-input" placeholder="Código de cupón" value={couponInput} onChange={e => setCouponInput(e.target.value)} onKeyDown={e => e.key === "Enter" && applyCoupon()} />
            <button className="btn-coupon" onClick={applyCoupon}>Aplicar</button>
          </div>
          {couponMsg && <p className={couponMsg.ok ? "coupon-ok" : "coupon-err"}>{couponMsg.text}</p>}
          {discount > 0 && <div className="cart-discount-row"><span>Descuento aplicado</span><span>-S/ {discount.toFixed(2)}</span></div>}
          <div className="cart-total-row">
            <span className="cart-total-label">Total</span>
            <span className="cart-total-amount">S/ {total.toFixed(2)}</span>
          </div>
          <button className="btn-checkout" onClick={() => onCheckout(applied)}>Finalizar pedido →</button>
          <button className="btn-clear-cart" onClick={onClear}>Vaciar carrito</button>
        </div>
      </div>
    </>
  );
}

// ── PROMO BANNERS CAROUSEL ────────────────────────────────────────────────────
function PromoBannersCarousel({ banners }) {
  const trackRef = useRef(null);
  const scroll = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const cardW = track.querySelector(".promo-banner-card")?.offsetWidth || 680;
    track.scrollBy({ left: dir * (cardW + 20), behavior: "smooth" });
  };
  return (
    <div className="promo-banners-wrap fade-in">
      {banners.length > 1 && <button className="carousel-arrow left" onClick={() => scroll(-1)}>‹</button>}
      <div className="promo-banners-track" ref={trackRef}>
        {banners.map(b => (
          <div key={b.id} className="promo-banner-card">
            <img src={b.url} alt={b.caption} />
            {b.caption && <p className="promo-banner-caption">{b.caption}</p>}
          </div>
        ))}
      </div>
      {banners.length > 1 && <button className="carousel-arrow right" onClick={() => scroll(1)}>›</button>}
    </div>
  );
}

// ── OFFER BANNER COMPONENT ────────────────────────────────────────────────────
function OfferBanner({ offerText, endDate, whatsapp }) {
  const [timeLeft, setTimeLeft] = useState({});
  useEffect(() => {
    const calc = () => {
      const diff = new Date(endDate) - new Date();
      if (diff <= 0) return setTimeLeft({ d:0, h:0, m:0, s:0 });
      setTimeLeft({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    calc();
    const t = setInterval(calc, 1000);
    return () => clearInterval(t);
  }, [endDate]);

  const pad = n => String(n).padStart(2, "0");

  return (
    <section className="offer-banner">
      <div className="offer-banner-inner container">
        <p className="offer-banner-text">⚡ Oferta por tiempo limitado</p>
        <h2 className="offer-banner-title">{offerText}</h2>
        <div className="offer-countdown">
          {[["d","Días"],["h","Horas"],["m","Min"],["s","Seg"]].map(([k, label], i) => (
            <>
              {i > 0 && <span key={`sep-${k}`} className="countdown-sep">:</span>}
              <div key={k} className="countdown-unit">
                <span className="countdown-num">{pad(timeLeft[k] ?? 0)}</span>
                <span className="countdown-label">{label}</span>
              </div>
            </>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── TESTIMONIALS CAROUSEL ─────────────────────────────────────────────────────
function TestimonialsCarousel({ testimonials }) {
  const trackRef = useRef(null);
  const scroll = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const cardW = track.querySelector(".testimonial-card")?.offsetWidth || 300;
    track.scrollBy({ left: dir * (cardW + 24), behavior: "smooth" });
  };
  return (
    <div className="testimonials-carousel-wrap">
      {testimonials.length > 3 && <button className="carousel-arrow left" onClick={() => scroll(-1)}>‹</button>}
      <div className="testimonials-track" ref={trackRef}>
        {testimonials.map(t => <TestimonialCard key={t.id} t={t} />)}
      </div>
      {testimonials.length > 3 && <button className="carousel-arrow right" onClick={() => scroll(1)}>›</button>}
    </div>
  );
}

// ── TESTIMONIAL CARD COMPONENT ────────────────────────────────────────────────
function TestimonialCard({ t }) {
  const [lightbox, setLightbox] = useState(null);
  const initials = t.name.split(" ").map(w => w[0]).join("").slice(0,2).toUpperCase();
  return (
    <>
      <div className="testimonial-card">
        {/* Media */}
        {t.mediaUrl && t.mediaType !== "none" && (
          <div className="testimonial-media-wrap" onClick={() => setLightbox(t)}>
            {t.mediaType === "image"
              ? <img src={t.mediaUrl} alt={t.name} />
              : <div style={{ aspectRatio: "16/9", background: "#1a2e1f", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div className="testimonial-play-btn"><div className="testimonial-play-icon">▶</div></div>
                </div>
            }
            {t.mediaType !== "image" && (
              <div className="testimonial-play-btn"><div className="testimonial-play-icon">▶</div></div>
            )}
          </div>
        )}
        {!t.mediaUrl && (
          <div className="testimonial-media-placeholder">💬</div>
        )}
        <div className="testimonial-body">
          <div className="testimonial-stars">
            {[1,2,3,4,5].map(i => <Star key={i} filled={i <= t.rating} />)}
          </div>
          <p className="testimonial-text">{t.text}</p>
          <div className="testimonial-author">
            <div className="testimonial-avatar">{initials}</div>
            <div>
              <p className="testimonial-name">{t.name}</p>
              <p className="testimonial-verified">✓ Cliente verificado</p>
            </div>
          </div>
        </div>
      </div>
      {lightbox && (
        <div className="lightbox-overlay" onClick={() => setLightbox(null)}>
          <div className="lightbox-inner" onClick={e => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
            <div className="lightbox-media">
              {t.mediaType === "image" && <img src={t.mediaUrl} alt={t.name} />}
              {t.mediaType === "youtube" && <iframe src={t.mediaUrl} title={t.name} allowFullScreen />}
              {t.mediaType === "video" && <video src={t.mediaUrl} controls autoPlay />}
            </div>
            <p className="lightbox-caption">{t.name} — {t.text}</p>
          </div>
        </div>
      )}
    </>
  );
}

// ── ALL PRODUCTS PAGE ─────────────────────────────────────────────────────────
function AllProductsPage({ data, onBack, onAddToCart, addedId, cartCount, onCartOpen }) {
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState("Todos");
  const [detailProduct, setDetailProduct] = useState(null);
  const searchRef = useRef(null);
  const [showSugg, setShowSugg] = useState(false);

  useEffect(() => { window.scrollTo(0,0); }, []);
  useEffect(() => {
    const h = e => { if (searchRef.current && !searchRef.current.contains(e.target)) setShowSugg(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const visible = data.products.filter(p => p.visible);
  const categories = ["Todos", ...Array.from(new Set(visible.map(p => p.category)))];
  const filtered = visible.filter(p => {
    const matchCat = activeCat === "Todos" || p.category === activeCat;
    const q = search.toLowerCase().trim();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  if (detailProduct) {
    return <ProductDetail product={detailProduct} data={data} onBack={() => setDetailProduct(null)}
      onAddToCart={onAddToCart} addedId={addedId} cart={[]} cartCount={cartCount}
      onCartOpen={onCartOpen} onViewDetail={p => { setDetailProduct(p); window.scrollTo(0,0); }} />;
  }

  return (
    <div className="all-products-page">
      <nav className="nav scrolled">
        <div className="nav-inner">
          <a className="nav-logo" href="#" onClick={e => { e.preventDefault(); onBack(); }}>
            <span className="nav-logo-leaf">🌿</span>
            <span className="nav-logo-text">
              <span className="nav-logo-name">{data.storeName}</span>
              <span className="nav-logo-sub">Fullness Global</span>
            </span>
          </a>
          <div className="nav-actions">
            <button className="nav-wa" onClick={() => window.open(`https://wa.me/${data.whatsapp}`, "_blank")}>💬 <span>WhatsApp</span></button>
            <button className="nav-cart" onClick={onCartOpen} style={{ color: "var(--text-dark)" }}>
              🛒{cartCount > 0 && <span className="nav-cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      </nav>

      <div style={{ position: "sticky", top: "64px", zIndex: 100, background: "rgba(250,247,240,.92)", backdropFilter: "blur(8px)", borderBottom: "1px solid var(--cream-dark)", padding: ".75rem 0" }}>
        <div className="container">
          <button className="detail-back" onClick={onBack}>← Volver a inicio</button>
        </div>
      </div>

      <div className="container" style={{ paddingTop: "2rem" }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <span className="section-eyebrow">Catálogo completo</span>
          <h1 className="section-title">Todos nuestros productos</h1>
          <div className="gold-line" style={{ margin: ".5rem auto 0" }} />
        </div>

        {/* Search */}
        <div className="products-search-bar" ref={searchRef} style={{ marginBottom: "1.25rem" }}>
          <div className="search-input-wrap">
            <span className="search-icon">🔍</span>
            <input className="search-input" placeholder="Buscar producto..."
              value={search} onChange={e => { setSearch(e.target.value); setShowSugg(true); }}
              onFocus={() => setShowSugg(true)} />
            {search && <button className="search-clear" onClick={() => setSearch("")}>✕</button>}
          </div>
        </div>

        {/* Category pills */}
        <div className="category-pills" style={{ marginBottom: "2rem" }}>
          {categories.map(cat => {
            const count = cat === "Todos" ? visible.length : visible.filter(p => p.category === cat).length;
            const icons = { "Todos":"🌿","Nutrición":"💊","Cuidado Personal":"✨","Perfumería":"🌸" };
            return (
              <button key={cat} className={`cat-pill${activeCat === cat ? " active" : ""}`}
                onClick={() => { setActiveCat(cat); setSearch(""); }}>
                {icons[cat] || "🍃"} {cat} <span className="cat-pill-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {filtered.length === 0
          ? <div className="no-results"><div className="no-results-icon">🔍</div><p>No hay productos para <strong>"{search}"</strong></p></div>
          : <div className="all-products-grid" style={{ paddingBottom: "4rem" }}>
              {filtered.map(p => (
                <div key={p.id} className="product-card-grid" onClick={() => setDetailProduct(p)}>
                  <div className="product-card-grid-img">
                    <img src={p.image} alt={p.name} />
                    {p.badge && <span className="featured-badge">{p.badge}</span>}
                    {p.featured && <span className="featured-label">Destacado</span>}
                  </div>
                  <div className="product-card-grid-body">
                    <p className="featured-cat">{p.category}</p>
                    <p style={{ fontFamily:"Montserrat,sans-serif", fontWeight:700, fontSize:"1rem", color:"var(--text-dark)", marginBottom:".4rem" }}>{p.name}</p>
                    <p style={{ fontSize:".82rem", color:"var(--text-light)", marginBottom:".75rem", display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" }}>{p.description}</p>
                    <div className="featured-price-row" style={{ marginBottom:".75rem" }}>
                      <span className="price-new" style={{ fontSize:"1.2rem" }}>S/ {p.price}</span>
                      {p.originalPrice && <span className="price-old">S/ {p.originalPrice}</span>}
                      {p.originalPrice && <span className="price-off">-{Math.round((p.originalPrice-p.price)/p.originalPrice*100)}%</span>}
                    </div>
                    <button className={`btn-cart${addedId === p.id ? " added" : ""}`}
                      style={{ width:"100%", justifyContent:"center", fontSize:".82rem", padding:".7rem" }}
                      onClick={e => { e.stopPropagation(); onAddToCart(p); }}>
                      {addedId === p.id ? "✓ Agregado" : "🛒 Agregar al carrito"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
        }
      </div>
    </div>
  );
}

// ── STORE VIEW ────────────────────────────────────────────────────────────────
function StoreView({ data, onNavigate, sharedCart, sharedAddToCart, sharedAddedId, sharedCartCount, onCartOpen, sharedSetCart, sharedCoupons }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [navScrolled, setNavScrolled] = useState(false);
  const [detailProduct, setDetailProduct] = useState(null);
  const heroRef = useRef(null);

  const cart = sharedCart;
  const addToCart = sharedAddToCart;
  const addedId = sharedAddedId;
  const cartCount = sharedCartCount;
  const setCart = sharedSetCart;

  useScrollFadeIn();

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Parallax hero
  useEffect(() => {
    const onScroll = () => {
      const bg = document.querySelector(".hero-bg-img");
      if (bg) bg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const setQty = (id, qty) => {
    if (qty <= 0) setCart(c => c.filter(i => i.id !== id));
    else setCart(c => c.map(i => i.id === id ? { ...i, qty } : i));
  };
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState("Todos");
  const [showSugg, setShowSugg] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handler = e => { if (searchRef.current && !searchRef.current.contains(e.target)) setShowSugg(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const visible = data.products.filter(p => p.visible);
  const categories = ["Todos", ...Array.from(new Set(visible.map(p => p.category)))];

  const filteredProducts = visible.filter(p => {
    const matchCat = activeCat === "Todos" || p.category === activeCat;
    const q = search.toLowerCase().trim();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const suggestions = search.trim().length > 0
    ? { products: visible.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())).slice(0, 3),
        categories: categories.filter(c => c !== "Todos" && c.toLowerCase().includes(search.toLowerCase())).slice(0, 3) }
    : null;

  const featured = filteredProducts.find(p => p.featured) || filteredProducts[0];
  const smalls = filteredProducts.filter(p => p.id !== featured?.id).slice(0, 3);

  if (detailProduct) {
    return <ProductDetail product={detailProduct} data={data} onBack={() => setDetailProduct(null)} onAddToCart={addToCart} addedId={addedId} navScrolled={navScrolled} cart={cart} cartCount={cartCount} onCartOpen={onCartOpen} onNavigate={onNavigate} onViewDetail={(p) => { setDetailProduct(p); window.scrollTo(0,0); }} />;
  }

  return (
    <>
      {/* NAV */}
      <nav className={`nav${navScrolled ? " scrolled" : ""}`}>
        <div className="nav-inner">
          <a className="nav-logo" href="#">
            <span className="nav-logo-leaf">🌿</span>
            <span className="nav-logo-text">
              <span className="nav-logo-name">{data.storeName}</span>
              <span className="nav-logo-sub">Fullness Global</span>
            </span>
          </a>
          <div className="nav-links">
            <button className="nav-link" onClick={() => document.getElementById("inicio")?.scrollIntoView({ behavior: "smooth" })}>Inicio</button>
            <button className="nav-link" onClick={() => document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" })}>Productos</button>
            <button className="nav-link" onClick={() => document.getElementById("testimonios")?.scrollIntoView({ behavior: "smooth" })}>Testimonios</button>
          </div>
          <div className="nav-actions">
            <button className="nav-wa" onClick={() => window.open(`https://wa.me/${data.whatsapp}`, "_blank")}>💬 <span>WhatsApp</span></button>
            <button className="nav-cart" onClick={onCartOpen}>
              🛒
              {cartCount > 0 && <span className="nav-cart-badge">{cartCount}</span>}
            </button>
            <button className="nav-admin" onClick={() => onNavigate("adminLogin")}>Admin</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="inicio" ref={heroRef}>
        <div className="hero-bg">
          <div className="hero-bg-img" style={{ backgroundImage: `url(${data.heroImage})` }} />
        </div>
        <div className="hero-deco hero-deco-1" />
        <div className="hero-deco hero-deco-2" />
        <div className="hero-deco hero-deco-3" />

        <div className="hero-inner">
          <div className="hero-left">
            <div className="hero-eyebrow">
              <span>🌿</span> Distribuidora Oficial Fullness Global
            </div>
            <h1 className="hero-title">
              {data.heroTitle.split(" ").slice(0, 3).join(" ")}
              <span>{data.heroTitle.split(" ").slice(3).join(" ")}</span>
            </h1>
            <span className="hero-script">{data.heroScript}</span>
            <p className="hero-sub">{data.heroSubtitle}</p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" })}>
                Ver productos ↓
              </button>
              <button className="btn-outline-white" onClick={() => window.open(`https://wa.me/${data.whatsapp}`, "_blank")}>
                💬 Contactar
              </button>
            </div>
            <div className="hero-trust">
              {data.heroTrust.map((t, i) => (
                <div key={i} className="trust-item">
                  <div className="trust-icon">{t.icon}</div>
                  <span>{t.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-img-wrap">
              <div className="hero-img-circle">
                <span className="hero-img-placeholder">🌿</span>
              </div>
              <div className="hero-float-card hero-float-card-1">
                <span className="hero-float-icon">🌱</span>
                <div className="hero-float-text">
                  <p>100% Natural</p>
                  <p>Sin químicos dañinos</p>
                </div>
              </div>
              <div className="hero-float-card hero-float-card-2">
                <span className="hero-float-icon">⭐</span>
                <div className="hero-float-text">
                  <p>{data.distributorName}</p>
                  <p>Distribuidora oficial</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-scroll">
          <div className="hero-scroll-line" />
          <span>scroll</span>
        </div>
      </section>

      {/* PRODUCTS HOME */}
      <section className="products-home" id="productos">
        <div className="container">
          <div className="products-home-header fade-in">
            <span className="section-eyebrow">Nuestros productos</span>
            <h2 className="section-title">Lo mejor de la naturaleza<br />para ti</h2>
            <div className="gold-line" style={{ margin: ".6rem auto 1rem" }} />
            <p className="section-sub">Selección de productos naturales premium, formulados para tu bienestar diario.</p>
          </div>

          {/* SEARCH BAR */}
          <div className="products-search-bar fade-in" ref={searchRef}>
            <div className="search-input-wrap">
              <span className="search-icon">🔍</span>
              <input
                className="search-input"
                placeholder="Buscar por nombre, categoría o descripción..."
                value={search}
                onChange={e => { setSearch(e.target.value); setShowSugg(true); }}
                onFocus={() => setShowSugg(true)}
              />
              {search && <button className="search-clear" onClick={() => { setSearch(""); setShowSugg(false); }}>✕</button>}
            </div>
            {showSugg && suggestions && (suggestions.products.length > 0 || suggestions.categories.length > 0) && (
              <div className="search-suggestions">
                {suggestions.categories.length > 0 && (
                  <>
                    <p className="sugg-group-label">Categorías</p>
                    {suggestions.categories.map(c => (
                      <div key={c} className="sugg-item" onClick={() => { setActiveCat(c); setSearch(""); setShowSugg(false); }}>
                        <span className="sugg-item-icon">📂</span>
                        <span className="sugg-item-name">{c}</span>
                        <span className="sugg-item-tag">Categoría</span>
                      </div>
                    ))}
                  </>
                )}
                {suggestions.products.length > 0 && (
                  <>
                    <p className="sugg-group-label">Productos</p>
                    {suggestions.products.map(p => (
                      <div key={p.id} className="sugg-item" onClick={() => { setDetailProduct(p); setShowSugg(false); }}>
                        <span className="sugg-item-icon">🌿</span>
                        <span className="sugg-item-name">{p.name}</span>
                        <span className="sugg-item-sub">S/ {p.price}</span>
                      </div>
                    ))}
                  </>
                )}
              </div>
            )}
          </div>

          {/* CATEGORY PILLS */}
          <div className="category-pills fade-in">
            {categories.map(cat => {
              const count = cat === "Todos" ? visible.length : visible.filter(p => p.category === cat).length;
              const icons = { "Todos": "🌿", "Nutrición": "💊", "Cuidado Personal": "✨", "Perfumería": "🌸" };
              return (
                <button key={cat} className={`cat-pill${activeCat === cat ? " active" : ""}`}
                  onClick={() => { setActiveCat(cat); setSearch(""); }}>
                  {icons[cat] || "🍃"} {cat}
                  <span className="cat-pill-count">{count}</span>
                </button>
              );
            })}
          </div>

          {/* NO RESULTS */}
          {filteredProducts.length === 0 && (
            <div className="no-results fade-in">
              <div className="no-results-icon">🔍</div>
              <p>No encontramos productos para <strong>"{search}"</strong></p>
              <p style={{ marginTop: ".4rem", fontSize: ".82rem" }}>Intenta con otro término o explora las categorías arriba</p>
              <button className="btn-see-all" style={{ margin: "1rem auto 0", display: "inline-flex" }}
                onClick={() => { setSearch(""); setActiveCat("Todos"); }}>Ver todos</button>
            </div>
          )}

          {filteredProducts.length > 0 && <div className="products-featured-layout fade-in">
            {/* FEATURED */}
            {featured && (
              <div className="product-card-featured" onClick={() => setDetailProduct(featured)}>
                <div className="featured-img-wrap">
                  <img src={featured.image} alt={featured.name} />
                  {featured.badge && <span className="featured-badge">{featured.badge}</span>}
                  <span className="featured-label">Destacado</span>
                </div>
                <div className="featured-body">
                  <p className="featured-cat">{featured.category}</p>
                  <h3 className="featured-name">{featured.name}</h3>
                  <p className="featured-desc">{featured.description}</p>
                  <div className="featured-price-row">
                    <span className="price-new">S/ {featured.price}</span>
                    {featured.originalPrice && <span className="price-old">S/ {featured.originalPrice}</span>}
                    {featured.originalPrice && <span className="price-off">-{Math.round((featured.originalPrice - featured.price) / featured.originalPrice * 100)}%</span>}
                  </div>
                  <div className="featured-actions">
                    <button className={`btn-cart${addedId === featured.id ? " added" : ""}`}
                      onClick={e => { e.stopPropagation(); addToCart(featured); }}>
                      {addedId === featured.id ? "✓ Agregado" : "🛒 Agregar"}
                    </button>
                    <button className="btn-detail" onClick={e => { e.stopPropagation(); setDetailProduct(featured); }}>Ver más</button>
                  </div>
                </div>
              </div>
            )}

            {/* SMALL CARDS */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {smalls.map(p => (
                <div key={p.id} className="product-card-small" onClick={() => setDetailProduct(p)}>
                  <div className="small-img-wrap">
                    <img src={p.image} alt={p.name} />
                    {p.badge && <span className="small-badge">{p.badge}</span>}
                  </div>
                  <div className="small-body">
                    <p className="small-cat">{p.category}</p>
                    <p className="small-name">{p.name}</p>
                    <p className="small-desc">{p.description}</p>
                    <div className="small-price-row">
                      <span className="small-price">S/ {p.price}</span>
                      {p.originalPrice && <span className="small-price-old">S/ {p.originalPrice}</span>}
                    </div>
                    <div className="small-actions">
                      <button className={`btn-cart-sm${addedId === p.id ? " added" : ""}`}
                        onClick={e => { e.stopPropagation(); addToCart(p); }}>
                        {addedId === p.id ? "✓" : "🛒"} Agregar
                      </button>
                      <button className="btn-detail-sm" onClick={e => { e.stopPropagation(); setDetailProduct(p); }}>Ver más</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>}

          <div className="products-home-footer fade-in">
            <button className="btn-see-all" onClick={() => onNavigate("allProducts")}>
              Ver todos los productos <span className="btn-see-all-arrow">→</span>
            </button>
          </div>
        </div>
      </section>

      {/* OFFER BANNER */}
      {data.offerEndDate && <OfferBanner offerText={data.offerText} endDate={data.offerEndDate} whatsapp={data.whatsapp} />}

      {/* PROMO BANNERS */}
      {data.banners.length > 0 && (
        <section className="promo-banners">
          <div className="container">
            <div className="fade-in" style={{ marginBottom: "1.5rem", textAlign: "center" }}>
              <span className="section-eyebrow">Promociones</span>
              <h2 className="section-title">Ofertas especiales</h2>
              <div className="gold-line" style={{ margin: ".5rem auto 0" }} />
            </div>
            <PromoBannersCarousel banners={data.banners} />
          </div>
        </section>
      )}

      {/* DISTRIBUTOR SECTION */}
      <section className="distributor-section">
        <div className="container">
          <div className="distributor-inner">
            {/* LEFT — photo + stats */}
            <div className="distributor-img-wrap fade-in" style={{ textAlign: "center" }}>
              <div className="distributor-img-ring">
                {data.distributor.photo
                  ? <img src={data.distributor.photo} alt={data.distributor.name} />
                  : <div className="distributor-img-placeholder">👩</div>}
              </div>
              {data.distributor.certified && (
                <div className="distributor-badge-wrap">
                  <span className="distributor-badge-icon">✓</span>
                  <div className="distributor-badge-text">
                    <p>Certificada</p>
                    <p>Fullness Global</p>
                  </div>
                </div>
              )}
              <div className="distributor-stats">
                <div className="dist-stat">
                  <p className="dist-stat-num">{data.distributor.yearsExp}+</p>
                  <p className="dist-stat-label">Años de experiencia</p>
                </div>
                <div className="dist-stat">
                  <p className="dist-stat-num">{data.distributor.clients}+</p>
                  <p className="dist-stat-label">Clientes felices</p>
                </div>
              </div>
            </div>

            {/* RIGHT — content */}
            <div className="distributor-content fade-in">
              <span className="section-eyebrow">Tu distribuidora</span>
              <h2 className="distributor-name">{data.distributor.name}</h2>
              <div className="gold-line" />
              <span className="distributor-title-badge">
                🌿 {data.distributor.title}
              </span>
              <p className="distributor-bio">{data.distributor.bio}</p>
              {(data.distributor.instagram || data.distributor.facebook || data.distributor.tiktok) && (
                <div className="distributor-socials">
                  {data.distributor.instagram && <a className="social-btn" href={data.distributor.instagram} target="_blank" rel="noreferrer" title="Instagram">📷</a>}
                  {data.distributor.facebook && <a className="social-btn" href={data.distributor.facebook} target="_blank" rel="noreferrer" title="Facebook">👥</a>}
                  {data.distributor.tiktok && <a className="social-btn" href={data.distributor.tiktok} target="_blank" rel="noreferrer" title="TikTok">🎵</a>}
                </div>
              )}
              <button className="distributor-wa" onClick={() => window.open(`https://wa.me/${data.whatsapp}`, "_blank")}>
                💬 Escríbeme por WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonios" className="testimonials-section">
        <div className="container">
          <div className="fade-in" style={{ textAlign: "center" }}>
            <span className="section-eyebrow">Testimonios</span>
            <h2 className="section-title">Lo que dicen nuestros clientes</h2>
            <div className="gold-line" style={{ margin: ".6rem auto 1rem" }} />
            <p className="section-sub">Resultados reales de personas que confiaron en nuestros productos.</p>
          </div>
          <TestimonialsCarousel testimonials={data.testimonials} />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <p className="footer-brand-name">🌿 {data.storeName}</p>
            <p className="footer-brand-sub">Distribuidora Oficial Fullness Global</p>
            <p className="footer-brand-desc">Productos naturales premium para tu bienestar. Atendida por {data.distributorName}, distribuidora certificada.</p>
            <button className="footer-wa-btn" onClick={() => window.open(`https://wa.me/${data.whatsapp}`, "_blank")}>
              💬 +{data.whatsapp}
            </button>
            <div className="footer-socials" style={{ marginTop: "1rem" }}>
              {data.instagram && <a className="footer-social" href={data.instagram} target="_blank" rel="noreferrer">📷</a>}
              {data.facebook && <a className="footer-social" href={data.facebook} target="_blank" rel="noreferrer">👥</a>}
              {data.tiktok && <a className="footer-social" href={data.tiktok} target="_blank" rel="noreferrer">🎵</a>}
              {data.twitter && <a className="footer-social" href={data.twitter} target="_blank" rel="noreferrer">✖</a>}
              {data.linkedin && <a className="footer-social" href={data.linkedin} target="_blank" rel="noreferrer">💼</a>}
            </div>
          </div>
          {/* Nav */}
          <div>
            <p className="footer-col-title">Navegación</p>
            <div className="footer-links">
              <button className="footer-link" onClick={() => document.getElementById("inicio")?.scrollIntoView({ behavior: "smooth" })}>Inicio</button>
              <button className="footer-link" onClick={() => document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" })}>Productos</button>
              <button className="footer-link" onClick={() => document.getElementById("testimonios")?.scrollIntoView({ behavior: "smooth" })}>Testimonios</button>
              <button className="footer-link" onClick={() => onNavigate("allProducts")}>Ver todos los productos</button>
            </div>
          </div>
          {/* Contact */}
          <div>
            <p className="footer-col-title">Contacto</p>
            {data.address && <div className="footer-contact-item"><span className="footer-contact-icon">📍</span><span>{data.address}</span></div>}
            {data.whatsapp && <div className="footer-contact-item"><span className="footer-contact-icon">💬</span><span>+{data.whatsapp}</span></div>}
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copy">© {new Date().getFullYear()} {data.storeName} — {data.distributorName}. Todos los derechos reservados.</p>
          <p className="footer-fullness">Powered by Fullness Global</p>
        </div>
      </footer>

      {/* WA FLOAT */}
      <button className="wa-float" onClick={() => window.open(`https://wa.me/${data.whatsapp}`, "_blank")} title="Contactar por WhatsApp">💬</button>

    </>
  );
}

// ── PRODUCT DETAIL ────────────────────────────────────────────────────────────
function ProductDetail({ product, data, onBack, onAddToCart, addedId, cart, cartCount, onCartOpen, onViewDetail }) {
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(product.image);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  // Gallery: main image slot + up to 3 extra (images or videos)
  const extraMedia = (product.media || []).filter(m => m.url).slice(0, 3);
  const gallery = [
    { type: "image", url: product.image },
    ...extraMedia
  ];

  const related = data.products.filter(p => p.visible && p.id !== product.id).slice(0, 3);
  const discount = product.originalPrice ? Math.round((product.originalPrice - product.price) / product.originalPrice * 100) : 0;

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) onAddToCart(product);
  };

  const waMsg = `Hola! Me interesa el producto *${product.name}* (S/ ${product.price}). ¿Podría darme más información?`;

  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)" }}>
      {/* NAV */}
      <nav className="nav scrolled">
        <div className="nav-inner">
          <a className="nav-logo" href="#" onClick={e => { e.preventDefault(); onBack(); }}>
            <span className="nav-logo-leaf">🌿</span>
            <span className="nav-logo-text">
              <span className="nav-logo-name">{data.storeName}</span>
              <span className="nav-logo-sub">Fullness Global</span>
            </span>
          </a>
          <div className="nav-actions">
            <button className="nav-wa" onClick={() => window.open(`https://wa.me/${data.whatsapp}`, "_blank")}>💬 <span>WhatsApp</span></button>
            <button className="nav-cart" onClick={onCartOpen} style={{ color: "var(--text-dark)" }}>
              🛒{cartCount > 0 && <span className="nav-cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      </nav>

      <div style={{ paddingTop: "5rem" }}>
        {/* BACK BUTTON — sticky */}
        <div style={{ position: "sticky", top: "64px", zIndex: 100, padding: ".75rem 0", background: "rgba(250,247,240,.92)", backdropFilter: "blur(8px)", borderBottom: "1px solid var(--cream-dark)" }}>
          <div className="container">
            <button className="detail-back" onClick={onBack}>← Volver a productos</button>
          </div>
        </div>

        {/* MAIN PRODUCT SECTION */}
        <div className="container">
          <div className="detail-grid">
            {/* LEFT — gallery */}
            <div className="detail-gallery">
              <div className="detail-main-img-wrap">
                {gallery[0] && gallery.find(m => m.url === activeImg)?.type === "youtube"
                  ? <iframe src={activeImg} className="detail-main-video" title="video" allowFullScreen />
                  : gallery.find(m => m.url === activeImg)?.type === "video"
                  ? <video src={activeImg} className="detail-main-video" controls />
                  : <img src={activeImg} alt={product.name} className="detail-main-img" />
                }
                {product.badge && <span className="detail-main-badge">{product.badge}</span>}
                {discount > 0 && <span className="detail-main-off">-{discount}%</span>}
              </div>
              <div className="detail-thumbs">
                {Array.from({ length: 4 }).map((_, i) => {
                  const m = gallery[i];
                  if (!m) return <div key={i} className="detail-thumb" style={{ background: "var(--cream-dark)", opacity: .3, cursor: "default" }} />;
                  return (
                    <button key={i} className={`detail-thumb${activeImg === m.url ? " active" : ""}`}
                      onClick={() => setActiveImg(m.url)}>
                      {m.type === "image"
                        ? <img src={m.url} alt="" />
                        : <div className="thumb-video-icon">▶</div>}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT — info */}
            <div className="detail-info">
              <p className="detail-cat">{product.category}</p>
              <h1 className="detail-name">{product.name}</h1>
              <div className="gold-line" />

              {/* Price */}
              <div className="detail-price-row">
                <span className="detail-price-new">S/ {product.price.toFixed(2)}</span>
                {product.originalPrice && <span className="detail-price-old">S/ {product.originalPrice.toFixed(2)}</span>}
                {discount > 0 && <span className="detail-price-off">Ahorras {discount}%</span>}
              </div>

              {/* Stock */}
              {product.stock <= 10 && product.stock > 0 && (
                <p className="detail-stock-warn">⚡ Solo quedan {product.stock} unidades</p>
              )}

              <p className="detail-desc">{product.description}</p>

              {/* Features */}
              {product.features?.length > 0 && (
                <ul className="detail-features">
                  {product.features.map((f, i) => (
                    <li key={i} className="detail-feature-item">
                      <span className="detail-feature-check">✓</span> {f}
                    </li>
                  ))}
                </ul>
              )}

              {/* Qty + actions */}
              <div className="detail-actions-wrap">
                <div className="detail-qty-row">
                  <span className="detail-qty-label">Cantidad</span>
                  <div className="detail-qty-ctrl">
                    <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                    <span className="qty-num" style={{ fontSize: "1rem", minWidth: "32px" }}>{qty}</span>
                    <button className="qty-btn" onClick={() => setQty(q => q + 1)}>+</button>
                  </div>
                </div>
                <div className="detail-btns">
                  <button className={`btn-cart detail-btn-cart${addedId === product.id ? " added" : ""}`}
                    onClick={handleAddToCart}>
                    {addedId === product.id ? "✓ Agregado al carrito" : "🛒 Agregar al carrito"}
                  </button>
                  <button className="detail-btn-wa"
                    onClick={() => window.open(`https://wa.me/${data.whatsapp}?text=${encodeURIComponent(waMsg)}`, "_blank")}>
                    💬 Consultar por WhatsApp
                  </button>
                  <p className="detail-btn-wa-hint">¿Tienes dudas? Escríbenos antes de comprar</p>
                </div>
              </div>

              {/* Trust mini */}
              <div className="detail-trust">
                <span>🚚 Envío a todo el Perú</span>
                <span>🌿 100% Natural</span>
                <span>✓ Garantía de calidad</span>
              </div>
            </div>
          </div>
        </div>

        {/* APRENDE MÁS */}
        {(product.media || []).filter(m => m.url).length > 0 && (
          <section className="detail-learn-section">
            <div className="container">
              <div className="detail-learn-header fade-in">
                <span className="section-eyebrow">Conoce más</span>
                <h2 className="section-title">Aprende más sobre este producto</h2>
                <div className="gold-line" style={{ margin: ".5rem auto 1rem" }} />
              </div>
              <div className="detail-learn-grid fade-in">
                {(product.media || []).filter(m => m.url).map((m, i) => (
                  <div key={i} className="detail-learn-card" onClick={() => setLightbox(m)} style={{ cursor: "pointer" }}>
                    {m.type === "image" && <img src={m.url} alt={m.caption || ""} className="detail-learn-img" />}
                    {m.type === "youtube" && (
                      <div style={{ position: "relative", aspectRatio: "16/9", background: "var(--green-pale)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <div style={{ fontSize: "3rem", color: "var(--green-deep)" }}>▶</div>
                      </div>
                    )}
                    {m.type === "video" && (
                      <div style={{ position: "relative", aspectRatio: "16/9", background: "#1a2e1f", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <div style={{ fontSize: "3rem" }}>🎬</div>
                      </div>
                    )}
                    {m.caption && <p className="detail-learn-caption">{m.caption}</p>}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* LIGHTBOX */}
        {lightbox && (
          <div className="lightbox-overlay" onClick={() => setLightbox(null)}>
            <div className="lightbox-inner" onClick={e => e.stopPropagation()}>
              <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
              <div className="lightbox-media">
                {lightbox.type === "image" && <img src={lightbox.url} alt={lightbox.caption || ""} />}
                {lightbox.type === "youtube" && <iframe src={lightbox.url} title={lightbox.caption || "video"} allowFullScreen />}
                {lightbox.type === "video" && <video src={lightbox.url} controls autoPlay />}
              </div>
              {lightbox.caption && <p className="lightbox-caption">{lightbox.caption}</p>}
            </div>
          </div>
        )}

        {/* RELATED PRODUCTS */}
        {related.length > 0 && (
          <section style={{ padding: "4rem 0", background: "var(--cream)" }}>
            <div className="container">
              <div className="fade-in" style={{ marginBottom: "2rem", textAlign: "center" }}>
                <span className="section-eyebrow">También te puede gustar</span>
                <h2 className="section-title">Productos relacionados</h2>
                <div className="gold-line" style={{ margin: ".5rem auto 0" }} />
              </div>
              <div className="detail-related-grid fade-in">
                {related.map(p => (
                  <div key={p.id} className="detail-related-card" onClick={() => onViewDetail(p)}>
                    <div className="detail-related-img-wrap">
                      <img src={p.image} alt={p.name} />
                      {p.badge && <span className="featured-badge" style={{ fontSize: ".62rem", padding: ".2rem .55rem" }}>{p.badge}</span>}
                    </div>
                    <div className="detail-related-body">
                      <p className="detail-cat" style={{ marginBottom: ".2rem", fontSize: ".65rem" }}>{p.category}</p>
                      <p className="detail-related-name">{p.name}</p>
                      <div className="detail-related-price-row">
                        <span className="small-price">S/ {p.price}</span>
                        {p.originalPrice && <span className="small-price-old">S/ {p.originalPrice}</span>}
                      </div>
                      <button className={`btn-cart-sm${addedId === p.id ? " added" : ""}`}
                        style={{ width: "100%", justifyContent: "center" }}
                        onClick={e => { e.stopPropagation(); onAddToCart(p); }}>
                        {addedId === p.id ? "✓ Agregado" : "🛒 Agregar"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

// ── APP ROOT ──────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState("store");
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem("fullness_data");
      return saved ? { ...INITIAL_DATA, ...JSON.parse(saved) } : INITIAL_DATA;
    } catch { return INITIAL_DATA; }
  });
  const [cart, setCart] = useState([]);
  const [addedId, setAddedId] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // Persist data to localStorage on every change
  const setDataPersist = (updater) => {
    setData(prev => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      try { localStorage.setItem("fullness_data", JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const addToCart = (p) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === p.id);
      return ex ? prev.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i) : [...prev, { ...p, qty: 1 }];
    });
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1400);
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const cartDrawer = cartOpen && (
    <CartDrawer cart={cart} onClose={() => setCartOpen(false)}
      onQty={(id, qty) => { if (qty <= 0) setCart(c => c.filter(i => i.id !== id)); else setCart(c => c.map(i => i.id === id ? { ...i, qty } : i)); }}
      onRemove={id => setCart(c => c.filter(i => i.id !== id))}
      onClear={() => setCart([])}
      onCheckout={(coupon) => { setAppliedCoupon(coupon); setCartOpen(false); setCheckoutOpen(true); }}
      coupons={data.coupons} />
  );

  const checkoutModal = checkoutOpen && (
    <CheckoutModal cart={cart} whatsapp={data.whatsapp} appliedCoupon={appliedCoupon}
      onClose={() => { setCheckoutOpen(false); setCart([]); }}
      onOrderPlaced={(order, client) => {
        setDataPersist(d => {
          const updOrders = [...d.orders, order];
          const exists = d.clients.some(c => c.phone === client.phone);
          const updClients = exists
            ? d.clients.map(c => c.phone === client.phone ? { ...c, ...client } : c)
            : [...d.clients, client];
          // Decrement stock for each item
          const updProducts = d.products.map(p => {
            const item = order.items.find(i => i.name === p.name);
            if (!item) return p;
            return { ...p, stock: Math.max(0, (p.stock || 0) - item.qty) };
          });
          return { ...d, orders: updOrders, clients: updClients, products: updProducts };
        });
      }} />
  );

  const floatCart = cartCount > 0 && !cartOpen && (
    <button className="float-cart" onClick={() => setCartOpen(true)}>
      🛒 <span className="float-cart-badge">{cartCount}</span>
      S/ {cart.reduce((s,i) => s + i.price * i.qty, 0).toFixed(2)}
    </button>
  );

  return (
    <>
      <style>{css}</style>

      {view === "store" && (
        <StoreView data={data} onNavigate={setView}
          sharedCart={cart} sharedAddToCart={addToCart} sharedAddedId={addedId}
          sharedCartCount={cartCount} onCartOpen={() => setCartOpen(true)}
          sharedCartOpen={cartOpen} setSharedCartOpen={setCartOpen}
          sharedCheckoutOpen={checkoutOpen} setSharedCheckoutOpen={setCheckoutOpen}
          sharedAppliedCoupon={appliedCoupon} setSharedAppliedCoupon={setAppliedCoupon}
          sharedCoupons={data.coupons} sharedSetCart={setCart} />
      )}

      {view === "allProducts" && (
        <AllProductsPage data={data} onBack={() => setView("store")}
          onAddToCart={addToCart} addedId={addedId}
          cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      )}

      {view === "adminLogin" && (
        <AdminLogin onLogin={() => setView("admin")} onBack={() => setView("store")} storeName={data.storeName} />
      )}

      {view === "admin" && (
        <AdminPanel data={data} setData={setDataPersist} onBack={() => setView("store")}
          onResetData={() => { if(window.confirm("¿Restablecer todos los datos al estado inicial? Esto borrará productos, pedidos y configuración guardada.")) { localStorage.removeItem("fullness_data"); setData(INITIAL_DATA); setView("store"); }}} />
      )}

      {/* Global cart/checkout overlay — available on all views */}
      {cartDrawer}
      {checkoutModal}
      {floatCart}
      <button className="wa-float" onClick={() => window.open(`https://wa.me/${data.whatsapp}`, "_blank")} title="WhatsApp">💬</button>
    </>
  );
}

// ── ADMIN LOGIN ───────────────────────────────────────────────────────────────
function AdminLogin({ onLogin, onBack, storeName }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = () => {
    const savedPw = (() => { try { return localStorage.getItem("fullness_admin_pw") || "fullness2024"; } catch { return "fullness2024"; } })();
    if (user === "admin" && pass === savedPw) {
      setLoading(true);
      setTimeout(onLogin, 800);
    } else {
      setErr("Usuario o contraseña incorrectos");
      setTimeout(() => setErr(""), 2500);
    }
  };

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(135deg,#1a3d2b 0%,#2d6a4f 60%,#52b788 100%)", display:"flex", alignItems:"center", justifyContent:"center", padding:"1rem" }}>
      <div style={{ background:"#fff", borderRadius:"24px", padding:"2.5rem", width:"100%", maxWidth:"420px", boxShadow:"0 32px 80px rgba(0,0,0,.25)" }}>
        <div style={{ textAlign:"center", marginBottom:"2rem" }}>
          <div style={{ fontSize:"2.5rem", marginBottom:".5rem" }}>🌿</div>
          <h2 style={{ fontFamily:"Montserrat,sans-serif", color:"#2d6a4f", fontSize:"1.4rem", fontWeight:800 }}>Panel Administrativo</h2>
          <p style={{ color:"#a0b4a5", fontSize:".82rem", marginTop:".25rem" }}>{storeName} — Acceso exclusivo</p>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:"1rem" }}>
          <div>
            <label style={{ fontSize:".78rem", fontWeight:700, color:"#3d5a47", fontFamily:"Montserrat,sans-serif", display:"block", marginBottom:".35rem", textTransform:"uppercase", letterSpacing:".04em" }}>Usuario</label>
            <input value={user} onChange={e=>setUser(e.target.value)} placeholder="admin"
              style={{ width:"100%", padding:".75rem 1rem", borderRadius:"12px", border:"1.5px solid #d8f3dc", fontSize:".9rem", outline:"none", fontFamily:"Nunito,sans-serif" }}
              onKeyDown={e=>e.key==="Enter"&&handle()} />
          </div>
          <div>
            <label style={{ fontSize:".78rem", fontWeight:700, color:"#3d5a47", fontFamily:"Montserrat,sans-serif", display:"block", marginBottom:".35rem", textTransform:"uppercase", letterSpacing:".04em" }}>Contraseña</label>
            <input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="••••••••"
              style={{ width:"100%", padding:".75rem 1rem", borderRadius:"12px", border:"1.5px solid #d8f3dc", fontSize:".9rem", outline:"none", fontFamily:"Nunito,sans-serif" }}
              onKeyDown={e=>e.key==="Enter"&&handle()} />
          </div>
          {err && <p style={{ color:"#e63946", fontSize:".82rem", fontWeight:600, textAlign:"center" }}>{err}</p>}
          <button onClick={handle} disabled={loading}
            style={{ background:loading?"#95d5b2":"#2d6a4f", color:"#fff", border:"none", borderRadius:"12px", padding:".85rem", fontFamily:"Montserrat,sans-serif", fontWeight:800, fontSize:".95rem", cursor:loading?"default":"pointer", marginTop:".5rem", transition:"all .3s" }}>
            {loading ? "Ingresando..." : "Ingresar al panel"}
          </button>
          <button onClick={onBack} style={{ background:"none", border:"none", color:"#95d5b2", cursor:"pointer", fontSize:".82rem", fontWeight:600, fontFamily:"Montserrat,sans-serif" }}>
            ← Volver a la tienda
          </button>
        </div>
      </div>
    </div>
  );
}

// ── ADMIN PANEL SHELL ─────────────────────────────────────────────────────────
const ADMIN_SECTIONS = [
  { id:"dashboard",   icon:"📊", label:"Dashboard" },
  { id:"config",      icon:"⚙️",  label:"Configuración" },
  { id:"products",    icon:"🛍️",  label:"Productos" },
  { id:"banners",     icon:"🖼️",  label:"Banners" },
  { id:"testimonios", icon:"⭐",  label:"Testimonios" },
  { id:"oferta",      icon:"⏱️",  label:"Contador" },
  { id:"cupones",     icon:"🏷️",  label:"Cupones" },
  { id:"pedidos",     icon:"📦",  label:"Pedidos" },
  { id:"clientes",    icon:"👥",  label:"Clientes" },
];

const adm = {
  card:      { background:"#fff", borderRadius:"16px", padding:"1.5rem", boxShadow:"0 2px 8px rgba(45,106,79,.06)", marginBottom:"1.5rem" },
  label:     { fontSize:".75rem", fontWeight:700, color:"#3d5a47", fontFamily:"Montserrat,sans-serif", display:"block", marginBottom:".35rem", textTransform:"uppercase", letterSpacing:".04em" },
  input:     { width:"100%", padding:".65rem .9rem", borderRadius:"10px", border:"1.5px solid #e0ece0", fontSize:".88rem", outline:"none", fontFamily:"Nunito,sans-serif", color:"#1a3d2b", background:"#fafcfa", boxSizing:"border-box" },
  textarea:  { width:"100%", padding:".65rem .9rem", borderRadius:"10px", border:"1.5px solid #e0ece0", fontSize:".88rem", outline:"none", fontFamily:"Nunito,sans-serif", color:"#1a3d2b", background:"#fafcfa", resize:"vertical", minHeight:"90px", boxSizing:"border-box" },
  btn:       (v="primary") => ({ display:"inline-flex", alignItems:"center", gap:".4rem", padding:".55rem 1.1rem", borderRadius:"10px", border:"none", cursor:"pointer", fontFamily:"Montserrat,sans-serif", fontWeight:700, fontSize:".82rem", background:v==="primary"?"#2d6a4f":v==="danger"?"#fee2e2":"#f0f9f4", color:v==="primary"?"#fff":v==="danger"?"#e63946":"#2d6a4f", transition:"all .2s" }),
  grid2:     { display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1rem" },
  grid3:     { display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"1rem" },
  // Use these as className props for responsive grids:
  // className="adm-grid2" or className="adm-grid3"
  sTitle:    { fontFamily:"Montserrat,sans-serif", fontWeight:800, fontSize:"1rem", color:"#1a3d2b", marginBottom:"1.25rem" },
  badge:     (c="green") => ({ background:c==="green"?"#d8f3dc":c==="gold"?"#fef3c7":c==="red"?"#fee2e2":"#e8f0e8", color:c==="green"?"#2d6a4f":c==="gold"?"#92400e":c==="red"?"#e63946":"#3d5a47", borderRadius:"20px", padding:".2rem .65rem", fontSize:".7rem", fontWeight:700, fontFamily:"Montserrat,sans-serif", display:"inline-block" }),
  sideBtn:   (a) => ({ display:"flex", alignItems:"center", gap:".7rem", width:"100%", padding:".62rem .9rem", borderRadius:"10px", border:"none", cursor:"pointer", fontFamily:"Nunito,sans-serif", fontWeight:a?700:500, fontSize:".85rem", background:a?"rgba(82,183,136,.2)":"transparent", color:a?"#95d5b2":"rgba(255,255,255,.55)", marginBottom:".12rem", transition:"all .2s", textAlign:"left" }),
};

function AInput({ label, value, onChange, type="text", placeholder="" }) {
  return (
    <div style={{ marginBottom:"1rem" }}>
      <label style={adm.label}>{label}</label>
      <input type={type} value={value??""} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
        style={adm.input} onFocus={e=>e.target.style.borderColor="#52b788"} onBlur={e=>e.target.style.borderColor="#e0ece0"} />
    </div>
  );
}
function ATextarea({ label, value, onChange, placeholder="" }) {
  return (
    <div style={{ marginBottom:"1rem" }}>
      <label style={adm.label}>{label}</label>
      <textarea value={value??""} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={adm.textarea}
        onFocus={e=>e.target.style.borderColor="#52b788"} onBlur={e=>e.target.style.borderColor="#e0ece0"} />
    </div>
  );
}

// Media input: URL field + file upload button, returns object URL or typed URL
function AMediaInput({ label, value, onChange, accept="image/*", preview=true }) {
  const [tab, setTab] = useState(value && !value.startsWith("blob:") ? "url" : "upload");
  const fileRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => onChange(ev.target.result);
    reader.readAsDataURL(file);
  };

  const tabBtn = (id, lbl) => (
    <button key={id} onClick={()=>setTab(id)}
      style={{ padding:".3rem .85rem", borderRadius:"8px", border:"none", cursor:"pointer", fontSize:".76rem", fontWeight:700,
        background:tab===id?"#2d6a4f":"#e0ece0", color:tab===id?"#fff":"#3d5a47" }}>
      {lbl}
    </button>
  );

  return (
    <div style={{ marginBottom:"1rem" }}>
      <label style={adm.label}>{label}</label>
      <div style={{ display:"flex", gap:".4rem", marginBottom:".6rem" }}>
        {tabBtn("url","🔗 URL")}
        {tabBtn("upload","📁 Subir archivo")}
      </div>
      {tab === "url" && (
        <input value={value??""} onChange={e=>onChange(e.target.value)} placeholder="https://..."
          style={adm.input} onFocus={e=>e.target.style.borderColor="#52b788"} onBlur={e=>e.target.style.borderColor="#e0ece0"} />
      )}
      {tab === "upload" && (
        <div>
          <input ref={fileRef} type="file" accept={accept} onChange={handleFile} style={{ display:"none" }} />
          <button onClick={()=>fileRef.current?.click()}
            style={{ width:"100%", padding:".75rem", borderRadius:"10px", border:"2px dashed #95d5b2", background:"#f5fcf8", cursor:"pointer", color:"#2d6a4f", fontWeight:700, fontSize:".85rem", fontFamily:"Montserrat,sans-serif" }}>
            📁 Seleccionar archivo
          </button>
        </div>
      )}
      {preview && value && (
        <img src={value} alt="" style={{ width:"100%", maxHeight:"160px", objectFit:"cover", borderRadius:"8px", marginTop:".6rem" }}
          onError={e=>e.target.style.display="none"} />
      )}
    </div>
  );
}

// Media slot: type selector (image/video/youtube) + URL or upload
function AMediaSlot({ slot, onChange, index }) {
  const m = slot || { type:"image", url:"", caption:"" };
  const fileRef = useRef(null);
  const [uploadTab, setUploadTab] = useState(m.url && !m.url.startsWith("data:") ? "url" : "upload");

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => onChange({ ...m, url: ev.target.result });
    reader.readAsDataURL(file);
  };

  const tabBtn = (id, lbl) => (
    <button key={id} onClick={()=>setUploadTab(id)}
      style={{ padding:".25rem .7rem", borderRadius:"7px", border:"none", cursor:"pointer", fontSize:".72rem", fontWeight:700,
        background:uploadTab===id?"#2d6a4f":"#e0ece0", color:uploadTab===id?"#fff":"#3d5a47" }}>
      {lbl}
    </button>
  );

  return (
    <div style={{ background:"#f5f7f5", borderRadius:"12px", padding:"1rem", marginBottom:".75rem" }}>
      <p style={{ ...adm.label, marginBottom:".5rem" }}>Slot {index+1}</p>

      {/* Type tabs */}
      <div style={{ display:"flex", gap:".4rem", marginBottom:".6rem" }}>
        {["image","video","youtube"].map(t=>(
          <button key={t} onClick={()=>onChange({ ...m, type:t })}
            style={{ padding:".28rem .7rem", borderRadius:"8px", border:"none", cursor:"pointer", fontSize:".73rem", fontWeight:700,
              background:m.type===t?"#2d6a4f":"#e0ece0", color:m.type===t?"#fff":"#3d5a47" }}>
            {t==="image"?"📷 Imagen":t==="video"?"🎬 Video":"▶️ YouTube"}
          </button>
        ))}
      </div>

      {/* URL or upload (not for youtube) */}
      {m.type === "youtube" ? (
        <input value={m.url??""} onChange={e=>onChange({...m,url:e.target.value})}
          placeholder="https://www.youtube.com/embed/..." style={{ ...adm.input, marginBottom:".5rem" }} />
      ) : (
        <>
          <div style={{ display:"flex", gap:".4rem", marginBottom:".5rem" }}>
            {tabBtn("url","🔗 URL")}
            {tabBtn("upload","📁 Subir")}
          </div>
          {uploadTab==="url"
            ? <input value={m.url??""} onChange={e=>onChange({...m,url:e.target.value})}
                placeholder="https://..." style={{ ...adm.input, marginBottom:".5rem" }}
                onFocus={e=>e.target.style.borderColor="#52b788"} onBlur={e=>e.target.style.borderColor="#e0ece0"} />
            : <div style={{ marginBottom:".5rem" }}>
                <input ref={fileRef} type="file" accept={m.type==="video"?"video/*":"image/*"} onChange={handleFile} style={{ display:"none" }} />
                <button onClick={()=>fileRef.current?.click()}
                  style={{ width:"100%", padding:".65rem", borderRadius:"10px", border:"2px dashed #95d5b2", background:"#f5fcf8", cursor:"pointer", color:"#2d6a4f", fontWeight:700, fontSize:".82rem", fontFamily:"Montserrat,sans-serif" }}>
                  📁 Seleccionar {m.type==="video"?"video":"imagen"}
                </button>
              </div>
          }
          {m.url && m.type==="image" && (
            <img src={m.url} alt="" style={{ width:"100%", maxHeight:"120px", objectFit:"cover", borderRadius:"8px", marginBottom:".5rem" }}
              onError={e=>e.target.style.display="none"} />
          )}
        </>
      )}

      <input value={m.caption??""} onChange={e=>onChange({...m,caption:e.target.value})}
        placeholder="Descripción (opcional)" style={adm.input} />
    </div>
  );
}

function ChangePwModal({ currentPw, onSave, onClose }) {
  const [cur, setCur] = useState("");
  const [nw, setNw] = useState("");
  const [conf, setConf] = useState("");
  const [err, setErr] = useState("");

  const handle = () => {
    if (cur !== currentPw) { setErr("La contraseña actual es incorrecta"); return; }
    if (nw.length < 6) { setErr("La nueva contraseña debe tener al menos 6 caracteres"); return; }
    if (nw !== conf) { setErr("Las contraseñas no coinciden"); return; }
    onSave(nw);
  };

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.5)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", padding:"1rem" }}>
      <div style={{ background:"#fff", borderRadius:"20px", padding:"2rem", width:"100%", maxWidth:"380px", boxShadow:"0 24px 60px rgba(0,0,0,.2)" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1.5rem" }}>
          <p style={{ fontFamily:"Montserrat,sans-serif", fontWeight:800, fontSize:"1rem", color:"#1a3d2b" }}>🔐 Cambiar contraseña</p>
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", fontSize:"1.2rem", color:"#a0b4a5" }}>✕</button>
        </div>
        <AInput label="Contraseña actual" value={cur} onChange={setCur} type="password" />
        <AInput label="Nueva contraseña" value={nw} onChange={setNw} type="password" placeholder="Mínimo 6 caracteres" />
        <AInput label="Confirmar contraseña" value={conf} onChange={setConf} type="password" />
        {err && <p style={{ color:"#e63946", fontSize:".8rem", fontWeight:600, marginBottom:"1rem" }}>{err}</p>}
        <div style={{ display:"flex", gap:".75rem" }}>
          <button style={{ ...adm.btn(), flex:1 }} onClick={handle}>Guardar contraseña</button>
          <button style={{ ...adm.btn("secondary"), flex:1 }} onClick={onClose}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}


function AdminPanel({ data, setData, onBack, onResetData }) {
  const [section, setSection] = useState("dashboard");
  const [saved, setSaved] = useState(false);
  const [sideOpen, setSideOpen] = useState(false);
  const [showPwModal, setShowPwModal] = useState(false);
  const [adminPw, setAdminPw] = useState(() => {
    try { return localStorage.getItem("fullness_admin_pw") || "fullness2024"; } catch { return "fullness2024"; }
  });

  const save = () => { setSaved(true); setTimeout(()=>setSaved(false), 2000); };
  const upd = (path, val) => setData(d => {
    const clone = JSON.parse(JSON.stringify(d));
    const keys = path.split(".");
    let obj = clone;
    for (let i=0; i<keys.length-1; i++) obj = obj[keys[i]];
    obj[keys[keys.length-1]] = val;
    return clone;
  });

  const exportCSV = (rows, filename) => {
    const header = Object.keys(rows[0] || {}).join(",");
    const body = rows.map(r => Object.values(r).map(v => `"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
    const blob = new Blob([header + "\n" + body], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  };

  const navItems = ADMIN_SECTIONS;
  const currentSection = navItems.find(s=>s.id===section);

  return (
    <div style={{ display:"flex", minHeight:"100vh", fontFamily:"Nunito,sans-serif", background:"#f5f7f5", position:"relative" }}>

      {/* Mobile overlay */}
      {sideOpen && <div onClick={()=>setSideOpen(false)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.45)", zIndex:199 }} />}

      {/* SIDEBAR */}
      <aside style={{ width:"230px", flexShrink:0, background:"#1a3d2b", display:"flex", flexDirection:"column",
        position:"fixed", top:0, left:0, height:"100vh", overflowY:"auto", zIndex:200,
        transform: sideOpen ? "translateX(0)" : "translateX(-100%)",
        transition:"transform .28s cubic-bezier(.4,0,.2,1)" }}
        className="admin-sidebar">
        <style>{`
          @media(min-width:769px){ .admin-sidebar{ transform:translateX(0) !important; position:sticky !important; } }
          @media(max-width:768px){ .admin-main{ margin-left:0 !important; } }
          @media(max-width:480px){ .adm-grid2{ grid-template-columns:1fr !important; } .adm-grid3{ grid-template-columns:1fr !important; } }
          .admin-sidebar { scrollbar-width:thin; scrollbar-color:rgba(255,255,255,.1) transparent; }
        `}</style>
        <div style={{ padding:"1.25rem 1.1rem .9rem", borderBottom:"1px solid rgba(255,255,255,.08)" }}>
          <div style={{ fontSize:"1.4rem", marginBottom:".3rem" }}>🌿</div>
          <p style={{ fontFamily:"Montserrat,sans-serif", fontWeight:800, fontSize:".9rem", color:"#fff" }}>Panel Admin</p>
          <p style={{ fontSize:".68rem", color:"rgba(255,255,255,.4)", marginTop:".1rem", wordBreak:"break-all" }}>{data.storeName}</p>
        </div>
        <nav style={{ flex:1, padding:".6rem" }}>
          {ADMIN_SECTIONS.map(s => (
            <button key={s.id} style={adm.sideBtn(section===s.id)} onClick={()=>{ setSection(s.id); setSideOpen(false); }}>
              <span>{s.icon}</span>{s.label}
            </button>
          ))}
        </nav>
        <div style={{ padding:".75rem .6rem", borderTop:"1px solid rgba(255,255,255,.08)", display:"flex", flexDirection:"column", gap:".3rem" }}>
          <button onClick={onBack} style={{ ...adm.sideBtn(false), fontSize:".76rem", color:"rgba(255,255,255,.5)" }}>🏪 Ver tienda</button>
          <button onClick={()=>setShowPwModal(true)} style={{ ...adm.sideBtn(false), fontSize:".76rem", color:"rgba(255,255,255,.35)" }}>🔐 Cambiar contraseña</button>
          {onResetData && <button onClick={onResetData} style={{ ...adm.sideBtn(false), fontSize:".72rem", color:"rgba(231,76,60,.45)" }}>⚠️ Restablecer datos</button>}
        </div>
      </aside>

      {/* MAIN */}
      <main className="admin-main" style={{ flex:1, overflowY:"auto", marginLeft:"230px", minWidth:0 }}>
        {/* Top bar */}
        <div style={{ background:"#fff", padding:".9rem 1.5rem", borderBottom:"1px solid #e8f0e8", display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:50, gap:"1rem" }}>
          <div style={{ display:"flex", alignItems:"center", gap:".75rem" }}>
            {/* Hamburger - only on mobile */}
            <button onClick={()=>setSideOpen(s=>!s)}
              style={{ background:"none", border:"none", cursor:"pointer", fontSize:"1.3rem", padding:".2rem", display:"none" }}
              className="admin-hamburger">
              ☰
            </button>
            <style>{`@media(max-width:768px){ .admin-hamburger{ display:block !important; } }`}</style>
            <p style={{ fontFamily:"Montserrat,sans-serif", fontWeight:800, fontSize:".95rem", color:"#1a3d2b", whiteSpace:"nowrap" }}>
              {currentSection?.icon} {currentSection?.label}
            </p>
          </div>
          <div style={{ display:"flex", gap:".6rem", alignItems:"center", flexShrink:0 }}>
            {saved && <span style={{ color:"#52b788", fontSize:".78rem", fontWeight:700, whiteSpace:"nowrap" }}>✓ Guardado</span>}
            <button style={adm.btn()} onClick={save}>💾 Guardar</button>
          </div>
        </div>

        <div style={{ padding:"1.5rem" }}>
          {section==="dashboard"   && <AdminDashboard data={data} exportCSV={exportCSV} />}
          {section==="config"      && <AdminConfig data={data} upd={upd} />}
          {section==="products"    && <AdminProducts data={data} setData={setData} />}
          {section==="banners"     && <AdminBanners data={data} setData={setData} />}
          {section==="testimonios" && <AdminTestimonios data={data} setData={setData} />}
          {section==="oferta"      && <AdminOferta data={data} upd={upd} />}
          {section==="cupones"     && <AdminCupones data={data} setData={setData} />}
          {section==="pedidos"     && <AdminPedidos data={data} setData={setData} exportCSV={exportCSV} />}
          {section==="clientes"    && <AdminClientes data={data} exportCSV={exportCSV} />}
        </div>
      </main>

      {/* Change password modal */}
      {showPwModal && <ChangePwModal currentPw={adminPw} onSave={pw=>{ setAdminPw(pw); try{localStorage.setItem("fullness_admin_pw",pw);}catch{} setShowPwModal(false); }} onClose={()=>setShowPwModal(false)} />}
    </div>
  );
}

function AdminDashboard({ data, exportCSV }) {
  const stats = [
    { icon:"🛍️", label:"Productos activos", value:data.products.filter(p=>p.visible).length, bg:"#d8f3dc" },
    { icon:"📦", label:"Pedidos totales",    value:data.orders.length,                        bg:"#fef3c7" },
    { icon:"👥", label:"Clientes",           value:data.clients.length,                       bg:"#dbeafe" },
    { icon:"⭐", label:"Testimonios",        value:data.testimonials.length,                  bg:"#fce7f3" },
  ];
  const pending = data.orders.filter(o=>o.status==="Pendiente");

  const doExport = () => {
    if (!data.orders.length) { alert("No hay pedidos para exportar."); return; }
    exportCSV(data.orders.map(o=>({ id:o.id, fecha:o.date, cliente:o.client, tel:o.phone, total:o.total, estado:o.status, entrega:o.delivery, distrito:o.district })), "pedidos-fullness.csv");
  };

  return (
    <>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))", gap:"1rem", marginBottom:"1.5rem" }}>
        {stats.map(s => (
          <div key={s.label} style={{ ...adm.card, marginBottom:0, background:s.bg, display:"flex", alignItems:"center", gap:".85rem" }}>
            <span style={{ fontSize:"1.8rem" }}>{s.icon}</span>
            <div>
              <p style={{ fontFamily:"Montserrat,sans-serif", fontWeight:900, fontSize:"1.5rem", color:"#1a3d2b", lineHeight:1 }}>{s.value}</p>
              <p style={{ fontSize:".7rem", color:"#3d5a47", fontWeight:600, marginTop:".2rem" }}>{s.label}</p>
            </div>
          </div>
        ))}
      </div>
      <div style={adm.card}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1rem", flexWrap:"wrap", gap:".5rem" }}>
          <p style={adm.sTitle}>📦 Pedidos pendientes ({pending.length})</p>
          <button style={adm.btn("secondary")} onClick={doExport}>⬇️ Exportar CSV</button>
        </div>
        {pending.length===0 ? <p style={{ color:"#a0b4a5", fontSize:".88rem" }}>Sin pedidos pendientes.</p>
          : pending.map(o => (
            <div key={o.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:".7rem 0", borderBottom:"1px solid #f5f5f5", flexWrap:"wrap", gap:".5rem" }}>
              <div><p style={{ fontWeight:700, fontSize:".88rem" }}>{o.client}</p><p style={{ fontSize:".75rem", color:"#6b8f71" }}>{o.id} — {o.date}</p></div>
              <div style={{ display:"flex", gap:".5rem", alignItems:"center" }}>
                <span style={adm.badge("gold")}>Pendiente</span>
                <span style={{ fontFamily:"Montserrat,sans-serif", fontWeight:800, color:"#2d6a4f" }}>S/ {o.total}</span>
              </div>
            </div>
          ))}
      </div>
      <div style={adm.card}>
        <p style={adm.sTitle}>⚠️ Productos con stock bajo</p>
        {data.products.filter(p=>p.stock<=10&&p.visible).length===0
          ? <p style={{ color:"#a0b4a5", fontSize:".88rem" }}>Todos los productos tienen stock suficiente.</p>
          : data.products.filter(p=>p.stock<=10&&p.visible).map(p => (
            <div key={p.id} style={{ display:"flex", justifyContent:"space-between", padding:".6rem 0", borderBottom:"1px solid #f5f5f5" }}>
              <p style={{ fontWeight:600, fontSize:".88rem" }}>{p.name}</p>
              <span style={adm.badge("red")}>⚠️ {p.stock} unidades</span>
            </div>
          ))}
      </div>
    </>
  );
}

function AdminConfig({ data, upd }) {
  return (
    <>
      <div style={adm.card}>
        <p style={adm.sTitle}>🏪 Información de la tienda</p>
        <div className="adm-grid2">
          <AInput label="Nombre de la tienda" value={data.storeName} onChange={v=>upd("storeName",v)} />
          <AInput label="Nombre de la distribuidora" value={data.distributorName} onChange={v=>upd("distributorName",v)} />
          <AInput label="WhatsApp (con código de país)" value={data.whatsapp} onChange={v=>upd("whatsapp",v)} placeholder="51912345678" />
          <AInput label="Dirección física" value={data.address} onChange={v=>upd("address",v)} />
        </div>
      </div>
      <div style={adm.card}>
        <p style={adm.sTitle}>🌐 Redes sociales de la tienda</p>
        <div className="adm-grid2">
          <AInput label="📷 Instagram" value={data.instagram} onChange={v=>upd("instagram",v)} />
          <AInput label="👥 Facebook" value={data.facebook} onChange={v=>upd("facebook",v)} />
          <AInput label="🎵 TikTok" value={data.tiktok} onChange={v=>upd("tiktok",v)} />
          <AInput label="✖ Twitter/X" value={data.twitter} onChange={v=>upd("twitter",v)} />
        </div>
      </div>
      <div style={adm.card}>
        <p style={adm.sTitle}>🦸 Hero principal</p>
        <AMediaInput label="Imagen de fondo" value={data.heroImage} onChange={v=>upd("heroImage",v)} />
        <AInput label="Título principal" value={data.heroTitle} onChange={v=>upd("heroTitle",v)} />
        <AInput label="Texto script (cursiva)" value={data.heroScript} onChange={v=>upd("heroScript",v)} />
        <ATextarea label="Subtítulo" value={data.heroSubtitle} onChange={v=>upd("heroSubtitle",v)} />
      </div>
      <div style={adm.card}>
        <p style={adm.sTitle}>👩 Perfil de distribuidora</p>
        <div className="adm-grid2">
          <AInput label="Nombre" value={data.distributor.name} onChange={v=>upd("distributor.name",v)} />
          <AInput label="Título/cargo" value={data.distributor.title} onChange={v=>upd("distributor.title",v)} />
          <AInput label="Años de experiencia" type="number" value={data.distributor.yearsExp} onChange={v=>upd("distributor.yearsExp",Number(v))} />
          <AInput label="Clientes felices" type="number" value={data.distributor.clients} onChange={v=>upd("distributor.clients",Number(v))} />
        </div>
        <AMediaInput label="Foto de perfil" value={data.distributor.photo} onChange={v=>upd("distributor.photo",v)} accept="image/*" />
        <ATextarea label="Biografía" value={data.distributor.bio} onChange={v=>upd("distributor.bio",v)} />
        <div style={{ display:"flex", alignItems:"center", gap:".75rem", marginBottom:"1rem" }}>
          <label style={{ ...adm.label, marginBottom:0 }}>Certificada Fullness Global</label>
          <input type="checkbox" checked={!!data.distributor.certified} onChange={e=>upd("distributor.certified",e.target.checked)} style={{ width:"18px", height:"18px", accentColor:"#2d6a4f" }} />
        </div>
        <div className="adm-grid3">
          <AInput label="📷 Instagram" value={data.distributor.instagram} onChange={v=>upd("distributor.instagram",v)} />
          <AInput label="👥 Facebook" value={data.distributor.facebook} onChange={v=>upd("distributor.facebook",v)} />
          <AInput label="🎵 TikTok" value={data.distributor.tiktok} onChange={v=>upd("distributor.tiktok",v)} />
        </div>
      </div>
    </>
  );
}

function AdminProducts({ data, setData }) {
  const [editing, setEditing] = useState(null);
  const [newFeat, setNewFeat] = useState("");
  const updP = (id,k,v) => setData(d=>({...d,products:d.products.map(p=>p.id===id?{...p,[k]:v}:p)}));
  const addP = () => { const id=Date.now(); setData(d=>({...d,products:[...d.products,{id,name:"Nuevo producto",category:"Nutrición",price:0,originalPrice:0,image:"",description:"",features:[],badge:"",visible:true,featured:false,stock:10,media:[]}]})); setEditing(id); };
  const delP = (id) => { if(window.confirm("¿Eliminar este producto?")) setData(d=>({...d,products:d.products.filter(p=>p.id!==id)})); };
  const p = data.products.find(x=>x.id===editing);

  if (editing && p) return (
    <div>
      <button style={{ ...adm.btn("secondary"), marginBottom:"1.5rem" }} onClick={()=>setEditing(null)}>← Volver a productos</button>
      <div style={adm.card}>
        <p style={adm.sTitle}>✏️ {p.name}</p>
        <div className="adm-grid2">
          <AInput label="Nombre" value={p.name} onChange={v=>updP(p.id,"name",v)} />
          <AInput label="Categoría" value={p.category} onChange={v=>updP(p.id,"category",v)} />
          <AInput label="Precio actual (S/)" type="number" value={p.price} onChange={v=>updP(p.id,"price",Number(v))} />
          <AInput label="Precio tachado (S/)" type="number" value={p.originalPrice} onChange={v=>updP(p.id,"originalPrice",Number(v))} />
          <AInput label="Badge" value={p.badge} onChange={v=>updP(p.id,"badge",v)} placeholder="Nuevo, Oferta..." />
          <AInput label="Stock" type="number" value={p.stock} onChange={v=>updP(p.id,"stock",Number(v))} />
        </div>
        <AMediaInput label="Imagen principal" value={p.image} onChange={v=>updP(p.id,"image",v)} accept="image/*" />
        <ATextarea label="Descripción" value={p.description} onChange={v=>updP(p.id,"description",v)} />
        <div style={{ display:"flex", gap:"1.5rem", marginBottom:"1.25rem" }}>
          <label style={{ display:"flex", alignItems:"center", gap:".5rem", fontSize:".85rem", fontWeight:600, cursor:"pointer" }}>
            <input type="checkbox" checked={!!p.visible} onChange={e=>updP(p.id,"visible",e.target.checked)} style={{ accentColor:"#2d6a4f" }} /> Visible en tienda
          </label>
          <label style={{ display:"flex", alignItems:"center", gap:".5rem", fontSize:".85rem", fontWeight:600, cursor:"pointer" }}>
            <input type="checkbox" checked={!!p.featured} onChange={e=>updP(p.id,"featured",e.target.checked)} style={{ accentColor:"#2d6a4f" }} /> Producto destacado
          </label>
        </div>
        <label style={adm.label}>Características</label>
        {(p.features||[]).map((f,i) => (
          <div key={i} style={{ display:"flex", gap:".5rem", marginBottom:".5rem" }}>
            <input value={f} onChange={e=>updP(p.id,"features",p.features.map((x,j)=>j===i?e.target.value:x))} style={{ ...adm.input, flex:1 }} />
            <button style={adm.btn("danger")} onClick={()=>updP(p.id,"features",p.features.filter((_,j)=>j!==i))}>✕</button>
          </div>
        ))}
        <div style={{ display:"flex", gap:".5rem", marginBottom:"1.5rem" }}>
          <input value={newFeat} onChange={e=>setNewFeat(e.target.value)} placeholder="Nueva característica..."
            style={{ ...adm.input, flex:1 }} onKeyDown={e=>{if(e.key==="Enter"&&newFeat.trim()){updP(p.id,"features",[...(p.features||[]),newFeat.trim()]);setNewFeat("");}}} />
          <button style={adm.btn()} onClick={()=>{if(newFeat.trim()){updP(p.id,"features",[...(p.features||[]),newFeat.trim()]);setNewFeat("");}}}>+ Agregar</button>
        </div>
        <p style={adm.sTitle}>🖼️ Galería multimedia (hasta 3 adicionales)</p>
        {[0,1,2].map(i => (
          <AMediaSlot key={i} index={i}
            slot={(p.media||[])[i]}
            onChange={m => { const nm=[...(p.media||[])]; nm[i]=m; updP(p.id,"media",nm); }} />
        ))}
      </div>
    </div>
  );

  return (
    <>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1.25rem" }}>
        <p style={{ color:"#6b8f71", fontSize:".85rem", fontWeight:600 }}>{data.products.length} productos</p>
        <button style={adm.btn()} onClick={addP}>+ Agregar producto</button>
      </div>
      <div style={{ display:"grid", gap:".85rem" }}>
        {data.products.map(p=>(
          <div key={p.id} style={{ ...adm.card, marginBottom:0, display:"flex", alignItems:"center", gap:"1rem" }}>
            <img src={p.image} alt={p.name} style={{ width:"60px", height:"60px", objectFit:"cover", borderRadius:"10px", background:"#f0f0f0", flexShrink:0 }} />
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", alignItems:"center", gap:".4rem", flexWrap:"wrap", marginBottom:".2rem" }}>
                <p style={{ fontFamily:"Montserrat,sans-serif", fontWeight:700, fontSize:".9rem", color:"#1a3d2b" }}>{p.name}</p>
                {!p.visible && <span style={adm.badge("red")}>Oculto</span>}
                {p.featured && <span style={adm.badge("green")}>⭐ Destacado</span>}
                {p.stock<=10 && <span style={adm.badge("gold")}>⚠️ Stock: {p.stock}</span>}
              </div>
              <p style={{ fontSize:".76rem", color:"#6b8f71" }}>{p.category} — S/ {p.price}</p>
            </div>
            <div style={{ display:"flex", gap:".4rem" }}>
              <button style={adm.btn()} onClick={()=>setEditing(p.id)}>✏️ Editar</button>
              <button style={adm.btn("danger")} onClick={()=>delP(p.id)}>🗑️</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function AdminBanners({ data, setData }) {
  const bs = data.banners||[];
  const upd=(i,k,v)=>setData(d=>({...d,banners:d.banners.map((b,j)=>j===i?{...b,[k]:v}:b)}));
  const add=()=>{ if(bs.length>=5)return; setData(d=>({...d,banners:[...d.banners,{id:Date.now(),url:"",caption:""}]})); };
  const del=(i)=>setData(d=>({...d,banners:d.banners.filter((_,j)=>j!==i)}));
  return (
    <div style={adm.card}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1.25rem" }}>
        <p style={adm.sTitle}>🖼️ Banners ({bs.length}/5)</p>
        <button style={adm.btn()} onClick={add} disabled={bs.length>=5}>+ Agregar</button>
      </div>
      {bs.length===0 && <p style={{ color:"#a0b4a5", fontSize:".88rem" }}>Sin banners. Agrega hasta 5.</p>}
      {bs.map((b,i)=>(
        <div key={b.id} style={{ background:"#f5f7f5", borderRadius:"12px", padding:"1rem", marginBottom:".75rem" }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:".75rem" }}>
            <p style={{ fontWeight:700, fontSize:".85rem" }}>Banner {i+1}</p>
            <button style={adm.btn("danger")} onClick={()=>del(i)}>🗑️ Eliminar</button>
          </div>
          <AMediaInput label="Imagen del banner" value={b.url} onChange={v=>upd(i,"url",v)} accept="image/*" />
          <AInput label="Caption (texto superpuesto)" value={b.caption} onChange={v=>upd(i,"caption",v)} placeholder="Ej: ¡Nuevos productos disponibles!" />
        </div>
      ))}
    </div>
  );
}

function AdminTestimonios({ data, setData }) {
  const items = data.testimonials||[];
  const upd=(i,k,v)=>setData(d=>({...d,testimonials:d.testimonials.map((t,j)=>j===i?{...t,[k]:v}:t)}));
  const add=()=>{ if(items.length>=5)return; setData(d=>({...d,testimonials:[...d.testimonials,{id:Date.now(),name:"",text:"",rating:5,mediaUrl:"",mediaType:"none"}]})); };
  const del=(i)=>setData(d=>({...d,testimonials:d.testimonials.filter((_,j)=>j!==i)}));
  return (
    <div style={adm.card}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1.25rem" }}>
        <p style={adm.sTitle}>⭐ Testimonios ({items.length}/5)</p>
        <button style={adm.btn()} onClick={add} disabled={items.length>=5}>+ Agregar</button>
      </div>
      {items.length===0 && <p style={{ color:"#a0b4a5", fontSize:".88rem" }}>Sin testimonios.</p>}
      {items.map((t,i)=>(
        <div key={t.id} style={{ background:"#f5f7f5", borderRadius:"12px", padding:"1rem", marginBottom:".75rem" }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:".75rem" }}>
            <p style={{ fontWeight:700, fontSize:".85rem" }}>{t.name||`Testimonio ${i+1}`}</p>
            <button style={adm.btn("danger")} onClick={()=>del(i)}>🗑️ Eliminar</button>
          </div>
          <div className="adm-grid2">
            <AInput label="Nombre del cliente" value={t.name} onChange={v=>upd(i,"name",v)} />
            <div style={{ marginBottom:"1rem" }}>
              <label style={adm.label}>Calificación</label>
              <div style={{ display:"flex", gap:".25rem" }}>
                {[1,2,3,4,5].map(n=>(
                  <button key={n} onClick={()=>upd(i,"rating",n)} style={{ background:"none", border:"none", cursor:"pointer", fontSize:"1.3rem", color:n<=t.rating?"#f59e0b":"#d1d5db" }}>★</button>
                ))}
              </div>
            </div>
          </div>
          <ATextarea label="Texto del testimonio" value={t.text} onChange={v=>upd(i,"text",v)} />

          {/* Media type selector */}
          <div style={{ marginBottom:".75rem" }}>
            <label style={adm.label}>Tipo de media</label>
            <div style={{ display:"flex", gap:".4rem", flexWrap:"wrap" }}>
              {[["none","🚫 Sin media"],["image","📷 Imagen"],["video","🎬 Video"],["youtube","▶️ YouTube"]].map(([val,lbl])=>(
                <button key={val} onClick={()=>upd(i,"mediaType",val)}
                  style={{ padding:".3rem .75rem", borderRadius:"8px", border:"none", cursor:"pointer", fontSize:".76rem", fontWeight:700,
                    background:t.mediaType===val?"#2d6a4f":"#e0ece0", color:t.mediaType===val?"#fff":"#3d5a47" }}>
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          {/* Image: URL or upload */}
          {t.mediaType==="image" && (
            <AMediaInput label="Imagen del testimonio" value={t.mediaUrl} onChange={v=>upd(i,"mediaUrl",v)} accept="image/*" />
          )}

          {/* Video: URL or upload */}
          {t.mediaType==="video" && (
            <AMediaInput label="Video del testimonio" value={t.mediaUrl} onChange={v=>upd(i,"mediaUrl",v)} accept="video/*" preview={false} />
          )}

          {/* YouTube: solo URL embed */}
          {t.mediaType==="youtube" && (
            <div style={{ marginBottom:"1rem" }}>
              <label style={adm.label}>URL de YouTube (embed)</label>
              <input value={t.mediaUrl??""} onChange={e=>upd(i,"mediaUrl",e.target.value)}
                placeholder="https://www.youtube.com/embed/VIDEO_ID"
                style={adm.input} onFocus={e=>e.target.style.borderColor="#52b788"} onBlur={e=>e.target.style.borderColor="#e0ece0"} />
              <p style={{ fontSize:".72rem", color:"#a0b4a5", marginTop:".35rem" }}>
                💡 Para obtener el link embed: en YouTube, clic en Compartir → Insertar → copia la URL del src="..."
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function AdminOferta({ data, upd }) {
  return (
    <div style={adm.card}>
      <p style={adm.sTitle}>⏱️ Contador regresivo</p>
      <p style={{ fontSize:".85rem", color:"#6b8f71", marginBottom:"1.25rem" }}>Muestra un banner con countdown. Déjalo vacío para ocultarlo.</p>
      <AInput label="Texto de la oferta" value={data.offerText} onChange={v=>upd("offerText",v)} placeholder="¡Oferta especial!" />
      <div style={{ marginBottom:"1rem" }}>
        <label style={adm.label}>Fecha y hora de fin</label>
        <input type="datetime-local"
          value={data.offerEndDate ? new Date(data.offerEndDate).toISOString().slice(0,16) : ""}
          onChange={e=>upd("offerEndDate", e.target.value ? new Date(e.target.value).toISOString() : null)}
          style={adm.input} />
      </div>
      {data.offerEndDate && (
        <div style={{ background:"#d8f3dc", borderRadius:"12px", padding:"1rem", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <p style={{ fontWeight:700, color:"#2d6a4f", fontSize:".88rem" }}>✓ Contador activo</p>
            <p style={{ fontSize:".76rem", color:"#52b788" }}>Termina: {new Date(data.offerEndDate).toLocaleString("es-PE")}</p>
          </div>
          <button style={adm.btn("danger")} onClick={()=>upd("offerEndDate",null)}>Desactivar</button>
        </div>
      )}
    </div>
  );
}

function AdminCupones({ data, setData }) {
  const [code, setCode] = useState(""); const [disc, setDisc] = useState(""); const [type, setType] = useState("percent");
  const add=()=>{ if(!code.trim()||!disc)return; setData(d=>({...d,coupons:[...d.coupons,{code:code.trim().toUpperCase(),discount:Number(disc),type}]})); setCode(""); setDisc(""); };
  const del=(c)=>setData(d=>({...d,coupons:d.coupons.filter(x=>x.code!==c)}));
  return (
    <div style={adm.card}>
      <p style={adm.sTitle}>🏷️ Cupones de descuento</p>
      <div style={{ display:"flex", gap:".75rem", marginBottom:"1.5rem", flexWrap:"wrap", alignItems:"flex-end" }}>
        <div><label style={adm.label}>Código</label><input value={code} onChange={e=>setCode(e.target.value)} placeholder="CODIGO20" style={{ ...adm.input, width:"130px", textTransform:"uppercase" }} /></div>
        <div><label style={adm.label}>Descuento</label><input type="number" value={disc} onChange={e=>setDisc(e.target.value)} placeholder="20" style={{ ...adm.input, width:"90px" }} /></div>
        <div><label style={adm.label}>Tipo</label>
          <select value={type} onChange={e=>setType(e.target.value)} style={{ ...adm.input, width:"110px" }}>
            <option value="percent">% Porcentaje</option>
            <option value="soles">S/ Soles</option>
          </select>
        </div>
        <button style={{ ...adm.btn(), alignSelf:"flex-end" }} onClick={add}>+ Agregar cupón</button>
      </div>
      {data.coupons.length===0 && <p style={{ color:"#a0b4a5", fontSize:".88rem" }}>Sin cupones activos.</p>}
      <div style={{ display:"grid", gap:".6rem" }}>
        {data.coupons.map(c=>(
          <div key={c.code} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", background:"#f5f7f5", padding:".85rem 1rem", borderRadius:"12px" }}>
            <div style={{ display:"flex", gap:".75rem", alignItems:"center" }}>
              <span style={{ fontFamily:"Montserrat,sans-serif", fontWeight:800, letterSpacing:".05em", color:"#2d6a4f" }}>{c.code}</span>
              <span style={adm.badge("green")}>{c.discount}{c.type==="percent"?"%":" S/"} descuento</span>
            </div>
            <button style={adm.btn("danger")} onClick={()=>del(c.code)}>🗑️ Eliminar</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminPedidos({ data, setData, exportCSV }) {
  const [filter, setFilter] = useState("Todos");
  const updS=(id,s)=>setData(d=>({...d,orders:d.orders.map(o=>o.id===id?{...o,status:s}:o)}));
  const filtered = filter==="Todos" ? data.orders : data.orders.filter(o=>o.status===filter);
  const scol = { "Pendiente":"gold", "Cerrado":"green", "Cancelado":"red" };

  const doExport = () => {
    if (!filtered.length) { alert("No hay pedidos para exportar."); return; }
    exportCSV(filtered.map(o=>({ id:o.id, fecha:o.date, cliente:o.client, telefono:o.phone, email:o.email||"", total:o.total, estado:o.status, entrega:o.delivery, distrito:o.district||"", provincia:o.province||"", departamento:o.department||"", direccion:o.address||"", productos:(o.items||[]).map(i=>`${i.name}x${i.qty}`).join("|") })), `pedidos-${filter.toLowerCase()}.csv`);
  };

  return (
    <div style={adm.card}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1.25rem", flexWrap:"wrap", gap:".75rem" }}>
        <p style={adm.sTitle}>📦 Pedidos ({data.orders.length})</p>
        <div style={{ display:"flex", gap:".4rem", flexWrap:"wrap" }}>
          {["Todos","Pendiente","Cerrado","Cancelado"].map(f=>(
            <button key={f} onClick={()=>setFilter(f)}
              style={{ padding:".3rem .8rem", borderRadius:"8px", border:"none", cursor:"pointer", fontSize:".76rem", fontWeight:700, background:filter===f?"#2d6a4f":"#e0ece0", color:filter===f?"#fff":"#3d5a47" }}>
              {f}
            </button>
          ))}
          <button style={adm.btn("secondary")} onClick={doExport}>⬇️ CSV</button>
        </div>
      </div>
      {filtered.length===0 && <p style={{ color:"#a0b4a5", fontSize:".88rem" }}>Sin pedidos.</p>}
      <div style={{ display:"grid", gap:".85rem" }}>
        {filtered.map(o=>(
          <div key={o.id} style={{ background:"#f5f7f5", borderRadius:"12px", padding:"1rem" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:".5rem", flexWrap:"wrap", gap:".4rem" }}>
              <div>
                <div style={{ display:"flex", alignItems:"center", gap:".5rem", flexWrap:"wrap" }}>
                  <p style={{ fontFamily:"Montserrat,sans-serif", fontWeight:700, fontSize:".9rem" }}>{o.client}</p>
                  <span style={adm.badge(scol[o.status]||"green")}>{o.status}</span>
                </div>
                <p style={{ fontSize:".74rem", color:"#6b8f71", marginTop:".15rem" }}>{o.id} · {o.date} · {o.delivery}</p>
                {o.address && <p style={{ fontSize:".74rem", color:"#6b8f71" }}>📍 {o.address}, {o.district}</p>}
              </div>
              <p style={{ fontFamily:"Montserrat,sans-serif", fontWeight:800, color:"#2d6a4f", fontSize:".95rem" }}>S/ {o.total}</p>
            </div>
            <p style={{ fontSize:".78rem", color:"#3d5a47", marginBottom:".75rem" }}>
              {(o.items||[]).map((it,i)=><span key={i} style={{ marginRight:".6rem" }}>• {it.name} ×{it.qty}</span>)}
            </p>
            <div style={{ display:"flex", gap:".4rem", flexWrap:"wrap" }}>
              <button style={adm.btn()} onClick={()=>window.open(`https://wa.me/${o.phone}`,"_blank")}>💬 WA</button>
              {["Pendiente","Cerrado","Cancelado"].map(s=>(
                <button key={s} onClick={()=>updS(o.id,s)} disabled={o.status===s}
                  style={{ ...adm.btn(o.status===s?"primary":"secondary"), opacity:o.status===s?.45:1 }}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminClientes({ data, exportCSV }) {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(null);

  const enrichedClients = data.clients.map(c => {
    const clientOrders = data.orders.filter(o =>
      o.client?.toLowerCase() === c.name?.toLowerCase() || o.phone === c.phone
    );
    const productMap = {};
    clientOrders.forEach(o => {
      (o.items||[]).forEach(it => {
        if (!productMap[it.name]) productMap[it.name] = { name:it.name, qty:0, total:0 };
        productMap[it.name].qty += it.qty;
        productMap[it.name].total += (it.price||0) * it.qty;
      });
    });
    const totalSpent = clientOrders.reduce((s,o)=>s+(Number(o.total)||0),0);
    const lastOrder = clientOrders.sort((a,b)=>new Date(b.date)-new Date(a.date))[0];
    return { ...c, orders:clientOrders, products:Object.values(productMap), totalSpent, lastOrder, orderCount:clientOrders.length };
  });

  const globalProductMap = {};
  data.orders.forEach(o => {
    (o.items||[]).forEach(it => {
      if (!globalProductMap[it.name]) globalProductMap[it.name] = { name:it.name, qty:0, revenue:0, orders:0 };
      globalProductMap[it.name].qty += it.qty;
      globalProductMap[it.name].revenue += (it.price||0) * it.qty;
      globalProductMap[it.name].orders += 1;
    });
  });
  const topProducts = Object.values(globalProductMap).sort((a,b)=>b.qty-a.qty);
  const maxQty = Math.max(...topProducts.map(x=>x.qty), 1);

  const q = search.toLowerCase().trim();
  const filtered = !q ? enrichedClients : enrichedClients.filter(c =>
    c.name?.toLowerCase().includes(q) ||
    c.phone?.includes(q) ||
    c.email?.toLowerCase().includes(q) ||
    c.orders.some(o => o.date?.includes(q)) ||
    c.products.some(p => p.name?.toLowerCase().includes(q))
  );

  const doExportClientes = () => {
    if (!data.clients.length) { alert("No hay clientes para exportar."); return; }
    exportCSV(enrichedClients.map(c=>({ nombre:c.name, telefono:c.phone, email:c.email||"", pedidos:c.orderCount, total_gastado:c.totalSpent.toFixed(2), productos_pedidos:c.products.map(p=>`${p.name}(${p.qty})`).join("|") })), "clientes-fullness.csv");
  };

  return (
    <>
      <div style={adm.card}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1rem", flexWrap:"wrap", gap:".5rem" }}>
          <p style={adm.sTitle}>📈 Productos más vendidos</p>
          <button style={adm.btn("secondary")} onClick={()=>{ if(!topProducts.length){alert("Sin datos.");return;} exportCSV(topProducts.map(p=>({producto:p.name,unidades:p.qty,pedidos:p.orders,ingresos:p.revenue.toFixed(2)})),"productos-top.csv"); }}>⬇️ CSV</button>
        </div>
        {topProducts.length === 0
          ? <p style={{ color:"#a0b4a5", fontSize:".88rem" }}>Sin pedidos registrados aún.</p>
          : (
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", fontSize:".82rem", minWidth:"360px" }}>
                <thead>
                  <tr style={{ background:"#f0f9f4" }}>
                    {["#","Producto","Unidades","Pedidos","Ingresos"].map(h=>(
                      <th key={h} style={{ padding:".5rem .7rem", textAlign:"left", fontFamily:"Montserrat,sans-serif", fontWeight:700, fontSize:".7rem", color:"#3d5a47", textTransform:"uppercase", letterSpacing:".03em" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {topProducts.map((p,i)=>(
                    <tr key={p.name} style={{ borderBottom:"1px solid #f0f0f0" }}>
                      <td style={{ padding:".5rem .7rem", fontWeight:700, color:"#c9a84c" }}>#{i+1}</td>
                      <td style={{ padding:".5rem .7rem", fontWeight:600 }}>{p.name}</td>
                      <td style={{ padding:".5rem .7rem" }}>
                        <div style={{ display:"flex", alignItems:"center", gap:".5rem" }}>
                          <div style={{ height:"7px", width:`${Math.round(p.qty/maxQty*80)}px`, minWidth:"4px", background:"#52b788", borderRadius:"4px" }} />
                          <span style={{ fontWeight:700, color:"#2d6a4f" }}>{p.qty}</span>
                        </div>
                      </td>
                      <td style={{ padding:".5rem .7rem", color:"#6b8f71" }}>{p.orders}</td>
                      <td style={{ padding:".5rem .7rem", fontFamily:"Montserrat,sans-serif", fontWeight:700, color:"#2d6a4f" }}>S/ {p.revenue.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }
      </div>

      <div style={adm.card}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1.25rem", flexWrap:"wrap", gap:".75rem" }}>
          <p style={adm.sTitle}>👥 Clientes ({data.clients.length})</p>
          <div style={{ display:"flex", gap:".5rem", flexWrap:"wrap" }}>
            <input value={search} onChange={e=>setSearch(e.target.value)}
              placeholder="🔍 Nombre, tel, producto, fecha..."
              style={{ ...adm.input, width:"260px" }} />
            <button style={adm.btn("secondary")} onClick={doExportClientes}>⬇️ CSV</button>
          </div>
        </div>

        {search && <p style={{ fontSize:".8rem", color:"#6b8f71", marginBottom:".75rem" }}>{filtered.length} resultado{filtered.length!==1?"s":""} para "{search}"</p>}

        {filtered.length===0 && <p style={{ color:"#a0b4a5", fontSize:".88rem" }}>
          {data.clients.length===0 ? "Sin clientes aún. Se registran automáticamente con cada pedido." : "Sin resultados."}
        </p>}

        <div style={{ display:"grid", gap:".75rem" }}>
          {filtered.map((c,i)=>(
            <div key={i} style={{ background:"#f5f7f5", borderRadius:"12px", overflow:"hidden" }}>
              <div style={{ display:"flex", alignItems:"center", gap:".75rem", padding:".85rem 1rem", cursor:"pointer", flexWrap:"wrap" }}
                onClick={()=>setExpanded(expanded===i?null:i)}>
                <div style={{ width:"36px", height:"36px", borderRadius:"50%", background:"#d8f3dc", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Montserrat,sans-serif", fontWeight:800, fontSize:".78rem", color:"#2d6a4f", flexShrink:0 }}>
                  {c.name?.slice(0,2).toUpperCase()||"??"}
                </div>
                <div style={{ flex:1, minWidth:"120px" }}>
                  <p style={{ fontWeight:700, fontSize:".88rem", color:"#1a3d2b" }}>{c.name}</p>
                  <p style={{ fontSize:".72rem", color:"#6b8f71" }}>{c.phone}{c.email?` · ${c.email}`:""} · {c.orderCount} pedido{c.orderCount!==1?"s":""}</p>
                </div>
                <div style={{ textAlign:"right" }}>
                  <p style={{ fontFamily:"Montserrat,sans-serif", fontWeight:800, fontSize:".88rem", color:"#2d6a4f" }}>S/ {c.totalSpent.toFixed(2)}</p>
                  <p style={{ fontSize:".68rem", color:"#a0b4a5" }}>total gastado</p>
                </div>
                <div style={{ display:"flex", gap:".4rem" }}>
                  <button style={adm.btn()} onClick={e=>{e.stopPropagation();window.open(`https://wa.me/${c.phone}`,"_blank");}}>💬</button>
                  <span style={{ fontSize:".85rem", color:"#a0b4a5", padding:".35rem" }}>{expanded===i?"▲":"▼"}</span>
                </div>
              </div>

              {expanded===i && (
                <div style={{ borderTop:"1px solid #e8f0e8", padding:"1rem" }}>
                  <p style={{ ...adm.label, marginBottom:".6rem" }}>Productos pedidos</p>
                  {c.products.length===0
                    ? <p style={{ fontSize:".82rem", color:"#a0b4a5" }}>Sin historial.</p>
                    : <div style={{ display:"grid", gap:".4rem", marginBottom:"1rem" }}>
                        {c.products.sort((a,b)=>b.qty-a.qty).map((p,j)=>(
                          <div key={j} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", background:"#fff", padding:".5rem .85rem", borderRadius:"8px" }}>
                            <div style={{ display:"flex", alignItems:"center", gap:".6rem" }}>
                              <span style={{ fontFamily:"Montserrat,sans-serif", fontWeight:800, fontSize:".76rem", color:"#c9a84c" }}>×{p.qty}</span>
                              <span style={{ fontSize:".83rem", fontWeight:600 }}>{p.name}</span>
                            </div>
                            <span style={{ fontFamily:"Montserrat,sans-serif", fontWeight:700, fontSize:".8rem", color:"#2d6a4f" }}>S/ {p.total.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                  }
                  <p style={{ ...adm.label, marginBottom:".6rem" }}>Historial de pedidos</p>
                  {c.orders.length===0
                    ? <p style={{ fontSize:".82rem", color:"#a0b4a5" }}>Sin pedidos.</p>
                    : c.orders.map((o,j)=>(
                      <div key={j} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", background:"#fff", padding:".45rem .85rem", borderRadius:"8px", marginBottom:".3rem" }}>
                        <div>
                          <span style={adm.badge(o.status==="Cerrado"?"green":o.status==="Cancelado"?"red":"gold")}>{o.status}</span>
                          <span style={{ fontSize:".74rem", color:"#6b8f71", marginLeft:".5rem" }}>{o.date} · {o.id}</span>
                        </div>
                        <span style={{ fontFamily:"Montserrat,sans-serif", fontWeight:700, fontSize:".82rem", color:"#2d6a4f" }}>S/ {o.total}</span>
                      </div>
                    ))
                  }
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

