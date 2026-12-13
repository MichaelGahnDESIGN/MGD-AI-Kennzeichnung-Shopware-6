(()=>{var ft=Object.create;var ze=Object.defineProperty;var bt=Object.getOwnPropertyDescriptor;var vt=Object.getOwnPropertyNames;var kt=Object.getPrototypeOf,xt=Object.prototype.hasOwnProperty;var wt=(i,a)=>()=>{try{return a||i((a={exports:{}}).exports,a),a.exports}catch(c){throw a=0,c}};var _t=(i,a,c,u)=>{if(a&&typeof a=="object"||typeof a=="function")for(let p of vt(a))!xt.call(i,p)&&p!==c&&ze(i,p,{get:()=>a[p],enumerable:!(u=bt(a,p))||u.enumerable});return i};var yt=(i,a,c)=>(c=i!=null?ft(kt(i)):{},_t(a||!i||!i.__esModule?ze(c,"default",{value:i,enumerable:!0}):c,i));var et=wt((Qe,Z)=>{(function(i){"use strict";var a="mgd-ai-kennzeichnung-shopware",c="mgd-kit-"+a,u="/_action/mgd-kit/"+a,p=c+"-style",J=["https://theme.michael-gahn.de/","https://github.com/MichaelGahnDESIGN/"],$=["system.plugin_maintain","system.plugin_upload"],F=/^[a-f0-9]{32}\.webp$/,H=/^data:image\/webp;base64,[A-Za-z0-9+\/]+={0,2}$/,I=/^#[0-9a-fA-F]{6}$/,L=`/* Farben ueber MGD-Tokens (Kit 1.21) mit alter Farbe als Ersatz > hell/dunkel in .mgd-ui */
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
`,A=`/* AUTOMATISCH ERZEUGT aus design/tokens.json (php bin/build-tokens.php). Nicht von Hand \xE4ndern. */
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
.mgd-ui-mode button { appearance: none; border: 0; margin: 0; cursor: pointer; padding: 6px 14px; min-height: 44px; border-radius: var(--mgd-ui-radius-pill); background: transparent; color: #f5f5f5; font: 600 var(--mgd-ui-text-xs)/1 var(--mgd-ui-font-sans); }
.mgd-ui-mode button[aria-pressed="true"] { background: var(--mgd-ui-brand-light); color: var(--mgd-ui-brand-on-light); } /* aktiv = weiss statt gold */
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
`,ue={finishMissing:"Die neuen Dateien sind eingespielt. Bitte klicke unter Erweiterungen bei diesem Plugin auf Aktualisieren."},tt=[".mgd-kit-sw p{margin:0 0 10px;line-height:1.5}",".mgd-kit-sw .mgd-kit-note{padding:12px;border:1px solid var(--mgd-ui-warning-border,#ffd21f);border-radius:10px;background:var(--mgd-ui-warning-bg,#fff3b0);color:var(--mgd-ui-text,#2b2b2b)}",".mgd-kit-sw .mgd-kit-error{padding:12px;border:1px solid var(--mgd-ui-danger,#b91c1c);border-radius:10px;background:var(--mgd-ui-danger-bg,#fef2f2);color:var(--mgd-ui-text,#2b2b2b)}",".mgd-kit-sw .mgd-kit-ok{padding:12px;border:1px solid var(--mgd-ui-success,#15803d);border-radius:10px;background:var(--mgd-ui-success-bg,#f0fdf4);color:var(--mgd-ui-text,#2b2b2b)}",".mgd-kit-sw ol{margin:0 0 10px 20px}",".mgd-kit-sw .mgd-kit-small{font-size:13px;color:#555555}",".mgd-kit-sw label{display:block;margin:0 0 6px;font-weight:600}",".mgd-kit-sw input[type=password]{width:100%;max-width:420px;min-height:44px;padding:8px;border:1px solid #8a8a8a;border-radius:4px}",".mgd-kit-sw span.mgd-kit-catalog__hero-icon{display:block;width:94px;height:94px;overflow:hidden}",".mgd-kit-sw span.mgd-kit-catalog__hero-icon>*{display:block;width:100%;height:100%}",".mgd-kit-sw .mgd-kit-facts{display:grid;grid-template-columns:max-content 1fr;gap:8px 16px;margin:0 0 10px}.mgd-kit-sw .mgd-kit-facts dt{font-weight:600}.mgd-kit-sw .mgd-kit-facts dd{margin:0;min-width:0;word-break:break-word}",".mgd-kit-sw .mgd-kit-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:16px 24px;margin:0 0 24px}.mgd-kit-sw .mgd-kit-tiles dt{font-size:14px;font-weight:600;color:#555555;margin:0 0 4px}.mgd-kit-sw .mgd-kit-tiles dd{margin:0;font-size:22px;font-weight:650;line-height:1.3;word-break:break-word}.mgd-kit-sw .mgd-kit-tiles--small{padding-top:16px;border-top:1px solid #d4d4d4}.mgd-kit-sw .mgd-kit-tiles--small dd{font-size:16px;font-weight:400}",".mgd-kit-sw details.mgd-kit-fold>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:600}",".mgd-kit-sw .mgd-kit-keyval{display:block;margin:0 0 8px;font-family:ui-monospace,Menlo,monospace;word-break:break-all}","@media (max-width:640px){.mgd-kit-sw .mgd-kit-facts{grid-template-columns:1fr}}",".mgd-kit-sw a:focus-visible,.mgd-kit-sw input:focus-visible,.mgd-kit-sw button:focus-visible{outline:3px solid var(--mgd-ui-focus,#2b2b2b);outline-offset:2px}"].join("");(function(){var e="mgd-mode";function n(){try{var m=localStorage.getItem(e);return m==="light"||m==="dark"?m:"auto"}catch{return"auto"}}function r(m){for(var h=document.querySelectorAll(".mgd-ui"),k=0;k<h.length;k++)m==="auto"?h[k].removeAttribute("data-mgd-theme"):h[k].setAttribute("data-mgd-theme",m);for(var E=document.querySelectorAll("[data-mgd-mode]"),_=0;_<E.length;_++)E[_].setAttribute("aria-pressed",E[_].getAttribute("data-mgd-mode")===m?"true":"false")}function l(m){try{m==="auto"?localStorage.removeItem(e):localStorage.setItem(e,m)}catch{}r(m)}document.addEventListener("click",function(m){var h=m.target&&m.target.closest?m.target.closest("[data-mgd-mode]"):null;h&&(m.preventDefault(),l(h.getAttribute("data-mgd-mode")))}),window.mgdMode={apply:function(){r(n())},set:l,get:n},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){r(n())}):r(n())})();var it=['<sw-page class="mgd-kit-sw">',"  <template #smart-bar-header><h2>{{ title }}</h2></template>","  <template #content>","    <sw-card-view>",'      <p v-if="isLoading" role="status">Wird geladen \u2026</p>','      <p v-else-if="loadError" class="mgd-kit-error" role="alert">Die Seite konnte gerade nicht geladen werden. Bitte lade sie neu.</p>',"      <template v-else>",'        <div class="mgd-ui mgd-kit-sw-ui">','          <header class="mgd-tools-head mgd-ui-head"><svg class="mgd-tools-mark mgd-ui-mark" width="44" height="44" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="7" fill="#ce1517"/><path d="M7 23V9h3l6 7.5L22 9h3v14h-3v-9l-6 7.4L10 14v9z" fill="#ffffff"/></svg>','            <div class="mgd-ui-head__text"><h1>{{ title }}</h1><p>Updates, Konto und Einstellungen<template v-if="updates.installed">. Version {{ updates.installed }}</template></p></div>','            <div class="mgd-ui-head__actions"><div class="mgd-ui-mode" role="group" aria-label="Darstellung"><button type="button" data-mgd-mode="auto" aria-pressed="true">Automatisch</button><button type="button" data-mgd-mode="light" aria-pressed="false">Hell</button><button type="button" data-mgd-mode="dark" aria-pressed="false">Dunkel</button></div>','              <button type="button" class="mgd-ui-btn mgd-ui-btn--light" :disabled="isChecking" @click="checkNow">Jetzt pr\xFCfen</button></div>',"          </header>",`          <section v-if="account" :class="['mgd-ui-card', 'mgd-ui-acc', 'mgd-ui-acc--' + accState]" aria-labelledby="mgd-kit-sw-acc">`,'            <div class="mgd-ui-acc__icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg></div>','            <div class="mgd-ui-acc__body">','              <div class="mgd-ui-acc__top"><h2 id="mgd-kit-sw-acc">{{ accountTexts.title || "Konto" }}</h2><span :class="pillClass">{{ pillText }}</span></div>',`              <template v-if="accState === 'connected'">`,'                <p class="mgd-ui-acc__lead">{{ accountTexts.connected }} <strong>{{ account.name }}</strong></p>','                <p class="mgd-ui-acc__sub">{{ accountTexts.leadConnected }}</p>',`                <div class="mgd-ui-actions"><a class="mgd-ui-btn mgd-ui-btn--primary" :href="accountLinks.open" target="_blank" rel="noopener noreferrer">{{ accountTexts.open }}</a><button type="button" class="mgd-ui-btn" :disabled="isSaving" @click="accountDo('disconnect')">{{ accountTexts.disconnect }}</button></div>`,"              </template>",`              <template v-else-if="accState === 'open'">`,'                <div v-if="accountUrl" class="mgd-ui-step" role="status">','                  <p class="mgd-ui-step__title">{{ accountTexts.step2 }}</p>','                  <p class="mgd-ui-step__hint">{{ accountTexts.step2Hint }}</p>','                  <div class="mgd-ui-actions"><a class="mgd-ui-btn mgd-ui-btn--primary" :href="accountUrl" target="_blank" rel="noopener noreferrer" @click="accountOpened">{{ accountTexts.confirm }}</a></div>',"                </div>","                <template v-else>",'                  <p class="mgd-ui-acc__lead">{{ accountTexts.openText }}</p>','                  <div class="mgd-ui-actions">',`                    <button type="button" class="mgd-ui-btn mgd-ui-btn--primary" :disabled="isSaving" @click="accountDo('connect')">{{ accountTexts.connect }}</button>`,'                    <a class="mgd-ui-btn" :href="accountLinks.register" target="_blank" rel="noopener noreferrer">{{ accountTexts.register }}</a>',"                  </div>",'                  <p class="mgd-ui-hint">{{ accountTexts.hint }}</p>',"                </template>","              </template>",`              <p v-else-if="accState === 'off'" class="mgd-ui-acc__lead">{{ accountTexts.offline }}</p>`,`              <p v-else-if="accState === 'wait'" class="mgd-ui-acc__lead">{{ accountTexts.needKey }}</p>`,'              <p v-else class="mgd-ui-acc__lead">{{ accountTexts.needReport }}</p>','              <p v-if="accountMessage" class="mgd-ui-wait" role="status">{{ accountMessage }}</p>',"            </div>","          </section>",'        <sw-card title="Info">',"          <p>Plugin: {{ status.name }}</p>",'          <p>Version: {{ updates.installed || "unbekannt" }}</p>',"        </sw-card>",'        <sw-card title="Updates">','          <p v-if="!updates.available">Die Update-Pr\xFCfung hat gerade nicht geklappt. Versuche es sp\xE4ter noch einmal.</p>','          <p v-else-if="!updates.newer">Du hast die aktuelle Version.</p>',"          <template v-else>","            <p>Version {{ updates.newest }} ist verf\xFCgbar.</p>",'            <p v-if="updates.changelog" class="mgd-kit-small">{{ updates.changelog }}</p>','            <sw-button v-if="status.canUpdate && !fallback" variant="primary" :disabled="isUpdating" :isLoading="isUpdating" @click="runUpdate">Jetzt aktualisieren</sw-button>','            <p v-if="!status.canUpdate && !fallback" class="mgd-kit-small">Den Knopf \u201EJetzt aktualisieren\u201C sehen nur Admins mit dem Recht, Erweiterungen hochzuladen und zu verwalten.</p>',"          </template>",'          <p v-if="updates.notice" class="mgd-kit-note">{{ updates.notice.text }} <a v-if="isLink(updates.notice.url)" :href="updates.notice.url" target="_blank" rel="noopener noreferrer">Zur aktuellen Version</a></p>',`          <p v-if="message" :class="messageKey === 'finishMissing' ? 'mgd-kit-note' : (messageOk ? 'mgd-kit-ok' : 'mgd-kit-error')" role="status">{{ message }}</p>`,'          <template v-if="fallback || (updates.newer && !status.canUpdate)">',"            <p>So aktualisierst du von Hand:</p>",'            <ol><li v-for="(step, i) in steps" :key="i">{{ step }}</li></ol>','            <p v-if="isLink(downloadLink)"><a :href="downloadLink" target="_blank" rel="noopener noreferrer">ZIP-Datei herunterladen</a></p>',"          </template>","        </sw-card>",'        <sw-card title="Weitere Plugins">','          <div class="mgd-kit-catalog">','            <header class="mgd-kit-catalog__hero"><div class="mgd-kit-catalog__hero-copy"><p class="mgd-kit-catalog__eyebrow"><span class="mgd-kit-catalog__brand">MGD</span> Plugin-Kollektion f\xFCr Shopware</p>',"              <h3>Mehr aus deinem<br><em>Shop machen.</em></h3><p>Durchdachte Erweiterungen von Michael Gahn DESIGN.<br>Entdecke die passenden Werkzeuge f\xFCr dein Shopware.</p></div>",'              <div class="mgd-kit-catalog__hero-art" aria-hidden="true"><span class="mgd-kit-catalog__orbit"></span>',`                <span v-for="(item, i) in heroItems" :key="item.slug" :class="'mgd-kit-catalog__hero-icon mgd-kit-catalog__hero-icon--' + i"><img v-if="mediaSrc(item.icon)" :src="mediaSrc(item.icon)" width="94" height="94" alt=""><svg v-else viewBox="0 0 128 128" width="94" height="94" aria-hidden="true" focusable="false"><rect width="128" height="128" rx="27" fill="#2b2a2d"/><g fill="none" stroke="#ff6b6e" stroke-width="5"><rect x="28" y="28" width="27" height="27" rx="5"/><rect x="28" y="73" width="27" height="27" rx="5"/><rect x="73" y="73" width="27" height="27" rx="5"/></g><path d="M86 27v28M72 41h28" stroke="#f0f0f0" stroke-width="5" stroke-linecap="round"/></svg></span>`,'                <span class="mgd-kit-catalog__art-caption">Gemacht f\xFCr dein Shopware</span></div></header>','            <div class="mgd-kit-catalog__collection-bar"><p><strong>{{ recommendations.length }} Erweiterungen</strong><span>Installation nur von Hand</span></p></div>','            <p v-if="recStale" class="mgd-kit-catalog__stale">Die Liste konnte gerade nicht aktualisiert werden. Du siehst den letzten bekannten Stand.</p>','            <section class="mgd-kit-catalog__browser" aria-label="Plugins entdecken">','              <div v-if="recommendations.length" class="mgd-kit-catalog__toolbar">',`                <div class="mgd-kit-catalog__search"><label :for="uid + '-search'"><span aria-hidden="true">\u2315</span><span class="mgd-kit-catalog__sr">Plugins durchsuchen</span></label><input :id="uid + '-search'" v-model="search" type="search" placeholder="Was m\xF6chtest du verbessern?" autocomplete="off"></div>`,'                <label class="mgd-kit-catalog__select">Preis<select v-model="price"><option value="all">Alle Preise</option><option value="free">Kostenlos</option><option value="paid">Kostenpflichtig</option></select></label>',"              </div>",'              <div class="mgd-kit-catalog__browse-heading">',`                <div v-if="recommendations.length" class="mgd-kit-catalog__categories" role="group" aria-label="Kategorie filtern"><button type="button" :aria-pressed="String(category === 'all')" @click="category = 'all'">Alle entdecken</button><button v-for="c in categories" :key="c" type="button" :aria-pressed="String(category === c)" @click="category = c">{{ c }}</button></div>`,'                <div v-if="allTags.length" class="mgd-kit-catalog__tags" role="group" aria-label="Nach Tag filtern"><span class="mgd-kit-catalog__tags-title">Tags</span><button v-for="t in allTags" :key="t" type="button" :aria-pressed="String(pickedTags.indexOf(t) >= 0)" @click="toggleTag(t)">{{ t }}</button><button v-if="pickedTags.length" type="button" class="mgd-kit-catalog__tags-reset" @click="pickedTags = []">Alle Tags zur\xFCcksetzen</button></div>','                <p class="mgd-kit-catalog__count" aria-live="polite" aria-atomic="true">{{ countLabel }}</p>',"              </div>",'              <div class="mgd-kit-catalog__grid">','                <article v-for="item in filtered" :key="item.slug" class="mgd-kit-catalog__card" :style="accentStyle(item)">','                  <div class="mgd-kit-catalog__card-art">',`                    <img v-if="mediaSrc(item.image)" class="mgd-kit-catalog__card-background" :src="mediaSrc(item.image)" width="1080" height="360" :alt="item.imageAlt || ''" :aria-hidden="item.imageAlt ? null : 'true'">`,'                    <span class="mgd-kit-catalog__category">{{ item.category }}</span>','                    <img v-if="mediaSrc(item.icon)" class="mgd-kit-catalog__card-icon" :src="mediaSrc(item.icon)" width="78" height="78" alt=""><svg v-else class="mgd-kit-catalog__card-icon" viewBox="0 0 128 128" width="78" height="78" aria-hidden="true" focusable="false"><rect width="128" height="128" rx="27" fill="#2b2a2d"/><g fill="none" stroke="#ff6b6e" stroke-width="5"><rect x="28" y="28" width="27" height="27" rx="5"/><rect x="28" y="73" width="27" height="27" rx="5"/><rect x="73" y="73" width="27" height="27" rx="5"/></g><path d="M86 27v28M72 41h28" stroke="#f0f0f0" stroke-width="5" stroke-linecap="round"/></svg>','                    <span v-if="item.version" class="mgd-kit-catalog__version">v{{ item.version }}</span>',"                  </div>",'                  <div class="mgd-kit-catalog__card-body">',`                    <div class="mgd-kit-catalog__card-heading"><h4>{{ item.name }}</h4><span class="mgd-kit-catalog__price">{{ item.tier === 'free' ? 'Kostenlos' : 'Kostenpflichtig' }}</span></div>`,'                    <p class="mgd-kit-catalog__description">{{ item.description }}</p>','                    <ul v-if="features(item).length" class="mgd-kit-catalog__features"><li v-for="(f, j) in features(item)" :key="j">{{ f }}</li></ul>',`                    <div class="mgd-kit-catalog__card-status"><span :class="'mgd-kit-catalog__status mgd-kit-catalog__status--' + stateOf(item)">{{ statusLabel(item) }}</span></div>`,'                    <div class="mgd-kit-catalog__actions">',`                      <a class="mgd-kit-catalog__details" :href="detailsUrl(item)" target="_blank" rel="noopener noreferrer" aria-haspopup="dialog" :aria-label="'Details zu ' + item.name" @click="openDetails(item, $event)">Details <span aria-hidden="true">\u2197</span></a>`,`                      <a class="mgd-kit-catalog__button" :href="detailsUrl(item)" target="_blank" rel="noopener noreferrer" :aria-label="item.name + ' ansehen (neuer Tab)'">Ansehen</a>`,"                    </div>","                  </div>","                </article>","              </div>",'              <div v-if="filtered.length === 0" class="mgd-kit-catalog__empty"><span aria-hidden="true">\u2315</span>','                <h4>{{ recommendations.length ? "Noch nicht das Richtige dabei?" : "Hier ist gerade nichts gelistet." }}</h4>','                <p>{{ recommendations.length ? "Versuche einen anderen Suchbegriff oder setze die Filter zur\xFCck." : "Bitte schau sp\xE4ter noch einmal vorbei." }}</p>','                <button v-if="recommendations.length" class="mgd-kit-catalog__button" type="button" @click="resetFilters">Filter zur\xFCcksetzen</button>',"              </div>","            </section>",'            <footer class="mgd-kit-catalog__footer"><p><strong>Michael Gahn DESIGN</strong><span>Werkzeuge mit einem klaren Zweck.</span></p>','              <p>{{ recCentral ? "Katalog von theme.michael-gahn.de" : "Ersatzkatalog aktiv, der zentrale Katalog ist gerade nicht erreichbar" }}<template v-if="recChecked"><br><span>Gepr\xFCft: {{ recChecked }}, Zwischenspeicherung bis zu 15 Minuten</span></template></p></footer>',`            <dialog ref="dialog" class="mgd-kit-catalog__dialog" :aria-labelledby="uid + '-dialog-title'" @close="onDialogClose" @click="onDialogClick">`,'              <div class="mgd-kit-catalog__dialog-header"><p>MGD Plugin-Kollektion</p><button ref="dialogClose" type="button" aria-label="Details schlie\xDFen" @click="closeDetails">\xD7</button></div>',`              <h2 :id="uid + '-dialog-title'">{{ dialogItem ? dialogItem.name : "Plugin-Details" }}</h2>`,'              <div v-if="dialogItem">',"                <p>{{ dialogItem.description }}</p>",'                <ul v-if="features(dialogItem).length"><li v-for="(f, j) in features(dialogItem)" :key="j">{{ f }}</li></ul>','                <p>{{ dialogItem.tier === "free" ? "Kostenlos erh\xE4ltlich." : "Kostenpflichtige Erweiterung. Informationen und Konditionen findest du beim Anbieter." }}</p>','                <a class="mgd-kit-catalog__button" :href="detailsUrl(dialogItem)" target="_blank" rel="noopener noreferrer">Mehr erfahren <span class="mgd-kit-catalog__sr">(neuer Tab)</span></a>',"              </div>","            </dialog>","          </div>","        </sw-card>",'        <sw-card v-if="status.install" title="Installation melden">','          <sw-switch-field :label="status.install.label" :value="status.install.enabled" :disabled="isSaving" @update:value="setInstall" @change="setInstall"></sw-switch-field>','          <p class="mgd-kit-small">{{ status.install.hint }}</p>','          <p class="mgd-kit-small" role="status">{{ status.install.status }}</p>',"        </sw-card>",'        <sw-card v-if="status.free" :title="status.free.texts.title">','          <p class="mgd-kit-small">{{ status.free.texts.intro }}</p>','          <details class="mgd-kit-fold"><summary>{{ status.free.texts.fold }}</summary>','          <dl class="mgd-kit-facts">','            <dt>{{ status.free.texts.domain }}</dt><dd>{{ status.free.row.domain || "\u2013" }}</dd>','            <dt>{{ status.free.texts.colId }}</dt><dd>{{ status.free.row.installId || "\u2013" }}</dd>',"            <dt>{{ status.free.texts.colLast }}</dt><dd>{{ freeLast }}</dd>","            <dt>{{ status.free.texts.colKey }}</dt>","            <dd>",`              <p v-if="status.free.row.state === 'off'">{{ status.free.texts.off }}</p>`,`              <p v-else-if="status.free.row.state !== 'ready'">{{ status.free.texts.wait }}</p>`,"              <template v-else>",'                <span class="mgd-kit-keyval">{{ freeShown || status.free.row.mask }}</span>','                <div class="mgd-ui-actions">','                  <button type="button" class="mgd-ui-btn" :aria-pressed="String(!!freeShown)" :disabled="isSaving" @click="freeToggle">{{ freeShown ? status.free.texts.hide : status.free.texts.show }}</button>',`                  <button type="button" class="mgd-ui-btn" :disabled="isSaving" @click="copyKey('/free-key', 'freeMessage', status.free.texts)">{{ status.free.texts.copy }}</button>`,"                </div>",'                <p v-if="freeMessage" class="mgd-kit-small" role="status" aria-live="polite">{{ freeMessage }}</p>',"              </template>","            </dd>","          </dl>","          </details>",'          <p v-if="status.free.noPro" class="mgd-kit-small">{{ status.free.noPro }}</p>',"        </sw-card>",'        <sw-card v-if="status.license" title="Dein Stand">','          <template v-if="status.license.card">','            <dl class="mgd-kit-tiles">','              <div><dt>{{ status.license.cardTexts.status }}</dt><dd><span :class="licensePill">{{ status.license.card.status }}</span></dd></div>',"              <div><dt>{{ status.license.cardTexts.package }}</dt><dd>{{ status.license.card.package }}</dd></div>","              <div><dt>{{ status.license.cardTexts.until }}</dt><dd>{{ status.license.card.until }}</dd></div>","              <div><dt>{{ status.license.cardTexts.domain }}</dt><dd>{{ status.license.card.domain }}</dd></div>","            </dl>",'            <dl class="mgd-kit-tiles mgd-kit-tiles--small">',"              <div><dt>{{ status.license.cardTexts.art }}</dt><dd>{{ status.license.card.art }}</dd></div>","              <div><dt>{{ status.license.cardTexts.lastCheck }}</dt><dd>{{ status.license.card.checked }}</dd></div>","            </dl>","          </template>",'          <p v-if="status.license.card && status.license.card.packageNote" class="mgd-ui-hint">{{ status.license.card.packageNote }}</p>','          <p v-if="status.license.card && status.license.card.next" class="mgd-ui-hint" role="status"><strong>{{ status.license.cardTexts.next }}:</strong> {{ status.license.card.next }}</p>',`          <div v-if="status.license.hasToken && status.license.cardTexts" class="mgd-ui-actions"><button type="button" class="mgd-ui-btn" :disabled="isSaving" @click="copyKey('/license-key', 'proMessage', status.license.cardTexts)">{{ status.license.cardTexts.keyCopy }}</button></div>`,'          <p v-if="proMessage" class="mgd-kit-small" role="status" aria-live="polite">{{ proMessage }}</p>','          <label :for="licenseId">Lizenzschl\xFCssel</label>','          <input :id="licenseId" v-model="licenseToken" type="password" autocomplete="off" spellcheck="false">','          <p v-if="status.license.hasToken" class="mgd-kit-small">Eingetragen ist ein Schl\xFCssel, der auf {{ status.license.hint }} endet.</p>','          <p role="status">{{ status.license.status }}</p>','          <p v-if="licenseMessage" role="status">{{ licenseMessage }}</p>',`          <sw-button variant="primary" :disabled="isSaving" @click="saveLicense('save')">Speichern</sw-button>`,`          <sw-button v-if="status.license.hasToken" :disabled="isSaving" @click="saveLicense('remove')">Entfernen</sw-button>`,'          <p class="mgd-kit-small">Zur Pr\xFCfung gehen nur der Lizenzschl\xFCssel und die Domain deines Shops an theme.michael-gahn.de.</p>',"        </sw-card>","        </div>","      </template>","    </sw-card-view>","  </template>","</sw-page>"].join(`
`);function pe(e){return typeof e=="string"&&e.length<500&&!/[\s"'<>\\]/.test(e)&&J.some(function(n){return e.indexOf(n)===0})}function X(e){return String(e||"").toLocaleLowerCase("de").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss")}function he(e){var n=new Date(e*1e3),r=function(l){return(l<10?"0":"")+l};return r(n.getUTCDate())+"."+r(n.getUTCMonth()+1)+"."+n.getUTCFullYear()+", "+r(n.getUTCHours())+":"+r(n.getUTCMinutes())}function fe(e){var n=e&&typeof e.slug=="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.slug)?e.slug:"";return"https://theme.michael-gahn.de/plugins/"+n}function Y(e){return typeof e=="string"&&F.test(e)?e:""}function Q(e){return typeof e=="string"&&e.length<1e6&&H.test(e)}function nt(e){if(!(!e||e.getElementById(p))){var n=e.createElement("style");n.id=p,n.textContent=(A.indexOf("{{")===0?"":A)+tt+(L.indexOf("{{")===0?"":L)+".mgd-kit-sw-ui{margin:0 0 24px;padding:16px;border-radius:18px;background:var(--mgd-ui-surface);color:var(--mgd-ui-text)}.mgd-kit-sw-ui .mgd-ui-head{margin-top:0}.mgd-kit-sw-ui .sw-card{background:var(--mgd-ui-bg);border-color:var(--mgd-ui-border);color:var(--mgd-ui-text);box-shadow:var(--mgd-ui-shadow-sm)}.mgd-kit-sw-ui .sw-card__title,.mgd-kit-sw-ui .sw-card h3,.mgd-kit-sw-ui .sw-card h4{color:var(--mgd-ui-heading)}.mgd-kit-sw-ui .sw-card p,.mgd-kit-sw-ui .sw-card li,.mgd-kit-sw-ui .sw-card label,.mgd-kit-sw-ui .sw-field__label label{color:var(--mgd-ui-text)}.mgd-kit-sw-ui .sw-card .mgd-kit-small{color:var(--mgd-ui-text-muted)}.mgd-kit-sw-ui .sw-card input[type=password]{background:var(--mgd-ui-bg);color:var(--mgd-ui-text);border-color:var(--mgd-ui-border-strong)}.mgd-kit-sw-ui .sw-card a:not(.mgd-ui-btn):not(.mgd-kit-catalog__button){color:var(--mgd-ui-accent-text)}.mgd-kit-sw-ui .sw-card:has(.mgd-kit-catalog){background:transparent;border:0;box-shadow:none}",e.head.appendChild(n)}}var be={template:it,inject:["loginService","acl"],data:function(){return{isLoading:!0,loadError:!1,isUpdating:!1,isSaving:!1,isChecking:!1,status:{},recommendations:[],recStale:!1,recCentral:!0,recChecked:"",media:{},search:"",price:"all",category:"all",pickedTags:[],dialogItem:null,trigger:null,message:"",messageKey:"",messageOk:!1,fallback:null,licenseToken:"",licenseMessage:"",freeShown:"",freeMessage:"",proMessage:"",account:null,accountTexts:{},accountLinks:{},accountUrl:"",accountMessage:""}},computed:{title:function(){return"MGD AI Kennzeichnung"},updates:function(){return this.status.updates||{}},steps:function(){var e=this.fallback&&Array.isArray(this.fallback.steps)?this.fallback.steps:this.status.fallbackSteps;return Array.isArray(e)?e:[]},downloadLink:function(){return this.fallback&&this.fallback.url?this.fallback.url:this.updates.downloadUrl},accState:function(){var e=this.account&&this.account.state;return e==="connected"||e==="open"||e==="off"||e==="wait"?e:"none"},pillText:function(){var e=this.accountTexts||{};return{connected:e.pillConnected,open:e.pillOpen,off:e.pillOff,wait:e.pillWait,none:e.pillNone}[this.accState]||""},pillClass:function(){var e={connected:"ok",open:"accent",off:"warn",wait:"",none:""}[this.accState];return e?["mgd-ui-pill","mgd-ui-pill--"+e]:["mgd-ui-pill"]},licenseId:function(){return c+"-license"},freeLast:function(){var e=this.status.free&&this.status.free.row;return e&&e.lastPing>0?he(e.lastPing):"\u2013"},licensePill:function(){var e=this.status.license&&this.status.license.card,n={green:"ok",orange:"warn",red:"danger"}[e&&e.tone];return n?["mgd-ui-pill","mgd-ui-pill--"+n]:["mgd-ui-pill"]},uid:function(){return c+"-cat"},heroItems:function(){return this.recommendations.slice(0,3)},allTags:function(){var e=[];return(this.recommendations||[]).forEach(function(n){(Array.isArray(n.tags)?n.tags:[]).forEach(function(r){typeof r=="string"&&r&&e.indexOf(r)<0&&e.push(r)})}),e},categories:function(){var e=[];return this.recommendations.forEach(function(n){typeof n.category=="string"&&n.category&&e.indexOf(n.category)<0&&e.push(n.category)}),e},filtered:function(){var e=this,n=X(e.search).trim().split(/\s+/).filter(Boolean);return e.recommendations.filter(function(r){var l=Array.isArray(r.tags)?r.tags:[],m=X([r.name,r.description,r.category].concat(e.features(r),l).join(" ")),h=e.pickedTags.every(function(k){return l.indexOf(k)>=0});return h&&(e.category==="all"||r.category===e.category)&&(e.price==="all"||r.tier===e.price)&&n.every(function(k){return m.indexOf(k)>=0})})},countLabel:function(){var e=this.filtered.length;return e+" "+(e===1?"Plugin":"Plugins")}},created:function(){nt(i.document),this.load()},methods:{isLink:pe,detailsUrl:fe,setRecommendations:function(e){var n=Array.isArray(e.items)?e.items:[];this.recommendations=n.filter(function(r){return r&&typeof r.slug=="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.slug)&&typeof r.name=="string"}),this.recStale=e.source==="stale"||e.source==="fallback",this.recCentral=e.source==="fresh"||e.source==="cache"||e.source==="stale",this.recChecked=typeof e.checkedAt=="number"&&e.checkedAt>0?he(e.checkedAt):""},loadMedia:function(){var e=this,n=[];return e.recommendations.forEach(function(r){[r.icon,r.image].forEach(function(l){Y(l)&&n.indexOf(l)<0&&n.push(l)})}),n.reduce(function(r,l){return r.then(function(){return e.http().get(u+"/media/"+l,e.opts()).then(function(m){var h=m&&m.data?m.data.data:"";if(Q(h)){var k=Object.assign({},e.media);k[l]=h,e.media=k}}).catch(function(){})})},Promise.resolve())},mediaSrc:function(e){var n=Y(e);return n&&Q(this.media[n])?this.media[n]:""},features:function(e){return e&&Array.isArray(e.features)?e.features.filter(function(n){return typeof n=="string"}).slice(0,3):[]},accentStyle:function(e){return e&&typeof e.accent=="string"&&I.test(e.accent)?{"--mgd-kit-cat-accent":e.accent}:{}},stateOf:function(e){return e&&(e.state==="installed"||e.state==="update")?e.state:"available"},statusLabel:function(e){return e&&e.active===!0?"Aktiv":e&&e.installed===!0?"Installiert, inaktiv":"F\xFCr deinen Shop"},resetFilters:function(){this.search="",this.price="all",this.category="all",this.pickedTags=[]},toggleTag:function(e){var n=this.pickedTags.indexOf(e);this.pickedTags=n>=0?this.pickedTags.filter(function(r){return r!==e}):this.pickedTags.concat([e])},openDetails:function(e,n){var r=this.$refs?this.$refs.dialog:null;!r||typeof r.showModal!="function"||(n&&(n.preventDefault(),this.trigger=n.currentTarget||null),this.dialogItem=e,r.showModal(),this.$refs.dialogClose&&this.$refs.dialogClose.focus())},closeDetails:function(){this.$refs&&this.$refs.dialog&&this.$refs.dialog.close()},onDialogClick:function(e){e&&this.$refs&&e.target===this.$refs.dialog&&this.closeDetails()},onDialogClose:function(){this.trigger&&typeof this.trigger.focus=="function"&&this.trigger.focus()},http:function(){return Shopware.Application.getContainer("init").httpClient},opts:function(){return{headers:{Authorization:"Bearer "+this.loginService.getToken(),"Content-Type":"application/json"}}},load:function(){var e=this;return e.isLoading=!0,e.http().get(u+"/status",e.opts()).then(function(n){return e.status=n&&n.data?n.data:{},e.loadError=!1,e.loadAccount(),e.http().get(u+"/recommendations",e.opts()).then(function(r){return e.setRecommendations(r&&r.data?r.data:{}),e.loadMedia()}).catch(function(){e.recommendations=[],e.recStale=!0,e.recCentral=!1})}).catch(function(){e.loadError=!0}).then(function(){e.isLoading=!1})},checkNow:function(){var e=this;return e.isChecking?null:(e.isChecking=!0,e.http().get(u+"/status?fresh=1",e.opts()).then(function(n){e.status=n&&n.data?n.data:{},e.loadError=!1,e.loadAccount(!0)}).catch(function(){e.loadError=!0}).then(function(){e.isChecking=!1}))},runUpdate:function(){var e=this;return e.isUpdating||!$.every(function(n){return e.acl.can(n)})?null:(e.isUpdating=!0,e.message="",e.fallback=null,e.http().post(u+"/update",{},e.opts()).then(function(n){var r=n&&n.data?n.data:{};return r.ok===!0&&r.step==="uploaded"?(e.show(r),e.http().post(u+"/update/finish",{},e.opts()).then(function(l){e.show(l&&l.data?l.data:{})}).catch(function(l){if(l&&l.response&&l.response.status===404)return e.showKey("finishMissing"),null;throw l})):(e.show(r),null)}).catch(function(n){e.show(n&&n.response&&n.response.data?n.response.data:{})}).then(function(){e.isUpdating=!1}))},showKey:function(e){this.messageKey=e,this.messageOk=!1,this.message=ue[e]||"",this.fallback=null},show:function(e){this.messageKey="",this.messageOk=e.ok===!0,this.message=typeof e.message=="string"?e.message:"Das Update hat nicht geklappt.",this.fallback=e.ok===!0?null:e.fallback||{url:this.updates.downloadUrl,steps:this.status.fallbackSteps}},setInstall:function(e){var n=this;return typeof e!="boolean"||!n.status.install||e===n.status.install.enabled||n.isSaving?null:(n.isSaving=!0,n.http().post(u+"/install-report",{enabled:e},n.opts()).then(function(r){r&&r.data&&r.data.install&&(n.status.install=r.data.install)}).catch(function(){n.status.install=Object.assign({},n.status.install,{status:"Das Speichern hat nicht geklappt."})}).then(function(){n.isSaving=!1}))},loadAccount:function(e){var n=this;return n.http().get(u+"/account"+(e===!0?"?fresh=1":""),n.opts()).then(function(r){var l=r&&r.data?r.data:{};n.accountTexts=l.texts||{},n.accountLinks=l.links||{},n.account=l.account||null,n.$nextTick(function(){i.mgdMode&&i.mgdMode.apply()})}).catch(function(){n.account=null})},accountDo:function(e){var n=this;return n.isSaving?null:(n.isSaving=!0,n.accountMessage="",n.http().post(u+"/account",{do:e},n.opts()).then(function(r){var l=r&&r.data?r.data:{};n.accountMessage=l.message||"",n.accountUrl=typeof l.url=="string"&&l.url.indexOf("https://theme.michael-gahn.de/")===0?l.url:"",l.account&&(n.account=l.account)}).catch(function(){n.accountMessage="Das hat nicht geklappt."}).then(function(){n.isSaving=!1}))},accountOpened:function(){var e=this;setTimeout(function(){e.accountUrl="",e.accountMessage=""},500),window.addEventListener("focus",function n(){window.removeEventListener("focus",n),e.loadAccount(!0)})},freeToggle:function(){var e=this;return e.freeMessage="",e.freeShown?(e.freeHide(),null):e.fetchKey("/free-key").then(function(n){e.freeShown=n,e.freeMessage=e.status.free.texts.autoHide,clearTimeout(e.freeTimer),e.freeTimer=setTimeout(function(){e.freeHide()},(e.status.free.texts.secs||30)*1e3)}).catch(function(){e.freeMessage=e.status.free.texts.retry})},freeHide:function(){clearTimeout(this.freeTimer),this.freeShown=""},fetchKey:function(e){var n=this;return n.http().post(u+e,{},n.opts()).then(function(r){var l=r&&r.data?r.data.key:"";if(typeof l!="string"||!/^[A-Za-z0-9_.-]{20,5000}$/.test(l))throw new Error("key");return l})},copyKey:function(e,n,r){var l=this;l[n]="";var m=l.fetchKey(e),h=function(){l[n]=r.copied||r.keyCopied},k=function(_){e==="/free-key"&&typeof _=="string"?(l.freeShown=_,l.freeMessage=r.copyFail):l[n]=r.retry||"Das hat nicht geklappt."},E=i.navigator;return i.isSecureContext&&i.ClipboardItem&&E&&E.clipboard&&E.clipboard.write?E.clipboard.write([new i.ClipboardItem({"text/plain":m.then(function(_){return new i.Blob([_],{type:"text/plain"})})})]).then(h,function(){return m.then(k,function(){k(null)})}):m.then(function(_){var T=i.document.createElement("textarea");T.value=_,T.style.position="fixed",T.style.opacity="0",i.document.body.appendChild(T),T.select();var M=!1;try{M=i.document.execCommand("copy")}catch{}T.value="",T.remove(),M?h():k(_)},function(){k(null)})},saveLicense:function(e){var n=this;return n.isSaving=!0,n.http().post(u+"/license",{action:e,token:e==="save"?n.licenseToken:""},n.opts()).then(function(r){var l=r&&r.data?r.data:{};n.licenseMessage=l.message||"",l.license&&(n.status.license=l.license)}).catch(function(r){var l=r&&r.response&&r.response.data?r.response.data:{};n.licenseMessage=l.message||"Das hat nicht geklappt."}).then(function(){n.licenseToken="",n.isSaving=!1})}}};(function(){"use strict";if(window.MGDColor)return;let e={pick:"Farbe w\xE4hlen",dialog:"Farbw\xE4hler",area:"S\xE4ttigung und Helligkeit",areaValue:"S\xE4ttigung %s %, Helligkeit %v %",hue:"Farbton",hex:"HEX",copy:"Kopieren",copied:"Kopiert",copyFail:"Kopieren hat nicht geklappt. Das Feld ist markiert, bitte mit Strg+C (Mac: Cmd+C) kopieren.",quick:"Schnellfarben",recent:"Zuletzt benutzt",mine:"Meine Farben",save:"Farbe speichern",remove:"%c entfernen",empty:"Noch keine Farben gespeichert.",done:"Fertig",cancel:"Abbrechen",clear:"Leeren",invalid:"Bitte eine Farbe wie #CE1517 eingeben.",none:"keine"},n=["#000000","#FFFFFF","#CE1517","#25262A","#555555","#B73843","#8A8A8A","#F0F0F1"],r=24,l=8,m=/^#[0-9A-F]{6}$/,h=t=>{let o=String(t||"").trim().toUpperCase();return o.startsWith("#")||(o="#"+o),/^#[0-9A-F]{3}$/.test(o)&&(o="#"+o[1]+o[1]+o[2]+o[2]+o[3]+o[3]),m.test(o)?o:null},k=t=>[1,3,5].map(o=>parseInt(t.slice(o,o+2),16)),E=(t,o,d)=>"#"+[t,o,d].map(g=>Math.round(g).toString(16).padStart(2,"0")).join("").toUpperCase(),_=t=>{let[o,d,g]=k(t).map(ht=>ht/255),f=Math.max(o,d,g),C=Math.min(o,d,g),S=f-C,Te=0;return S&&(Te=f===o?(d-g)/S%6:f===d?(g-o)/S+2:(o-d)/S+4),{h:(Te*60+360)%360,s:f?S/f:0,v:f}},T=({h:t,s:o,v:d})=>{let g=f=>{let C=(f+t/60)%6;return(d-d*o*Math.max(0,Math.min(C,4-C,1)))*255};return E(g(5),g(3),g(1))},M=(t,o,d)=>Math.min(d,Math.max(o,t)),ee=(t,o)=>Object.keys(o).reduce((d,g)=>d.split("%"+g).join(o[g]),t),b=(t,o,d)=>{let g=document.createElement(t);return o&&(g.className=o),Object.entries(d||{}).forEach(([f,C])=>g.setAttribute(f,C)),g},j=(t,o)=>(Array.isArray(t)?t:[]).map(h).filter((d,g,f)=>d&&f.indexOf(d)===g).slice(0,o),te={load:async()=>{try{return JSON.parse(localStorage.getItem("mgd-color")||"{}")}catch{return{}}},save:async t=>{try{localStorage.setItem("mgd-color",JSON.stringify(t))}catch{}}},w=null,ct=async()=>{if(w)return w;let t={};try{t=await te.load()||{}}catch{t={}}return w={mine:j(t.mine,r),recent:j(t.recent,l)},w},ie=()=>{try{te.save({mine:w.mine,recent:w.recent})}catch{}},v=null,s={},y=null,x={h:0,s:0,v:0},O="",xe=null,gt=()=>{v=b("div","mgd-color",{role:"dialog","aria-label":e.dialog,hidden:""}),s.area=b("div","mgd-color__area",{role:"slider",tabindex:"0","aria-label":e.area,"aria-valuemin":"0","aria-valuemax":"100"}),s.thumb=b("span","mgd-color__thumb",{"aria-hidden":"true"}),s.area.append(s.thumb),s.hue=b("input","mgd-color__hue",{type:"range",min:"0",max:"360",step:"1","aria-label":e.hue});let t=b("div","mgd-color__row");s.preview=b("span","mgd-color__preview",{"aria-hidden":"true"});let o="mgd-color-hex-"+Math.random().toString(36).slice(2,8),d=b("label","mgd-color__label",{for:o});d.textContent=e.hex,s.hex=b("input","mgd-color__hex",{id:o,type:"text",maxlength:"7",spellcheck:"false",autocomplete:"off",inputmode:"text"}),s.copy=b("button","mgd-color__btn",{type:"button"}),s.copy.textContent=e.copy,t.append(s.preview,d,s.hex,s.copy),s.msg=b("p","mgd-color__msg",{role:"status","aria-live":"polite"}),s.quick=ne(e.quick),s.recent=ne(e.recent),s.mine=ne(e.mine),s.save=b("button","mgd-color__btn mgd-color__save",{type:"button"}),s.save.textContent=e.save,s.mine.box.after(s.save);let g=b("div","mgd-color__foot");s.clear=b("button","mgd-color__btn mgd-color__clear",{type:"button"}),s.clear.textContent=e.clear,s.cancel=b("button","mgd-color__btn",{type:"button"}),s.cancel.textContent=e.cancel,s.done=b("button","mgd-color__btn mgd-color__btn--primary",{type:"button"}),s.done.textContent=e.done,g.append(s.clear,s.cancel,s.done),v.append(s.area,s.hue,t,s.msg,s.quick.wrap,s.recent.wrap,s.mine.wrap,g),document.body.append(v),mt()};function ne(t){let o=b("div","mgd-color__group"),d=b("p","mgd-color__title");d.textContent=t;let g=b("div","mgd-color__swatches",{role:"list"});return o.append(d,g),{wrap:o,box:g}}let B=(t,o,d)=>{if(t.box.replaceChildren(),!o.length&&d){let g=b("p","mgd-color__empty");g.textContent=e.empty,t.box.append(g)}o.forEach(g=>{let f=b("span","mgd-color__item",{role:"listitem"}),C=b("button","mgd-color__chip",{type:"button","aria-label":g,title:g,"data-c":g});if(C.style.background=g,f.append(C),d){let S=b("button","mgd-color__del",{type:"button","aria-label":ee(e.remove,{c:g}),"data-del":g});S.textContent="\xD7",f.append(S)}t.box.append(f)}),!d&&!o.length?t.wrap.hidden=!0:t.wrap.hidden=!1},K=(t,o)=>{let d=T(x);s.area.style.setProperty("--mgd-hue","hsl("+x.h+" 100% 50%)"),s.thumb.style.left=x.s*100+"%",s.thumb.style.top=(1-x.v)*100+"%",s.thumb.style.background=d,s.area.setAttribute("aria-valuenow",String(Math.round(x.s*100))),s.area.setAttribute("aria-valuetext",ee(e.areaValue,{s:Math.round(x.s*100),v:Math.round(x.v*100)})),t!=="hue"&&(s.hue.value=String(Math.round(x.h))),t!=="hex"&&(s.hex.value=d),s.preview.style.background=d,o||oe(d)};function ae(t,o){t.classList.toggle("mgd-color__swatch--empty",!o),t.style.background=o||"",t.setAttribute("aria-label",e.pick+": "+(o||e.none))}let oe=t=>{y&&(y.input.value=t,ae(y.btn,t),y.input.dispatchEvent(new Event("input",{bubbles:!0})))},we=(t,o)=>{let d=h(t);if(!d)return!1;let g=x.h;return x=_(d),x.s===0&&(x.h=g),K(o),!0},_e=t=>{let o=s.area.getBoundingClientRect();x.s=M((t.clientX-o.left)/o.width,0,1),x.v=1-M((t.clientY-o.top)/o.height,0,1),K()};function mt(){s.area.addEventListener("pointerdown",t=>{s.area.setPointerCapture(t.pointerId),_e(t),s.area.focus()}),s.area.addEventListener("pointermove",t=>{s.area.hasPointerCapture(t.pointerId)&&_e(t)}),s.area.addEventListener("keydown",t=>{let o=t.shiftKey?.1:.01,d={ArrowLeft:["s",-o],ArrowRight:["s",o],ArrowUp:["v",o],ArrowDown:["v",-o]}[t.key];d&&(t.preventDefault(),x[d[0]]=M(x[d[0]]+d[1],0,1),K())}),s.hue.addEventListener("input",()=>{x.h=Number(s.hue.value),K("hue")}),s.hex.addEventListener("input",()=>{let t=h(s.hex.value);s.msg.textContent=t||s.hex.value.length<4?"":e.invalid,t&&we(t,"hex")}),s.copy.addEventListener("click",()=>{let t=T(x),o=()=>{s.msg.textContent=e.copied+": "+t},d=()=>{s.hex.value=t,s.hex.focus(),s.hex.select();let g=!1;try{g=document.execCommand&&document.execCommand("copy")}catch{g=!1}s.msg.textContent=g?e.copied+": "+t:e.copyFail};navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(t).then(o,d):d()}),v.addEventListener("click",t=>{let o=t.target.closest("[data-del]");if(o){w.mine=w.mine.filter(g=>g!==o.dataset.del),ie(),B(s.mine,w.mine,!0),s.save.focus();return}let d=t.target.closest("[data-c]");d&&we(d.dataset.c)}),s.save.addEventListener("click",()=>{let t=T(x);w.mine=j([t,...w.mine],r),ie(),B(s.mine,w.mine,!0)}),s.clear.addEventListener("click",()=>{oe(""),O="",P(!0)}),s.cancel.addEventListener("click",()=>P(!1)),s.done.addEventListener("click",()=>P(!0)),v.addEventListener("keydown",t=>{t.key==="Escape"&&(t.preventDefault(),P(!1)),t.key==="Tab"&&ut(t)}),document.addEventListener("pointerdown",t=>{!v.hidden&&!v.contains(t.target)&&(!y||t.target!==y.btn)&&P(!0)}),window.addEventListener("resize",()=>{v.hidden||ye()})}function ut(t){let o=[...v.querySelectorAll("button, input, [tabindex='0']")].filter(f=>!f.closest("[hidden]"));if(!o.length)return;let d=o[0],g=o[o.length-1];t.shiftKey&&document.activeElement===d?(t.preventDefault(),g.focus()):!t.shiftKey&&document.activeElement===g&&(t.preventDefault(),d.focus())}let ye=()=>{if(v.classList.toggle("mgd-color--sheet",window.innerWidth<600),window.innerWidth<600){v.style.left=v.style.top="";return}let t=y.btn.getBoundingClientRect(),o=v.offsetWidth,d=v.offsetHeight,g=t.left+window.scrollX,f=t.bottom+window.scrollY+6;g+o>window.scrollX+document.documentElement.clientWidth-8&&(g=window.scrollX+document.documentElement.clientWidth-o-8),t.bottom+d+6>window.innerHeight&&t.top-d-6>0?f=t.top+window.scrollY-d-6:t.bottom+d+6>window.innerHeight&&(f=window.scrollY+Math.max(8,window.innerHeight-d-8)),v.style.left=Math.max(8,g)+"px",v.style.top=Math.max(8,f)+"px"},Se=async t=>{v||gt(),await ct(),y=t,xe=t.btn,O=h(t.input.value)||"",x=_(O||"#000000"),s.msg.textContent="",B(s.quick,n,!1),B(s.recent,w.recent,!1),B(s.mine,w.mine,!0),v.hidden=!1,t.btn.setAttribute("aria-expanded","true"),K(void 0,!0),ye(),s.area.focus()},P=t=>{if(!y||v.hidden)return;if(!t)oe(O);else{let d=h(y.input.value);d&&d!==O&&(w.recent=j([d,...w.recent],l),ie())}y.input.dispatchEvent(new Event("change",{bubbles:!0})),y.btn.setAttribute("aria-expanded","false"),v.hidden=!0;let o=xe;y=null,o&&o.focus()},Ce=t=>{if(!t||t.dataset.mgdColorReady)return;t.dataset.mgdColorReady="1";let o=t.type==="color"?t.getAttribute("value")||"":t.value,d=h(o)||"";t.type==="color"&&(t.type="text"),t.value=d,t.classList.add("mgd-color__input"),t.setAttribute("maxlength","7"),t.setAttribute("spellcheck","false");let g=b("span","mgd-color__field");t.before(g);let f=b("button","mgd-color__swatch",{type:"button","aria-haspopup":"dialog","aria-expanded":"false"});ae(f,d),g.append(f,t);let C={input:t,btn:f};f.addEventListener("click",()=>y===C&&!v.hidden?P(!0):Se(C)),t.addEventListener("input",()=>{let S=h(t.value);(S||t.value==="")&&ae(f,S||"")}),t.addEventListener("blur",()=>{let S=h(t.value);S&&(t.value=S)})},pt=(t,o)=>{if(!t||!o||o.dataset.mgdColorReady)return;o.dataset.mgdColorReady="1",o.setAttribute("aria-haspopup","dialog");let d={input:t,btn:o};o.addEventListener("click",g=>{g.preventDefault(),g.stopImmediatePropagation(),y===d&&v&&!v.hidden?P(!0):Se(d)},!0)},Ee="input[type=color], input.wp-color-picker, input[data-mgd-color]",re=t=>(t||document).querySelectorAll(Ee).forEach(Ce);window.MGDColor={texts:e,attach:Ce,bind:pt,init:re,addSelector:t=>{typeof t=="string"&&t.trim()!==""&&(Ee+=", "+t)},norm:h,setStore:t=>{t&&typeof t.load=="function"&&typeof t.save=="function"&&(te=t,w=null)},setTexts:t=>Object.assign(e,t||{})},re(),document.readyState==="loading"&&document.addEventListener("DOMContentLoaded",()=>re())})();var ve=`/* MGD Farbw\xE4hler - Hell/Dunkel per prefers-color-scheme, ohne externe Schriften */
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
`,at="MGDAIImageLabels",ot=!1;function rt(){var e=function(){return Shopware.Application.getContainer("init").httpClient},n=function(){return{headers:{Authorization:"Bearer "+Shopware.Service("loginService").getToken(),"Content-Type":"application/json"}}},r=function(){try{return JSON.parse(i.localStorage.getItem("mgd-color-recent")||"[]")}catch{return[]}};return{load:function(){return e().get(u+"/colors",n()).then(function(l){return{mine:l&&l.data&&l.data.mine||[],recent:r()}}).catch(function(){return{mine:[],recent:r()}})},save:function(l){try{i.localStorage.setItem("mgd-color-recent",JSON.stringify(l.recent||[]))}catch{}return e().post(u+"/colors",{mine:l.mine||[]},n()).catch(function(){})}}}function ke(e){try{var n=i.MGDColor;if(!n||!e||!e.$el||!e.$el.querySelector)return;var r=String(e.$attrs&&e.$attrs.name||e.name||""),l=ot&&!!(e.$el.closest&&e.$el.closest(".sw-theme-manager-detail"));if(r.indexOf(at+".config.")!==0&&!l)return;if(!document.getElementById("mgd-color-style")&&ve.indexOf("{{")!==0){var m=document.createElement("style");m.id="mgd-color-style",m.textContent=ve,document.head.appendChild(m)}n.setStore(rt());var h=e.$el.querySelector("input"),k=e.$el.querySelector(".sw-colorpicker__previewWrapper, .sw-colorpicker__preview-wrapper, .sw-colorpicker__preview");h&&k&&n.bind(h,k)}catch{}}function st(){Shopware.Component.override&&Shopware.Component.override("sw-colorpicker",{mounted:function(){var e=this;e.$nextTick(function(){ke(e)})}})}var dt={PRODUCT:a,colorBind:ke,MODULE:c,TEXTS:ue,CATALOG_CSS:L,isLink:pe,detailsUrl:fe,mediaName:Y,isDataUri:Q,normalize:X,component:be};if(typeof Z<"u"&&Z.exports&&(Z.exports=dt),!(typeof Shopware>"u")){Shopware.Component.register(c+"-page",be),st();var lt=!0;Shopware.Module.register(c,{type:"plugin",name:c,title:"MGD AI Kennzeichnung",description:"Updates, weitere Plugins und Einstellungen",color:"#2b2b2b",icon:"regular-cog",routes:{index:{component:c+"-page",path:"index",meta:{parentPath:"sw.settings.index.plugins",privilege:"system_config:read"}}},settingsItem:lt?[{name:c,to:c.replace(/-/g,".")+".index",label:"MGD AI Kennzeichnung",group:"plugins",icon:"regular-cog",privilege:"system_config:read"}]:[]})}})(typeof window<"u"?window:Qe)});var Ie=`<sw-media-collapse v-if="images.length || busy" :title="$t('mgd-ai-image-labels.bulk.title')" :expand-on-loading="true">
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
`;var U={status:["none","generated","partially-generated","modified","deepfake"],position:["top-left","top-right","bottom-left","bottom-right"],theme:["auto","light","dark"]};function R(i){return[...new Map(i.filter(a=>a.getEntityName?.()==="media"&&a.mediaType?.name==="IMAGE").map(a=>[a.id,a])).values()]}function se(i){let a={};for(let[c,u]of Object.entries(U)){let p=i[c];if(!(p===""||p===void 0)){if(!u.includes(p))throw new Error("Invalid label value");a[`mgd_ai_${c}`]=p}}return a}async function Le({items:i,values:a,repository:c,context:u,canEdit:p,onProgress:J=()=>{}}){if(!p())throw new Error("Missing media permission");let $=se(a);if(!Object.keys($).length)throw new Error("Empty label change");let F=R(i),H={...u},I={saved:[],failed:[]};for(let L of F){try{if(!p())throw new Error("Missing media permission");let A=await c.get(L.id,H);if(!R([A]).length)throw new Error("Image no longer available");A.customFields={...A.customFields??{},...$},await c.save(A,H),I.saved.push(L.id)}catch{I.failed.push(L.id)}J(I.saved.length+I.failed.length,F.length)}return I}Shopware.Component.register("mgd-ai-media-bulk",{template:Ie,inject:["repositoryFactory","acl"],props:{items:{type:Array,required:!0}},data(){return{values:{status:"",position:"",theme:""},busy:!1,progress:"",outcome:""}},computed:{images(){return R(this.items)},allowed(){return this.acl.can("media.editor")},changed(){return Object.keys(se(this.values)).length>0},fields(){return Object.keys(U)},options(){return U},selectionKey(){return this.images.map(i=>i.id).sort().join(",")}},watch:{selectionKey(){this.busy||(this.outcome="",this.values={status:"",position:"",theme:""})}},methods:{label(i,a){let c=a.replace(/-([a-z])/g,(u,p)=>p.toUpperCase());return this.$t(`mgd-ai-image-labels.preview.${i}.${c}`)},async apply(){if(!(this.busy||!this.allowed||!this.changed||!this.images.length)){this.busy=!0,this.outcome="",this.progress="";try{let i=await Le({items:this.items,values:this.values,repository:this.repositoryFactory.create("media"),context:Shopware.Context.api,canEdit:()=>this.acl.can("media.editor"),onProgress:(a,c)=>{this.progress=`${a} / ${c}`}});this.outcome=this.$t("mgd-ai-image-labels.bulk.result",{saved:i.saved.length,failed:i.failed.length}),this.values={status:"",position:"",theme:""}}catch{this.outcome=this.$t("mgd-ai-image-labels.bulk.error")}finally{this.busy=!1,this.progress=""}}}}});var Ae=`{% block sw_media_quickinfo_multiple_file_names %}
    <mgd-ai-media-bulk v-if="editable" :items="items" />
    {% parent %}
{% endblock %}
`;Shopware.Component.override("sw-media-quickinfo-multiple",{template:Ae});var Pe={"mgd-ai-image-labels":{preview:{title:"Vorschau der KI-Bildkennzeichnung",helpText:"Die Vorschau wird nur lokal aktualisiert. Speichern Sie \xC4nderungen mit der vorhandenen Shopware-Speicheraktion der Custom Fields.",imageAlt:"Lokale Vorschau des ausgew\xE4hlten Bildmediums",missingImage:"F\xFCr dieses Bild ist noch keine lokale Vorschau verf\xFCgbar.",announcement:"Vorschau: Status {status}, Position {position}, Darstellung {theme}.",status:{none:"KEINE SICHTBARE KENNZEICHNUNG",generated:"KI-GENERIERT",partiallyGenerated:"TEILWEISE KI-GENERIERT",modified:"MIT KI BEARBEITET",deepfake:"KI-DEEPFAKE"},position:{topLeft:"oben links",topRight:"oben rechts",bottomLeft:"unten links",bottomRight:"unten rechts"},theme:{auto:"automatisch",light:"hell",dark:"dunkel"}},philosophy:{label:"Unsere Haltung zu KI-Bildern",preview:"Transparente Informationen zur Erstellung und Bearbeitung von Bildern.",contentLabel:"Inhalt",defaultContent:"<h2>Unser Umgang mit KI-Bildern</h2><p>Wir kennzeichnen Bilder transparent, wenn sie vollst\xE4ndig oder teilweise mit k\xFCnstlicher Intelligenz erstellt oder bearbeitet wurden.</p><p>So k\xF6nnen Sie Inhalte bewusst einordnen. Die Kennzeichnung ver\xE4ndert weder Produktinformationen noch Ihre Privatsph\xE4re.</p>"},settings:{title:"MGD KI-Bildkennzeichnung",description:"Erstellen Sie einmalig ein unverkn\xFCpftes Erlebniswelten-Layout mit Ihrer zweisprachigen AI-Philosophie.",cardTitle:"AI-Philosophie als Erlebniswelt",noPublishNotice:"Die Aktion ver\xF6ffentlicht oder verkn\xFCpft nichts. Pr\xFCfen, bearbeiten und ver\xF6ffentlichen Sie das Layout anschlie\xDFend bewusst in den Erlebniswelten.",action:"Erlebniswelt vorbereiten",missingPermission:"F\xFCr diese Aktion fehlen Rechte f\xFCr Systemkonfiguration, CMS-Seiten, Sektionen, Bl\xF6cke oder Elemente.",successCreated:"Die Erlebniswelt wurde sicher vorbereitet.",successExisting:"Die bereits vorhandene plugin-eigene Erlebniswelt wurde gefunden.",error:"Die Erlebniswelt konnte nicht vorbereitet werden. Bitte pr\xFCfen Sie Berechtigung und Systemprotokoll.",openEditor:"In Erlebniswelten \xF6ffnen"},cms:{background:{label:"Gekennzeichnetes Hintergrundbild",preview:"Lokales Hintergrundbild mit KI-Kennzeichnung",contentPlaceholder:"Inhalte des Erlebniswelten-Blocks",fields:{media:"Bildmedium",minHeight:"Mindesth\xF6he",horizontalPosition:"Horizontale Bildposition",verticalPosition:"Vertikale Bildposition",decorative:"Bild ist rein dekorativ",fallbackColor:"Sichere Hintergrundfarbe",altText:"Alternativtext",altTextHelp:"Beschreiben Sie knapp den Inhalt oder Zweck des Bildes. Lassen Sie das Feld nur bei ausdr\xFCcklich dekorativen Bildern leer."},validation:{imageOnly:"Bitte w\xE4hlen Sie ausschlie\xDFlich ein Bildmedium. Dokumente, Videos und andere Dateien sind nicht zul\xE4ssig.",missingAltText:"F\xFCr ein nicht dekoratives Bild fehlt ein Alternativtext. Ohne Beschreibung k\xF6nnen blinde Nutzer den Bildinhalt nicht erfassen."},options:{minHeight:{"240":"Kompakt (240 px)","320":"Standard (320 px)","480":"Gro\xDF (480 px)","640":"Sehr gro\xDF (640 px)"},horizontalPosition:{left:"Links",center:"Mitte",right:"Rechts"},verticalPosition:{top:"Oben",center:"Mitte",bottom:"Unten"},fallbackColor:{"neutral-light":"Neutral hell","neutral-dark":"Neutral dunkel",brand:"Blau"}}}},bulk:{title:"KI-Kennzeichnung",selection:"{count} Bilder ausgew\xE4hlt",help:"Nur ausgew\xE4hlte Bilder werden ge\xE4ndert. Ordner und andere Dateien bleiben unver\xE4ndert. Die \xC4nderungen gelten f\xFCr die oben gew\xE4hlte Sprache.",status:"Kennzeichnung",position:"Position",theme:"Darstellung",unchanged:"Unver\xE4ndert lassen",apply:"Auf {count} Bilder anwenden",permission:"Zum \xC4ndern ist das Recht \u201EMedien bearbeiten\u201C erforderlich.",result:"{saved} Bilder gespeichert, {failed} fehlgeschlagen. Bei Fehlern die betroffenen Bilder pr\xFCfen und erneut ausw\xE4hlen.",error:"Die \xC4nderungen konnten nicht gespeichert werden. Bitte Berechtigungen und Verbindung pr\xFCfen."}}};var Me={"mgd-ai-image-labels":{preview:{title:"AI image label preview",helpText:"The preview updates locally only. Save changes with the existing Shopware custom-field save action.",imageAlt:"Local preview of the selected image medium",missingImage:"No local preview is available for this image yet.",announcement:"Preview: status {status}, position {position}, appearance {theme}.",status:{none:"NO VISIBLE LABEL",generated:"AI GENERATED",partiallyGenerated:"AI PARTIALLY GENERATED",modified:"AI MODIFIED",deepfake:"AI DEEPFAKE"},position:{topLeft:"top left",topRight:"top right",bottomLeft:"bottom left",bottomRight:"bottom right"},theme:{auto:"automatic",light:"light",dark:"dark"}},philosophy:{label:"Our approach to AI imagery",preview:"Transparent information about how images are created and edited.",contentLabel:"Content",defaultContent:"<h2>Our approach to AI imagery</h2><p>We label images transparently when they were created or edited wholly or partly with artificial intelligence.</p><p>This helps you assess content consciously. The label changes neither product information nor your privacy.</p>"},settings:{title:"MGD AI Image Labels",description:"Create an unassigned Shopping Experiences layout containing your bilingual AI philosophy once.",cardTitle:"AI philosophy Shopping Experience",noPublishNotice:"This action publishes or assigns nothing. Review, edit and publish the layout consciously in Shopping Experiences afterwards.",action:"Prepare Shopping Experience",missingPermission:"This action requires permissions for system configuration, CMS pages, sections, blocks and elements.",successCreated:"The Shopping Experience was prepared safely.",successExisting:"The existing plugin-owned Shopping Experience was found.",error:"The Shopping Experience could not be prepared. Please check your permission and the system log.",openEditor:"Open in Shopping Experiences"},cms:{background:{label:"Labeled background image",preview:"Local background image with AI label",contentPlaceholder:"Shopping Experiences block content",fields:{media:"Image medium",minHeight:"Minimum height",horizontalPosition:"Horizontal image position",verticalPosition:"Vertical image position",decorative:"Image is purely decorative",fallbackColor:"Safe background colour",altText:"Alternative text",altTextHelp:"Briefly describe the image content or purpose. Leave this field empty only for explicitly decorative images."},validation:{imageOnly:"Please select an image medium only. Documents, videos and other files are not permitted.",missingAltText:"A non-decorative image is missing alternative text. Without a description, blind users cannot understand the image content."},options:{minHeight:{"240":"Compact (240 px)","320":"Standard (320 px)","480":"Large (480 px)","640":"Extra large (640 px)"},horizontalPosition:{left:"Left",center:"Centre",right:"Right"},verticalPosition:{top:"Top",center:"Centre",bottom:"Bottom"},fallbackColor:{"neutral-light":"Neutral light","neutral-dark":"Neutral dark",brand:"Blue"}}}},bulk:{title:"AI labels",selection:"{count} images selected",help:"Only selected images are changed. Folders and other files remain unchanged. Changes apply to the language selected above.",status:"Label",position:"Position",theme:"Appearance",unchanged:"Leave unchanged",apply:"Apply to {count} images",permission:"The media editing permission is required.",result:"{saved} images saved, {failed} failed. If errors occur, check the affected images and select them again.",error:"Changes could not be saved. Please check permissions and connection."}}};var De=`{% block mgd_ai_media_preview %}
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
`;var It=Object.freeze(["none","generated","partially-generated","modified","deepfake"]),Lt=Object.freeze(["top-left","top-right","bottom-left","bottom-right"]),At=Object.freeze(["auto","light","dark"]),Pt=Object.freeze({"top-left":"is--top-left","top-right":"is--top-right","bottom-left":"is--bottom-left","bottom-right":"is--bottom-right"}),Mt=Object.freeze({auto:"is--auto",light:"is--light",dark:"is--dark"}),Dt=Object.freeze({none:"mgd-ai-image-labels.preview.status.none",generated:"mgd-ai-image-labels.preview.status.generated","partially-generated":"mgd-ai-image-labels.preview.status.partiallyGenerated",modified:"mgd-ai-image-labels.preview.status.modified",deepfake:"mgd-ai-image-labels.preview.status.deepfake"}),Ot=Object.freeze({"top-left":"mgd-ai-image-labels.preview.position.topLeft","top-right":"mgd-ai-image-labels.preview.position.topRight","bottom-left":"mgd-ai-image-labels.preview.position.bottomLeft","bottom-right":"mgd-ai-image-labels.preview.position.bottomRight"}),Bt=Object.freeze({auto:"mgd-ai-image-labels.preview.theme.auto",light:"mgd-ai-image-labels.preview.theme.light",dark:"mgd-ai-image-labels.preview.theme.dark"});function de(i={}){let a=typeof i=="object"&&i!==null?i:{},c=It.includes(a.status)?a.status:"none",u=Lt.includes(a.position)?a.position:"bottom-right",p=At.includes(a.theme)?a.theme:"auto";return{status:c,position:u,theme:p,visible:c!=="none"}}function Oe(i={}){let a=de(i);return{positionClass:Pt[a.position],themeClass:Mt[a.theme],labelSnippet:Dt[a.status],positionSnippet:Ot[a.position],themeSnippet:Bt[a.theme]}}Shopware.Component.register("mgd-ai-media-preview",{template:De,props:{item:{type:Object,required:!0}},computed:{previewInput(){let i=this.item.customFields??{};return{status:i.mgd_ai_status,position:i.mgd_ai_position,theme:i.mgd_ai_theme}},previewState(){return de(this.previewInput)},previewPresentation(){return Oe(this.previewState)}}});var Be=`{% block sw_media_quickinfo_custom_field_sets %}
    {% parent %}

    <mgd-ai-media-preview
        v-if="item.mediaType && item.mediaType.name === 'IMAGE'"
        :item="item"
    />
{% endblock %}
`;Shopware.Component.override("sw-media-quickinfo",{template:Be});var Ke=`<div class="mgd-ai-background-image" :class="presentationClasses">
    <img v-if="mediaSource" class="mgd-ai-background-image__media" :src="mediaSource" alt="">
    <div class="mgd-ai-background-image__content">
        {{ $tc('mgd-ai-image-labels.cms.background.contentPlaceholder') }}
    </div>
</div>
`;var z=Object.freeze({minHeight:Object.freeze(["240px","320px","480px","640px"]),horizontalPosition:Object.freeze(["left","center","right"]),verticalPosition:Object.freeze(["top","center","bottom"]),fallbackColor:Object.freeze(["neutral-light","neutral-dark","brand"])}),N=Object.freeze({minHeight:"320px",horizontalPosition:"center",verticalPosition:"center",fallbackColor:"neutral-light",decorative:!1,altText:""});function le(i){return i===!0}function W(i){return typeof i!="string"?"":[...i.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/giu,"").replace(/<[^>]*>/gu,"").replace(/[\u0000-\u001F\u007F]+/gu," ").trim()].slice(0,512).join("")}function $e(i,a){let c=typeof a?.translated=="object"&&a.translated!==null?a.translated:{};for(let u of[i,c.alt,c.title]){let p=W(u);if(p!=="")return p}return""}function ce(i){if(typeof i!="object"||i===null||typeof i.mimeType!="string"||!i.mimeType.startsWith("image/"))return!1;let a=i.mediaType;return typeof a=="object"&&a!==null&&typeof a.name=="string"&&a.name==="IMAGE"}function G(i,a,c){return typeof i=="string"&&a.includes(i)?i:c}function D(i={}){let a=typeof i=="object"&&i!==null?i:{};return{minHeight:G(a.minHeight,z.minHeight,N.minHeight),horizontalPosition:G(a.horizontalPosition,z.horizontalPosition,N.horizontalPosition),verticalPosition:G(a.verticalPosition,z.verticalPosition,N.verticalPosition),fallbackColor:G(a.fallbackColor,z.fallbackColor,N.fallbackColor),decorative:le(a.decorative),altText:W(a.altText)}}var{Mixin:Ft}=Shopware,Fe={template:Ke,mixins:[Ft.getByName("cms-element")],computed:{presentation(){return D({minHeight:this.element?.config?.minHeight?.value,horizontalPosition:this.element?.config?.horizontalPosition?.value,verticalPosition:this.element?.config?.verticalPosition?.value,fallbackColor:this.element?.config?.fallbackColor?.value,decorative:this.element?.config?.decorative?.value,altText:this.element?.config?.altText?.value})},presentationClasses(){return[`mgd-ai-background-image--height-${this.presentation.minHeight.replace("px","")}`,`mgd-ai-background-image--horizontal-${this.presentation.horizontalPosition}`,`mgd-ai-background-image--vertical-${this.presentation.verticalPosition}`,`mgd-ai-background-image--fallback-${this.presentation.fallbackColor}`]},mediaSource(){return this.element?.data?.media?.url??null}},created(){this.initElementConfig("mgd-ai-background-image"),this.initElementData("mgd-ai-background-image")}};var He=`<div class="sw-cms-el-config-mgd-ai-background-image">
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
`;var{Mixin:jt}=Shopware,je={template:He,compatConfig:Shopware.compatConfig,inject:["repositoryFactory"],emits:["element-update"],mixins:[jt.getByName("cms-element")],data(){return{mediaModalIsOpen:!1,selectionError:!1}},computed:{mediaRepository(){return this.repositoryFactory.create("media")},uploadTag(){return`mgd-ai-background-image-${this.element.id}`},previewSource(){return this.element?.data?.media??this.element?.config?.media?.value??null},minHeightOptions(){return this.options("minHeight",z.minHeight)},horizontalOptions(){return this.options("horizontalPosition",z.horizontalPosition)},verticalOptions(){return this.options("verticalPosition",z.verticalPosition)},fallbackOptions(){return this.options("fallbackColor",z.fallbackColor)},missingAltText(){return this.element?.config?.decorative?.value!==!0&&$e(this.element?.config?.altText?.value,this.element?.data?.media)===""}},created(){this.initElementConfig("mgd-ai-background-image"),this.normalizeElementConfig()},methods:{options(i,a){return a.map(c=>({value:c,label:this.$tc(`mgd-ai-image-labels.cms.background.options.${i}.${c.replace("px","")}`)}))},normalizeElementConfig(){let i=D({minHeight:this.element.config.minHeight.value,horizontalPosition:this.element.config.horizontalPosition.value,verticalPosition:this.element.config.verticalPosition.value,fallbackColor:this.element.config.fallbackColor.value,decorative:this.element.config.decorative.value,altText:this.element.config.altText.value});for(let[a,c]of Object.entries(i))this.element.config[a].value=c},emitUpdate(){this.normalizeElementConfig(),this.$emit("element-update",this.element)},async onImageUpload({targetId:i}){let a=await this.mediaRepository.get(i,Shopware.Context.api);if(!ce(a)){this.rejectMedia();return}this.setMedia(a)},onSelectionChanges(i){let a=Array.isArray(i)?i[0]:null;if(!a?.id||!ce(a)){this.rejectMedia();return}this.setMedia(a)},setMedia(i){this.element.config.media.value=i.id,this.element.config.media.source="static",this.updateElementData(i),this.selectionError=!1,this.mediaModalIsOpen=!1,this.emitUpdate()},onImageRemove(){this.element.config.media.value=null,this.updateElementData(),this.selectionError=!1,this.emitUpdate()},rejectMedia(){this.selectionError=!0},onChangeDecorative(i){this.element.config.decorative.value=le(i),this.emitUpdate()},onChangeAltText(i){this.element.config.altText.value=W(i),this.emitUpdate()},updateElementData(i=null){let a=i===null?null:i.id;if(!this.element.data){this.isCompatEnabled("INSTANCE_SET")?this.$set(this.element,"data",{mediaId:a,media:i}):this.element.data={mediaId:a,media:i};return}this.isCompatEnabled("INSTANCE_SET")?(this.$set(this.element.data,"mediaId",a),this.$set(this.element.data,"media",i)):(this.element.data.mediaId=a,this.element.data.media=i)}}};var Re=`<div class="mgd-ai-background-image-preview" :class="previewClass">
    <span>{{ $tc('mgd-ai-image-labels.cms.background.preview') }}</span>
</div>
`;var Ue={template:Re,computed:{previewClass(){return`mgd-ai-background-image--height-${D().minHeight.replace("px","")}`}}};Shopware.Component.register("sw-cms-el-mgd-ai-background-image",Fe);Shopware.Component.register("sw-cms-el-config-mgd-ai-background-image",je);Shopware.Component.register("sw-cms-el-preview-mgd-ai-background-image",Ue);Shopware.Service("cmsService").registerCmsElement({name:"mgd-ai-background-image",label:"mgd-ai-image-labels.cms.background.label",component:"sw-cms-el-mgd-ai-background-image",configComponent:"sw-cms-el-config-mgd-ai-background-image",previewComponent:"sw-cms-el-preview-mgd-ai-background-image",defaultConfig:{media:{source:"static",value:null,required:!0},minHeight:{source:"static",value:"320px"},horizontalPosition:{source:"static",value:"center"},verticalPosition:{source:"static",value:"center"},decorative:{source:"static",value:!1},fallbackColor:{source:"static",value:"neutral-light"},altText:{source:"static",value:""}}});var Ne=`{% block sw_cms_element_mgd_ai_philosophy %}
<section class="mgd-ai-philosophy-admin">
    <h3>{{ $tc('mgd-ai-image-labels.philosophy.label') }}</h3>
    <p>{{ plainContent || $tc('mgd-ai-image-labels.philosophy.preview') }}</p>
</section>
{% endblock %}
`;var Ge=Object.freeze({"de-DE":"<h2>Unser Umgang mit KI-Bildern</h2><p>Wir kennzeichnen Bilder transparent, wenn sie vollst\xE4ndig oder teilweise mit k\xFCnstlicher Intelligenz erstellt oder bearbeitet wurden.</p><p>So k\xF6nnen Sie Inhalte bewusst einordnen. Die Kennzeichnung ver\xE4ndert weder Produktinformationen noch Ihre Privatsph\xE4re.</p>","en-GB":"<h2>Our approach to AI imagery</h2><p>We label images transparently when they were created or edited wholly or partly with artificial intelligence.</p><p>This helps you assess content consciously. The label changes neither product information nor your privacy.</p>"});function ge(i){try{let a=i()?.api?.languageId;return typeof a=="string"&&a.trim()!==""?a.trim():null}catch{return null}}function Nt(i){try{let a=i?.Store,c=a?.get;if(typeof c!="function")return null;let u=a.list;if(typeof u=="function"){let p=u.call(a);if(!Array.isArray(p)||!p.includes("context"))return null}return ge(()=>c.call(a,"context"))}catch{return null}}function Gt(i=globalThis.Shopware){return Nt(i)??ge(()=>i?.State?.get?.("context"))??ge(()=>i?.Context)??null}function Wt(i){return typeof i?.locale?.code=="string"&&i.locale.code.trim()!==""?i.locale.code:"en-GB"}function qt(i){let a=0;return{async load(c){let u=++a,p=null;try{p=typeof c=="string"&&c!==""?await i(c):null}catch{p=null}return u===a?Wt(p):null},cancel(){++a}}}var q={inject:["repositoryFactory"],data(){return{contentLocale:"en-GB",contentLanguageLocaleLoader:null}},computed:{contentLanguageId(){return Gt(Shopware)},languageRepository(){return this.repositoryFactory.create("language")}},watch:{contentLanguageId(i){this.refreshContentLocale(i)}},created(){this.contentLanguageLocaleLoader=qt(async i=>{let a=new Shopware.Data.Criteria(1,1);return a.addAssociation("locale"),this.languageRepository.get(i,Shopware.Context.api,a)}),this.refreshContentLocale(this.contentLanguageId)},beforeDestroy(){this.contentLanguageLocaleLoader?.cancel()},beforeUnmount(){this.contentLanguageLocaleLoader?.cancel()},methods:{async refreshContentLocale(i){let a=await this.contentLanguageLocaleLoader.load(i);a!==null&&(this.contentLocale=a)}}};function V(i,a){return typeof i=="string"&&i.trim()!==""?i:typeof a=="string"&&/^de(?:[-_]|$)/i.test(a.trim())?Ge["de-DE"]:Ge["en-GB"]}var{Mixin:Vt}=Shopware,We={template:Ne,mixins:[Vt.getByName("cms-element"),q],computed:{plainContent(){return V(this.element?.config?.content?.value,this.contentLocale).replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim()}},created(){this.initElementConfig("mgd-ai-philosophy")}};var qe=`{% block sw_cms_element_config_mgd_ai_philosophy %}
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
`;var{Mixin:Jt}=Shopware,Ve={template:qe,compatConfig:Shopware.compatConfig,emits:["element-update"],mixins:[Jt.getByName("cms-element"),q],computed:{resolvedContent(){return V(this.element?.config?.content?.value,this.contentLocale)}},created(){this.initElementConfig("mgd-ai-philosophy")},methods:{onInput(i){this.element.config.content.value=typeof i=="string"?i:"",this.$emit("element-update",this.element)}}};var Ze=`{% block sw_cms_element_preview_mgd_ai_philosophy %}
<div class="sw-cms-el-preview-mgd-ai-philosophy">
    <strong>{{ $tc('mgd-ai-image-labels.philosophy.label') }}</strong>
    <p>{{ $tc('mgd-ai-image-labels.philosophy.preview') }}</p>
</div>
{% endblock %}
`;var Je={template:Ze};Shopware.Component.register("sw-cms-el-mgd-ai-philosophy",We);Shopware.Component.register("sw-cms-el-config-mgd-ai-philosophy",Ve);Shopware.Component.register("sw-cms-el-preview-mgd-ai-philosophy",Je);Shopware.Service("cmsService").registerCmsElement({name:"mgd-ai-philosophy",label:"mgd-ai-image-labels.philosophy.label",component:"sw-cms-el-mgd-ai-philosophy",configComponent:"sw-cms-el-config-mgd-ai-philosophy",previewComponent:"sw-cms-el-preview-mgd-ai-philosophy",defaultConfig:{content:{source:"static",value:null}}});var Xe=`{% block mgd_ai_settings_index %}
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
`;var Qt="/_action/mgd-ai-image-labels/philosophy-page",me="Authentifizierter Administrationszugriff ist nicht verf\xFCgbar.",ei="Die Philosophie-Seite konnte nicht vorbereitet werden.";async function Ye(i,a){if(typeof i?.post!="function"||typeof a?.getBasicHeaders!="function")throw new TypeError(me);let c;try{c=a.getBasicHeaders()}catch{throw new TypeError(me)}if(c===null||typeof c!="object"||Array.isArray(c))throw new TypeError(me);try{return await i.post(Qt,{},{headers:c})}catch{throw new Error(ei)}}var{Mixin:ti}=Shopware,ii=/^[0-9a-f]{32}$/i;Shopware.Component.register("mgd-ai-settings-index",{template:Xe,inject:["acl","systemConfigApiService"],mixins:[ti.getByName("notification")],data(){return{isLoading:!1,cmsPageId:null}},computed:{canPrepare(){return["system_config:update","cms_page:create","cms_section:create","cms_block:create","cms_slot:create"].every(i=>this.acl.can(i))},cmsPageRoute(){return this.cmsPageId?{name:"sw.cms.detail",params:{id:this.cmsPageId}}:null}},methods:{async preparePage(){if(!(!this.canPrepare||this.isLoading)){this.isLoading=!0,this.cmsPageId=null;try{let i=Shopware.Application.getContainer("init").httpClient,a=await Ye(i,this.systemConfigApiService),c=a?.data?.cmsPageId;if(typeof a?.data?.created!="boolean"||typeof c!="string"||!ii.test(c))throw new TypeError("Unerwartete Antwortstruktur");this.cmsPageId=c,this.createNotificationSuccess({message:this.$tc(a.data.created?"mgd-ai-image-labels.settings.successCreated":"mgd-ai-image-labels.settings.successExisting")})}catch{this.createNotificationError({message:this.$tc("mgd-ai-image-labels.settings.error")})}finally{this.isLoading=!1}}}}});Shopware.Module.register("mgd-ai-settings",{type:"plugin",name:"MGD AI Image Labels",title:"mgd-ai-image-labels.settings.title",description:"mgd-ai-image-labels.settings.description",color:"#b3121f",icon:"regular-sparkles",routes:{index:{component:"mgd-ai-settings-index",path:"index",meta:{parentPath:"sw.settings.index",privilege:"system_config:update"}}},settingsItem:{group:"plugins",to:"mgd.ai.settings.index",icon:"regular-sparkles",privilege:"system_config:update"}});var _n=yt(et());Shopware.Locale.extend("de-DE",Pe);Shopware.Locale.extend("en-GB",Me);})();
