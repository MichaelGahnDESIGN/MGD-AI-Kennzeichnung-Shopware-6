(()=>{var Ot=Object.create;var Ge=Object.defineProperty;var Dt=Object.getOwnPropertyDescriptor;var Bt=Object.getOwnPropertyNames;var Ft=Object.getPrototypeOf,Kt=Object.prototype.hasOwnProperty;var Rt=(a,r)=>()=>{try{return r||a((r={exports:{}}).exports,r),r.exports}catch(g){throw r=0,g}};var $t=(a,r,g,f)=>{if(r&&typeof r=="object"||typeof r=="function")for(let h of Bt(r))!Kt.call(a,h)&&h!==g&&Ge(a,h,{get:()=>r[h],enumerable:!(f=Dt(r,h))||f.enumerable});return a};var Ut=(a,r,g)=>(g=a!=null?Ot(Ft(a)):{},$t(r||!a||!a.__esModule?Ge(g,"default",{value:a,enumerable:!0}):g,a));var bt=Rt((ht,ie)=>{(function(a){"use strict";var r="mgd-ai-kennzeichnung-shopware",g="mgd-kit-"+r,f="/_action/mgd-kit/"+r,h=g+"-style",ne=["https://theme.michael-gahn.de/","https://github.com/MichaelGahnDESIGN/"],F=["system.plugin_maintain","system.plugin_upload"],j=/^[a-f0-9]{32}\.webp$/,H=/^data:image\/webp;base64,[A-Za-z0-9+\/]+={0,2}$/,I=/^#[0-9a-fA-F]{6}$/,P=`/* Farben ueber MGD-Tokens (Kit 1.21) mit alter Farbe als Ersatz > hell/dunkel in .mgd-ui */
/* Weitere Plugins JTL + Shopware - Kopie aus Platform/WordPress/assets/kit-catalog.css, gleiche Klassen  */
/* hell, keine fremden Schriften/Bilder. Shopware kriegt die Datei beim Bauen in mgd-kit.js reinkopiert */
.mgd-kit-catalog {
  --ink: var(--mgd-ui-heading, #25262a);
  --muted: var(--mgd-ui-text-muted, #555555);
  --line: var(--mgd-ui-border, #dbdbdb);
  --paper: var(--mgd-ui-surface, #f5f5f5);
  --accent: #b51f2a;
  --focus: #a51d29;
  container-type: inline-size;
  color: var(--ink);
  max-width: 1500px;
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.mgd-kit-catalog *,
.mgd-kit-catalog *::before,
.mgd-kit-catalog *::after {
  box-sizing: border-box;
}
.mgd-kit-catalog [hidden] {
  display: none !important;
}
/* nur f\xFCr Screenreader, gibts in JTL/Shopware nicht wie in WP */
.mgd-kit-catalog .mgd-kit-catalog__sr {
  position: absolute !important;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.mgd-kit-catalog .mgd-kit-catalog__stale {
  color: var(--muted);
  font-size: 13px;
}
.mgd-kit-catalog a,
.mgd-kit-catalog button {
  text-decoration: none !important;
}
/* Reset gegen kit-jtl.css (.mgd-kit-jtl button / label / h3) */
.mgd-kit-catalog button,
.mgd-kit-catalog .mgd-kit-catalog__button {
  margin: 0;
  font-family: inherit;
}
.mgd-kit-catalog label {
  min-height: 0;
}
.mgd-kit-catalog h2,
.mgd-kit-catalog h3,
.mgd-kit-catalog h4 {
  font-family: inherit;
}
.mgd-kit-catalog p {
  font-size: inherit;
}
/* Fokus immer sichtbar */
.mgd-kit-catalog a:focus-visible,
.mgd-kit-catalog button:focus-visible,
.mgd-kit-catalog input:focus-visible,
.mgd-kit-catalog select:focus-visible {
  outline: 3px solid var(--mgd-ui-focus, var(--focus)) !important; /* Fokusrahmen aus Tokens, dunkelrot war im Dunkeln 2,5:1 */
  outline-offset: 3px;
  box-shadow: none !important;
}
/*Hero Kopfbereich */
.mgd-kit-catalog .mgd-kit-catalog__hero {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  overflow: hidden;
  /* Hero wie Kopf: Anthrazit zu r\xF6tlich, nix gr\xFCnes mehr */
  background: var(--mgd-ui-brand-ink, #25262a);
  background: linear-gradient(135deg, var(--mgd-ui-brand-ink, #25262a) 0%, var(--mgd-ui-brand-ink-2, #2b2a2d) 60%, var(--mgd-ui-brand-ink-3, #3a1b1f) 100%);
  color: #fff;
  border-radius: 20px;
  padding: 32px 40px;
  min-height: 260px;
}
.mgd-kit-catalog__hero-copy {
  position: relative;
  z-index: 1;
  min-width: 0;
}
.mgd-kit-catalog .mgd-kit-catalog__eyebrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  font-weight: 600;
  color: #e3e3e3;
  margin: 0 0 16px;
}
.mgd-kit-catalog__brand {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #c3202d;
  color: #fff;
  border-radius: 5px;
  width: 44px;
  height: 32px;
  letter-spacing: -1px;
  font-size: 16px;
}
.mgd-kit-catalog .mgd-kit-catalog__hero h3 {
  font-size: 38px;
  line-height: 1.12;
  font-weight: 700;
  letter-spacing: -1.3px;
  color: #fff;
  margin: 0 0 17px;
  padding: 0;
}
.mgd-kit-catalog .mgd-kit-catalog__hero h3 em {
  font-style: normal;
  color: #ff6b6e;
}
.mgd-kit-catalog .mgd-kit-catalog__hero-copy > p:last-child {
  color: #d9d9d9;
  margin: 0;
  line-height: 1.6;
  font-size: 14px;
}
.mgd-kit-catalog__hero-art {
  position: relative;
  flex: 0 0 34%;
  height: 215px;
  margin-left: 20px;
}
.mgd-kit-catalog__orbit {
  position: absolute;
  width: 270px;
  height: 270px;
  border: 1px solid #ffffff24;
  border-radius: 50%;
  top: -35px;
  left: 50%;
  transform: translateX(-50%);
}
.mgd-kit-catalog__orbit::after {
  content: "";
  position: absolute;
  inset: 28px;
  border: 1px solid #ffffff15;
  border-radius: 50%;
}
.mgd-kit-catalog__hero-icon {
  position: absolute;
  border-radius: 21px;
  box-shadow: 0 18px 32px #0004;
}
.mgd-kit-catalog__hero-icon--0 { left: 4%; top: 55px; transform: rotate(-13deg); }
.mgd-kit-catalog__hero-icon--1 { left: 37%; top: 20px; transform: rotate(8deg); z-index: 1; }
.mgd-kit-catalog__hero-icon--2 { left: 67%; top: 76px; transform: rotate(17deg); }
.mgd-kit-catalog__art-caption {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  text-align: center;
  color: #d8d8d8;
  font-size: 11px;
  font-weight: 600;
}
/* Leiste mit Anzahl */
.mgd-kit-catalog__collection-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 19px 2px 25px;
  gap: 16px;
}
.mgd-kit-catalog .mgd-kit-catalog__collection-bar p {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin: 0;
  color: var(--muted);
  font-size: 12px;
}
.mgd-kit-catalog__collection-bar strong {
  color: var(--ink);
}
.mgd-kit-catalog .mgd-kit-catalog__notice {
  border: 1px solid var(--mgd-ui-border-strong, #a4a4a4); /* kein farbiger Streifen links */
  background: var(--mgd-ui-bg, #fff);
  padding: 14px 18px;
  border-radius: 10px;
  color: var(--ink);
}
/* Suche + Filter */
.mgd-kit-catalog__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  background: var(--mgd-ui-bg, #fff);
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 12px;
}
.mgd-kit-catalog__search {
  flex: 1 1 260px;
  position: relative;
  min-width: 0;
}
.mgd-kit-catalog__search label {
  position: absolute;
  left: 15px;
  top: 7px;
  font-size: 25px;
  line-height: 1.3;
  color: var(--mgd-ui-text-muted, #5b5b5b); /* Lupe, im Dunkeln war 2,8:1 */
}
.mgd-kit-catalog .mgd-kit-catalog__search input {
  width: 100%;
  max-width: none;
  height: 46px;
  min-height: 46px;
  border: 1px solid #949494;
  border-radius: 7px;
  background: var(--paper);
  padding: 0 14px 0 44px;
  font-size: 14px;
  color: var(--ink);
}
.mgd-kit-catalog .mgd-kit-catalog__select {
  display: flex;
  align-items: center;
  gap: 9px;
  min-height: 46px;
  font-size: 12px;
  color: var(--muted);
  white-space: nowrap;
}
.mgd-kit-catalog .mgd-kit-catalog__select select {
  border: 1px solid #949494;
  border-radius: 7px;
  height: 46px;
  min-height: 46px;
  max-width: 190px;
  padding-left: 12px;
  font-size: 12px;
  color: var(--ink);
  background-color: var(--mgd-ui-bg, #fff);
}
.mgd-kit-catalog__browse-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 22px 0 18px;
}
.mgd-kit-catalog__categories {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.mgd-kit-catalog .mgd-kit-catalog__categories button {
  display: inline-flex;
  align-items: center;
  background: none;
  border: 1px solid transparent;
  border-radius: 6px;
  font-size: 12px;
  min-height: 44px;
  min-width: 44px;
  padding: 8px 12px;
  cursor: pointer;
  color: var(--muted);
  font-weight: 600;
}
.mgd-kit-catalog .mgd-kit-catalog__categories button[aria-pressed="true"] {
  background: var(--ink);
  color: var(--mgd-ui-bg, #fff);
}
.mgd-kit-catalog .mgd-kit-catalog__categories button:hover {
  border-color: var(--ink);
}
.mgd-kit-catalog .mgd-kit-catalog__count {
  white-space: nowrap;
  font-size: 12px;
  color: var(--muted);
  margin: 0;
}
/* Karten Grid - passt sich der Breite an, 390px ohne Querscrollen */
.mgd-kit-catalog__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
  gap: 20px;
}
.mgd-kit-catalog__card {
  --mgd-kit-cat-accent: #868686; /* neutral statt gr\xFCn, Plugins bringen eigene Farbe */
  --wash: color-mix(in srgb, var(--mgd-kit-cat-accent) 22%, var(--mgd-ui-bg, #fff)); /* Bildfl\xE4che aus Token > im Dunkeln dunkel */
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: var(--mgd-ui-bg, #fff);
  border: 1px solid var(--mgd-ui-border, #dbdbdb);
  border-radius: 13px;
  overflow: hidden;
  box-shadow: 0 3px 9px #1f1a1b10;
  transition: box-shadow 0.18s, border-color 0.18s;
}
.mgd-kit-catalog__card:hover {
  box-shadow: 0 10px 24px #1f1a1b15;
  border-color: var(--mgd-ui-border-strong, #a4a4a4);
}
/* ohne Bild nur Farbfl\xE4che aus accent */
.mgd-kit-catalog__card-art {
  position: relative;
  background: var(--mgd-ui-surface-2, #e8e8e8);
  background: linear-gradient(135deg, var(--wash), color-mix(in srgb, var(--mgd-kit-cat-accent) 45%, var(--mgd-ui-bg, #fff)));
  height: 149px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.mgd-kit-catalog__card-background {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}
.mgd-kit-catalog__card-icon {
  position: relative;
  z-index: 1;
  border-radius: 17px;
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--mgd-ui-bg, #fff) 70%, transparent), 0 10px 24px #1f1a1b40;
}
/* deckende Schilder, Text bleibt auf jedem Bild lesbar */
.mgd-kit-catalog__category,
.mgd-kit-catalog__version {
  z-index: 2;
  background: var(--mgd-ui-bg, #fff);
  border: 1px solid var(--mgd-ui-border, #e8e5e4);
  border-radius: 5px;
  padding: 4px 7px;
  line-height: 1.4;
  color: var(--ink);
}
.mgd-kit-catalog__category {
  position: absolute;
  top: 13px;
  left: 17px;
  font-size: 12px;
  font-weight: 600;
}
.mgd-kit-catalog__version {
  position: absolute;
  bottom: 9px;
  right: 13px;
  font-size: 10px;
}
.mgd-kit-catalog__card-body {
  padding: 21px;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.mgd-kit-catalog__card-heading {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
}
.mgd-kit-catalog .mgd-kit-catalog__card h4 {
  font-size: 20px;
  letter-spacing: -0.45px;
  line-height: 1.25;
  color: var(--ink);
  margin: 0;
}
.mgd-kit-catalog__price {
  color: var(--muted);
  font-size: 11px;
}
.mgd-kit-catalog .mgd-kit-catalog__description {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.65;
  margin: 13px 0 16px;
  min-height: 64px;
}
/* H\xE4kchen Punkte */
.mgd-kit-catalog__features {
  margin: 0 0 20px;
  padding: 0;
  list-style: none;
  font-size: 12px;
}
.mgd-kit-catalog__features li {
  padding-left: 19px;
  position: relative;
  margin: 5px 0;
  line-height: 1.5;
}
.mgd-kit-catalog__features li::before {
  content: "\u2713";
  position: absolute;
  left: 0;
  font-weight: bold;
  color: var(--mgd-ui-success, #2c5a45);
}
.mgd-kit-catalog__card-status {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  color: var(--muted);
  margin-top: auto;
  margin-bottom: 16px;
}
.mgd-kit-catalog__status {
  font-size: 11px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--mgd-ui-text-muted, #4a4a4a);
  background: var(--mgd-ui-surface-2, #efedec);
  padding: 4px 8px;
  border-radius: 4px;
}
.mgd-kit-catalog__status--installed { background: var(--mgd-ui-success-bg, #e7f1e8); color: var(--mgd-ui-success, #24543a); }
.mgd-kit-catalog__status--update { background: var(--mgd-ui-warning-bg, #fff3b0); color: var(--mgd-ui-warning, #2b2b2b); }
.mgd-kit-catalog__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-top: 1px solid var(--mgd-ui-border, #e8e5e4);
  padding-top: 15px;
}
.mgd-kit-catalog__actions form {
  margin: 0;
}
.mgd-kit-catalog .mgd-kit-catalog__details {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--ink);
  font-size: 12px;
  font-weight: 600;
  min-height: 44px;
}
.mgd-kit-catalog .mgd-kit-catalog__details:hover {
  color: var(--accent);
}
/* Basic_BTN Ansehen / Mehr erfahren */
.mgd-kit-catalog .mgd-kit-catalog__button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  min-height: 44px;
  min-width: 44px;
  padding: 9px 15px;
  border: 1px solid var(--ink);
  border-radius: 6px;
  background: var(--ink);
  color: var(--mgd-ui-bg, #fff) !important;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
  cursor: pointer;
  max-width: 100%;
  text-align: center;
}
.mgd-kit-catalog .mgd-kit-catalog__button:hover {
  background: var(--mgd-ui-text, #2b2a2d);
  border-color: var(--mgd-ui-text, #2b2a2d);
}
.mgd-kit-catalog .mgd-kit-catalog__button--quiet {
  color: var(--ink) !important;
  background: var(--mgd-ui-surface, #f5f5f5);
  border-color: #b9b9b9;
}
.mgd-kit-catalog .mgd-kit-catalog__button--quiet:hover {
  background: var(--mgd-ui-surface-2, #ebe8e7);
}
.mgd-kit-catalog .mgd-kit-catalog__button:disabled {
  opacity: 0.65;
  cursor: wait;
}
.mgd-kit-catalog__unavailable {
  font-size: 12px;
  color: var(--muted);
}
/* Leerzustand */
.mgd-kit-catalog__empty {
  text-align: center;
  padding: 60px 20px;
  background: var(--mgd-ui-bg, #fff);
  border: 1px dashed #aaaaaa;
  border-radius: 12px;
}
.mgd-kit-catalog__empty > span {
  font-size: 40px;
}
.mgd-kit-catalog .mgd-kit-catalog__empty h4 {
  font-size: 22px;
  color: var(--ink);
  margin: 8px 0;
}
.mgd-kit-catalog .mgd-kit-catalog__empty p {
  color: var(--muted);
}
.mgd-kit-catalog__footer {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  border-top: 1px solid var(--line);
  margin-top: 30px;
  padding: 18px 2px 4px;
  font-size: 12px;
  color: var(--muted);
}
.mgd-kit-catalog .mgd-kit-catalog__footer p {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
}
.mgd-kit-catalog .mgd-kit-catalog__footer p:first-child {
  display: flex;
  flex-direction: column;
}
.mgd-kit-catalog__footer strong {
  color: var(--ink);
}
.mgd-kit-catalog .mgd-kit-catalog__footer p:last-child {
  text-align: right;
}
/* WTF Modal Effekt - Details Dialog */
.mgd-kit-catalog__dialog {
  border: 0;
  border-radius: 16px;
  padding: 30px;
  width: min(560px, calc(100vw - 32px));
  max-height: 85vh;
  overflow: auto;
  color: var(--ink);
  background: var(--mgd-ui-bg, #fff);
  box-shadow: 0 30px 100px #0004;
}
.mgd-kit-catalog__dialog::backdrop {
  background: #0d1e23a8;
}
.mgd-kit-catalog__dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.mgd-kit-catalog .mgd-kit-catalog__dialog-header p {
  font-size: 13px;
  color: var(--muted);
}
.mgd-kit-catalog .mgd-kit-catalog__dialog-header button {
  width: 44px;
  height: 44px;
  justify-content: center;
  background: var(--mgd-ui-surface-2, #efedec);
  border: 0;
  border-radius: 50%;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
  color: var(--ink);
}
.mgd-kit-catalog .mgd-kit-catalog__dialog h2 {
  font-size: 28px;
  line-height: 1.2;
  margin: 15px 0;
  color: var(--ink);
}
.mgd-kit-catalog__dialog li {
  margin-bottom: 9px;
}
.mgd-kit-catalog__dialog ul {
  padding-left: 20px;
  list-style: disc;
}
.mgd-kit-catalog__dialog .mgd-kit-catalog__button {
  margin-top: 12px;
}
/* schmal (Container, nicht Fenster - steckt ja im Dashboard) */
@container (max-width: 900px) {
  .mgd-kit-catalog .mgd-kit-catalog__hero { padding: 28px; }
  .mgd-kit-catalog__hero-icon { width: 78px; height: 78px; }
  .mgd-kit-catalog__search { flex-basis: 100%; }
  .mgd-kit-catalog .mgd-kit-catalog__select { flex: 1 1 160px; }
  .mgd-kit-catalog .mgd-kit-catalog__select select { max-width: none; width: 100%; }
}
@container (max-width: 650px) {
  .mgd-kit-catalog .mgd-kit-catalog__hero { padding: 22px; min-height: 0; border-radius: 13px; }
  .mgd-kit-catalog .mgd-kit-catalog__hero h3 { font-size: 28px; letter-spacing: -0.8px; }
  .mgd-kit-catalog__hero-art { display: none; }
  .mgd-kit-catalog .mgd-kit-catalog__eyebrow { font-size: 12px; }
  .mgd-kit-catalog__collection-bar { align-items: flex-start; flex-direction: column; padding-bottom: 16px; gap: 3px; }
  .mgd-kit-catalog .mgd-kit-catalog__collection-bar p { gap: 10px; }
  .mgd-kit-catalog .mgd-kit-catalog__select { min-width: 100%; }
  .mgd-kit-catalog .mgd-kit-catalog__select select { flex: 1; }
  .mgd-kit-catalog__browse-heading { align-items: flex-start; flex-direction: column; }
  .mgd-kit-catalog__categories { gap: 3px; }
  .mgd-kit-catalog .mgd-kit-catalog__categories button { padding: 8px; }
  .mgd-kit-catalog__card-body { padding: 16px; }
  .mgd-kit-catalog__footer { flex-direction: column; gap: 12px; }
  .mgd-kit-catalog .mgd-kit-catalog__footer p:last-child { text-align: left; }
  .mgd-kit-catalog .mgd-kit-catalog__description { min-height: 0; }
  .mgd-kit-catalog__dialog { padding: 20px; }
}
@media (prefers-reduced-motion: reduce) {
  .mgd-kit-catalog__card { transition: none; }
}
/* Kontrast-Modus Windows */
@media (forced-colors: active) {
  .mgd-kit-catalog__card-background { display: none; }
  .mgd-kit-catalog .mgd-kit-catalog__button,
  .mgd-kit-catalog .mgd-kit-catalog__categories button { border: 1px solid ButtonText; }
  .mgd-kit-catalog .mgd-kit-catalog__categories button[aria-pressed="true"] { border: 3px solid Highlight; }
  .mgd-kit-catalog .mgd-kit-catalog__hero,
  .mgd-kit-catalog__card-art,
  .mgd-kit-catalog__card { border: 1px solid CanvasText; }
  .mgd-kit-catalog a:focus-visible,
  .mgd-kit-catalog button:focus-visible,
  .mgd-kit-catalog input:focus-visible,
  .mgd-kit-catalog select:focus-visible { outline-color: Highlight !important; }
}

/* Tag-Chips (mehrere w\xE4hlbar) */
.mgd-kit-catalog__tags{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 14px}
.mgd-kit-catalog__tags-title{font-size:12px;font-weight:700;opacity:.8;margin-right:4px}
.mgd-kit-catalog__tags button{min-height:30px;padding:0 12px;border:1px solid currentColor;border-radius:999px;background:transparent;color:inherit;font:inherit;font-size:13px;cursor:pointer;opacity:.85}
.mgd-kit-catalog__tags button[aria-pressed="true"]{background:var(--mgd-kit-cat-accent,#25262a);border-color:var(--mgd-kit-cat-accent,#25262a);color:#fff;opacity:1}
.mgd-kit-catalog__tags button:focus-visible{outline:3px solid var(--mgd-ui-focus, #2b2b2b);outline-offset:2px}
.mgd-kit-catalog__tags .mgd-kit-catalog__tags-reset{border-style:dashed}

/* Tag-Pillen auf Theme-Karten (Template, Theme) */
.mgd-kit-catalog__pills{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px;padding:0;list-style:none}
.mgd-kit-catalog__pills li{margin:0;padding:2px 10px;border:1px solid currentColor;border-radius:999px;font-size:12px;line-height:1.5;opacity:.85}
`,O=`/* AUTOMATISCH ERZEUGT aus design/tokens.json (php bin/build-tokens.php). Nicht von Hand \xE4ndern. */
/* MGD Design-Tokens f\xFCr Plugins + Themes, siehe docs/DESIGN-KONZEPT.md */
.mgd-ui {
  --mgd-ui-font-sans: Roboto, system-ui, Helvetica, Arial, sans-serif;
  --mgd-ui-text-xs: 0.75rem;
  --mgd-ui-text-sm: 0.875rem;
  --mgd-ui-text-md: 1rem;
  --mgd-ui-text-lg: 1.125rem;
  --mgd-ui-text-xl: 1.375rem;
  --mgd-ui-text-2xl: 1.75rem;
  --mgd-ui-text-3xl: 2.25rem;
  --mgd-ui-text-4xl: 3rem;
  --mgd-ui-space-1: 0.25rem;
  --mgd-ui-space-2: 0.5rem;
  --mgd-ui-space-3: 0.75rem;
  --mgd-ui-space-4: 1rem;
  --mgd-ui-space-5: 1.5rem;
  --mgd-ui-space-6: 2rem;
  --mgd-ui-space-7: 3rem;
  --mgd-ui-space-8: 4.5rem;
  --mgd-ui-radius-sm: 6px;
  --mgd-ui-radius-md: 10px;
  --mgd-ui-radius-lg: 14px;
  --mgd-ui-radius-pill: 999px;
  --mgd-ui-brand-ink: #25262a;
  --mgd-ui-brand-ink-2: #2b2a2d;
  --mgd-ui-brand-ink-3: #3a1b1f;
  --mgd-ui-brand-light: #ffffff;
  --mgd-ui-brand-light-hover: #e6e6e6;
  --mgd-ui-brand-on-light: #25262a;
}

.mgd-ui,
.mgd-ui[data-mgd-theme="light"] {
  color-scheme: light;
  --mgd-ui-bg: #ffffff;
  --mgd-ui-surface: #f7f7f7;
  --mgd-ui-surface-2: #f3f3f3;
  --mgd-ui-border: #e3e3e3;
  --mgd-ui-border-strong: #8a8a8a;
  --mgd-ui-text: #4e4d4d;
  --mgd-ui-text-muted: #5c5c5c;
  --mgd-ui-text-subtle: #6b6b6b;
  --mgd-ui-heading: #2b2b2b;
  --mgd-ui-focus: #2b2b2b;
  --mgd-ui-focus-ring: #ce1517;
  --mgd-ui-success: #1b6b3a;
  --mgd-ui-success-bg: #e4f4e9;
  --mgd-ui-success-border: #9fd3b0;
  --mgd-ui-warning: #2b2b2b;
  --mgd-ui-warning-bg: #fff3b0;
  --mgd-ui-warning-border: #ffd21f;
  --mgd-ui-danger: #b42318;
  --mgd-ui-danger-bg: #fde8e6;
  --mgd-ui-danger-border: #f0a9a2;
  --mgd-ui-info: #1d4f91;
  --mgd-ui-info-bg: #e5eefb;
  --mgd-ui-info-border: #a7c3ec;
  --mgd-ui-shadow-sm: 0 2px 5px rgba(0,0,0,.1);
  --mgd-ui-shadow-md: 0 2px 8px rgba(0,0,0,.12);
  --mgd-ui-accent: #ce1517;
  --mgd-ui-accent-hover: #e2003c;
  --mgd-ui-on-accent: #ffffff;
  --mgd-ui-accent-subtle: #fdeaea;
  --mgd-ui-accent-text: #ce1517;
}

@media (prefers-color-scheme: dark) {
  .mgd-ui:not([data-mgd-theme="light"]) {
    color-scheme: dark;
    --mgd-ui-bg: #111214;
    --mgd-ui-surface: #1a1b1e;
    --mgd-ui-surface-2: #232428;
    --mgd-ui-border: #32343a;
    --mgd-ui-border-strong: #7d8088;
    --mgd-ui-text: #e6e6e6;
    --mgd-ui-text-muted: #b0b0b6;
    --mgd-ui-text-subtle: #9a9aa0;
    --mgd-ui-heading: #f5f5f5;
    --mgd-ui-focus: #ffffff;
    --mgd-ui-focus-ring: #ff6b6e;
    --mgd-ui-success: #6fd391;
    --mgd-ui-success-bg: #10261a;
    --mgd-ui-success-border: #235c3a;
    --mgd-ui-warning: #ffd84d;
    --mgd-ui-warning-bg: #262626;
    --mgd-ui-warning-border: #ffd84d;
    --mgd-ui-danger: #ff8a7f;
    --mgd-ui-danger-bg: #2d1210;
    --mgd-ui-danger-border: #7a2a24;
    --mgd-ui-info: #8db8f5;
    --mgd-ui-info-bg: #0f1d33;
    --mgd-ui-info-border: #2a4a7a;
    --mgd-ui-shadow-sm: 0 2px 5px rgba(0,0,0,.4);
    --mgd-ui-shadow-md: 0 2px 8px rgba(0,0,0,.5);
    --mgd-ui-accent: #ff6b6e;
    --mgd-ui-accent-hover: #ff8588;
    --mgd-ui-on-accent: #1a0508;
    --mgd-ui-accent-subtle: #2e1416;
    --mgd-ui-accent-text: #ff8a8d;
  }
}

.mgd-ui[data-mgd-theme="dark"] {
  color-scheme: dark;
  --mgd-ui-bg: #111214;
  --mgd-ui-surface: #1a1b1e;
  --mgd-ui-surface-2: #232428;
  --mgd-ui-border: #32343a;
  --mgd-ui-border-strong: #7d8088;
  --mgd-ui-text: #e6e6e6;
  --mgd-ui-text-muted: #b0b0b6;
  --mgd-ui-text-subtle: #9a9aa0;
  --mgd-ui-heading: #f5f5f5;
  --mgd-ui-focus: #ffffff;
  --mgd-ui-focus-ring: #ff6b6e;
  --mgd-ui-success: #6fd391;
  --mgd-ui-success-bg: #10261a;
  --mgd-ui-success-border: #235c3a;
  --mgd-ui-warning: #ffd84d;
  --mgd-ui-warning-bg: #262626;
  --mgd-ui-warning-border: #ffd84d;
  --mgd-ui-danger: #ff8a7f;
  --mgd-ui-danger-bg: #2d1210;
  --mgd-ui-danger-border: #7a2a24;
  --mgd-ui-info: #8db8f5;
  --mgd-ui-info-bg: #0f1d33;
  --mgd-ui-info-border: #2a4a7a;
  --mgd-ui-shadow-sm: 0 2px 5px rgba(0,0,0,.4);
  --mgd-ui-shadow-md: 0 2px 8px rgba(0,0,0,.5);
  --mgd-ui-accent: #ff6b6e;
  --mgd-ui-accent-hover: #ff8588;
  --mgd-ui-on-accent: #1a0508;
  --mgd-ui-accent-subtle: #2e1416;
  --mgd-ui-accent-text: #ff8a8d;
}

/* MGD Design-Bausteine fuer alle Plugins + Themes (Kit 1.21), Werte nur aus mgd-tokens.css, Doku > docs/DESIGN-KONZEPT.md */
/* alles steckt in .mgd-ui, fremdes Admin-CSS bleibt in Ruhe */
.mgd-ui {
  font-family: var(--mgd-ui-font-sans);
  color: var(--mgd-ui-text);
}
.mgd-ui *, .mgd-ui *::before, .mgd-ui *::after { box-sizing: border-box; }
.mgd-ui h1, .mgd-ui h2, .mgd-ui h3 { color: var(--mgd-ui-heading); }
.mgd-ui a:not([class*="btn"]):not(.button) { color: var(--mgd-tools-link, var(--mgd-ui-accent-text)); } /* Links rot wie auf theme.michael-gahn.de */
.mgd-ui :focus-visible { outline: 2px solid var(--mgd-ui-focus); outline-offset: 2px; box-shadow: 0 0 0 4px var(--mgd-ui-focus-ring); }
/* Checkbox + Radio in Kit-Farbe statt Browser-Blau, nativ damit der Haken selbst hell/dunkel waehlt (WP-Haken-SVG aus) */
.mgd-ui input[type="checkbox"], .mgd-ui input[type="radio"] { -webkit-appearance: auto; appearance: auto; accent-color: var(--mgd-ui-accent); }
.mgd-ui input[type="checkbox"]::before, .mgd-ui input[type="radio"]::before { content: none !important; }

/* alte Kit-Variablen (kit-admin.css WP, kit-jtl.css JTL) zeigen in .mgd-ui auf die neuen Tokens > alte Regeln koennen hell+dunkel */
.mgd-ui.mgd-kit-dash, .mgd-ui .mgd-kit-dash, .mgd-ui.mgd-kit-jtl, .mgd-ui .mgd-kit-jtl {
  --mgd-bg: var(--mgd-ui-surface);
  --mgd-card: var(--mgd-ui-bg);
  --mgd-text: var(--mgd-ui-text);
  --mgd-muted: var(--mgd-ui-text-muted);
  --mgd-line: var(--mgd-ui-border);
  --mgd-accent: var(--mgd-ui-accent);
  --mgd-accent-text: var(--mgd-ui-on-accent);
  --mgd-on-accent: var(--mgd-ui-on-accent); /* Speichern mit Fokus im Dunkeln (Befund H3) */
  --mgd-accent-hover: var(--mgd-ui-accent-hover); /* eigene Primaerfarbe auch unter der Maus (N1) */
  --mgd-accent-line: var(--mgd-tools-link, var(--mgd-ui-accent)); /* zweiter Knopf, eigene Farbe im Dunkeln war 3:1 */
  --mgd-on-accent-hover: var(--mgd-ui-on-accent);
  --mgd-focus: var(--mgd-ui-focus);
  --mgd-warn-bg: var(--mgd-ui-warning-bg);
}
.mgd-ui.mgd-kit-dash, .mgd-ui.mgd-kit-jtl { border-radius: 18px; }
.mgd-ui .mgd-ui-acc__sub, .mgd-ui .mgd-ui-hint { color: var(--mgd-ui-text-muted); }
.mgd-ui .mgd-ui-wait { color: var(--mgd-ui-warning); }

/* Links im Dunkeln aus Token bzw. eigener Linkfarbe fuer dunkel (Accent.php rechnet --mgd-accent-text nur fuer weissen Grund, Befund D7) */
.mgd-ui[data-mgd-theme="dark"] a:not(.button):not(.mgd-kit-catalog__button):not(.mgd-ui-btn) { color: var(--mgd-tools-link, var(--mgd-ui-accent-text)); }
@media (prefers-color-scheme: dark) {
  .mgd-ui:not([data-mgd-theme="light"]) a:not(.button):not(.mgd-kit-catalog__button):not(.mgd-ui-btn) { color: var(--mgd-tools-link, var(--mgd-ui-accent-text)); }
}

/* Glass-Effekt Kopf, Anthrazit zu dunkelrot, egal ob hell oder dunkel  (kein Gold/Beige mehr, Farbregel 03.12.) */
.mgd-ui-head {
  display: flex; align-items: center; gap: var(--mgd-ui-space-4); flex-wrap: wrap;
  margin: var(--mgd-ui-space-4) 0 var(--mgd-ui-space-5); padding: var(--mgd-ui-space-5) var(--mgd-ui-space-5);
  background: linear-gradient(135deg, var(--mgd-ui-brand-ink) 0%, var(--mgd-ui-brand-ink-2) 60%, var(--mgd-ui-brand-ink-3) 100%);
  border-radius: 16px; color: #f5f5f5; box-shadow: var(--mgd-ui-shadow-md);
}
.mgd-ui-head h1 { margin: 0; padding: 0; font-size: var(--mgd-ui-text-xl); line-height: 1.25; font-weight: 650; color: #fff; }
.mgd-ui-head__text { flex: 1; min-width: 12rem; }
.mgd-ui-head__text p { margin: var(--mgd-ui-space-1) 0 0; color: #d9d9d9; font-size: var(--mgd-ui-text-sm); }
.mgd-ui-head__actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--mgd-ui-space-3); }
.mgd-ui-head__actions form { margin: 0; }
.mgd-ui-head :focus-visible { outline-color: #fff; } /* Fokus im dunklen Kopf weiss, roter Ring bleibt */
.mgd-ui-head .mgd-ui-mark { flex: 0 0 auto; display: block; } /* Logo-Kachel, gleich in WP/JTL/Shopware */

/* weisser Kopfknopf bleibt weiss bei Fokus, WP-Core .wp-core-ui .button:focus machte ihn blau (doppelte Klasse noetig) */
.mgd-ui .mgd-ui-btn.mgd-ui-btn--light:focus, .mgd-ui .mgd-ui-btn.mgd-ui-btn--gold:focus { background: var(--mgd-ui-brand-light); border-color: var(--mgd-ui-brand-light); color: var(--mgd-ui-brand-on-light); box-shadow: none; } /* auch nach Mausklick kein blauer Rand */

/* Fokus auf Wei\xDF: weisse Kn\xF6pfe + aktiver Umschalter kriegen 2 Ringe dunkel+weiss (WCAG C40), hell + dunkel >= 3:1 */
.mgd-ui .mgd-ui-btn.mgd-ui-btn--light:focus-visible, .mgd-ui .mgd-ui-btn.mgd-ui-btn--gold:focus-visible,
.mgd-ui .mgd-ui-btn--light:focus-visible, .mgd-ui .mgd-ui-btn--gold:focus-visible, .mgd-ui .mgd-ui-mode button:focus-visible {
  outline: 3px solid var(--mgd-ui-brand-ink); outline-offset: 0; box-shadow: 0 0 0 6px var(--mgd-ui-brand-light);
}
.mgd-ui .mgd-ui-btn.mgd-ui-btn--light:hover, .mgd-ui .mgd-ui-btn.mgd-ui-btn--gold:hover { background: var(--mgd-ui-brand-light-hover); border-color: var(--mgd-ui-brand-light-hover); color: var(--mgd-ui-brand-on-light); }

/* Umschalter Automatisch / Hell / Dunkel */
.mgd-ui-mode { display: inline-flex; padding: 3px; gap: 2px; border-radius: var(--mgd-ui-radius-pill); background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.18); }
.mgd-ui-mode button { appearance: none; border: 0; margin: 0; cursor: pointer; padding: 6px 14px; min-height: 44px; border-radius: var(--mgd-ui-radius-pill); background: transparent; color: #f5f5f5; font: 600 var(--mgd-ui-text-xs)/1 var(--mgd-ui-font-sans); } /* Text-Kn\xF6pfe aus alten Kits (gemischte St\xE4nde) bleiben lesbar */
.mgd-ui-mode button:has(svg) { padding: 0; width: 44px; height: 44px; display: inline-grid; place-items: center; } /* nur Icons, 44px Klickfl\xE4che */
.mgd-ui-mode button svg { width: 20px; height: 20px; display: block; pointer-events: none; }
.mgd-ui-mode button[aria-pressed="true"] { background: var(--mgd-ui-brand-light); color: var(--mgd-ui-brand-on-light); box-shadow: 0 0 0 2px #ff6b6e; } /* aktiv = weisser Kreis + roter Ring (Kit 1.31), Kopf ist immer dunkel, darum festes Rot */
.mgd-ui-mode button:hover { background: rgba(255,255,255,.08); color: #fff; } /* heller Hover war nur 4,3:1 */
.mgd-ui-mode button[aria-pressed="true"]:hover { background: var(--mgd-ui-brand-light-hover); color: var(--mgd-ui-brand-on-light); } /* aktiver Knopf unter der Maus dunkle Schrift */

/* Karte */
.mgd-ui-card {
  background: var(--mgd-ui-bg); color: var(--mgd-ui-text);
  border: 1px solid var(--mgd-ui-border); border-radius: 16px;
  padding: var(--mgd-ui-space-5); margin: 0 0 var(--mgd-ui-space-5); box-shadow: var(--mgd-ui-shadow-sm);
}
.mgd-ui-card > h2:first-child, .mgd-ui-card__title { margin: 0 0 var(--mgd-ui-space-3); font-size: var(--mgd-ui-text-lg); }

/* Schritt 2 Konto verbinden, auff\xE4lliger Hinweis + gro\xDFer Knopf */
.mgd-ui .mgd-ui-step { margin: var(--mgd-ui-space-3) 0 0; padding: var(--mgd-ui-space-4); border-radius: var(--mgd-ui-radius-md); background: var(--mgd-ui-warning-bg); border: 2px solid var(--mgd-ui-warning-border); }
.mgd-ui .mgd-ui-step__title { margin: 0 0 var(--mgd-ui-space-2); font-size: var(--mgd-ui-text-lg); font-weight: 700; color: var(--mgd-ui-heading); }
.mgd-ui .mgd-ui-step__hint { margin: 0 0 var(--mgd-ui-space-3); color: var(--mgd-ui-text-muted); }
.mgd-ui .mgd-ui-step .mgd-ui-btn--primary { min-height: 52px; padding: 0 var(--mgd-ui-space-6, 32px); font-size: var(--mgd-ui-text-lg); }

/* Basic_BTN, Hauptknopf rot, zweiter Knopf ruhig, heller Knopf nur im dunklen Kopf */
.mgd-ui .mgd-ui-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: var(--mgd-ui-space-2);
  min-height: 44px; padding: 0 var(--mgd-ui-space-5); margin: 0;
  border-radius: var(--mgd-ui-radius-md); border: 1px solid var(--mgd-ui-border-strong);
  background: var(--mgd-ui-bg); color: var(--mgd-ui-heading); text-decoration: none; cursor: pointer;
  font: 600 var(--mgd-ui-text-sm)/1.2 var(--mgd-ui-font-sans); box-shadow: none; text-shadow: none;
}
.mgd-ui .mgd-ui-btn:hover { border-color: var(--mgd-ui-heading); color: var(--mgd-ui-heading); background: var(--mgd-ui-surface); }
.mgd-ui .mgd-ui-btn--primary { background: var(--mgd-ui-accent); border-color: var(--mgd-ui-accent); color: var(--mgd-ui-on-accent); font-size: var(--mgd-ui-text-md); }
.mgd-ui .mgd-ui-btn--primary:hover { background: var(--mgd-ui-accent-hover); border-color: var(--mgd-ui-accent-hover); color: var(--mgd-ui-on-accent); }
/* --gold nur noch alter Name, sieht aus wie --light */
.mgd-ui .mgd-ui-btn--light, .mgd-ui .mgd-ui-btn--gold { background: var(--mgd-ui-brand-light); border-color: var(--mgd-ui-brand-light); color: var(--mgd-ui-brand-on-light); }
.mgd-ui .mgd-ui-btn--light:hover, .mgd-ui .mgd-ui-btn--gold:hover { background: var(--mgd-ui-brand-light-hover); border-color: var(--mgd-ui-brand-light-hover); color: var(--mgd-ui-brand-on-light); }

/* Knopf-Links gegen alte Kits (<=1.22.1) absichern, deren Link-Farbe .mgd-tools a:not(.button) war st\xE4rker  */
.mgd-ui a.mgd-ui-btn.mgd-ui-btn.mgd-ui-btn { color: var(--mgd-ui-heading); }
.mgd-ui a.mgd-ui-btn.mgd-ui-btn.mgd-ui-btn { display: inline-flex; text-decoration: none; } /* Shopware machte daraus einen Textlink */
.mgd-ui a.mgd-ui-btn.mgd-ui-btn.mgd-ui-btn--primary, .mgd-ui a.mgd-ui-btn.mgd-ui-btn.mgd-ui-btn--primary:hover { color: var(--mgd-ui-on-accent); }
.mgd-ui a.mgd-ui-btn.mgd-ui-btn.mgd-ui-btn--light, .mgd-ui a.mgd-ui-btn.mgd-ui-btn.mgd-ui-btn--gold, .mgd-ui a.mgd-ui-btn.mgd-ui-btn.mgd-ui-btn--light:hover, .mgd-ui a.mgd-ui-btn.mgd-ui-btn.mgd-ui-btn--gold:hover { color: var(--mgd-ui-brand-on-light); }

/* Status-Schild, ohne Punkt davor */
.mgd-ui-pill { display: inline-flex; align-items: center; gap: 6px; padding: 3px 12px; border-radius: var(--mgd-ui-radius-pill); font: 650 var(--mgd-ui-text-xs)/1.6 var(--mgd-ui-font-sans); white-space: nowrap; background: var(--mgd-ui-surface-2); color: var(--mgd-ui-text-muted); }
.mgd-ui-pill--ok { background: var(--mgd-ui-success-bg); color: var(--mgd-ui-success); }
.mgd-ui-pill--warn { background: var(--mgd-ui-warning-bg); color: var(--mgd-ui-warning); box-shadow: inset 0 0 0 1px var(--mgd-ui-warning-border); } /* gelber Rand, im Dunkeln sonst kaum gelb */
.mgd-ui-pill--danger { background: var(--mgd-ui-danger-bg); color: var(--mgd-ui-danger); }
.mgd-ui-pill--accent { background: var(--mgd-ui-accent-subtle); color: var(--mgd-ui-accent-text); }
.mgd-ui-pill--info { background: var(--mgd-ui-info-bg); color: var(--mgd-ui-info); }

/* Konto-Karte, gleich fuer WP, Shopware, JTL */
.mgd-ui-acc { display: flex; gap: var(--mgd-ui-space-5); align-items: flex-start; } /* kein farbiger Rand links, Status zeigt Icon + Schild */
.mgd-ui-acc__icon { flex: 0 0 52px; width: 52px; height: 52px; border-radius: var(--mgd-ui-radius-lg); display: grid; place-items: center; background: var(--mgd-ui-accent-subtle); color: var(--mgd-ui-accent-text); }
.mgd-ui-acc--connected .mgd-ui-acc__icon { background: var(--mgd-ui-success-bg); color: var(--mgd-ui-success); }
.mgd-ui-acc--off .mgd-ui-acc__icon, .mgd-ui-acc--none .mgd-ui-acc__icon { background: var(--mgd-ui-surface-2); color: var(--mgd-ui-text-muted); }
.mgd-ui-acc__body { flex: 1; min-width: 0; }
.mgd-ui-acc__top { display: flex; flex-wrap: wrap; align-items: center; gap: var(--mgd-ui-space-3); }
.mgd-ui-acc__top h2 { margin: 0; font-size: var(--mgd-ui-text-lg); }
.mgd-ui-acc__lead { margin: var(--mgd-ui-space-3) 0 0; font-size: var(--mgd-ui-text-md); line-height: 1.55; max-width: 70ch; }
.mgd-ui-acc__sub, .mgd-ui-hint { margin: var(--mgd-ui-space-2) 0 0; color: var(--mgd-ui-text-muted); font-size: var(--mgd-ui-text-sm); }
.mgd-ui-actions { display: flex; flex-wrap: wrap; gap: var(--mgd-ui-space-3); align-items: center; margin-top: var(--mgd-ui-space-4); }
.mgd-ui-actions form { margin: 0; display: inline; }
.mgd-ui-wait { margin: var(--mgd-ui-space-4) 0 0; padding: var(--mgd-ui-space-3) var(--mgd-ui-space-4); border-radius: var(--mgd-ui-radius-md); background: var(--mgd-ui-warning-bg); color: var(--mgd-ui-warning); border: 2px solid var(--mgd-ui-warning-border); font-size: var(--mgd-ui-text-sm); }
/* JTL Warnung wie WP: neutrale Fl\xE4che, 2px gelb, Label gelb */
.mgd-ui .alert-warning { background: var(--mgd-ui-warning-bg); border: 2px solid var(--mgd-ui-warning-border); color: var(--mgd-ui-text); }
.mgd-ui .alert-warning strong { color: var(--mgd-ui-warning); }

/* Dein Stand: Kachelreihe ohne Rahmen (keine Karte in der Karte), grosse Werte, gleich in WP + JTL */
.mgd-ui-facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(7rem, 1fr)); gap: var(--mgd-ui-space-4) var(--mgd-ui-space-5); margin: 0 0 var(--mgd-ui-space-5); padding: 0; }
.mgd-ui-facts > div { min-width: 0; }
.mgd-ui-facts dt { margin: 0 0 var(--mgd-ui-space-1); font-size: var(--mgd-ui-text-sm); font-weight: 600; color: var(--mgd-ui-text-muted); }
.mgd-ui-facts dd { margin: 0; font-size: var(--mgd-ui-text-xl); font-weight: 650; line-height: 1.3; color: var(--mgd-ui-heading); overflow-wrap: anywhere; }
.mgd-ui-facts--small { padding-top: var(--mgd-ui-space-4); border-top: 1px solid var(--mgd-ui-border); }
.mgd-ui-facts--small dd { font-size: var(--mgd-ui-text-md); font-weight: 400; color: var(--mgd-ui-text); }
.mgd-ui-facts .mgd-ui-pill, .mgd-ui-facts .mgd-tools-badge { font-size: var(--mgd-ui-text-md); padding: 3px 14px; }

/* Tabelle, Handy = Karten (data-label) */
.mgd-ui-table { width: 100%; border-collapse: separate; border-spacing: 0; font-size: var(--mgd-ui-text-sm); color: var(--mgd-ui-text); }
.mgd-ui-table th, .mgd-ui-table td { padding: 13px 12px; text-align: left; vertical-align: middle; border-top: 1px solid var(--mgd-ui-border); }
.mgd-ui-table thead th { border-top: 0; color: var(--mgd-ui-text-muted); font-weight: 600; font-size: var(--mgd-ui-text-sm); white-space: nowrap; background: var(--mgd-ui-surface); }
.mgd-ui-table thead th:first-child { border-radius: var(--mgd-ui-radius-md) 0 0 var(--mgd-ui-radius-md); }
.mgd-ui-table thead th:last-child { border-radius: 0 var(--mgd-ui-radius-md) var(--mgd-ui-radius-md) 0; }
.mgd-ui-table tbody tr:hover { background: var(--mgd-ui-surface); }

@media (max-width: 782px) {
  .mgd-ui-head { padding: var(--mgd-ui-space-4); }
  .mgd-ui-head__actions { width: 100%; }
  .mgd-ui-acc { flex-direction: column; gap: var(--mgd-ui-space-3); }
  .mgd-ui-actions { flex-direction: column; align-items: stretch; }
  .mgd-ui-actions .mgd-ui-btn, .mgd-ui-actions form .mgd-ui-btn { width: 100%; }
  .mgd-ui-table thead { display: none; }
  .mgd-ui-table, .mgd-ui-table tbody, .mgd-ui-table tr, .mgd-ui-table th, .mgd-ui-table td { display: block; width: auto; }
  .mgd-ui-table tr { padding: var(--mgd-ui-space-3) 0; border-top: 1px solid var(--mgd-ui-border); }
  .mgd-ui-table th, .mgd-ui-table td { border: 0; padding: 3px 0; }
  .mgd-ui-table td::before { content: attr(data-label) ": "; font-weight: 600; color: var(--mgd-ui-text-muted); }
}
@media (prefers-reduced-motion: reduce) { .mgd-ui * { transition: none !important; animation: none !important; } }
`,ae={finishMissing:"Die neuen Dateien sind eingespielt. Bitte klicke unter Erweiterungen bei diesem Plugin auf Aktualisieren."},vt=[".mgd-kit-sw p{margin:0 0 10px;line-height:1.5}",".mgd-kit-sw .mgd-kit-note{padding:12px;border:1px solid var(--mgd-ui-warning-border,#ffd21f);border-radius:10px;background:var(--mgd-ui-warning-bg,#fff3b0);color:var(--mgd-ui-text,#2b2b2b)}",".mgd-kit-sw .mgd-kit-error{padding:12px;border:1px solid var(--mgd-ui-danger,#b91c1c);border-radius:10px;background:var(--mgd-ui-danger-bg,#fef2f2);color:var(--mgd-ui-text,#2b2b2b)}",".mgd-kit-sw .mgd-kit-ok{padding:12px;border:1px solid var(--mgd-ui-success,#15803d);border-radius:10px;background:var(--mgd-ui-success-bg,#f0fdf4);color:var(--mgd-ui-text,#2b2b2b)}",".mgd-kit-sw ol{margin:0 0 10px 20px}",".mgd-kit-sw .mgd-kit-small{font-size:13px;color:#555555}",".mgd-kit-sw label{display:block;margin:0 0 6px;font-weight:600}",".mgd-kit-sw input[type=password]{width:100%;max-width:420px;min-height:44px;padding:8px;border:1px solid #8a8a8a;border-radius:4px}",".mgd-kit-sw span.mgd-kit-catalog__hero-icon{display:block;width:94px;height:94px;overflow:hidden}",".mgd-kit-sw span.mgd-kit-catalog__hero-icon>*{display:block;width:100%;height:100%}",".mgd-kit-sw .mgd-kit-facts{display:grid;grid-template-columns:max-content 1fr;gap:8px 16px;margin:0 0 10px}.mgd-kit-sw .mgd-kit-facts dt{font-weight:600}.mgd-kit-sw .mgd-kit-facts dd{margin:0;min-width:0;word-break:break-word}",".mgd-kit-sw .mgd-kit-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:16px 24px;margin:0 0 24px}.mgd-kit-sw .mgd-kit-tiles dt{font-size:14px;font-weight:600;color:#555555;margin:0 0 4px}.mgd-kit-sw .mgd-kit-tiles dd{margin:0;font-size:22px;font-weight:650;line-height:1.3;word-break:break-word}.mgd-kit-sw .mgd-kit-tiles--small{padding-top:16px;border-top:1px solid #d4d4d4}.mgd-kit-sw .mgd-kit-tiles--small dd{font-size:16px;font-weight:400}",".mgd-kit-sw details.mgd-kit-fold>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:600}",".mgd-kit-sw .mgd-kit-keyval{display:block;margin:0 0 8px;font-family:ui-monospace,Menlo,monospace;word-break:break-all}","@media (max-width:640px){.mgd-kit-sw .mgd-kit-facts{grid-template-columns:1fr}}",".mgd-kit-sw a:focus-visible,.mgd-kit-sw input:focus-visible,.mgd-kit-sw button:focus-visible{outline:3px solid var(--mgd-ui-focus,#2b2b2b);outline-offset:2px}",".mgd-kit-acc-modal{display:flex;gap:14px;align-items:flex-start}.mgd-kit-acc-modal p{margin:0}",".mgd-kit-acc-modal__mark{flex:0 0 40px;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#ce1517;color:#fff}",".mgd-kit-acc-modal__mark--ok{background:var(--mgd-ui-success,#15803d)}"].join("");(function(){var e="mgd-mode";function t(){try{var l=localStorage.getItem(e);return l==="light"||l==="dark"?l:"auto"}catch{return"auto"}}function i(l){for(var m=document.querySelectorAll(".mgd-ui"),p=0;p<m.length;p++)l==="auto"?m[p].removeAttribute("data-mgd-theme"):m[p].setAttribute("data-mgd-theme",l);for(var v=document.querySelectorAll("[data-mgd-mode]"),w=0;w<v.length;w++)v[w].setAttribute("aria-pressed",v[w].getAttribute("data-mgd-mode")===l?"true":"false")}function o(l){try{l==="auto"?localStorage.removeItem(e):localStorage.setItem(e,l)}catch{}i(l)}document.addEventListener("click",function(l){var m=l.target&&l.target.closest?l.target.closest("[data-mgd-mode]"):null;m&&(l.preventDefault(),o(m.getAttribute("data-mgd-mode")))}),window.mgdMode={apply:function(){i(t())},set:o,get:t},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){i(t())}):i(t())})();var kt=['<sw-page class="mgd-kit-sw">',"  <template #smart-bar-header><h2>{{ title }}</h2></template>","  <template #content>","    <sw-card-view>",'      <p v-if="isLoading" role="status">Wird geladen \u2026</p>','      <p v-else-if="loadError" class="mgd-kit-error" role="alert">Die Seite konnte gerade nicht geladen werden. Bitte lade sie neu.</p>',"      <template v-else>",'        <div class="mgd-ui mgd-kit-sw-ui">','          <header class="mgd-tools-head mgd-ui-head"><svg class="mgd-tools-mark mgd-ui-mark" width="44" height="44" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="7" fill="#ce1517"/><path d="M7 23V9h3l6 7.5L22 9h3v14h-3v-9l-6 7.4L10 14v9z" fill="#ffffff"/></svg>','            <div class="mgd-ui-head__text"><h1>{{ title }}</h1><p>Updates, Konto und Einstellungen<template v-if="updates.installed">. Version {{ updates.installed }}</template></p></div>','            <div class="mgd-ui-head__actions"><div class="mgd-ui-mode" role="group" aria-label="Darstellung"><button type="button" data-mgd-mode="auto" aria-pressed="true" aria-label="Automatisch" title="Automatisch (wie dein System)"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/></svg></button><button type="button" data-mgd-mode="light" aria-pressed="false" aria-label="Hell" title="Hell"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg></button><button type="button" data-mgd-mode="dark" aria-pressed="false" aria-label="Dunkel" title="Dunkel"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button></div>','              <button type="button" class="mgd-ui-btn mgd-ui-btn--light" :disabled="isChecking" @click="checkNow">Jetzt pr\xFCfen</button></div>',"          </header>",`          <section v-if="account" :class="['mgd-ui-card', 'mgd-ui-acc', 'mgd-ui-acc--' + accState]" aria-labelledby="mgd-kit-sw-acc">`,'            <div class="mgd-ui-acc__icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg></div>','            <div class="mgd-ui-acc__body">','              <div class="mgd-ui-acc__top"><h2 id="mgd-kit-sw-acc">{{ accountTexts.title || "Konto" }}</h2><span :class="pillClass">{{ pillText }}</span></div>',`              <template v-if="accState === 'connected'">`,'                <p class="mgd-ui-acc__lead">{{ accountTexts.connected }} <strong>{{ account.name }}</strong></p>','                <p class="mgd-ui-acc__sub">{{ accountTexts.leadConnected }}</p>',`                <div class="mgd-ui-actions"><a class="mgd-ui-btn mgd-ui-btn--primary" :href="accountLinks.open" target="_blank" rel="noopener noreferrer">{{ accountTexts.open }}</a><button type="button" class="mgd-ui-btn" :disabled="isSaving" @click="accountDo('disconnect')">{{ accountTexts.disconnect }}</button></div>`,"              </template>",`              <template v-else-if="accState === 'open'">`,'                <div v-if="accountUrl" class="mgd-ui-step" role="status">','                  <p class="mgd-ui-step__title">{{ accountTexts.step2 }}</p>','                  <p class="mgd-ui-step__hint">{{ accountTexts.step2Hint }}</p>','                  <div class="mgd-ui-actions"><a class="mgd-ui-btn mgd-ui-btn--primary" :href="accountUrl" target="_blank" rel="noopener noreferrer" @click.prevent="accountOpened">{{ accountTexts.confirm }}</a></div>',"                </div>","                <template v-else>",'                  <p class="mgd-ui-acc__lead">{{ accountTexts.openText }}</p>','                  <div class="mgd-ui-actions">',`                    <button type="button" class="mgd-ui-btn mgd-ui-btn--primary" :disabled="isSaving" @click="accountDo('connect')">{{ accountTexts.connect }}</button>`,'                    <a class="mgd-ui-btn" :href="accountLinks.register" target="_blank" rel="noopener noreferrer">{{ accountTexts.register }}</a>',"                  </div>",'                  <p class="mgd-ui-hint">{{ accountTexts.hint }}</p>',"                </template>","              </template>",`              <p v-else-if="accState === 'off'" class="mgd-ui-acc__lead">{{ accountTexts.offline }}</p>`,`              <p v-else-if="accState === 'wait'" class="mgd-ui-acc__lead">{{ accountTexts.needKey }}</p>`,'              <p v-else class="mgd-ui-acc__lead">{{ accountTexts.needReport }}</p>','              <p v-if="accountMessage && !accountUrl" class="mgd-ui-wait" role="status">{{ accountMessage }}</p>',"            </div>","          </section>",'        <sw-card title="Info">',"          <p>Plugin: {{ status.name }}</p>",'          <p>Version: {{ updates.installed || "unbekannt" }}</p>',"        </sw-card>",'        <sw-card title="Updates">','          <p v-if="updates.paused" class="mgd-kit-small">{{ updates.paused }}</p>','          <p v-if="!updates.available && updates.paused">Mit \u201EJetzt pr\xFCfen\u201C kannst du einmal nachsehen, ob es eine neue Version gibt.</p>','          <p v-else-if="!updates.available">Die Update-Pr\xFCfung hat gerade nicht geklappt. Versuche es sp\xE4ter noch einmal.</p>','          <p v-else-if="!updates.newer">Du hast die aktuelle Version.</p>',"          <template v-else>","            <p>Version {{ updates.newest }} ist verf\xFCgbar.</p>",'            <p v-if="updates.changelog" class="mgd-kit-small">{{ updates.changelog }}</p>','            <sw-button v-if="status.canUpdate && !updates.paused && !fallback" variant="primary" :disabled="isUpdating" :isLoading="isUpdating" @click="runUpdate">Jetzt aktualisieren</sw-button>','            <p v-if="!status.canUpdate && !updates.paused && !fallback" class="mgd-kit-small">Den Knopf \u201EJetzt aktualisieren\u201C sehen nur Admins mit dem Recht, Erweiterungen hochzuladen und zu verwalten.</p>',"          </template>",'          <p v-if="updates.notice" class="mgd-kit-note">{{ updates.notice.text }} <a v-if="isLink(updates.notice.url)" :href="updates.notice.url" target="_blank" rel="noopener noreferrer">Zur aktuellen Version</a></p>',`          <p v-if="message" :class="messageKey === 'finishMissing' ? 'mgd-kit-note' : (messageOk ? 'mgd-kit-ok' : 'mgd-kit-error')" role="status">{{ message }}</p>`,'          <template v-if="fallback || (updates.newer && (!status.canUpdate || updates.paused))">',"            <p>So aktualisierst du von Hand:</p>",'            <ol><li v-for="(step, i) in steps" :key="i">{{ step }}</li></ol>','            <p v-if="isLink(downloadLink)"><a :href="downloadLink" target="_blank" rel="noopener noreferrer">ZIP-Datei herunterladen</a></p>',"          </template>","        </sw-card>",'        <sw-card v-if="status.licenseChange" :title="status.licenseChange.title">',"          <p>{{ status.licenseChange.text }}</p>",'          <p><a v-if="isLink(status.licenseChange.url)" :href="status.licenseChange.url" target="_blank" rel="noopener noreferrer">{{ status.licenseChange.read }}</a></p>','          <p><label><input v-model="licOk" type="checkbox" :disabled="licBusy || isUpdating"> {{ status.licenseChange.box }}</label></p>',`          <sw-button variant="primary" :disabled="!licOk || licBusy || isUpdating" :isLoading="licBusy" @click="answerLicense('accept')">{{ status.licenseChange.accept }}</sw-button>`,`          <sw-button v-if="status.licenseChange.keep && !status.licenseChange.declined" :disabled="licBusy || isUpdating" @click="answerLicense('keep')">{{ status.licenseChange.keep }}</sw-button>`,"        </sw-card>",'        <p v-if="licMessage" class="mgd-kit-note" role="status">{{ licMessage }}</p>','        <sw-card v-if="status.reset" :title="status.reset.texts.title">',"          <p>{{ status.reset.texts.intro }}</p>",'          <p class="mgd-kit-note">{{ status.reset.texts.warn }}</p>','          <p><label><input v-model="resetOk" type="checkbox" :disabled="isResetting"> {{ status.reset.texts.box }}</label></p>','          <sw-button variant="danger" :disabled="!resetOk || isResetting" :isLoading="isResetting" @click="runReset(false)">{{ status.reset.texts.go }}</sw-button>','          <template v-if="status.reset.backup">','            <p class="mgd-kit-small">{{ status.reset.backup }}</p>','            <sw-button :disabled="isResetting" @click="runReset(true)">{{ status.reset.texts.restore }}</sw-button>',"          </template>",`          <p v-if="resetMessage" :class="resetGood ? 'mgd-kit-ok' : 'mgd-kit-error'" role="status">{{ resetMessage }}</p>`,"        </sw-card>",'        <sw-card title="Weitere Plugins">','          <div class="mgd-kit-catalog">','            <header class="mgd-kit-catalog__flat"><p><strong>{{ recommendations.length }} Erweiterungen</strong> von Michael Gahn DESIGN, passend zu Shopware. Installation nur von Hand.</p></header>','            <p v-if="recStale" class="mgd-kit-catalog__stale">Die Liste konnte gerade nicht aktualisiert werden. Du siehst den letzten bekannten Stand.</p>','            <section class="mgd-kit-catalog__browser" aria-label="Plugins entdecken">','              <div v-if="recommendations.length" class="mgd-kit-catalog__toolbar">',`                <div class="mgd-kit-catalog__search"><label :for="uid + '-search'"><span aria-hidden="true">\u2315</span><span class="mgd-kit-catalog__sr">Plugins durchsuchen</span></label><input :id="uid + '-search'" v-model="search" type="search" placeholder="Was m\xF6chtest du verbessern?" autocomplete="off"></div>`,'                <label class="mgd-kit-catalog__select">Preis<select v-model="price"><option value="all">Alle Preise</option><option value="free">Kostenlos</option><option value="paid">Kostenpflichtig</option></select></label>',"              </div>",'              <div class="mgd-kit-catalog__browse-heading">',`                <div v-if="recommendations.length" class="mgd-kit-catalog__categories" role="group" aria-label="Kategorie filtern"><button type="button" :aria-pressed="String(category === 'all')" @click="category = 'all'">Alle entdecken</button><button v-for="c in categories" :key="c" type="button" :aria-pressed="String(category === c)" @click="category = c">{{ c }}</button></div>`,'                <div v-if="allTags.length" class="mgd-kit-catalog__tags" role="group" aria-label="Nach Tag filtern"><span class="mgd-kit-catalog__tags-title">Tags</span><button v-for="t in allTags" :key="t" type="button" :aria-pressed="String(pickedTags.indexOf(t) >= 0)" @click="toggleTag(t)">{{ t }}</button><button v-if="pickedTags.length" type="button" class="mgd-kit-catalog__tags-reset" @click="pickedTags = []">Alle Tags zur\xFCcksetzen</button></div>','                <p class="mgd-kit-catalog__count" aria-live="polite" aria-atomic="true">{{ countLabel }}</p>',"              </div>",'              <div class="mgd-kit-catalog__grid">','                <article v-for="item in filtered" :key="item.slug" class="mgd-kit-catalog__card" :style="accentStyle(item)">','                  <div class="mgd-kit-catalog__card-art">',`                    <img v-if="mediaSrc(item.image)" class="mgd-kit-catalog__card-background" :src="mediaSrc(item.image)" width="1080" height="360" :alt="item.imageAlt || ''" :aria-hidden="item.imageAlt ? null : 'true'">`,'                    <span class="mgd-kit-catalog__category">{{ item.category }}</span>','                    <img v-if="mediaSrc(item.icon)" class="mgd-kit-catalog__card-icon" :src="mediaSrc(item.icon)" width="78" height="78" alt=""><svg v-else class="mgd-kit-catalog__card-icon" viewBox="0 0 128 128" width="78" height="78" aria-hidden="true" focusable="false"><rect width="128" height="128" rx="27" fill="#2b2a2d"/><g fill="none" stroke="#ff6b6e" stroke-width="5"><rect x="28" y="28" width="27" height="27" rx="5"/><rect x="28" y="73" width="27" height="27" rx="5"/><rect x="73" y="73" width="27" height="27" rx="5"/></g><path d="M86 27v28M72 41h28" stroke="#f0f0f0" stroke-width="5" stroke-linecap="round"/></svg>','                    <span v-if="item.version" class="mgd-kit-catalog__version">v{{ item.version }}</span>',"                  </div>",'                  <div class="mgd-kit-catalog__card-body">','                    <div class="mgd-kit-catalog__card-heading"><h4>{{ item.name }}</h4><span class="mgd-kit-catalog__price">{{ priceLabel(item) }}</span></div>','                    <p class="mgd-kit-catalog__description">{{ item.description }}</p>','                    <ul v-if="features(item).length" class="mgd-kit-catalog__features"><li v-for="(f, j) in features(item)" :key="j">{{ f }}</li></ul>',`                    <div class="mgd-kit-catalog__card-status"><span :class="'mgd-kit-catalog__status mgd-kit-catalog__status--' + stateOf(item)">{{ statusLabel(item) }}</span></div>`,'                    <ul v-if="isTheme(item) && tagsOf(item).length" class="mgd-kit-catalog__pills" aria-label="Tags"><li v-for="(t, j) in tagsOf(item).slice(0, 2)" :key="j">{{ t }}</li></ul>','                    <div class="mgd-kit-catalog__actions">',`                      <a class="mgd-kit-catalog__details" :href="detailsUrl(item)" target="_blank" rel="noopener noreferrer" aria-haspopup="dialog" :aria-label="'Details zu ' + item.name" @click="openDetails(item, $event)">Details <span aria-hidden="true">\u2197</span></a>`,`                      <a class="mgd-kit-catalog__button" :href="detailsUrl(item)" target="_blank" rel="noopener noreferrer" :aria-label="item.name + ' ansehen (neuer Tab)'">Ansehen</a>`,"                    </div>","                  </div>","                </article>","              </div>",'              <div v-if="filtered.length === 0" class="mgd-kit-catalog__empty"><span aria-hidden="true">\u2315</span>','                <h4>{{ recommendations.length ? "Noch nicht das Richtige dabei?" : "Hier ist gerade nichts gelistet." }}</h4>','                <p>{{ recommendations.length ? "Versuche einen anderen Suchbegriff oder setze die Filter zur\xFCck." : "Bitte schau sp\xE4ter noch einmal vorbei." }}</p>','                <button v-if="recommendations.length" class="mgd-kit-catalog__button" type="button" @click="resetFilters">Filter zur\xFCcksetzen</button>',"              </div>","            </section>",'            <footer class="mgd-kit-catalog__footer"><p><strong>Michael Gahn DESIGN</strong><span>Werkzeuge mit einem klaren Zweck.</span></p>','              <p>{{ recCentral ? "Katalog von theme.michael-gahn.de" : "Ersatzkatalog aktiv, der zentrale Katalog ist gerade nicht erreichbar" }}<template v-if="recChecked"><br><span>Gepr\xFCft: {{ recChecked }}, Zwischenspeicherung bis zu 15 Minuten</span></template></p></footer>',`            <dialog ref="dialog" class="mgd-kit-catalog__dialog" :aria-labelledby="uid + '-dialog-title'" @close="onDialogClose" @click="onDialogClick">`,'              <div class="mgd-kit-catalog__dialog-header"><p>MGD Plugin-Kollektion</p><button ref="dialogClose" type="button" aria-label="Details schlie\xDFen" @click="closeDetails">\xD7</button></div>',`              <h2 :id="uid + '-dialog-title'">{{ dialogItem ? dialogItem.name : "Plugin-Details" }}</h2>`,'              <div v-if="dialogItem">',"                <p>{{ dialogItem.description }}</p>",'                <ul v-if="features(dialogItem).length"><li v-for="(f, j) in features(dialogItem)" :key="j">{{ f }}</li></ul>','                <p>{{ isTheme(dialogItem) ? "Theme f\xFCr deinen Shop. Mehr dazu auf der Detailseite." : (dialogItem.tier === "free" ? "Kostenlos erh\xE4ltlich." : "Kostenpflichtige Erweiterung. Informationen und Konditionen findest du beim Anbieter.") }}</p>','                <a class="mgd-kit-catalog__button" :href="detailsUrl(dialogItem)" target="_blank" rel="noopener noreferrer">Mehr erfahren <span class="mgd-kit-catalog__sr">(neuer Tab)</span></a>',"              </div>","            </dialog>","          </div>","        </sw-card>",'        <sw-card v-if="config" :title="config.texts.title">','          <p class="mgd-kit-small">{{ config.texts.intro }} {{ config.texts.global }}</p>',"          <h3>{{ config.texts.export }}</h3><p>{{ config.texts.exportHint }}</p>",'          <sw-button :disabled="configBusy" @click="configExport">{{ config.texts.export }}</sw-button>','          <template v-if="config.canWrite">',"            <h3>{{ config.texts.import }}</h3><p>{{ config.texts.importHint }}</p>",'            <label :for="configFileId">{{ config.texts.file }}</label>','            <input :id="configFileId" type="file" accept=".json,application/json" :disabled="configBusy" @change="configPick">','            <template v-if="configPreview">',"              <h3>{{ config.texts.preview }}</h3>",'              <p v-if="configPreview.sameSchema === false" class="mgd-kit-note">{{ config.texts.otherSchema }}</p>','              <p v-if="configPreview.locked.length" class="mgd-kit-note">{{ config.texts.locked }}{{ configPreview.locked.join(", ") }}</p>','              <p v-if="!configPreview.changes.length">{{ config.texts.noChanges }}</p>','              <table v-else class="mgd-ui-table">','                <thead><tr><th scope="col">{{ config.texts.colOption }}</th><th scope="col">{{ config.texts.colOld }}</th><th scope="col">{{ config.texts.colNew }}</th><th scope="col">{{ config.texts.colTake }}</th></tr></thead>','                <tbody><tr v-for="c in configPreview.changes" :key="c.id"><th scope="row">{{ c.id }}</th><td>{{ configShow(c.old) }}</td><td>{{ configShow(c.new) }}</td>',`                  <td><input type="checkbox" v-model="configFields" :value="c.id" :aria-label="config.texts.colTake + ': ' + c.id"></td></tr></tbody>`,"              </table>",'              <sw-button v-if="configPreview.changes.length" variant="primary" :disabled="configBusy || !configFields.length" @click="configApply">{{ config.texts.apply }}</sw-button>','              <sw-button :disabled="configBusy" @click="configCancel">{{ config.texts.cancel }}</sw-button>',"            </template>","            <h3>{{ config.texts.snapshots }}</h3><p>{{ config.texts.snapshotsHint }}</p>",'            <p v-if="!config.snapshots.length">{{ config.texts.snapshotsNone }}</p>','            <ul v-else><li v-for="s in config.snapshots" :key="s.id">','              <sw-button size="small" :disabled="configBusy" @click="configRestore(s.id)">{{ config.texts.restore }}</sw-button> {{ s.at }} ({{ s.why }}, {{ s.count }})',"            </li></ul>","          </template>",'          <p v-if="configMessage" role="status" aria-live="polite">{{ configMessage }}</p>',"        </sw-card>",'        <sw-card v-if="status.install" title="Automatische Updates">','          <sw-switch-field :label="status.install.label" :value="status.install.enabled" :disabled="isSaving" @update:value="setInstall" @change="setInstall"></sw-switch-field>','          <p class="mgd-kit-small">{{ status.install.hint }}</p>','          <p class="mgd-kit-small"><a href="https://theme.michael-gahn.de/datenschutz" target="_blank" rel="noopener noreferrer">Datenschutzerkl\xE4rung</a>, <a href="https://theme.michael-gahn.de/nutzungsbedingungen" target="_blank" rel="noopener noreferrer">Nutzungsbedingungen</a></p>','          <p class="mgd-kit-small" role="status">{{ status.install.status }}</p>','          <p v-if="status.install.contract" class="mgd-kit-small">{{ status.install.contract.text }} <a v-if="isLink(status.install.contract.url)" :href="status.install.contract.url" target="_blank" rel="noopener noreferrer">{{ status.install.contract.link }}</a></p>',"        </sw-card>",'        <sw-card v-if="status.free" :title="status.free.texts.title">','          <p class="mgd-kit-small">{{ status.free.texts.intro }}</p>','          <details class="mgd-kit-fold"><summary>{{ status.free.texts.fold }}</summary>','          <dl class="mgd-kit-facts">','            <dt>{{ status.free.texts.domain }}</dt><dd>{{ status.free.row.domain || "\u2013" }}</dd>','            <dt>{{ status.free.texts.colId }}</dt><dd>{{ status.free.row.installId || "\u2013" }}</dd>',"            <dt>{{ status.free.texts.colLast }}</dt><dd>{{ freeLast }}</dd>","            <dt>{{ status.free.texts.colKey }}</dt>","            <dd>",`              <p v-if="status.free.row.state === 'off'">{{ status.free.texts.off }}</p>`,`              <p v-else-if="status.free.row.state !== 'ready'">{{ status.free.texts.wait }}</p>`,"              <template v-else>",'                <span class="mgd-kit-keyval">{{ freeShown || status.free.row.mask }}</span>','                <div class="mgd-ui-actions">','                  <button type="button" class="mgd-ui-btn" :aria-pressed="String(!!freeShown)" :disabled="isSaving" @click="freeToggle">{{ freeShown ? status.free.texts.hide : status.free.texts.show }}</button>',`                  <button type="button" class="mgd-ui-btn" :disabled="isSaving" @click="copyKey('/free-key', 'freeMessage', status.free.texts)">{{ status.free.texts.copy }}</button>`,"                </div>",'                <p v-if="freeMessage" class="mgd-kit-small" role="status" aria-live="polite">{{ freeMessage }}</p>',"              </template>","            </dd>","          </dl>","          </details>",'          <p v-if="status.free.noPro" class="mgd-kit-small">{{ status.free.noPro }}</p>',"        </sw-card>",'        <sw-card v-if="status.license" title="Dein Stand">','          <template v-if="status.license.card">','            <dl class="mgd-kit-tiles">','              <div><dt>{{ status.license.cardTexts.status }}</dt><dd><span :class="licensePill">{{ status.license.card.status }}</span></dd></div>',"              <div><dt>{{ status.license.cardTexts.package }}</dt><dd>{{ status.license.card.package }}</dd></div>","              <div><dt>{{ status.license.cardTexts.until }}</dt><dd>{{ status.license.card.until }}</dd></div>","              <div><dt>{{ status.license.cardTexts.domain }}</dt><dd>{{ status.license.card.domain }}</dd></div>","            </dl>",'            <dl class="mgd-kit-tiles mgd-kit-tiles--small">',"              <div><dt>{{ status.license.cardTexts.art }}</dt><dd>{{ status.license.card.art }}</dd></div>","              <div><dt>{{ status.license.cardTexts.lastCheck }}</dt><dd>{{ status.license.card.checked }}</dd></div>","            </dl>","          </template>",'          <p v-if="status.license.card && status.license.card.packageNote" class="mgd-ui-hint">{{ status.license.card.packageNote }}</p>','          <p v-if="status.license.card && status.license.card.next" class="mgd-ui-hint" role="status"><strong>{{ status.license.cardTexts.next }}:</strong> {{ status.license.card.next }}</p>',`          <div v-if="status.license.hasToken && status.license.cardTexts" class="mgd-ui-actions"><button type="button" class="mgd-ui-btn" :disabled="isSaving" @click="copyKey('/license-key', 'proMessage', status.license.cardTexts)">{{ status.license.cardTexts.keyCopy }}</button></div>`,'          <p v-if="proMessage" class="mgd-kit-small" role="status" aria-live="polite">{{ proMessage }}</p>','          <label :for="licenseId">Lizenzschl\xFCssel</label>','          <input :id="licenseId" v-model="licenseToken" type="password" autocomplete="off" spellcheck="false">','          <p v-if="status.license.hasToken" class="mgd-kit-small">Eingetragen ist ein Schl\xFCssel, der auf {{ status.license.hint }} endet.</p>','          <p role="status">{{ status.license.status }}</p>','          <p v-if="licenseMessage" role="status">{{ licenseMessage }}</p>',`          <sw-button variant="primary" :disabled="isSaving" @click="saveLicense('save')">Speichern</sw-button>`,`          <sw-button v-if="status.license.hasToken" :disabled="isSaving" @click="saveLicense('remove')">Entfernen</sw-button>`,'          <p class="mgd-kit-small">Zur Pr\xFCfung gehen nur der Lizenzschl\xFCssel und die Domain deines Shops an theme.michael-gahn.de.</p>',"        </sw-card>",'        <sw-card v-if="legal" :title="legal.texts.title">','          <p class="mgd-kit-small">{{ legal.texts.intro }}</p>',"          <h3>{{ legal.texts.installed }}</h3>","          <p><strong>{{ legal.installed.label }}</strong></p>",`          <p v-if="legal.installed.type === 'none'">{{ legal.texts.none }}</p>`,'          <details v-else class="mgd-kit-fold"><summary>{{ legal.installed.file }}</summary><pre tabindex="0" role="region" :aria-label="legal.installed.file" style="white-space:pre-wrap;overflow-wrap:anywhere;max-height:24em;overflow:auto">{{ legal.installed.text }}</pre></details>','          <details v-if="legal.installed.notes" class="mgd-kit-fold"><summary>{{ legal.texts.notes }}</summary><pre tabindex="0" role="region" :aria-label="legal.texts.notes" style="white-space:pre-wrap;overflow-wrap:anywhere;max-height:24em;overflow:auto">{{ legal.installed.notes }}</pre></details>',"          <h3>{{ legal.texts.current }}</h3>",'          <p v-if="!legal.current.length">{{ legal.texts.offline }}</p>',`          <div v-for="t in legal.current" :key="t.url"><p><strong>{{ t.title }}</strong> ({{ t.label }}) <a v-if="isLink(t.url)" :href="t.url" target="_blank" rel="noopener noreferrer" :aria-label="legal.texts.open + ': ' + t.title">{{ legal.texts.open }}</a></p>`,'            <details class="mgd-kit-fold"><summary>{{ legal.texts.show }}</summary><pre tabindex="0" role="region" :aria-label="t.title" style="white-space:pre-wrap;overflow-wrap:anywhere;max-height:24em;overflow:auto">{{ t.body }}</pre></details></div>','          <p v-if="isLink(legal.overview)"><a :href="legal.overview" target="_blank" rel="noopener noreferrer">{{ legal.texts.all }}</a></p>',"        </sw-card>","        </div>","      </template>","    </sw-card-view>",'    <sw-modal v-if="accOk" title="Erfolgreich verbunden" variant="small" @modal-close="accOk = false">','      <div class="mgd-kit-sw mgd-kit-acc-modal"><span class="mgd-kit-acc-modal__mark mgd-kit-acc-modal__mark--ok" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>','        <p>Dieser Shop ist jetzt mit deinem Konto<template v-if="account && account.name"> <strong>{{ account.name }}</strong></template> verbunden. Updates und deine Lizenzen laufen ab sofort dar\xFCber.</p></div>','      <template #modal-footer><sw-button variant="primary" size="small" @click="accOk = false">Alles klar</sw-button></template>',"    </sw-modal>",'    <sw-modal v-if="accFail" title="Nicht verbunden" variant="small" @modal-close="accFail = false">','      <div class="mgd-kit-sw mgd-kit-acc-modal" role="alert"><span class="mgd-kit-acc-modal__mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" focusable="false"><path d="M12 7v6M12 17h.01"/></svg></span>',"        <p>Upsi, da ist was schief gelaufen, versuche es noch einmal.</p></div>",'      <template #modal-footer><sw-button size="small" @click="accFail = false">Schlie\xDFen</sw-button><sw-button variant="primary" size="small" @click="accRetry">Noch einmal verbinden</sw-button></template>',"    </sw-modal>","  </template>","</sw-page>"].join(`
`);function we(e){return typeof e=="string"&&e.length<500&&!/[\s"'<>\\]/.test(e)&&ne.some(function(t){return e.indexOf(t)===0})}function oe(e){return String(e||"").toLocaleLowerCase("de").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss")}function _e(e){var t=new Date(e*1e3),i=function(o){return(o<10?"0":"")+o};return i(t.getUTCDate())+"."+i(t.getUTCMonth()+1)+"."+t.getUTCFullYear()+", "+i(t.getUTCHours())+":"+i(t.getUTCMinutes())}function G(e){return!!e&&e.kind==="theme"}function ye(e){var t=e&&typeof e.slug=="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.slug)?e.slug:"";return"https://theme.michael-gahn.de/"+(G(e)?"downloads/":"plugins/")+t}function Se(e){return G(e)?e.tier==="free"?"Kostenlos":"Free + Pro":e&&e.tier==="free"?"Kostenlos":"Kostenpflichtig"}function re(e){return typeof e=="string"&&j.test(e)?e:""}function se(e){return typeof e=="string"&&e.length<1e6&&H.test(e)}function Ce(e){if(!(!e||e.getElementById(h))){var t=e.createElement("style");t.id=h,t.textContent=(O.indexOf("{{")===0?"":O)+vt+(P.indexOf("{{")===0?"":P)+".mgd-kit-sw-ui{margin:0 0 24px;padding:16px;border-radius:18px;background:var(--mgd-ui-surface);color:var(--mgd-ui-text)}.mgd-kit-sw-ui .mgd-ui-head{margin-top:0}.mgd-kit-sw-ui :is(.sw-card,.mt-card.mt-card){background:var(--mgd-ui-bg);border-color:var(--mgd-ui-border);color:var(--mgd-ui-text);box-shadow:var(--mgd-ui-shadow-sm)}.mgd-kit-sw-ui .mt-card.mt-card .mt-card__toolbar{background:var(--mgd-ui-bg)}.mgd-kit-sw-ui .sw-card__title,.mgd-kit-sw-ui :is(.sw-card,.mt-card) h3,.mgd-kit-sw-ui :is(.sw-card,.mt-card) h4{color:var(--mgd-ui-heading)}.mgd-kit-sw-ui :is(.sw-card,.mt-card) p,.mgd-kit-sw-ui :is(.sw-card,.mt-card) li,.mgd-kit-sw-ui :is(.sw-card,.mt-card) label,.mgd-kit-sw-ui .sw-field__label label{color:var(--mgd-ui-text)}.mgd-kit-sw-ui :is(.sw-card,.mt-card) .mgd-kit-small{color:var(--mgd-ui-text-muted)}.mgd-kit-sw-ui :is(.sw-card,.mt-card) input[type=password]{background:var(--mgd-ui-bg);color:var(--mgd-ui-text);border-color:var(--mgd-ui-border-strong)}.mgd-kit-sw-ui :is(.sw-card,.mt-card) a:not(.mgd-ui-btn):not(.mgd-kit-catalog__button){color:var(--mgd-ui-accent-text)}.mgd-kit-sw-ui .mt-card .mt-card__title{color:var(--mgd-ui-heading)!important}.mgd-kit-sw-ui .mt-card .mt-card__header{border-color:var(--mgd-ui-border)}.mgd-kit-sw-ui .mt-card input[type=file]{color:var(--mgd-ui-text)}.mgd-kit-sw-ui .mt-card .mt-card__content,.mgd-kit-sw-ui .mt-card :is(dt,dd,summary){color:var(--mgd-ui-text)}.mgd-kit-sw-ui .mt-card.mt-card dt{color:var(--mgd-ui-text-muted)}.mgd-kit-sw-ui .mt-card input[type=checkbox]{appearance:auto;width:18px;height:18px;margin:0 8px 0 0;background:none;accent-color:var(--mgd-ui-accent)}.mgd-kit-sw-ui .mgd-kit-catalog__flat{margin:0 0 12px}.mgd-kit-sw-ui .mgd-kit-catalog__flat p{margin:0;color:var(--mgd-ui-text-muted)}.mgd-kit-sw-ui .mgd-kit-catalog__flat strong{color:var(--mgd-ui-heading)}.mgd-kit-sw-ui :is(.sw-card,.mt-card):has(.mgd-kit-catalog){background:transparent;border:0;box-shadow:none}",e.head.appendChild(t)}}var Te={template:kt,inject:["loginService","acl"],data:function(){return{isLoading:!0,loadError:!1,isUpdating:!1,isSaving:!1,isChecking:!1,status:{},recommendations:[],recStale:!1,recCentral:!0,recChecked:"",media:{},search:"",price:"all",category:"all",pickedTags:[],dialogItem:null,trigger:null,message:"",messageKey:"",messageOk:!1,fallback:null,licOk:!1,licBusy:!1,licMessage:"",resetOk:!1,isResetting:!1,resetMessage:"",resetGood:!1,licenseToken:"",licenseMessage:"",legal:null,freeShown:"",freeMessage:"",proMessage:"",config:null,configBusy:!1,configFile:"",configPreview:null,configFields:[],configMessage:"",account:null,accountTexts:{},accountLinks:{},accountUrl:"",accountMessage:"",accOk:!1,accFail:!1,accWin:null,accTimer:null,accStart:0,accLast:!1}},computed:{title:function(){return"MGD AI Kennzeichnung"},updates:function(){return this.status.updates||{}},steps:function(){var e=this.fallback&&Array.isArray(this.fallback.steps)?this.fallback.steps:this.status.fallbackSteps;return Array.isArray(e)?e:[]},downloadLink:function(){return this.fallback&&this.fallback.url?this.fallback.url:this.updates.downloadUrl},accState:function(){var e=this.account&&this.account.state;return e==="connected"||e==="open"||e==="off"||e==="wait"?e:"none"},pillText:function(){var e=this.accountTexts||{};return{connected:e.pillConnected,open:e.pillOpen,off:e.pillOff,wait:e.pillWait,none:e.pillNone}[this.accState]||""},pillClass:function(){var e={connected:"ok",open:"accent",off:"warn",wait:"",none:""}[this.accState];return e?["mgd-ui-pill","mgd-ui-pill--"+e]:["mgd-ui-pill"]},configFileId:function(){return g+"-config-file"},licenseId:function(){return g+"-license"},freeLast:function(){var e=this.status.free&&this.status.free.row;return e&&e.lastPing>0?_e(e.lastPing):"\u2013"},licensePill:function(){var e=this.status.license&&this.status.license.card,t={green:"ok",orange:"warn",red:"danger"}[e&&e.tone];return t?["mgd-ui-pill","mgd-ui-pill--"+t]:["mgd-ui-pill"]},uid:function(){return g+"-cat"},heroItems:function(){return this.recommendations.slice(0,3)},allTags:function(){var e=[];return(this.recommendations||[]).forEach(function(t){(Array.isArray(t.tags)?t.tags:[]).forEach(function(i){typeof i=="string"&&i&&e.indexOf(i)<0&&e.push(i)})}),e},categories:function(){var e=[];return this.recommendations.forEach(function(t){typeof t.category=="string"&&t.category&&e.indexOf(t.category)<0&&e.push(t.category)}),e},filtered:function(){var e=this,t=oe(e.search).trim().split(/\s+/).filter(Boolean);return e.recommendations.filter(function(i){var o=Array.isArray(i.tags)?i.tags:[],l=oe([i.name,i.description,i.category].concat(e.features(i),o).join(" ")),m=e.pickedTags.every(function(p){return o.indexOf(p)>=0});return m&&(e.category==="all"||i.category===e.category)&&(e.price==="all"||i.tier===e.price)&&t.every(function(p){return l.indexOf(p)>=0})})},countLabel:function(){var e=this.filtered.length;return e+" "+(e===1?"Plugin":"Plugins")}},beforeDestroy:function(){clearInterval(this.accTimer)},beforeUnmount:function(){clearInterval(this.accTimer)},created:function(){Ce(a.document),this.load()},methods:{isLink:we,detailsUrl:ye,isTheme:G,priceLabel:Se,setRecommendations:function(e){var t=Array.isArray(e.items)?e.items:[];this.recommendations=t.filter(function(i){return i&&typeof i.slug=="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(i.slug)&&typeof i.name=="string"}),this.recStale=e.source==="stale"||e.source==="fallback",this.recCentral=e.source==="fresh"||e.source==="cache"||e.source==="stale",this.recChecked=typeof e.checkedAt=="number"&&e.checkedAt>0?_e(e.checkedAt):""},loadMedia:function(){var e=this,t=[];return e.recommendations.forEach(function(i){[i.icon,i.image].forEach(function(o){re(o)&&t.indexOf(o)<0&&t.push(o)})}),t.reduce(function(i,o){return i.then(function(){return e.http().get(f+"/media/"+o,e.opts()).then(function(l){var m=l&&l.data?l.data.data:"";if(se(m)){var p=Object.assign({},e.media);p[o]=m,e.media=p}}).catch(function(){})})},Promise.resolve())},mediaSrc:function(e){var t=re(e);return t&&se(this.media[t])?this.media[t]:""},features:function(e){return e&&Array.isArray(e.features)?e.features.filter(function(t){return typeof t=="string"}).slice(0,3):[]},accentStyle:function(e){return e&&typeof e.accent=="string"&&I.test(e.accent)?{"--mgd-kit-cat-accent":e.accent}:{}},stateOf:function(e){return e&&(e.state==="installed"||e.state==="update")?e.state:"available"},tagsOf:function(e){return e&&Array.isArray(e.tags)?e.tags.filter(function(t){return typeof t=="string"}):[]},statusLabel:function(e){return e&&e.active===!0?"Aktiv":e&&e.installed===!0?"Installiert, inaktiv":"F\xFCr deinen Shop"},resetFilters:function(){this.search="",this.price="all",this.category="all",this.pickedTags=[]},toggleTag:function(e){var t=this.pickedTags.indexOf(e);this.pickedTags=t>=0?this.pickedTags.filter(function(i){return i!==e}):this.pickedTags.concat([e])},openDetails:function(e,t){var i=this.$refs?this.$refs.dialog:null;!i||typeof i.showModal!="function"||(t&&(t.preventDefault(),this.trigger=t.currentTarget||null),this.dialogItem=e,i.showModal(),this.$refs.dialogClose&&this.$refs.dialogClose.focus())},closeDetails:function(){this.$refs&&this.$refs.dialog&&this.$refs.dialog.close()},onDialogClick:function(e){e&&this.$refs&&e.target===this.$refs.dialog&&this.closeDetails()},onDialogClose:function(){this.trigger&&typeof this.trigger.focus=="function"&&this.trigger.focus()},http:function(){return Shopware.Application.getContainer("init").httpClient},opts:function(){return{headers:{Authorization:"Bearer "+this.loginService.getToken(),"Content-Type":"application/json"}}},load:function(){var e=this;return e.isLoading=!0,e.http().get(f+"/status",e.opts()).then(function(t){return e.status=t&&t.data?t.data:{},e.loadError=!1,e.loadAccount(),e.loadConfig(),e.loadLegal(),e.http().get(f+"/recommendations",e.opts()).then(function(i){return e.setRecommendations(i&&i.data?i.data:{}),e.loadMedia()}).catch(function(){e.recommendations=[],e.recStale=!0,e.recCentral=!1})}).catch(function(){e.loadError=!0}).then(function(){e.isLoading=!1})},checkNow:function(){var e=this;return e.isChecking?null:(e.isChecking=!0,e.http().get(f+"/status?fresh=1",e.opts()).then(function(t){e.status=t&&t.data?t.data:{},e.loadError=!1,e.loadAccount(!0)}).catch(function(){e.loadError=!0}).then(function(){e.isChecking=!1}))},runUpdate:function(){var e=this;return e.isUpdating||!F.every(function(t){return e.acl.can(t)})?null:(e.isUpdating=!0,e.message="",e.fallback=null,e.http().post(f+"/update",{},e.opts()).then(function(t){var i=t&&t.data?t.data:{};return i.ok===!0&&i.step==="uploaded"?(e.show(i),e.http().post(f+"/update/finish",{},e.opts()).then(function(o){e.show(o&&o.data?o.data:{})}).catch(function(o){if(o&&o.response&&o.response.status===404)return e.showKey("finishMissing"),null;throw o})):(e.show(i),null)}).catch(function(t){e.show(t&&t.response&&t.response.data?t.response.data:{})}).then(function(){e.isUpdating=!1}))},answerLicense:function(e){var t=this,i=t.status.licenseChange;return!i||t.licBusy||t.isUpdating||e==="accept"&&!t.licOk||!F.every(function(o){return t.acl.can(o)})?null:(t.licBusy=!0,t.licMessage="",t.http().post(f+"/license-change",{do:e,version:i.version,box:t.licOk},t.opts()).then(function(o){var l=o&&o.data?o.data:{};return t.licMessage=typeof l.message=="string"?l.message:"Das hat nicht geklappt.",t.licOk=!1,l.ok!==!0?null:Promise.resolve(t.checkNow()).then(function(){return l.update===!0?t.runUpdate():null})}).catch(function(){t.licMessage="Das hat nicht geklappt."}).then(function(){t.licBusy=!1}))},runReset:function(e){var t=this,i="Das Zur\xFCcksetzen hat nicht geklappt.";if(t.isResetting||t.isUpdating||e!==!0&&!t.resetOk||!F.every(function(l){return t.acl.can(l)}))return null;var o=function(l){t.resetGood=l.ok===!0,t.resetMessage=typeof l.message=="string"?l.message:i};return t.isResetting=!0,t.resetMessage="",t.http().post(f+(e===!0?"/reset/restore":"/reset"),{},t.opts()).then(function(l){var m=l&&l.data?l.data:{};return o(m),m.ok!==!0||m.step!=="uploaded"?null:t.http().post(f+"/reset/finish",{},t.opts()).then(function(p){o(p&&p.data?p.data:{})}).catch(function(p){if(p&&p.response&&p.response.status===404)return o({ok:!1,message:ae.finishMissing}),null;throw p})}).catch(function(l){o(l&&l.response&&l.response.data?l.response.data:{})}).then(function(){t.isResetting=!1,t.resetOk=!1})},showKey:function(e){this.messageKey=e,this.messageOk=!1,this.message=ae[e]||"",this.fallback=null},show:function(e){this.messageKey="",this.messageOk=e.ok===!0,this.message=typeof e.message=="string"?e.message:"Das Update hat nicht geklappt.",this.fallback=e.ok===!0?null:e.fallback||{url:this.updates.downloadUrl,steps:this.status.fallbackSteps}},setInstall:function(e){var t=this;return typeof e!="boolean"||!t.status.install||e===t.status.install.enabled||t.isSaving?null:(t.isSaving=!0,t.http().post(f+"/install-report",{enabled:e},t.opts()).then(function(i){i&&i.data&&i.data.install&&(t.status.install=i.data.install)}).catch(function(){t.status.install=Object.assign({},t.status.install,{status:"Das Speichern hat nicht geklappt."})}).then(function(){t.isSaving=!1}))},loadLegal:function(){var e=this;return e.http().get(f+"/legal-texts",e.opts()).then(function(t){var i=t&&t.data?t.data:{};e.legal=i.texts&&i.installed&&Array.isArray(i.current)?i:null}).catch(function(){e.legal=null})},loadAccount:function(e){var t=this;return t.http().get(f+"/account"+(e===!0?"?fresh=1":""),t.opts()).then(function(i){var o=i&&i.data?i.data:{};t.accountTexts=o.texts||{},t.accountLinks=o.links||{},t.account=o.account||null,t.$nextTick(function(){a.mgdMode&&a.mgdMode.apply()})}).catch(function(){t.account=null})},accountDo:function(e){var t=this;return t.isSaving?null:(t.isSaving=!0,t.accountMessage="",t.http().post(f+"/account",{do:e},t.opts()).then(function(i){var o=i&&i.data?i.data:{};t.accountMessage=o.message||"",t.accountUrl=typeof o.url=="string"&&o.url.indexOf("https://theme.michael-gahn.de/")===0?o.url:"",o.account&&(t.account=o.account)}).catch(function(){t.accountMessage="Das hat nicht geklappt."}).then(function(){t.isSaving=!1}))},accountOpened:function(){var e=this,t=e.accountUrl,i=null;try{i=window.open(t,"mgd_acc_tab"),i&&(i.opener=null)}catch{i=null}i||window.open(t,"_blank","noopener"),e.accWin=i,setTimeout(function(){e.accountUrl="",e.accountMessage=""},500),e.accStart=Date.now(),e.accLast=!1,clearInterval(e.accTimer),e.accTimer=setInterval(function(){e.accLast||e.accTick()},4e3),window.addEventListener("focus",function o(){window.removeEventListener("focus",o),e.accTick()})},accTick:function(){var e=this;return e.accTimer?e.loadAccount(!0).then(function(){return e.accState==="connected"?e.accDone(!0):e.accLast||Date.now()-e.accStart>6e5?e.accDone(!1):(e.accWin&&e.accWin.closed&&(e.accLast=!0,setTimeout(function(){e.accTick()},1500)),null)}):null},accDone:function(e){clearInterval(this.accTimer),this.accTimer=null,this.accWin=null,this.accOk=e===!0,this.accFail=e!==!0},accRetry:function(){this.accFail=!1,this.accountDo("connect")},freeToggle:function(){var e=this;return e.freeMessage="",e.freeShown?(e.freeHide(),null):e.fetchKey("/free-key").then(function(t){e.freeShown=t,e.freeMessage=e.status.free.texts.autoHide,clearTimeout(e.freeTimer),e.freeTimer=setTimeout(function(){e.freeHide()},(e.status.free.texts.secs||30)*1e3)}).catch(function(){e.freeMessage=e.status.free.texts.retry})},freeHide:function(){clearTimeout(this.freeTimer),this.freeShown=""},fetchKey:function(e){var t=this;return t.http().post(f+e,{},t.opts()).then(function(i){var o=i&&i.data?i.data.key:"";if(typeof o!="string"||!/^[A-Za-z0-9_.-]{20,5000}$/.test(o))throw new Error("key");return o})},copyKey:function(e,t,i){var o=this;o[t]="";var l=o.fetchKey(e),m=function(){o[t]=i.copied||i.keyCopied},p=function(w){e==="/free-key"&&typeof w=="string"?(o.freeShown=w,o.freeMessage=i.copyFail):o[t]=i.retry||"Das hat nicht geklappt."},v=a.navigator;return a.isSecureContext&&a.ClipboardItem&&v&&v.clipboard&&v.clipboard.write?v.clipboard.write([new a.ClipboardItem({"text/plain":l.then(function(w){return new a.Blob([w],{type:"text/plain"})})})]).then(m,function(){return l.then(p,function(){p(null)})}):l.then(function(w){var S=a.document.createElement("textarea");S.value=w,S.style.position="fixed",S.style.opacity="0",a.document.body.appendChild(S),S.select();var z=!1;try{z=a.document.execCommand("copy")}catch{}S.value="",S.remove(),z?m():p(w)},function(){p(null)})},loadConfig:function(){var e=this;return e.http().get(f+"/config",e.opts()).then(function(t){var i=t&&t.data?t.data:{};e.config=i.enabled===!0&&i.texts?i:null}).catch(function(){e.config=null})},configExport:function(){var e=this;return e.configMessage="",e.http().get(f+"/config/export",e.opts()).then(function(t){var i=t&&t.data?t.data:{},o=a.document.createElement("a");o.href=a.URL.createObjectURL(new a.Blob([i.file],{type:"application/json"})),o.download=/^mgd-config-[a-z0-9-]+\.json$/.test(i.name)?i.name:"mgd-config.json",a.document.body.appendChild(o),o.click(),o.remove(),a.URL.revokeObjectURL(o.href),e.configMessage=i.note||""}).catch(function(t){e.configError(t)})},configPick:function(e){var t=this,i=e&&e.target&&e.target.files?e.target.files[0]:null;return t.configCancel(),i?i.size>262144?(t.configMessage="Fehler: Die Datei ist zu gro\xDF.",null):i.text().then(function(o){return t.configCheck(o)}):null},configCheck:function(e){var t=this;return t.configBusy=!0,t.http().post(f+"/config/preview",{file:e},t.opts()).then(function(i){var o=i&&i.data?i.data:{};t.configMessage=o.message||"",o.ok===!0&&(t.configFile=e,t.configPreview=o,t.configFields=o.changes.map(function(l){return l.id}))}).catch(function(i){t.configError(i)}).then(function(){t.configBusy=!1})},configApply:function(){return this.configPost("/config/apply",{file:this.configFile,revision:this.configPreview.revision,fields:this.configFields})},configRestore:function(e){return this.configPost("/config/rollback",{snapshot:e})},configPost:function(e,t){var i=this;return i.configBusy?null:(i.configBusy=!0,i.http().post(f+e,t,i.opts()).then(function(o){var l=o&&o.data?o.data:{};i.configCancel(),i.configMessage=l.message||"",Array.isArray(l.snapshots)&&(i.config=Object.assign({},i.config,{snapshots:l.snapshots}))}).catch(function(o){i.configError(o)}).then(function(){i.configBusy=!1}))},configCancel:function(){this.configFile="",this.configPreview=null,this.configFields=[],this.configMessage=""},configError:function(e){var t=e&&e.response&&e.response.data?e.response.data:{};this.configMessage=t.message||"Das hat nicht geklappt."},configShow:function(e){var t=this.config.texts;if(typeof e=="boolean")return e?t.on:t.off;var i=Array.isArray(e)?e.join(", "):String(e);return i===""?t.empty:i.slice(0,120)},saveLicense:function(e){var t=this;return t.isSaving=!0,t.http().post(f+"/license",{action:e,token:e==="save"?t.licenseToken:""},t.opts()).then(function(i){var o=i&&i.data?i.data:{};t.licenseMessage=o.message||"",o.license&&(t.status.license=o.license)}).catch(function(i){var o=i&&i.response&&i.response.data?i.response.data:{};t.licenseMessage=o.message||"Das hat nicht geklappt."}).then(function(){t.licenseToken="",t.isSaving=!1})}}};(function(){"use strict";if(window.MGDColor)return;let e={pick:"Farbe w\xE4hlen",dialog:"Farbw\xE4hler",area:"S\xE4ttigung und Helligkeit",areaValue:"S\xE4ttigung %s %, Helligkeit %v %",hue:"Farbton",hex:"HEX",copy:"Kopieren",copied:"Kopiert",copyFail:"Kopieren hat nicht geklappt. Das Feld ist markiert, bitte mit Strg+C (Mac: Cmd+C) kopieren.",quick:"Schnellfarben",recent:"Zuletzt benutzt",mine:"Meine Farben",save:"Farbe speichern",remove:"%c entfernen",empty:"Noch keine Farben gespeichert.",done:"Fertig",cancel:"Abbrechen",clear:"Leeren",invalid:"Bitte eine Farbe wie #CE1517 eingeben.",none:"keine"},t=["#000000","#FFFFFF","#CE1517","#25262A","#555555","#B73843","#8A8A8A","#F0F0F1"],i=24,o=8,l=/^#[0-9A-F]{6}$/,m=n=>{let s=String(n||"").trim().toUpperCase();return s.startsWith("#")||(s="#"+s),/^#[0-9A-F]{3}$/.test(s)&&(s="#"+s[1]+s[1]+s[2]+s[2]+s[3]+s[3]),l.test(s)?s:null},p=n=>[1,3,5].map(s=>parseInt(n.slice(s,s+2),16)),v=(n,s,c)=>"#"+[n,s,c].map(u=>Math.round(u).toString(16).padStart(2,"0")).join("").toUpperCase(),w=n=>{let[s,c,u]=p(n).map(Pt=>Pt/255),b=Math.max(s,c,u),M=Math.min(s,c,u),E=b-M,He=0;return E&&(He=b===s?(c-u)/E%6:b===c?(u-s)/E+2:(s-c)/E+4),{h:(He*60+360)%360,s:b?E/b:0,v:b}},S=({h:n,s,v:c})=>{let u=b=>{let M=(b+n/60)%6;return(c-c*s*Math.max(0,Math.min(M,4-M,1)))*255};return v(u(5),u(3),u(1))},z=(n,s,c)=>Math.min(c,Math.max(s,n)),A=(n,s)=>Object.keys(s).reduce((c,u)=>c.split("%"+u).join(s[u]),n),k=(n,s,c)=>{let u=document.createElement(n);return s&&(u.className=s),Object.entries(c||{}).forEach(([b,M])=>u.setAttribute(b,M)),u},T=(n,s)=>(Array.isArray(n)?n:[]).map(m).filter((c,u,b)=>c&&b.indexOf(c)===u).slice(0,s),D={load:async()=>{try{return JSON.parse(localStorage.getItem("mgd-color")||"{}")}catch{return{}}},save:async n=>{try{localStorage.setItem("mgd-color",JSON.stringify(n))}catch{}}},_=null,V=async()=>{if(_)return _;let n={};try{n=await D.load()||{}}catch{n={}}return _={mine:T(n.mine,i),recent:T(n.recent,o)},_},K=()=>{try{D.save({mine:_.mine,recent:_.recent})}catch{}},x=null,d={},C=null,y={h:0,s:0,v:0},$="",Fe=null,Mt=()=>{x=k("div","mgd-color",{role:"dialog","aria-label":e.dialog,hidden:""}),d.area=k("div","mgd-color__area",{role:"slider",tabindex:"0","aria-label":e.area,"aria-valuemin":"0","aria-valuemax":"100"}),d.thumb=k("span","mgd-color__thumb",{"aria-hidden":"true"}),d.area.append(d.thumb),d.hue=k("input","mgd-color__hue",{type:"range",min:"0",max:"360",step:"1","aria-label":e.hue});let n=k("div","mgd-color__row");d.preview=k("span","mgd-color__preview",{"aria-hidden":"true"});let s="mgd-color-hex-"+Math.random().toString(36).slice(2,8),c=k("label","mgd-color__label",{for:s});c.textContent=e.hex,d.hex=k("input","mgd-color__hex",{id:s,type:"text",maxlength:"7",spellcheck:"false",autocomplete:"off",inputmode:"text"}),d.copy=k("button","mgd-color__btn",{type:"button"}),d.copy.textContent=e.copy,n.append(d.preview,c,d.hex,d.copy),d.msg=k("p","mgd-color__msg",{role:"status","aria-live":"polite"}),d.quick=ge(e.quick),d.recent=ge(e.recent),d.mine=ge(e.mine),d.save=k("button","mgd-color__btn mgd-color__save",{type:"button"}),d.save.textContent=e.save,d.mine.box.after(d.save);let u=k("div","mgd-color__foot");d.clear=k("button","mgd-color__btn mgd-color__clear",{type:"button"}),d.clear.textContent=e.clear,d.cancel=k("button","mgd-color__btn",{type:"button"}),d.cancel.textContent=e.cancel,d.done=k("button","mgd-color__btn mgd-color__btn--primary",{type:"button"}),d.done.textContent=e.done,u.append(d.clear,d.cancel,d.done),x.append(d.area,d.hue,n,d.msg,d.quick.wrap,d.recent.wrap,d.mine.wrap,u),document.body.append(x),Lt()};function ge(n){let s=k("div","mgd-color__group"),c=k("p","mgd-color__title");c.textContent=n;let u=k("div","mgd-color__swatches",{role:"list"});return s.append(c,u),{wrap:s,box:u}}let U=(n,s,c)=>{if(n.box.replaceChildren(),!s.length&&c){let u=k("p","mgd-color__empty");u.textContent=e.empty,n.box.append(u)}s.forEach(u=>{let b=k("span","mgd-color__item",{role:"listitem"}),M=k("button","mgd-color__chip",{type:"button","aria-label":u,title:u,"data-c":u});if(M.style.background=u,b.append(M),c){let E=k("button","mgd-color__del",{type:"button","aria-label":A(e.remove,{c:u}),"data-del":u});E.textContent="\xD7",b.append(E)}n.box.append(b)}),!c&&!s.length?n.wrap.hidden=!0:n.wrap.hidden=!1},N=(n,s)=>{let c=S(y);d.area.style.setProperty("--mgd-hue","hsl("+y.h+" 100% 50%)"),d.thumb.style.left=y.s*100+"%",d.thumb.style.top=(1-y.v)*100+"%",d.thumb.style.background=c,d.area.setAttribute("aria-valuenow",String(Math.round(y.s*100))),d.area.setAttribute("aria-valuetext",A(e.areaValue,{s:Math.round(y.s*100),v:Math.round(y.v*100)})),n!=="hue"&&(d.hue.value=String(Math.round(y.h))),n!=="hex"&&(d.hex.value=c),d.preview.style.background=c,s||me(c)};function ue(n,s){n.classList.toggle("mgd-color__swatch--empty",!s),n.style.background=s||"",n.setAttribute("aria-label",e.pick+": "+(s||e.none))}let me=n=>{C&&(C.input.value=n,ue(C.btn,n),C.input.dispatchEvent(new Event("input",{bubbles:!0})))},Ke=(n,s)=>{let c=m(n);if(!c)return!1;let u=y.h;return y=w(c),y.s===0&&(y.h=u),N(s),!0},Re=n=>{let s=d.area.getBoundingClientRect();y.s=z((n.clientX-s.left)/s.width,0,1),y.v=1-z((n.clientY-s.top)/s.height,0,1),N()};function Lt(){d.area.addEventListener("pointerdown",n=>{d.area.setPointerCapture(n.pointerId),Re(n),d.area.focus()}),d.area.addEventListener("pointermove",n=>{d.area.hasPointerCapture(n.pointerId)&&Re(n)}),d.area.addEventListener("keydown",n=>{let s=n.shiftKey?.1:.01,c={ArrowLeft:["s",-s],ArrowRight:["s",s],ArrowUp:["v",s],ArrowDown:["v",-s]}[n.key];c&&(n.preventDefault(),y[c[0]]=z(y[c[0]]+c[1],0,1),N())}),d.hue.addEventListener("input",()=>{y.h=Number(d.hue.value),N("hue")}),d.hex.addEventListener("input",()=>{let n=m(d.hex.value);d.msg.textContent=n||d.hex.value.length<4?"":e.invalid,n&&Ke(n,"hex")}),d.copy.addEventListener("click",()=>{let n=S(y),s=()=>{d.msg.textContent=e.copied+": "+n},c=()=>{d.hex.value=n,d.hex.focus(),d.hex.select();let u=!1;try{u=document.execCommand&&document.execCommand("copy")}catch{u=!1}d.msg.textContent=u?e.copied+": "+n:e.copyFail};navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(n).then(s,c):c()}),x.addEventListener("click",n=>{let s=n.target.closest("[data-del]");if(s){_.mine=_.mine.filter(u=>u!==s.dataset.del),K(),U(d.mine,_.mine,!0),d.save.focus();return}let c=n.target.closest("[data-c]");c&&Ke(c.dataset.c)}),d.save.addEventListener("click",()=>{let n=S(y);_.mine=T([n,..._.mine],i),K(),U(d.mine,_.mine,!0)}),d.clear.addEventListener("click",()=>{me(""),$="",B(!0)}),d.cancel.addEventListener("click",()=>B(!1)),d.done.addEventListener("click",()=>B(!0)),x.addEventListener("keydown",n=>{n.key==="Escape"&&(n.preventDefault(),B(!1)),n.key==="Tab"&&At(n)}),document.addEventListener("pointerdown",n=>{!x.hidden&&!x.contains(n.target)&&(!C||n.target!==C.btn)&&B(!0)}),window.addEventListener("resize",()=>{x.hidden||$e()})}function At(n){let s=[...x.querySelectorAll("button, input, [tabindex='0']")].filter(b=>!b.closest("[hidden]"));if(!s.length)return;let c=s[0],u=s[s.length-1];n.shiftKey&&document.activeElement===c?(n.preventDefault(),u.focus()):!n.shiftKey&&document.activeElement===u&&(n.preventDefault(),c.focus())}let $e=()=>{if(x.classList.toggle("mgd-color--sheet",window.innerWidth<600),window.innerWidth<600){x.style.left=x.style.top="";return}let n=C.btn.getBoundingClientRect(),s=x.offsetWidth,c=x.offsetHeight,u=n.left+window.scrollX,b=n.bottom+window.scrollY+6;u+s>window.scrollX+document.documentElement.clientWidth-8&&(u=window.scrollX+document.documentElement.clientWidth-s-8),n.bottom+c+6>window.innerHeight&&n.top-c-6>0?b=n.top+window.scrollY-c-6:n.bottom+c+6>window.innerHeight&&(b=window.scrollY+Math.max(8,window.innerHeight-c-8)),x.style.left=Math.max(8,u)+"px",x.style.top=Math.max(8,b)+"px"},Ue=async n=>{x||Mt(),await V(),C=n,Fe=n.btn,$=m(n.input.value)||"",y=w($||"#000000"),d.msg.textContent="",U(d.quick,t,!1),U(d.recent,_.recent,!1),U(d.mine,_.mine,!0),x.hidden=!1,n.btn.setAttribute("aria-expanded","true"),N(void 0,!0),$e(),d.area.focus()},B=n=>{if(!C||x.hidden)return;if(!n)me($);else{let c=m(C.input.value);c&&c!==$&&(_.recent=T([c,..._.recent],o),K())}C.input.dispatchEvent(new Event("change",{bubbles:!0})),C.btn.setAttribute("aria-expanded","false"),x.hidden=!0;let s=Fe;C=null,s&&s.focus()},Ne=n=>{if(!n||n.dataset.mgdColorReady)return;n.dataset.mgdColorReady="1";let s=n.type==="color"?n.getAttribute("value")||"":n.value,c=m(s)||"";n.type==="color"&&(n.type="text"),n.value=c,n.classList.add("mgd-color__input"),n.setAttribute("maxlength","7"),n.setAttribute("spellcheck","false");let u=k("span","mgd-color__field");n.before(u);let b=k("button","mgd-color__swatch",{type:"button","aria-haspopup":"dialog","aria-expanded":"false"});ue(b,c),u.append(b,n);let M={input:n,btn:b};b.addEventListener("click",()=>C===M&&!x.hidden?B(!0):Ue(M)),n.addEventListener("input",()=>{let E=m(n.value);(E||n.value==="")&&ue(b,E||"")}),n.addEventListener("blur",()=>{let E=m(n.value);E&&(n.value=E)})},It=(n,s)=>{if(!n||!s||s.dataset.mgdColorReady)return;s.dataset.mgdColorReady="1",s.setAttribute("aria-haspopup","dialog");let c={input:n,btn:s};s.addEventListener("click",u=>{u.preventDefault(),u.stopImmediatePropagation(),C===c&&x&&!x.hidden?B(!0):Ue(c)},!0)},je="input[type=color], input.wp-color-picker, input[data-mgd-color]",pe=n=>(n||document).querySelectorAll(je).forEach(Ne);window.MGDColor={texts:e,attach:Ne,bind:It,init:pe,addSelector:n=>{typeof n=="string"&&n.trim()!==""&&(je+=", "+n)},norm:m,setStore:n=>{n&&typeof n.load=="function"&&typeof n.save=="function"&&(D=n,_=null)},setTexts:n=>Object.assign(e,n||{})},pe(),document.readyState==="loading"&&document.addEventListener("DOMContentLoaded",()=>pe())})();var Ee=`/* MGD Farbw\xE4hler - Hell/Dunkel per prefers-color-scheme, ohne externe Schriften */
.mgd-color {
  --mgd-c-bg: #ffffff;
  --mgd-c-fg: #1d2327;
  --mgd-c-muted: #50575e;
  --mgd-c-line: #dcdcde;
  --mgd-c-soft: #f6f7f7;
  --mgd-c-accent: #25262a;
  --mgd-c-accent-fg: #ffffff;
  --mgd-c-focus: #ce1517; /* Fokus rot statt WP-blau */
  position: absolute;
  z-index: 100100;
  width: 296px; /* 5 Farbkn\xF6pfe \xE0 44px pro Reihe */
  max-height: calc(100vh - 16px);
  overflow: auto;
  box-sizing: border-box;
  padding: 14px;
  border: 1px solid var(--mgd-c-line);
  border-radius: 14px;
  background: var(--mgd-c-bg);
  color: var(--mgd-c-fg);
  box-shadow: 0 12px 32px rgba(0, 0, 0, .18), 0 2px 6px rgba(0, 0, 0, .08);
  font: 13px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
@media (prefers-color-scheme: dark) {
  .mgd-color {
    --mgd-c-bg: #1e2124;
    --mgd-c-fg: #f0f0f1;
    --mgd-c-muted: #a7aaad;
    --mgd-c-line: #3c434a;
    --mgd-c-soft: #2c3338;
    --mgd-c-accent: #f5f5f5; /* weiss statt gold */
    --mgd-c-accent-fg: #25262a;
    --mgd-c-focus: #ff6b6e;
  }
  .mgd-color__chip, .mgd-color__preview { box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .28); }
}
.mgd-color[hidden] { display: none; }
.mgd-color *, .mgd-color *::before, .mgd-color *::after { box-sizing: border-box; }
.mgd-color :focus-visible { outline: 3px solid var(--mgd-c-focus); outline-offset: 2px; }

/* Farbfl\xE4che */
.mgd-color__area {
  position: relative;
  height: 160px;
  border-radius: 10px;
  background: linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, var(--mgd-hue, red));
  cursor: crosshair;
  touch-action: none;
}
.mgd-color__thumb {
  position: absolute;
  width: 20px;
  height: 20px;
  margin: -10px 0 0 -10px;
  border: 3px solid #fff;
  border-radius: 50%;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, .35), 0 2px 4px rgba(0, 0, 0, .3);
  pointer-events: none;
}

/* Farbton-Regler */
.mgd-color__hue {
  -webkit-appearance: none;
  appearance: none;
  display: block;
  width: 100%;
  height: 14px;
  margin: 14px 0 12px;
  border-radius: 7px;
  background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
  cursor: pointer;
}
.mgd-color__hue::-webkit-slider-thumb { -webkit-appearance: none; width: 20px; height: 20px; border: 3px solid #fff; border-radius: 50%; background: transparent; box-shadow: 0 0 0 1px rgba(0, 0, 0, .35); }
.mgd-color__hue::-moz-range-thumb { width: 14px; height: 14px; border: 3px solid #fff; border-radius: 50%; background: transparent; box-shadow: 0 0 0 1px rgba(0, 0, 0, .35); }

.mgd-color__row { display: flex; align-items: center; gap: 8px; }
.mgd-color__preview { flex: 0 0 32px; height: 32px; border-radius: 8px; box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .15); }
.mgd-color__label { font-weight: 600; color: var(--mgd-c-muted); }
.mgd-color__hex {
  flex: 1 1 auto;
  min-width: 0;
  height: 32px;
  padding: 0 8px;
  border: 1px solid var(--mgd-c-line);
  border-radius: 8px;
  background: var(--mgd-c-soft);
  color: var(--mgd-c-fg);
  font: 600 13px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  text-transform: uppercase;
}
.mgd-color__btn {
  min-height: 32px;
  padding: 0 12px;
  border: 1px solid var(--mgd-c-line);
  border-radius: 8px;
  background: var(--mgd-c-soft);
  color: var(--mgd-c-fg);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
.mgd-color__btn:hover { border-color: var(--mgd-c-muted); }
.mgd-color__btn--primary { border-color: var(--mgd-c-accent); background: var(--mgd-c-accent); color: var(--mgd-c-accent-fg); }
.mgd-color__msg { min-height: 1.4em; margin: 6px 0 0; color: var(--mgd-c-muted); font-size: 12px; }

.mgd-color__group { margin-top: 8px; }
.mgd-color__title { margin: 0 0 6px; color: var(--mgd-c-muted); font-size: 11px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }
.mgd-color__swatches { display: flex; flex-wrap: wrap; gap: 8px; }
.mgd-color__item { position: relative; display: inline-flex; }
/* Farbknopf min. 44x44 Klickfl\xE4che (WCAG 2.5.5 / 2.5.8) */
.mgd-color__chip {
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .18);
  cursor: pointer;
}
.mgd-color__del {
  position: absolute;
  top: -8px;
  right: -8px;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 1px solid var(--mgd-c-line);
  border-radius: 50%;
  background: var(--mgd-c-bg);
  color: var(--mgd-c-fg);
  font-size: 14px;
  line-height: 20px;
  cursor: pointer;
  opacity: 0;
}
.mgd-color__item:hover .mgd-color__del, .mgd-color__del:focus-visible { opacity: 1; }
@media (hover: none) { .mgd-color__del { opacity: 1; } }
.mgd-color__empty { margin: 0; color: var(--mgd-c-muted); font-size: 12px; }
.mgd-color__save { width: 100%; margin-top: 8px; }
.mgd-color__clear { margin-right: auto; }
.mgd-color__foot { display: flex; justify-content: flex-end; gap: 8px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--mgd-c-line); }

/* schmal: Blatt von unten, gro\xDFe Ziele */
.mgd-color--sheet {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  width: auto;
  max-height: 88vh;
  overflow: auto;
  border-radius: 16px 16px 0 0;
}
.mgd-color--sheet .mgd-color__area { height: 200px; }
.mgd-color--sheet .mgd-color__btn { min-height: 44px; }

/* Feld im Formular */
.mgd-color__field { display: inline-flex; align-items: center; gap: 6px; vertical-align: middle; }
.mgd-color__swatch {
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid rgba(0, 0, 0, .25);
  border-radius: 8px;
  box-shadow: inset 0 0 0 2px #fff;
  cursor: pointer;
}
/* Fokus auf jeder Farbe (auch Wei\xDF): 2 Ringe dunkel + weiss, einer hat immer genug Kontrast (WCAG C40) */
.mgd-color .mgd-color__chip:focus-visible,
.mgd-color__field .mgd-color__swatch:focus-visible { outline: 3px solid #25262a; outline-offset: 0; box-shadow: inset 0 0 0 2px #ffffff, 0 0 0 6px #ffffff; }
.mgd-color__swatch--empty { background: repeating-conic-gradient(#c3c4c7 0 25%, #fff 0 50%) 0 0 / 10px 10px !important; }
.mgd-color__input { width: 7.5em; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; text-transform: uppercase; }
@media (prefers-reduced-motion: no-preference) { .mgd-color { transition: opacity .12s ease; } }
`,xt="MGDAIImageLabels",wt=!1;function _t(){var e=function(){return Shopware.Application.getContainer("init").httpClient},t=function(){return{headers:{Authorization:"Bearer "+Shopware.Service("loginService").getToken(),"Content-Type":"application/json"}}},i=function(){try{return JSON.parse(a.localStorage.getItem("mgd-color-recent")||"[]")}catch{return[]}};return{load:function(){return e().get(f+"/colors",t()).then(function(o){return{mine:o&&o.data&&o.data.mine||[],recent:i()}}).catch(function(){return{mine:[],recent:i()}})},save:function(o){try{a.localStorage.setItem("mgd-color-recent",JSON.stringify(o.recent||[]))}catch{}return e().post(f+"/colors",{mine:o.mine||[]},t()).catch(function(){})}}}function ze(e){try{var t=a.MGDColor;if(!t||!e||!e.$el||!e.$el.querySelector)return;var i=String(e.$attrs&&e.$attrs.name||e.name||""),o=wt&&!!(e.$el.closest&&e.$el.closest(".sw-theme-manager-detail"));if(i.indexOf(xt+".config.")!==0&&!o)return;if(!document.getElementById("mgd-color-style")&&Ee.indexOf("{{")!==0){var l=document.createElement("style");l.id="mgd-color-style",l.textContent=Ee,document.head.appendChild(l)}t.setStore(_t());var m=e.$el.querySelector("input"),p=e.$el.querySelector(".sw-colorpicker__previewWrapper, .sw-colorpicker__preview-wrapper, .sw-colorpicker__preview");m&&p&&t.bind(m,p)}catch{}}function yt(){Shopware.Component.override&&Shopware.Component.override("sw-colorpicker",{mounted:function(){var e=this;e.$nextTick(function(){ze(e)})}})}var W="mgd-tools",St="1.30.1",Me="mgd-tools",le={MichaThemeV5:{product:"michatheme-v5-shopware",icon:"theme",page:"michatheme.v5.settings"},MgdInfobanner:{product:"mgd-infobanner-shopware",icon:"info"},MgdDatenschutzPro:{product:"mgd-datenschutz-shopware-pro",icon:"ds"},MgdBarrierefrei:{product:"mgd-barrierefrei-shopware",icon:"bf"},MgdSlider:{product:"mgd-slider-shopware",icon:"slider"},MgdSoldOut:{product:"mgd-ausverkauft-shopware",icon:"soldout"},MgdEuLabel:{product:"mgd-eu-label-shopware",icon:"eu"},MGDAIImageLabels:{product:"mgd-ai-kennzeichnung-shopware",icon:"ki"},MichaThemeV5NotificationCenter:{product:"",icon:"glocke"}},Le={theme:'<path d="M4 4h16v16H4z"/><path d="M4 9h16M9 9v11"/>',info:'<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>',ds:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',bf:'<circle cx="12" cy="4.5" r="1.8"/><path d="M5 8l7 1.5L19 8M12 9.5V15l-3 6M12 15l3 6"/>',slider:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',soldout:'<path d="M3 12l9-9h8v8l-9 9z"/><circle cx="15.5" cy="8.5" r="1.3"/><path d="M8 13l3 3"/>',eu:'<circle cx="12" cy="12" r="8.5"/><path d="M9 9.5h4M9 12h3.5M9 14.5h4M9 9.5v5"/>',ki:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 16l5-5 4 4 3-3 6 6"/><path d="M15 8.5h3"/>',glocke:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',mgd:'<path d="M6 18V7l6 7 6-7v11"/>'};function q(e,t){return Object.prototype.hasOwnProperty.call(le,e)?le[e]:/michael gahn/i.test(String(t||""))?{product:"",icon:"mgd"}:null}var de=[["iVBOR","image/png"],["/9j/","image/jpeg"],["R0lG","image/gif"],["UklG","image/webp"],["PHN2","image/svg+xml"],["PD94","image/svg+xml"],["PCEt","image/svg+xml"]];function Ae(e,t){var i=String(e||"").replace(/\s+/g,"");if(i&&/^[A-Za-z0-9+\/]+={0,2}$/.test(i)){for(var o=0;o<de.length;o++)if(i.indexOf(de[o][0])===0)return"data:"+de[o][1]+";base64,"+i}return ce(t)}function ce(e){var t=Le[e]||Le.mgd,i='<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24"><rect width="24" height="24" rx="5.5" fill="#1f1f1f"/><g transform="translate(4.2 4.2) scale(.65)" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+t+"</g></svg>";return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(i)}function Ie(e,t,i,o){var l=String(o||"").trim().toLowerCase(),m=0;return!e||!e.querySelectorAll?0:(Array.prototype.forEach.call(e.querySelectorAll(t),function(p){var v=!l||(p.textContent||"").toLowerCase().indexOf(l)>=0;p.style.display=v?"":"none",p.classList&&p.classList.toggle("mgd-tools-hit",!!l&&v),v&&m++}),Array.prototype.forEach.call(e.querySelectorAll(i),function(p){var v=p.querySelectorAll(t),w=!v.length||Array.prototype.some.call(v,function(S){return S.style.display!=="none"});p.style.display=w?"":"none"}),m)}var Ct=".mgd-tools-search{position:relative;max-width:460px;margin:0 0 16px}.mgd-tools-search svg{position:absolute;left:12px;top:50%;transform:translateY(-50%);width:18px;height:18px;fill:none;stroke:#6b6b6b;stroke-width:1.8;stroke-linecap:round}.mgd-tools-search input{box-sizing:border-box;width:100%;min-height:42px;padding:0 96px 0 38px;border:1px solid #d1d1d1;border-radius:8px;background:#fff;color:#1f1f1f;font:inherit}.mgd-tools-search input:focus{outline:2px solid #1f1f1f;outline-offset:2px;border-color:#1f1f1f}.mgd-tools-search span{position:absolute;right:12px;top:50%;transform:translateY(-50%);font-size:12px;color:#6b6b6b}.mgd-tools-hit{background:#fde8e8;border-radius:6px}.mgd-tools-empty{padding:24px;text-align:center;color:#6b6b6b}.mgd-tools-list{margin:0;padding:0;list-style:none}.mgd-tools-list li{display:flex;align-items:center;gap:14px;padding:14px 4px;border-top:1px solid var(--mgd-ui-border,#e3e3e3)}.mgd-tools-list li:first-child{border-top:0}.mgd-tools-list img{width:40px;height:40px;border-radius:10px;flex:none}.mgd-tools-list .mgd-tools-name{font-weight:600;color:var(--mgd-ui-heading,#1f1f1f)}.mgd-tools-list .mgd-tools-meta{font-size:12px;color:var(--mgd-ui-text-muted,#6b6b6b)}.mgd-tools-list .mgd-tools-act{margin-left:auto;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}";function Pe(e){if(!(!e||e.getElementById("mgd-tools-style"))){var t=e.createElement("style");t.id="mgd-tools-style",t.textContent=Ct,e.head.appendChild(t)}}function Oe(e,t,i,o,l,m){var p=e.$el&&e.$el.ownerDocument;if(!(!p||e.$el.querySelector&&e.$el.querySelector(".mgd-tools-search"))){var v=e.$el.querySelector(t);if(!(!v||!v.parentNode)){Pe(p);var w=p.createElement("div");w.className="mgd-tools-search",w.setAttribute("role","search");var S="http://www.w3.org/2000/svg",z=p.createElementNS(S,"svg");z.setAttribute("viewBox","0 0 24 24"),z.setAttribute("aria-hidden","true");var A=p.createElementNS(S,"circle");A.setAttribute("cx","11"),A.setAttribute("cy","11"),A.setAttribute("r","7");var k=p.createElementNS(S,"path");k.setAttribute("d","M20 20l-4-4"),z.appendChild(A),z.appendChild(k);var T=p.createElement("input");T.type="search",T.setAttribute("autocomplete","off");var D=p.createElement("span");D.setAttribute("aria-live","polite"),w.appendChild(z),w.appendChild(T),w.appendChild(D),T.setAttribute("placeholder",m),T.setAttribute("aria-label",m),v.parentNode.insertBefore(w,v);var _=function(){var x=e.$el.querySelector(i)||e.$el,d=Ie(x,o,l,T.value);D.textContent=T.value.trim()?d===1?"1 Treffer":d+" Treffer":""};if(T.addEventListener("input",_),typeof MutationObserver<"u"){var V=null,K=new MutationObserver(function(){T.value.trim()&&(clearTimeout(V),V=setTimeout(_,120))});K.observe(e.$el,{childList:!0,subtree:!0}),e.mgdToolsObserver=K}}}}function De(e,t,i){var o=0,l=function(){e.$el&&e.$el.querySelector&&e.$el.querySelector(t)?i():o++<40&&setTimeout(l,250)};l()}var Tt={template:['<sw-page class="mgd-kit-sw mgd-tools-page">',"  <template #smart-bar-header><h2>MGD Tools</h2></template>",'  <template #content><sw-card-view><div class="mgd-ui mgd-kit-sw-ui">','    <sw-card title="Deine MGD-Plugins">','      <p v-if="loading">L\xE4dt \u2026</p>','      <p v-else-if="!plugins.length">Keine MGD-Plugins gefunden.</p>','      <ul v-else class="mgd-tools-list">','        <li v-for="p in plugins" :key="p.id">','          <img :src="p.img" alt="" width="40" height="40">','          <div><div class="mgd-tools-name">{{ p.label }}</div><div class="mgd-tools-meta">Version {{ p.version }}, {{ p.active ? "Aktiv" : (p.installed ? "Inaktiv" : "Nicht installiert") }}</div></div>','          <div class="mgd-tools-act">','            <router-link v-if="p.page" class="mgd-ui-btn" :to="{ name: p.page }">Einstellungen</router-link>',`            <router-link v-if="p.installed" class="mgd-ui-btn" :to="{ name: 'sw.extension.config', params: { namespace: p.name } }">Konfigurieren</router-link>`,"          </div>","        </li>","      </ul>","    </sw-card>","  </div></sw-card-view></template>","</sw-page>"].join(""),inject:["repositoryFactory"],data:function(){return{loading:!0,plugins:[]}},created:function(){var e=this;Ce(typeof document<"u"?document:null),Pe(typeof document<"u"?document:null);var t=Shopware.Data.Criteria,i=new t(1,100);i.addFilter(t.contains("author","Michael Gahn")),i.addSorting(t.sort("label","ASC")),e.repositoryFactory.create("plugin").search(i,Shopware.Context.api).then(function(o){var l=e.$router;e.plugins=(o||[]).map(function(m){var p=q(m.name,m.author)||{product:"",icon:"mgd"},v=p.page||(p.product?"mgd.kit."+p.product.replace(/-/g,".")+".index":"");return v&&l&&l.hasRoute&&!l.hasRoute(v)&&(v=""),{id:m.id,name:m.name,label:m.label||m.name,version:m.version,active:!!m.active,installed:!!m.installedAt,page:v,img:Ae(m.icon,p.icon)}})}).catch(function(){e.plugins=[]}).finally(function(){e.loading=!1})}};function Et(e){var t=e||{};if(!(t.__mgdToolsKit||!Shopware.Module||!Shopware.Component)){t.__mgdToolsKit=St;try{Shopware.Component.register("mgd-tools-page",Tt),Shopware.Module.register(Me,{type:"plugin",name:Me,title:"MGD Tools",description:"Alle Plugins von Michael Gahn DESIGN",color:"#1f1f1f",icon:"regular-plug",routes:{index:{component:"mgd-tools-page",path:"index",meta:{privilege:"system_config:read"}}},navigation:[{id:W,parent:"sw-extension",label:"MGD Tools",privilege:"system_config:read",position:50},{id:W+"-overview",parent:W,label:"\xDCbersicht",path:"mgd.tools.index",privilege:"system_config:read",position:1}]})}catch{}if(Shopware.Component.override){var i={computed:{image:function(){var o=this.extension||{};if(!o.icon&&!o.iconRaw){var l=q(o.name,o.producerName);if(l)return ce(l.icon)}return this.$super("image")}}};try{Shopware.Component.override("sw-extension-card-base",i),Shopware.Component.override("sw-extension-config",{computed:i.computed,mounted:function(){var o=this;q(o.namespace,o.extension&&o.extension.producerName)&&De(o,".sw-system-config",function(){Oe(o,".sw-system-config",".sw-system-config",'[class*="sw-system-config--field-"]','[class*="sw-system-config__card--"]',"Einstellung suchen")})},beforeUnmount:function(){this.mgdToolsObserver&&this.mgdToolsObserver.disconnect()}}),Shopware.Component.override("sw-theme-manager-detail",{watch:{theme:function(o){var l=this,m=o?String(o.technicalName||"")+" "+String(o.name||"")+" "+String(o.author||""):"";/MichaThemeV5|Michael Gahn/i.test(m)&&De(l,".sw-theme-manager-detail__tabs",function(){Oe(l,".sw-theme-manager-detail__tabs",".sw-theme-manager-detail__content",".sw-theme-manager-detail__content-section-field",".sw-card, .mt-card","Theme-Einstellung suchen")})}},beforeUnmount:function(){this.mgdToolsObserver&&this.mgdToolsObserver.disconnect()}})}catch{}}}}var zt={PRODUCT:r,TOOLS:le,toolsIcon:ce,toolsImgSrc:Ae,toolsFilter:Ie,toolsInfo:q,colorBind:ze,MODULE:g,TEXTS:ae,CATALOG_CSS:P,isLink:we,detailsUrl:ye,isTheme:G,priceLabel:Se,mediaName:re,isDataUri:se,normalize:oe,component:Te};if(typeof ie<"u"&&ie.exports&&(ie.exports=zt),!(typeof Shopware>"u")){Shopware.Component.register(g+"-page",Te),yt(),Et(a);var Be=!0;Shopware.Module.register(g,{type:"plugin",name:g,title:"MGD AI Kennzeichnung",description:"Updates, weitere Plugins und Einstellungen",color:"#2b2b2b",icon:"regular-cog",routes:{index:{component:g+"-page",path:"index",meta:{parentPath:"sw.settings.index.plugins",privilege:"system_config:read"}}},navigation:Be?[{id:g+"-nav",parent:W,label:"MGD AI Kennzeichnung",path:g.replace(/-/g,".")+".index",privilege:"system_config:read",position:20}]:[],settingsItem:Be?[{name:g,to:g.replace(/-/g,".")+".index",label:"MGD AI Kennzeichnung",group:"plugins",icon:"regular-cog",privilege:"system_config:read"}]:[]})}})(typeof window<"u"?window:ht)});var We=`<sw-media-collapse v-if="images.length || busy" :title="$t('mgd-ai-image-labels.bulk.title')" :expand-on-loading="true">
    <template #content>
        <div class="mgd-ai-media-bulk">
            <p>{{ $t('mgd-ai-image-labels.bulk.selection', { count: images.length }) }}</p>
            <p>{{ $t('mgd-ai-image-labels.bulk.help') }}</p>
            <fieldset :disabled="busy || !allowed">
                <legend class="mgd-ai-media-bulk__legend">{{ $t('mgd-ai-image-labels.bulk.title') }}</legend>
                <label v-for="field in fields" :key="field">
                    <span>{{ $t('mgd-ai-image-labels.bulk.' + field) }}</span>
                    <select v-model="values[field]">
                        <option value="">{{ $t('mgd-ai-image-labels.bulk.unchanged') }}</option>
                        <option v-for="value in options[field]" :key="value" :value="value">{{ label(field, value) }}</option>
                    </select>
                </label>
                <button type="button" :disabled="busy || !allowed || !changed || !images.length" @click="apply">
                    {{ $t('mgd-ai-image-labels.bulk.apply', { count: images.length }) }}
                </button>
            </fieldset>
            <p v-if="!allowed">{{ $t('mgd-ai-image-labels.bulk.permission') }}</p>
            <p role="status" aria-live="polite">{{ progress || outcome }}</p>
        </div>
    </template>
</sw-media-collapse>
`;var J={status:["none","generated","partially-generated","modified","deepfake"],position:["top-left","top-right","bottom-left","bottom-right"],theme:["auto","light","dark"]};function Z(a){return[...new Map(a.filter(r=>r.getEntityName?.()==="media"&&r.mediaType?.name==="IMAGE").map(r=>[r.id,r])).values()]}function fe(a){let r={};for(let[g,f]of Object.entries(J)){let h=a[g];if(!(h===""||h===void 0)){if(!f.includes(h))throw new Error("Invalid label value");r[`mgd_ai_${g}`]=h}}return r}async function qe({items:a,values:r,repository:g,context:f,canEdit:h,onProgress:ne=()=>{}}){if(!h())throw new Error("Missing media permission");let F=fe(r);if(!Object.keys(F).length)throw new Error("Empty label change");let j=Z(a),H={...f},I={saved:[],failed:[]};for(let P of j){try{if(!h())throw new Error("Missing media permission");let O=await g.get(P.id,H);if(!Z([O]).length)throw new Error("Image no longer available");O.customFields={...O.customFields??{},...F},await g.save(O,H),I.saved.push(P.id)}catch{I.failed.push(P.id)}ne(I.saved.length+I.failed.length,j.length)}return I}Shopware.Component.register("mgd-ai-media-bulk",{template:We,inject:["repositoryFactory","acl"],props:{items:{type:Array,required:!0}},data(){return{values:{status:"",position:"",theme:""},busy:!1,progress:"",outcome:""}},computed:{images(){return Z(this.items)},allowed(){return this.acl.can("media.editor")},changed(){return Object.keys(fe(this.values)).length>0},fields(){return Object.keys(J)},options(){return J},selectionKey(){return this.images.map(a=>a.id).sort().join(",")}},watch:{selectionKey(){this.busy||(this.outcome="",this.values={status:"",position:"",theme:""})}},methods:{label(a,r){let g=r.replace(/-([a-z])/g,(f,h)=>h.toUpperCase());return this.$t(`mgd-ai-image-labels.preview.${a}.${g}`)},async apply(){if(!(this.busy||!this.allowed||!this.changed||!this.images.length)){this.busy=!0,this.outcome="",this.progress="";try{let a=await qe({items:this.items,values:this.values,repository:this.repositoryFactory.create("media"),context:Shopware.Context.api,canEdit:()=>this.acl.can("media.editor"),onProgress:(r,g)=>{this.progress=`${r} / ${g}`}});this.outcome=this.$t("mgd-ai-image-labels.bulk.result",{saved:a.saved.length,failed:a.failed.length}),this.values={status:"",position:"",theme:""}}catch{this.outcome=this.$t("mgd-ai-image-labels.bulk.error")}finally{this.busy=!1,this.progress=""}}}}});var Ve=`{% block sw_media_quickinfo_multiple_file_names %}
    <mgd-ai-media-bulk v-if="editable" :items="items" />
    {% parent %}
{% endblock %}
`;Shopware.Component.override("sw-media-quickinfo-multiple",{template:Ve});var Ze={"mgd-ai-image-labels":{preview:{title:"Vorschau der KI-Bildkennzeichnung",helpText:"Die Vorschau wird nur lokal aktualisiert. Speichern Sie \xC4nderungen mit der vorhandenen Shopware-Speicheraktion der Custom Fields.",imageAlt:"Lokale Vorschau des ausgew\xE4hlten Bildmediums",missingImage:"F\xFCr dieses Bild ist noch keine lokale Vorschau verf\xFCgbar.",announcement:"Vorschau: Status {status}, Position {position}, Darstellung {theme}.",status:{none:"KEINE SICHTBARE KENNZEICHNUNG",generated:"KI-GENERIERT",partiallyGenerated:"TEILWEISE KI-GENERIERT",modified:"MIT KI BEARBEITET",deepfake:"KI-DEEPFAKE"},position:{topLeft:"oben links",topRight:"oben rechts",bottomLeft:"unten links",bottomRight:"unten rechts"},theme:{auto:"automatisch",light:"hell",dark:"dunkel"}},philosophy:{label:"Unsere Haltung zu KI-Bildern",preview:"Transparente Informationen zur Erstellung und Bearbeitung von Bildern.",contentLabel:"Inhalt",defaultContent:"<h2>Unser Umgang mit KI-Bildern</h2><p>Wir kennzeichnen Bilder transparent, wenn sie vollst\xE4ndig oder teilweise mit k\xFCnstlicher Intelligenz erstellt oder bearbeitet wurden.</p><p>So k\xF6nnen Sie Inhalte bewusst einordnen. Die Kennzeichnung ver\xE4ndert weder Produktinformationen noch Ihre Privatsph\xE4re.</p>"},settings:{title:"MGD KI-Bildkennzeichnung",description:"Erstellen Sie einmalig ein unverkn\xFCpftes Erlebniswelten-Layout mit Ihrer zweisprachigen AI-Philosophie.",cardTitle:"AI-Philosophie als Erlebniswelt",noPublishNotice:"Die Aktion ver\xF6ffentlicht oder verkn\xFCpft nichts. Pr\xFCfen, bearbeiten und ver\xF6ffentlichen Sie das Layout anschlie\xDFend bewusst in den Erlebniswelten.",action:"Erlebniswelt vorbereiten",missingPermission:"F\xFCr diese Aktion fehlen Rechte f\xFCr Systemkonfiguration, CMS-Seiten, Sektionen, Bl\xF6cke oder Elemente.",successCreated:"Die Erlebniswelt wurde sicher vorbereitet.",successExisting:"Die bereits vorhandene plugin-eigene Erlebniswelt wurde gefunden.",error:"Die Erlebniswelt konnte nicht vorbereitet werden. Bitte pr\xFCfen Sie Berechtigung und Systemprotokoll.",openEditor:"In Erlebniswelten \xF6ffnen"},cms:{background:{label:"Gekennzeichnetes Hintergrundbild",preview:"Lokales Hintergrundbild mit KI-Kennzeichnung",contentPlaceholder:"Inhalte des Erlebniswelten-Blocks",fields:{media:"Bildmedium",minHeight:"Mindesth\xF6he",horizontalPosition:"Horizontale Bildposition",verticalPosition:"Vertikale Bildposition",decorative:"Bild ist rein dekorativ",fallbackColor:"Sichere Hintergrundfarbe",altText:"Alternativtext",altTextHelp:"Beschreiben Sie knapp den Inhalt oder Zweck des Bildes. Lassen Sie das Feld nur bei ausdr\xFCcklich dekorativen Bildern leer."},validation:{imageOnly:"Bitte w\xE4hlen Sie ausschlie\xDFlich ein Bildmedium. Dokumente, Videos und andere Dateien sind nicht zul\xE4ssig.",missingAltText:"F\xFCr ein nicht dekoratives Bild fehlt ein Alternativtext. Ohne Beschreibung k\xF6nnen blinde Nutzer den Bildinhalt nicht erfassen."},options:{minHeight:{"240":"Kompakt (240 px)","320":"Standard (320 px)","480":"Gro\xDF (480 px)","640":"Sehr gro\xDF (640 px)"},horizontalPosition:{left:"Links",center:"Mitte",right:"Rechts"},verticalPosition:{top:"Oben",center:"Mitte",bottom:"Unten"},fallbackColor:{"neutral-light":"Neutral hell","neutral-dark":"Neutral dunkel",brand:"Blau"}}}},bulk:{title:"KI-Kennzeichnung",selection:"{count} Bilder ausgew\xE4hlt",help:"Nur ausgew\xE4hlte Bilder werden ge\xE4ndert. Ordner und andere Dateien bleiben unver\xE4ndert. Die \xC4nderungen gelten f\xFCr die oben gew\xE4hlte Sprache.",status:"Kennzeichnung",position:"Position",theme:"Darstellung",unchanged:"Unver\xE4ndert lassen",apply:"Auf {count} Bilder anwenden",permission:"Zum \xC4ndern ist das Recht \u201EMedien bearbeiten\u201C erforderlich.",result:"{saved} Bilder gespeichert, {failed} fehlgeschlagen. Bei Fehlern die betroffenen Bilder pr\xFCfen und erneut ausw\xE4hlen.",error:"Die \xC4nderungen konnten nicht gespeichert werden. Bitte Berechtigungen und Verbindung pr\xFCfen."}}};var Je={"mgd-ai-image-labels":{preview:{title:"AI image label preview",helpText:"The preview updates locally only. Save changes with the existing Shopware custom-field save action.",imageAlt:"Local preview of the selected image medium",missingImage:"No local preview is available for this image yet.",announcement:"Preview: status {status}, position {position}, appearance {theme}.",status:{none:"NO VISIBLE LABEL",generated:"AI GENERATED",partiallyGenerated:"AI PARTIALLY GENERATED",modified:"AI MODIFIED",deepfake:"AI DEEPFAKE"},position:{topLeft:"top left",topRight:"top right",bottomLeft:"bottom left",bottomRight:"bottom right"},theme:{auto:"automatic",light:"light",dark:"dark"}},philosophy:{label:"Our approach to AI imagery",preview:"Transparent information about how images are created and edited.",contentLabel:"Content",defaultContent:"<h2>Our approach to AI imagery</h2><p>We label images transparently when they were created or edited wholly or partly with artificial intelligence.</p><p>This helps you assess content consciously. The label changes neither product information nor your privacy.</p>"},settings:{title:"MGD AI Image Labels",description:"Create an unassigned Shopping Experiences layout containing your bilingual AI philosophy once.",cardTitle:"AI philosophy Shopping Experience",noPublishNotice:"This action publishes or assigns nothing. Review, edit and publish the layout consciously in Shopping Experiences afterwards.",action:"Prepare Shopping Experience",missingPermission:"This action requires permissions for system configuration, CMS pages, sections, blocks and elements.",successCreated:"The Shopping Experience was prepared safely.",successExisting:"The existing plugin-owned Shopping Experience was found.",error:"The Shopping Experience could not be prepared. Please check your permission and the system log.",openEditor:"Open in Shopping Experiences"},cms:{background:{label:"Labeled background image",preview:"Local background image with AI label",contentPlaceholder:"Shopping Experiences block content",fields:{media:"Image medium",minHeight:"Minimum height",horizontalPosition:"Horizontal image position",verticalPosition:"Vertical image position",decorative:"Image is purely decorative",fallbackColor:"Safe background colour",altText:"Alternative text",altTextHelp:"Briefly describe the image content or purpose. Leave this field empty only for explicitly decorative images."},validation:{imageOnly:"Please select an image medium only. Documents, videos and other files are not permitted.",missingAltText:"A non-decorative image is missing alternative text. Without a description, blind users cannot understand the image content."},options:{minHeight:{"240":"Compact (240 px)","320":"Standard (320 px)","480":"Large (480 px)","640":"Extra large (640 px)"},horizontalPosition:{left:"Left",center:"Centre",right:"Right"},verticalPosition:{top:"Top",center:"Centre",bottom:"Bottom"},fallbackColor:{"neutral-light":"Neutral light","neutral-dark":"Neutral dark",brand:"Blue"}}}},bulk:{title:"AI labels",selection:"{count} images selected",help:"Only selected images are changed. Folders and other files remain unchanged. Changes apply to the language selected above.",status:"Label",position:"Position",theme:"Appearance",unchanged:"Leave unchanged",apply:"Apply to {count} images",permission:"The media editing permission is required.",result:"{saved} images saved, {failed} failed. If errors occur, check the affected images and select them again.",error:"Changes could not be saved. Please check permissions and connection."}}};var Ye=`{% block mgd_ai_media_preview %}
<section
    class="mgd-ai-media-preview"
    :aria-label="$t('mgd-ai-image-labels.preview.title')"
>
    <h3 class="mgd-ai-media-preview__title">
        {{ $t('mgd-ai-image-labels.preview.title') }}
    </h3>

    <p class="mgd-ai-media-preview__help">
        {{ $t('mgd-ai-image-labels.preview.helpText') }}
    </p>

    <div
        v-if="item.url"
        class="mgd-ai-media-preview__canvas"
    >
        <img
            class="mgd-ai-media-preview__image"
            :src="item.url"
            :alt="$t('mgd-ai-image-labels.preview.imageAlt')"
        >

        <span
            v-if="previewState.visible"
            class="mgd-ai-media-preview__badge"
            :class="[
                previewPresentation.positionClass,
                previewPresentation.themeClass,
            ]"
            role="note"
        >
            {{ $t(previewPresentation.labelSnippet) }}
        </span>
    </div>

    <p
        v-else
        class="mgd-ai-media-preview__missing-image"
    >
        {{ $t('mgd-ai-image-labels.preview.missingImage') }}
    </p>

    <p
        class="mgd-ai-media-preview__status"
        aria-live="polite"
        aria-atomic="true"
    >
        {{ $t('mgd-ai-image-labels.preview.announcement', {
            status: $t(previewPresentation.labelSnippet),
            position: $t(previewPresentation.positionSnippet),
            theme: $t(previewPresentation.themeSnippet),
        }) }}
    </p>
</section>
{% endblock %}
`;var qt=Object.freeze(["none","generated","partially-generated","modified","deepfake"]),Vt=Object.freeze(["top-left","top-right","bottom-left","bottom-right"]),Zt=Object.freeze(["auto","light","dark"]),Jt=Object.freeze({"top-left":"is--top-left","top-right":"is--top-right","bottom-left":"is--bottom-left","bottom-right":"is--bottom-right"}),Yt=Object.freeze({auto:"is--auto",light:"is--light",dark:"is--dark"}),Xt=Object.freeze({none:"mgd-ai-image-labels.preview.status.none",generated:"mgd-ai-image-labels.preview.status.generated","partially-generated":"mgd-ai-image-labels.preview.status.partiallyGenerated",modified:"mgd-ai-image-labels.preview.status.modified",deepfake:"mgd-ai-image-labels.preview.status.deepfake"}),Qt=Object.freeze({"top-left":"mgd-ai-image-labels.preview.position.topLeft","top-right":"mgd-ai-image-labels.preview.position.topRight","bottom-left":"mgd-ai-image-labels.preview.position.bottomLeft","bottom-right":"mgd-ai-image-labels.preview.position.bottomRight"}),ei=Object.freeze({auto:"mgd-ai-image-labels.preview.theme.auto",light:"mgd-ai-image-labels.preview.theme.light",dark:"mgd-ai-image-labels.preview.theme.dark"});function he(a={}){let r=typeof a=="object"&&a!==null?a:{},g=qt.includes(r.status)?r.status:"none",f=Vt.includes(r.position)?r.position:"bottom-right",h=Zt.includes(r.theme)?r.theme:"auto";return{status:g,position:f,theme:h,visible:g!=="none"}}function Xe(a={}){let r=he(a);return{positionClass:Jt[r.position],themeClass:Yt[r.theme],labelSnippet:Xt[r.status],positionSnippet:Qt[r.position],themeSnippet:ei[r.theme]}}Shopware.Component.register("mgd-ai-media-preview",{template:Ye,props:{item:{type:Object,required:!0}},computed:{previewInput(){let a=this.item.customFields??{};return{status:a.mgd_ai_status,position:a.mgd_ai_position,theme:a.mgd_ai_theme}},previewState(){return he(this.previewInput)},previewPresentation(){return Xe(this.previewState)}}});var Qe=`{% block sw_media_quickinfo_custom_field_sets %}
    {% parent %}

    <mgd-ai-media-preview
        v-if="item.mediaType && item.mediaType.name === 'IMAGE'"
        :item="item"
    />
{% endblock %}
`;Shopware.Component.override("sw-media-quickinfo",{template:Qe});var et=`<div class="mgd-ai-background-image" :class="presentationClasses">
    <img v-if="mediaSource" class="mgd-ai-background-image__media" :src="mediaSource" alt="">
    <div class="mgd-ai-background-image__content">
        {{ $tc('mgd-ai-image-labels.cms.background.contentPlaceholder') }}
    </div>
</div>
`;var L=Object.freeze({minHeight:Object.freeze(["240px","320px","480px","640px"]),horizontalPosition:Object.freeze(["left","center","right"]),verticalPosition:Object.freeze(["top","center","bottom"]),fallbackColor:Object.freeze(["neutral-light","neutral-dark","brand"])}),Y=Object.freeze({minHeight:"320px",horizontalPosition:"center",verticalPosition:"center",fallbackColor:"neutral-light",decorative:!1,altText:""});function be(a){return a===!0}function Q(a){return typeof a!="string"?"":[...a.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/giu,"").replace(/<[^>]*>/gu,"").replace(/[\u0000-\u001F\u007F]+/gu," ").trim()].slice(0,512).join("")}function tt(a,r){let g=typeof r?.translated=="object"&&r.translated!==null?r.translated:{};for(let f of[a,g.alt,g.title]){let h=Q(f);if(h!=="")return h}return""}function ve(a){if(typeof a!="object"||a===null||typeof a.mimeType!="string"||!a.mimeType.startsWith("image/"))return!1;let r=a.mediaType;return typeof r=="object"&&r!==null&&typeof r.name=="string"&&r.name==="IMAGE"}function X(a,r,g){return typeof a=="string"&&r.includes(a)?a:g}function R(a={}){let r=typeof a=="object"&&a!==null?a:{};return{minHeight:X(r.minHeight,L.minHeight,Y.minHeight),horizontalPosition:X(r.horizontalPosition,L.horizontalPosition,Y.horizontalPosition),verticalPosition:X(r.verticalPosition,L.verticalPosition,Y.verticalPosition),fallbackColor:X(r.fallbackColor,L.fallbackColor,Y.fallbackColor),decorative:be(r.decorative),altText:Q(r.altText)}}var{Mixin:ni}=Shopware,it={template:et,mixins:[ni.getByName("cms-element")],computed:{presentation(){return R({minHeight:this.element?.config?.minHeight?.value,horizontalPosition:this.element?.config?.horizontalPosition?.value,verticalPosition:this.element?.config?.verticalPosition?.value,fallbackColor:this.element?.config?.fallbackColor?.value,decorative:this.element?.config?.decorative?.value,altText:this.element?.config?.altText?.value})},presentationClasses(){return[`mgd-ai-background-image--height-${this.presentation.minHeight.replace("px","")}`,`mgd-ai-background-image--horizontal-${this.presentation.horizontalPosition}`,`mgd-ai-background-image--vertical-${this.presentation.verticalPosition}`,`mgd-ai-background-image--fallback-${this.presentation.fallbackColor}`]},mediaSource(){return this.element?.data?.media?.url??null}},created(){this.initElementConfig("mgd-ai-background-image"),this.initElementData("mgd-ai-background-image")}};var nt=`<div class="sw-cms-el-config-mgd-ai-background-image">
    <sw-media-upload-v2
        variant="regular"
        :upload-tag="uploadTag"
        :source="previewSource"
        :allow-multi-select="false"
        file-accept="image/*"
        :caption="$tc('mgd-ai-image-labels.cms.background.fields.media')"
        @media-upload-sidebar-open="mediaModalIsOpen = true"
        @media-upload-remove-image="onImageRemove"
    />
    <sw-upload-listener :upload-tag="uploadTag" auto-upload @media-upload-finish="onImageUpload" />
    <sw-media-modal-v2
        v-if="mediaModalIsOpen"
        :allow-multi-select="false"
        file-accept="image/*"
        @media-modal-selection-change="onSelectionChanges"
        @modal-close="mediaModalIsOpen = false"
    />

    <mt-banner v-if="selectionError" variant="error">
        {{ $tc('mgd-ai-image-labels.cms.background.validation.imageOnly') }}
    </mt-banner>

    <mt-select v-model:model-value="element.config.minHeight.value" :label="$tc('mgd-ai-image-labels.cms.background.fields.minHeight')" :options="minHeightOptions" @update:model-value="emitUpdate" />
    <mt-select v-model:model-value="element.config.horizontalPosition.value" :label="$tc('mgd-ai-image-labels.cms.background.fields.horizontalPosition')" :options="horizontalOptions" @update:model-value="emitUpdate" />
    <mt-select v-model:model-value="element.config.verticalPosition.value" :label="$tc('mgd-ai-image-labels.cms.background.fields.verticalPosition')" :options="verticalOptions" @update:model-value="emitUpdate" />
    <mt-select v-model:model-value="element.config.fallbackColor.value" :label="$tc('mgd-ai-image-labels.cms.background.fields.fallbackColor')" :options="fallbackOptions" @update:model-value="emitUpdate" />
    <mt-switch :checked="element.config.decorative.value" :label="$tc('mgd-ai-image-labels.cms.background.fields.decorative')" @change="onChangeDecorative" />
    <mt-text-field
        v-model:model-value="element.config.altText.value"
        :label="$tc('mgd-ai-image-labels.cms.background.fields.altText')"
        :help-text="$tc('mgd-ai-image-labels.cms.background.fields.altTextHelp')"
        :disabled="element.config.decorative.value === true"
        @update:model-value="onChangeAltText"
    />
    <mt-banner v-if="missingAltText" variant="warning">
        {{ $tc('mgd-ai-image-labels.cms.background.validation.missingAltText') }}
    </mt-banner>
</div>
`;var{Mixin:oi}=Shopware,at={template:nt,compatConfig:Shopware.compatConfig,inject:["repositoryFactory"],emits:["element-update"],mixins:[oi.getByName("cms-element")],data(){return{mediaModalIsOpen:!1,selectionError:!1}},computed:{mediaRepository(){return this.repositoryFactory.create("media")},uploadTag(){return`mgd-ai-background-image-${this.element.id}`},previewSource(){return this.element?.data?.media??this.element?.config?.media?.value??null},minHeightOptions(){return this.options("minHeight",L.minHeight)},horizontalOptions(){return this.options("horizontalPosition",L.horizontalPosition)},verticalOptions(){return this.options("verticalPosition",L.verticalPosition)},fallbackOptions(){return this.options("fallbackColor",L.fallbackColor)},missingAltText(){return this.element?.config?.decorative?.value!==!0&&tt(this.element?.config?.altText?.value,this.element?.data?.media)===""}},created(){this.initElementConfig("mgd-ai-background-image"),this.normalizeElementConfig()},methods:{options(a,r){return r.map(g=>({value:g,label:this.$tc(`mgd-ai-image-labels.cms.background.options.${a}.${g.replace("px","")}`)}))},normalizeElementConfig(){let a=R({minHeight:this.element.config.minHeight.value,horizontalPosition:this.element.config.horizontalPosition.value,verticalPosition:this.element.config.verticalPosition.value,fallbackColor:this.element.config.fallbackColor.value,decorative:this.element.config.decorative.value,altText:this.element.config.altText.value});for(let[r,g]of Object.entries(a))this.element.config[r].value=g},emitUpdate(){this.normalizeElementConfig(),this.$emit("element-update",this.element)},async onImageUpload({targetId:a}){let r=await this.mediaRepository.get(a,Shopware.Context.api);if(!ve(r)){this.rejectMedia();return}this.setMedia(r)},onSelectionChanges(a){let r=Array.isArray(a)?a[0]:null;if(!r?.id||!ve(r)){this.rejectMedia();return}this.setMedia(r)},setMedia(a){this.element.config.media.value=a.id,this.element.config.media.source="static",this.updateElementData(a),this.selectionError=!1,this.mediaModalIsOpen=!1,this.emitUpdate()},onImageRemove(){this.element.config.media.value=null,this.updateElementData(),this.selectionError=!1,this.emitUpdate()},rejectMedia(){this.selectionError=!0},onChangeDecorative(a){this.element.config.decorative.value=be(a),this.emitUpdate()},onChangeAltText(a){this.element.config.altText.value=Q(a),this.emitUpdate()},updateElementData(a=null){let r=a===null?null:a.id;if(!this.element.data){this.isCompatEnabled("INSTANCE_SET")?this.$set(this.element,"data",{mediaId:r,media:a}):this.element.data={mediaId:r,media:a};return}this.isCompatEnabled("INSTANCE_SET")?(this.$set(this.element.data,"mediaId",r),this.$set(this.element.data,"media",a)):(this.element.data.mediaId=r,this.element.data.media=a)}}};var ot=`<div class="mgd-ai-background-image-preview" :class="previewClass">
    <span>{{ $tc('mgd-ai-image-labels.cms.background.preview') }}</span>
</div>
`;var rt={template:ot,computed:{previewClass(){return`mgd-ai-background-image--height-${R().minHeight.replace("px","")}`}}};Shopware.Component.register("sw-cms-el-mgd-ai-background-image",it);Shopware.Component.register("sw-cms-el-config-mgd-ai-background-image",at);Shopware.Component.register("sw-cms-el-preview-mgd-ai-background-image",rt);Shopware.Service("cmsService").registerCmsElement({name:"mgd-ai-background-image",label:"mgd-ai-image-labels.cms.background.label",component:"sw-cms-el-mgd-ai-background-image",configComponent:"sw-cms-el-config-mgd-ai-background-image",previewComponent:"sw-cms-el-preview-mgd-ai-background-image",defaultConfig:{media:{source:"static",value:null,required:!0},minHeight:{source:"static",value:"320px"},horizontalPosition:{source:"static",value:"center"},verticalPosition:{source:"static",value:"center"},decorative:{source:"static",value:!1},fallbackColor:{source:"static",value:"neutral-light"},altText:{source:"static",value:""}}});var st=`{% block sw_cms_element_mgd_ai_philosophy %}
<section class="mgd-ai-philosophy-admin">
    <h3>{{ $tc('mgd-ai-image-labels.philosophy.label') }}</h3>
    <p>{{ plainContent || $tc('mgd-ai-image-labels.philosophy.preview') }}</p>
</section>
{% endblock %}
`;var lt=Object.freeze({"de-DE":"<h2>Unser Umgang mit KI-Bildern</h2><p>Wir kennzeichnen Bilder transparent, wenn sie vollst\xE4ndig oder teilweise mit k\xFCnstlicher Intelligenz erstellt oder bearbeitet wurden.</p><p>So k\xF6nnen Sie Inhalte bewusst einordnen. Die Kennzeichnung ver\xE4ndert weder Produktinformationen noch Ihre Privatsph\xE4re.</p>","en-GB":"<h2>Our approach to AI imagery</h2><p>We label images transparently when they were created or edited wholly or partly with artificial intelligence.</p><p>This helps you assess content consciously. The label changes neither product information nor your privacy.</p>"});function ke(a){try{let r=a()?.api?.languageId;return typeof r=="string"&&r.trim()!==""?r.trim():null}catch{return null}}function li(a){try{let r=a?.Store,g=r?.get;if(typeof g!="function")return null;let f=r.list;if(typeof f=="function"){let h=f.call(r);if(!Array.isArray(h)||!h.includes("context"))return null}return ke(()=>g.call(r,"context"))}catch{return null}}function di(a=globalThis.Shopware){return li(a)??ke(()=>a?.State?.get?.("context"))??ke(()=>a?.Context)??null}function ci(a){return typeof a?.locale?.code=="string"&&a.locale.code.trim()!==""?a.locale.code:"en-GB"}function gi(a){let r=0;return{async load(g){let f=++r,h=null;try{h=typeof g=="string"&&g!==""?await a(g):null}catch{h=null}return f===r?ci(h):null},cancel(){++r}}}var ee={inject:["repositoryFactory"],data(){return{contentLocale:"en-GB",contentLanguageLocaleLoader:null}},computed:{contentLanguageId(){return di(Shopware)},languageRepository(){return this.repositoryFactory.create("language")}},watch:{contentLanguageId(a){this.refreshContentLocale(a)}},created(){this.contentLanguageLocaleLoader=gi(async a=>{let r=new Shopware.Data.Criteria(1,1);return r.addAssociation("locale"),this.languageRepository.get(a,Shopware.Context.api,r)}),this.refreshContentLocale(this.contentLanguageId)},beforeDestroy(){this.contentLanguageLocaleLoader?.cancel()},beforeUnmount(){this.contentLanguageLocaleLoader?.cancel()},methods:{async refreshContentLocale(a){let r=await this.contentLanguageLocaleLoader.load(a);r!==null&&(this.contentLocale=r)}}};function te(a,r){return typeof a=="string"&&a.trim()!==""?a:typeof r=="string"&&/^de(?:[-_]|$)/i.test(r.trim())?lt["de-DE"]:lt["en-GB"]}var{Mixin:ui}=Shopware,dt={template:st,mixins:[ui.getByName("cms-element"),ee],computed:{plainContent(){return te(this.element?.config?.content?.value,this.contentLocale).replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim()}},created(){this.initElementConfig("mgd-ai-philosophy")}};var ct=`{% block sw_cms_element_config_mgd_ai_philosophy %}
<sw-cms-mapping-field
    v-model:config="element.config.content"
    :label="$tc('mgd-ai-image-labels.philosophy.contentLabel')"
    value-types="string"
>
    <sw-text-editor
        :value="resolvedContent"
        :allow-inline-data-mapping="true"
        :sanitize-info-warn="true"
        sanitize-input
        enable-transparent-background
        @update:value="onInput"
    />
</sw-cms-mapping-field>
{% endblock %}
`;var{Mixin:pi}=Shopware,gt={template:ct,compatConfig:Shopware.compatConfig,emits:["element-update"],mixins:[pi.getByName("cms-element"),ee],computed:{resolvedContent(){return te(this.element?.config?.content?.value,this.contentLocale)}},created(){this.initElementConfig("mgd-ai-philosophy")},methods:{onInput(a){this.element.config.content.value=typeof a=="string"?a:"",this.$emit("element-update",this.element)}}};var ut=`{% block sw_cms_element_preview_mgd_ai_philosophy %}
<div class="sw-cms-el-preview-mgd-ai-philosophy">
    <strong>{{ $tc('mgd-ai-image-labels.philosophy.label') }}</strong>
    <p>{{ $tc('mgd-ai-image-labels.philosophy.preview') }}</p>
</div>
{% endblock %}
`;var mt={template:ut};Shopware.Component.register("sw-cms-el-mgd-ai-philosophy",dt);Shopware.Component.register("sw-cms-el-config-mgd-ai-philosophy",gt);Shopware.Component.register("sw-cms-el-preview-mgd-ai-philosophy",mt);Shopware.Service("cmsService").registerCmsElement({name:"mgd-ai-philosophy",label:"mgd-ai-image-labels.philosophy.label",component:"sw-cms-el-mgd-ai-philosophy",configComponent:"sw-cms-el-config-mgd-ai-philosophy",previewComponent:"sw-cms-el-preview-mgd-ai-philosophy",defaultConfig:{content:{source:"static",value:null}}});var pt=`{% block mgd_ai_settings_index %}
<sw-page class="mgd-ai-settings-index">
    <template #smart-bar-header>
        <h2>{{ $tc('mgd-ai-image-labels.settings.title') }}</h2>
    </template>

    <template #content>
        <sw-card-view>
            <sw-card :title="$tc('mgd-ai-image-labels.settings.cardTitle')">
                <p>{{ $tc('mgd-ai-image-labels.settings.description') }}</p>
                <sw-alert variant="info">{{ $tc('mgd-ai-image-labels.settings.noPublishNotice') }}</sw-alert>
                <sw-button-process
                    v-if="canPrepare"
                    variant="primary"
                    :is-loading="isLoading"
                    :disabled="isLoading"
                    @click="preparePage"
                >
                    {{ $tc('mgd-ai-image-labels.settings.action') }}
                </sw-button-process>
                <sw-alert v-else variant="warning">{{ $tc('mgd-ai-image-labels.settings.missingPermission') }}</sw-alert>
                <router-link v-if="cmsPageRoute" :to="cmsPageRoute">
                    {{ $tc('mgd-ai-image-labels.settings.openEditor') }}
                </router-link>
            </sw-card>
        </sw-card-view>
    </template>
</sw-page>
{% endblock %}
`;var bi="/_action/mgd-ai-image-labels/philosophy-page",xe="Authentifizierter Administrationszugriff ist nicht verf\xFCgbar.",vi="Die Philosophie-Seite konnte nicht vorbereitet werden.";async function ft(a,r){if(typeof a?.post!="function"||typeof r?.getBasicHeaders!="function")throw new TypeError(xe);let g;try{g=r.getBasicHeaders()}catch{throw new TypeError(xe)}if(g===null||typeof g!="object"||Array.isArray(g))throw new TypeError(xe);try{return await a.post(bi,{},{headers:g})}catch{throw new Error(vi)}}var{Mixin:ki}=Shopware,xi=/^[0-9a-f]{32}$/i;Shopware.Component.register("mgd-ai-settings-index",{template:pt,inject:["acl","systemConfigApiService"],mixins:[ki.getByName("notification")],data(){return{isLoading:!1,cmsPageId:null}},computed:{canPrepare(){return["system_config:update","cms_page:create","cms_section:create","cms_block:create","cms_slot:create"].every(a=>this.acl.can(a))},cmsPageRoute(){return this.cmsPageId?{name:"sw.cms.detail",params:{id:this.cmsPageId}}:null}},methods:{async preparePage(){if(!(!this.canPrepare||this.isLoading)){this.isLoading=!0,this.cmsPageId=null;try{let a=Shopware.Application.getContainer("init").httpClient,r=await ft(a,this.systemConfigApiService),g=r?.data?.cmsPageId;if(typeof r?.data?.created!="boolean"||typeof g!="string"||!xi.test(g))throw new TypeError("Unerwartete Antwortstruktur");this.cmsPageId=g,this.createNotificationSuccess({message:this.$tc(r.data.created?"mgd-ai-image-labels.settings.successCreated":"mgd-ai-image-labels.settings.successExisting")})}catch{this.createNotificationError({message:this.$tc("mgd-ai-image-labels.settings.error")})}finally{this.isLoading=!1}}}}});Shopware.Module.register("mgd-ai-settings",{type:"plugin",name:"MGD AI Image Labels",title:"mgd-ai-image-labels.settings.title",description:"mgd-ai-image-labels.settings.description",color:"#b3121f",icon:"regular-sparkles",routes:{index:{component:"mgd-ai-settings-index",path:"index",meta:{parentPath:"sw.settings.index",privilege:"system_config:update"}}},settingsItem:{group:"plugins",to:"mgd.ai.settings.index",icon:"regular-sparkles",privilege:"system_config:update"}});var zn=Ut(bt());Shopware.Locale.extend("de-DE",Ze);Shopware.Locale.extend("en-GB",Je);})();
