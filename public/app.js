(function () {
'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const v = id => $('#' + id).value;
const FONT = "'Hind Siliguri','Noto Sans Bengali',sans-serif";
const EMO = "'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";
const SKEY = 'pb_state_v1', EKEY = 'pb_expenses_v1';

// অফলাইন/স্ট্যাটিক হোস্টিংয়ের জন্য ডিফল্ট প্রিসেট (server.js-এর /api/presets-এর সমান)
let P = {"slogans":["আপনার ভোট, আপনার অধিকার","উন্নয়ন হবে সবার জন্য","সততা ও নিষ্ঠায় জনসেবা","স্বচ্ছতা, জবাবদিহিতা, উন্নয়ন","একসাথে গড়ি আমাদের ইউনিয়ন","আপনার পাশে, সবসময়","শান্তি, শৃঙ্খলা ও সুশাসন","সবার জন্য শিক্ষা, সবার জন্য স্বাস্থ্য"],"symbols":[{"n":"ফুটবল","e":"⚽"},{"n":"তালা","e":"🔒"},{"n":"মোরগ","e":"🐓"},{"n":"টিউবওয়েল","e":"🚰"},{"n":"আপেল","e":"🍎"},{"n":"ঘুড়ি","e":"🪁"},{"n":"সূর্যমুখী","e":"🌻"},{"n":"হাতপাখা","e":"🪭"},{"n":"আনারস","e":"🍍"}],"reminders":{"poster":["সামাজিক মাধ্যমে প্রচারের খরচও নির্বাচনী ব্যয়ের হিসাবে অন্তর্ভুক্ত করতে হবে।","প্রচার শুরুর আগে সামাজিক যোগাযোগমাধ্যমের অ্যাকাউন্ট আইডি ও ইমেইল রিটার্নিং অফিসারের কাছে জমা দিন।","রঙিন ডিজিটাল পোস্টার শুধু অনলাইনে ব্যবহারের জন্য; ছাপানোর জন্য \"প্রিন্ট\" ট্যাব ব্যবহার করুন।"],"print":["হ্যান্ডবিল/লিফলেট সর্বোচ্চ A4, ব্যানার সর্বোচ্চ ১০ ফুট × ৪ ফুট, ফেস্টুন সর্বোচ্চ ১৮ ইঞ্চি × ২৪ ইঞ্চি।","ছাপানো সামগ্রী শুধু সাদা-কালো হতে হবে; এখানে স্বয়ংক্রিয়ভাবে সাদা-কালো করা হয়।","রাজনৈতিক দলের নাম, দলীয় স্লোগান বা দলীয় নেতার ছবি/নাম ব্যবহার করবেন না।","প্রিন্টিং প্রেসের নাম, ঠিকানা ও ছাপার তারিখ অবশ্যই উল্লেখ করুন।","পরিবেশবান্ধব উপকরণ ব্যবহার করুন; পিভিসি, পলিথিন বা রেক্সিন এড়িয়ে চলুন।","এই পর্দার ছবি প্রুফ হিসেবে ব্যবহার করুন; বড় ব্যানার/ফেস্টুন প্রেসে প্রকৃত মাপে ছাপাতে হবে।"],"slip":["ভোটকেন্দ্র/ভোটের দিনের স্লিপে প্রচারমূলক লেখা বা প্রতীক ব্যবহার না করাই নিরাপদ; ডিফল্টে তা বন্ধ আছে।","প্রতিটি লাইনের ফরম্যাট: নাম, ভোটার নং, কেন্দ্র, বুথ।"],"expense":["প্রেসে ছাপা, সামাজিক মাধ্যমে বুস্ট, ক্যাম্প ও মাইকের সব খরচ লিখে রাখুন।","মাইক/লাউডস্পিকার ব্যবহার দুপুর ১২টা থেকে সূর্যাস্ত পর্যন্ত — সময়সীমা নির্বাচন কমিশনের সর্বশেষ নির্দেশনার সঙ্গে মিলিয়ে নিন।","এই হিসাব আপনার ব্রাউজারেই (localStorage) থাকে; নিয়মিত CSV ডাউনলোড করে রাখুন।"],"general":"এই টুলের তথ্য সহায়ক মাত্র। আচরণবিধির সর্বশেষ নির্দেশনা নির্বাচন কমিশন ও রিটার্নিং অফিসারের কাছ থেকে নিশ্চিত হয়ে নিন।"}};
const THEMES = { green:['#0b6b3a','#27b06a'], red:['#8e1b1b','#e05555'], blue:['#12306b','#3b7ee0'], saffron:['#a8480a','#f5a623'] };
const S = { tab: 'info', photo: null, symImg: null };
const FIELDS = ['name','pos','posCustom','union','greet','slogan','sloganCustom','credit','creditText','nameColor','nameSize','theme','bg','circle','zoom','px','py','sym','pType','press','pressAddr','pressDate','slipText','slipPromo','slipBW'];
const DEMO_SLIPS = 'মোঃ রহিম উদ্দিন, ০১২৩৪৫, সদর সরকারি প্রাথমিক বিদ্যালয়, বুথ ১\nফাতেমা বেগম, ০১২৩৪৬, সদর সরকারি প্রাথমিক বিদ্যালয়, বুথ ২\nআবুল কালাম, ০১২৩৪৭, পূর্বপাড়া উচ্চ বিদ্যালয়, বুথ ১\nসালমা খাতুন, ০১২৩৪৮, পূর্বপাড়া উচ্চ বিদ্যালয়, বুথ ৩';
const DEMO_EXP = [
  {date:'2026-12-01',cat:'প্রেস/মুদ্রণ',desc:'হ্যান্ডবিল ৫,০০০ কপি',amt:6500},
  {date:'2026-12-03',cat:'সোশ্যাল মিডিয়া প্রচার',desc:'ফেসবুক পোস্ট বুস্ট',amt:2000},
  {date:'2026-12-05',cat:'ক্যাম্প',desc:'নির্বাচনী ক্যাম্প ভাড়া ও চেয়ার',amt:3500},
  {date:'2026-12-06',cat:'মাইক/লাউডস্পিকার',desc:'মাইক ভাড়া (দুপুর থেকে সূর্যাস্ত)',amt:1800}
];
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bn = n => Number(n).toLocaleString('bn-BD');

/* ---------- state ---------- */
function save() {
  const o = {};
  FIELDS.forEach(id => { const e = $('#' + id); o[id] = e.type === 'checkbox' ? e.checked : e.value; });
  try { localStorage.setItem(SKEY, JSON.stringify(o)); } catch (e) {}
}
function load() {
  let o = null;
  try { o = JSON.parse(localStorage.getItem(SKEY)); } catch (e) {}
  if (o) FIELDS.forEach(id => { if (id in o) { const e = $('#' + id); if (e.type === 'checkbox') e.checked = o[id]; else e.value = o[id]; } });
  if (!v('slipText')) $('#slipText').value = DEMO_SLIPS;
  if (!v('pressDate')) $('#pressDate').value = new Date().toISOString().slice(0, 10);
}

/* ---------- presets ---------- */
function fillPresets() {
  const sel = $('#slogan'), cur = sel.value;
  sel.innerHTML = P.slogans.map(s => `<option>${esc(s)}</option>`).join('') + '<option value="custom">নিজের স্লোগান লিখুন</option><option value="">— স্লোগান ছাড়া —</option>';
  if (cur) sel.value = cur;
  $('#gallery').innerHTML = P.symbols.map((s, i) => `<button type="button" data-i="${i}"><span>${s.e}</span>${esc(s.n)}</button>`).join('');
  const R = P.reminders || {};
  const li = a => (a || []).map(t => `<li>${esc(t)}</li>`).join('');
  $('#rem-poster').innerHTML = li(R.poster);
  $('#rem-print').innerHTML = li(R.print);
  $('#rem-slip').innerHTML = li(R.slip);
  $('#rem-exp').innerHTML = li(R.expense);
  $('#generalNote').textContent = R.general || '';
}
function syncUI() {
  $('#posCustomWrap').classList.toggle('hide', v('pos') !== 'custom');
  $('#sloganCustomWrap').classList.toggle('hide', v('slogan') !== 'custom');
  $$('#gallery button').forEach(b => b.classList.toggle('on', b.dataset.i === v('sym')));
  $('#cv').classList.toggle('drag', $('#dragMode').checked);
}

/* ---------- canvas drawing ---------- */
function dims() {
  if (S.tab !== 'print') return [1080, 1350, 'poster'];
  const t = v('pType');
  return t === 'banner' ? [2000, 800, 'banner'] : t === 'festoon' ? [900, 1200, 'festoon'] : [1240, 1754, 'a4'];
}
function rr(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function wrap(c, text, maxW) {
  const out = [];
  String(text).split('\n').forEach(par => {
    let line = '';
    par.split(' ').forEach(w => { const t = line ? line + ' ' + w : w; if (c.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; });
    out.push(line);
  });
  return out;
}
function para(c, text, x, y, maxW, lh) { wrap(c, text, maxW).forEach((l, i) => c.fillText(l, x, y + i * lh)); return wrap(c, text, maxW).length; }
function fit(c, text, weight, size, maxW) {
  c.font = `${weight} ${size}px ${FONT}`;
  while (c.measureText(text).width > maxW && size > 12) { size -= 2; c.font = `${weight} ${size}px ${FONT}`; }
  return size;
}
function photoBox(c, cx, cy, w, h, circle, ink, lw) {
  const path = () => { c.beginPath(); if (circle) c.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2); else rr(c, cx - w / 2, cy - h / 2, w, h, w * 0.05); };
  c.save(); path(); c.clip();
  if (S.photo) {
    const im = S.photo, sc = Math.max(w / im.width, h / im.height) * (+v('zoom'));
    const dw = im.width * sc, dh = im.height * sc;
    c.drawImage(im, cx - dw / 2 + (+v('px')) / 100 * w / 2, cy - dh / 2 + (+v('py')) / 100 * h / 2, dw, dh);
  } else {
    c.fillStyle = '#d8dcd9'; c.fillRect(cx - w / 2, cy - h / 2, w, h);
    c.fillStyle = '#6b756f'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `600 ${w * 0.09}px ${FONT}`; c.fillText('ছবি আপলোড করুন', cx, cy);
  }
  c.restore();
  path(); c.lineWidth = lw; c.strokeStyle = ink; c.stroke();
}
function symLabel() { const i = v('sym'); return i === 'custom' ? 'নিজস্ব প্রতীক' : (P.symbols[+i] || {n: ''}).n; }
function drawSym(c, cx, cy, r, ink, lw) {
  c.save(); c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fillStyle = '#fff'; c.fill(); c.clip();
  if (v('sym') === 'custom' && S.symImg) {
    const im = S.symImg, sc = Math.max(2 * r / im.width, 2 * r / im.height);
    c.drawImage(im, cx - im.width * sc / 2, cy - im.height * sc / 2, im.width * sc, im.height * sc);
  } else {
    const s = P.symbols[+v('sym')] || P.symbols[0];
    c.fillStyle = '#000'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `${r * 1.15}px ${EMO}`; c.fillText(s.e, cx, cy + r * 0.06);
  }
  c.restore();
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.lineWidth = lw; c.strokeStyle = ink; c.stroke();
}
function pill(c, text, cx, cy, size, fill, stroke, color) {
  c.font = `600 ${size}px ${FONT}`;
  const tw = c.measureText(text).width, w = tw + size * 1.6, h = size * 1.7;
  rr(c, cx - w / 2, cy - h / 2, w, h, h / 2);
  if (fill) { if (fill === '#ffd54a') { const g = c.createLinearGradient(0, cy - h / 2, 0, cy + h / 2); g.addColorStop(0, '#fff0a8'); g.addColorStop(0.5, '#ffd54a'); g.addColorStop(1, '#e0a100'); c.fillStyle = g; } else c.fillStyle = fill; c.fill(); }
  if (stroke) { c.lineWidth = Math.max(2, size * 0.08); c.strokeStyle = stroke; c.stroke(); }
  c.fillStyle = color; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, cx, cy + size * 0.04);
}
function bw(c, W, H) {
  const d = c.getImageData(0, 0, W, H), a = d.data;
  for (let i = 0; i < a.length; i += 4) {
    let g = 0.299 * a[i] + 0.587 * a[i + 1] + 0.114 * a[i + 2];
    g = (g - 128) * 1.15 + 128; g = g < 0 ? 0 : g > 255 ? 255 : g;
    a[i] = a[i + 1] = a[i + 2] = g;
  }
  c.putImageData(d, 0, 0);
}
/* ---------- background art (মসজিদ, ধানক্ষেত, গ্রাম, নদী) ---------- */
const BG = {
  mix: { pat: 1, mosque: 1, palms: 1, huts: 1, birds: 1 },
  village: { palms: 1, huts: 2, birds: 1 },
  mosque: { pat: 2, mosque: 2, stars: 1, palms: 1 },
  river: { palms: 1, huts: 1, river: 1, boat: 1, shapla: 1, birds: 1 },
  plain: {}
};
function star8(c, x, y, r) { c.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 - Math.PI / 2, q = i % 2 ? r * 0.62 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); }
function crescent(c, x, y, r, col) { c.beginPath(); c.arc(x, y, r, 0, 7); c.arc(x + r * 0.4, y - r * 0.05, r * 0.82, 0, 7); c.fillStyle = col; c.fill('evenodd'); }
function wavy(c, W, H, y, amp, ph, fill) { c.beginPath(); c.moveTo(0, H); c.lineTo(0, y); for (let x = 0; x <= W; x += W / 40) c.lineTo(x, y + Math.sin(x / W * 8 + ph) * amp); c.lineTo(W, H); c.closePath(); c.fillStyle = fill; c.fill(); }
function arch(c, x, y, w, h) { c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w / 2, y - h + w / 2); c.arc(x, y - h + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w / 2, y); c.closePath(); c.fill(); }
function mosque(c, cx, y, s, col, lite) {
  c.fillStyle = col;
  c.fillRect(cx - 3.2 * s, y - 2.4 * s, 6.4 * s, 2.4 * s);
  c.beginPath(); c.arc(cx, y - 2.4 * s, 1.9 * s, Math.PI, 0); c.fill();
  c.fillRect(cx - 0.1 * s, y - 5.1 * s, 0.2 * s, 0.8 * s); crescent(c, cx, y - 5.5 * s, 0.4 * s, col);
  [-2.4, 2.4].forEach(d => { c.beginPath(); c.arc(cx + d * s, y - 2.4 * s, 0.9 * s, Math.PI, 0); c.fill(); });
  [-4.4, 4.4].forEach(d => { const x = cx + d * s; c.fillRect(x - 0.35 * s, y - 6 * s, 0.7 * s, 6 * s); c.fillRect(x - 0.6 * s, y - 4.4 * s, 1.2 * s, 0.28 * s); c.fillRect(x - 0.6 * s, y - 6 * s, 1.2 * s, 0.28 * s); c.beginPath(); c.arc(x, y - 6.28 * s, 0.5 * s, Math.PI, 0); c.fill(); c.fillRect(x - 0.05 * s, y - 7.3 * s, 0.1 * s, 0.7 * s); });
  c.fillStyle = lite; [-2.4, -1.2, 1.2, 2.4].forEach(d => arch(c, cx + d * s, y - 0.2 * s, 0.6 * s, 1.5 * s)); arch(c, cx, y, 1.1 * s, 1.9 * s);
}
function palm(c, x, y, h, col) {
  c.strokeStyle = col; c.lineCap = 'round'; c.lineWidth = h * 0.05;
  const tx = x + h * 0.08, ty = y - h;
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + h * 0.12, y - h * 0.5, tx, ty); c.stroke();
  c.lineWidth = h * 0.028;
  [0.25, 0.7, 1.2].forEach(a => [Math.PI + a, 2 * Math.PI - a].forEach(t => { const ex = tx + Math.cos(t) * h * 0.42, ey = ty + Math.sin(t) * h * 0.2 + h * 0.14; c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + Math.cos(t) * h * 0.22, ty + Math.sin(t) * h * 0.3 - h * 0.04, ex, ey); c.stroke(); }));
  c.fillStyle = col; c.beginPath(); c.arc(tx - h * 0.03, ty + h * 0.04, h * 0.03, 0, 7); c.arc(tx + h * 0.03, ty + h * 0.05, h * 0.03, 0, 7); c.fill();
}
function hut(c, x, y, s, col, lite) {
  c.fillStyle = col; c.fillRect(x - s, y - 0.8 * s, 2 * s, 0.8 * s);
  c.beginPath(); c.moveTo(x - 1.5 * s, y - 0.7 * s); c.lineTo(x, y - 1.9 * s); c.lineTo(x + 1.5 * s, y - 0.7 * s); c.closePath(); c.fill();
  c.fillStyle = lite; c.fillRect(x - 0.22 * s, y - 0.55 * s, 0.44 * s, 0.55 * s);
}
function boat(c, x, y, s, col, sail) {
  c.fillStyle = col; c.beginPath(); c.moveTo(x - 3.4 * s, y - 0.9 * s); c.quadraticCurveTo(x - 1.5 * s, y + 0.2 * s, x, y + 0.5 * s); c.quadraticCurveTo(x + 1.5 * s, y + 0.2 * s, x + 3.4 * s, y - 0.9 * s); c.quadraticCurveTo(x, y - 0.4 * s, x - 3.4 * s, y - 0.9 * s); c.fill();
  c.fillRect(x - 0.06 * s, y - 5.2 * s, 0.12 * s, 4.5 * s);
  c.fillStyle = sail; c.beginPath(); c.moveTo(x + 0.2 * s, y - 5 * s); c.quadraticCurveTo(x + 2.8 * s, y - 3 * s, x + 2.6 * s, y - 1.2 * s); c.lineTo(x + 0.2 * s, y - 1.2 * s); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x - 0.2 * s, y - 4.6 * s); c.quadraticCurveTo(x - 1.8 * s, y - 3 * s, x - 2 * s, y - 1.2 * s); c.lineTo(x - 0.2 * s, y - 1.2 * s); c.closePath(); c.fill();
}
function shapla(c, x, y, r, print) {
  c.fillStyle = print ? 'rgba(0,0,0,.25)' : '#2e8b3e'; c.beginPath(); c.ellipse(x, y + r * 0.2, r * 1.1, r * 0.4, 0, 0, 7); c.fill();
  for (let i = 0; i < 9; i++) { c.save(); c.translate(x, y); c.rotate((i - 4) * 0.33); c.beginPath(); c.ellipse(0, -r * 0.5, r * 0.17, r * 0.5, 0, 0, 7); c.fillStyle = '#fff'; c.fill(); c.lineWidth = r * 0.03; c.strokeStyle = print ? '#000' : '#e58aa8'; c.stroke(); c.restore(); }
  c.fillStyle = print ? '#000' : '#ffd23f'; c.beginPath(); c.arc(x, y - r * 0.05, r * 0.12, 0, 7); c.fill();
}
function birds(c, W, H, col) {
  c.strokeStyle = col; c.lineWidth = W * 0.004; c.lineCap = 'round';
  [[.16, .1, .022], [.22, .135, .016], [.8, .11, .02], [.86, .15, .014], [.3, .07, .013]].forEach(b => { const x = W * b[0], y = H * b[1], s = W * b[2]; c.beginPath(); c.moveTo(x - s, y); c.quadraticCurveTo(x - s / 2, y - s * 0.7, x, y); c.quadraticCurveTo(x + s / 2, y - s * 0.7, x + s, y); c.stroke(); });
}
function scene(c, W, H, kind, print, style) {
  if (style === 'plain') return;
  const f = BG[style] || BG.mix, wide = kind === 'banner';
  const h0 = H * (wide ? 0.72 : 0.85), u = wide ? H : W * 0.8;
  const dk = print ? '#6e6e6e' : '#0c4a2a', md = print ? '#d2d2d2' : '#17803f', lite = print ? '#fff' : '#ffe9a3';
  const wl = a => print ? `rgba(0,0,0,${a * 0.7})` : `rgba(255,255,255,${a})`;
  c.save(); c.beginPath(); c.rect(0, 0, W, H); c.clip();
  const sx = W * 0.5, sy = h0 - H * 0.02, g = c.createRadialGradient(sx, sy, 0, sx, sy, u * 0.9);
  if (print) { g.addColorStop(0, 'rgba(0,0,0,.10)'); g.addColorStop(1, 'rgba(0,0,0,0)'); }
  else { g.addColorStop(0, 'rgba(255,238,160,.95)'); g.addColorStop(0.25, 'rgba(255,200,80,.5)'); g.addColorStop(1, 'rgba(255,200,80,0)'); }
  c.fillStyle = g; c.fillRect(0, 0, W, h0 + H * 0.02);
  if (!print) { const sg = c.createRadialGradient(sx, sy, 0, sx, sy, u * 0.1); sg.addColorStop(0, '#fffbe0'); sg.addColorStop(0.6, '#ffe27a'); sg.addColorStop(1, 'rgba(255,200,80,0)'); c.fillStyle = sg; c.beginPath(); c.arc(sx, sy, u * 0.1, 0, 7); c.fill(); }
  c.strokeStyle = wl(0.13); c.lineWidth = u * 0.01;
  for (let i = 0; i <= 18; i++) { const a = Math.PI + i * Math.PI / 18; c.beginPath(); c.moveTo(sx + Math.cos(a) * u * 0.2, sy + Math.sin(a) * u * 0.2); c.lineTo(sx + Math.cos(a) * W * 1.4, sy + Math.sin(a) * W * 1.4); c.stroke(); }
  if (f.pat) { const st = u * 0.12; c.strokeStyle = wl(f.pat === 2 ? 0.2 : 0.1); c.lineWidth = Math.max(1.5, u * 0.003); for (let r = 0; r * st < h0 + st; r++) for (let x = (r % 2 ? st / 2 : 0); x < W + st; x += st) { star8(c, x, r * st + st / 2, st * 0.48); c.stroke(); } }
  if (f.stars) { crescent(c, W * 0.84, H * (wide ? 0.2 : 0.11), u * 0.075, print ? 'rgba(0,0,0,.55)' : '#ffd54a'); [[.7, .07], [.93, .2], [.62, .15]].forEach(p => { star8(c, W * p[0], H * p[1], u * 0.018); c.fillStyle = print ? 'rgba(0,0,0,.5)' : '#fff3b0'; c.fill(); }); }
  if (f.birds) birds(c, W, H, wl(0.8));
  wavy(c, W, H, h0 - H * 0.035, H * 0.012, 0, md);
  wavy(c, W, H, h0 - H * 0.008, H * 0.008, 2, dk);
  const mx = wide || f.mosque === 2 ? W * 0.5 : W * 0.3;
  if (f.mosque) mosque(c, mx, h0, (wide ? H * 0.05 : W * 0.03) * (f.mosque === 2 ? 1.7 : 1), dk, lite);
  const ph = wide ? H * 0.42 : H * 0.2;
  if (f.palms) (wide ? [.27, .32, .73, .78] : [.05, .12, .88, .95]).forEach((x, i) => palm(c, W * x, h0 + H * 0.01, ph * (i % 2 ? 0.8 : 1), dk));
  if (f.huts) (wide ? [.62] : [.66, .75]).forEach((x, i) => hut(c, W * x, h0 + H * 0.004, (wide ? H : W) * (f.huts === 2 ? 0.035 : 0.026) * (i ? 0.8 : 1), dk, lite));
  if (f.river) {
    const w = c.createLinearGradient(0, h0, 0, H);
    if (print) { w.addColorStop(0, '#f2f2f2'); w.addColorStop(1, '#c2c2c2'); } else { w.addColorStop(0, '#79d0ee'); w.addColorStop(0.5, '#2a86bd'); w.addColorStop(1, '#0f4a7c'); }
    c.fillStyle = w; c.fillRect(0, h0, W, H - h0);
    c.strokeStyle = wl(0.28); c.lineWidth = Math.max(2, u * 0.0035);
    for (let k = 0; k < 9; k++) { const y = h0 + (H - h0) * (k + 0.6) / 9.5; c.beginPath(); for (let x = 0; x <= W; x += W / 60) c.lineTo(x, y + Math.sin(x / W * 22 + k) * H * 0.004); c.stroke(); }
    if (f.boat) boat(c, wide ? W * 0.62 : W * 0.28, h0 + (H - h0) * 0.32, u * 0.04, dk, '#fff');
    if (f.shapla) [[wide ? 0.1 : 0.62, 0.88, 0.05], [wide ? 0.93 : 0.1, 0.94, 0.045]].forEach(p => shapla(c, W * p[0], H * p[1], u * p[2], print));
  } else {
    const gg = c.createLinearGradient(0, h0, 0, H);
    if (print) { gg.addColorStop(0, '#f2f2f2'); gg.addColorStop(1, '#bdbdbd'); } else { gg.addColorStop(0, '#8fcf4a'); gg.addColorStop(0.45, '#2fa14c'); gg.addColorStop(1, '#0b5a2a'); }
    c.fillStyle = gg; c.fillRect(0, h0, W, H - h0);
    c.save(); c.beginPath(); c.rect(0, h0, W, H - h0); c.clip();
    c.strokeStyle = wl(0.18); c.lineWidth = Math.max(2, u * 0.004);
    for (let i = -16; i <= 16; i++) { c.beginPath(); c.moveTo(W / 2 + i * W * 0.012, h0); c.lineTo(W / 2 + i * W * 0.14, H); c.stroke(); }
    c.strokeStyle = wl(0.14);
    for (let k = 1; k < 7; k++) { const y = h0 + (H - h0) * Math.pow(k / 7, 1.7); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    c.restore();
  }
  if (!print && !f.river) {
    const r2 = rng(11); c.save(); c.beginPath(); c.rect(0, h0, W, H - h0); c.clip(); c.lineCap = 'round';
    for (let i = 0; i < 90; i++) { const x = r2() * W, t = Math.pow(r2(), 0.7), y = h0 + (H - h0) * (0.15 + 0.85 * t), sz = u * (0.02 + 0.07 * t); c.strokeStyle = i % 2 ? '#c8f07a' : '#0f6a35'; c.lineWidth = Math.max(2, sz * 0.07); for (let b = -1; b <= 1; b++) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + b * sz * 0.25, y - sz * 0.6, x + b * sz * 0.5, y - sz); c.stroke(); } }
    c.restore();
  }
  c.restore();
}
function panel(c, W, H, kind, print, hasS) {
  const U = Math.min(W, H);
  const gl = c.createLinearGradient(0, H * 0.5, 0, H * 0.92); gl.addColorStop(0, 'rgba(14,78,46,.66)'); gl.addColorStop(1, 'rgba(4,26,15,.62)');
  const gs = c.createLinearGradient(0, 0, W, 0); gs.addColorStop(0, '#ffe8a0'); gs.addColorStop(0.5, '#d9a400'); gs.addColorStop(1, '#ffe8a0');
  c.save(); c.fillStyle = print ? (kind === 'banner' ? 'rgba(255,255,255,.62)' : 'rgba(255,255,255,.76)') : gl;
  c.strokeStyle = print ? '#000' : gs; c.lineWidth = U * (print ? 0.004 : 0.005);
  if (kind === 'banner') { const pr = H * 0.31, pcx = pr + H * 0.1, sr = H * 0.26, scx = W - sr - H * 0.08, x0 = pcx + pr + H * 0.04, x1 = scx - sr - H * 0.03; rr(c, x0, H * 0.05, x1 - x0, H * 0.86, H * 0.04); }
  else rr(c, W * 0.05, H * (print ? 0.545 : 0.55), W * 0.9, H * (print ? 0.29 : 0.232), W * 0.04);
  c.fill(); c.stroke();
  if (!print && kind === 'poster') { c.save(); c.lineWidth = U * 0.0018; c.strokeStyle = 'rgba(255,224,130,.4)'; rr(c, W * 0.062, H * 0.55 + W * 0.012, W * 0.876, H * 0.232 - W * 0.024, W * 0.03); c.stroke(); star8(c, W / 2, H * 0.55, W * 0.026); c.fillStyle = '#ffd54a'; c.fill(); c.beginPath(); c.arc(W / 2, H * 0.55, W * 0.01, 0, 7); c.fillStyle = '#0c4a2a'; c.fill(); c.restore(); }
  if (!print && kind === 'poster' && hasS) { rr(c, W * 0.045, H * 0.79, W * 0.58, H * 0.108, W * 0.035); c.fill(); c.stroke(); }
  if (print) { c.fillStyle = 'rgba(255,255,255,.93)'; c.fillRect(0, H * (kind === 'banner' ? 0.915 : 0.935), W, H); }
  c.restore();
}
function border(c, W, H, print) {
  const U = Math.min(W, H), m = U * 0.02, m2 = m + U * 0.016, col = print ? '#000' : '#ffd54a', mid = (m + m2) / 2;
  c.save(); c.strokeStyle = col; c.fillStyle = col;
  c.lineWidth = U * 0.007; rr(c, m, m, W - 2 * m, H - 2 * m, U * 0.02); c.stroke();
  c.lineWidth = U * 0.0025; rr(c, m2, m2, W - 2 * m2, H - 2 * m2, U * 0.012); c.stroke();
  const st = U * 0.04, r = U * 0.006, dia = (x, y) => { c.beginPath(); c.moveTo(x, y - r); c.lineTo(x + r, y); c.lineTo(x, y + r); c.lineTo(x - r, y); c.closePath(); c.fill(); };
  for (let x = m2 + st * 1.5; x < W - m2 - st; x += st) { dia(x, mid); dia(x, H - mid); }
  for (let y = m2 + st * 1.5; y < H - m2 - st; y += st) { dia(mid, y); dia(W - mid, y); }
  [[m2, m2], [W - m2, m2], [m2, H - m2], [W - m2, H - m2]].forEach(p => { star8(c, p[0], p[1], U * 0.03); c.fill(); c.beginPath(); c.arc(p[0], p[1], U * 0.011, 0, 7); c.fillStyle = print ? '#fff' : '#0c4a2a'; c.fill(); c.fillStyle = col; });
  if (print) { c.beginPath(); c.arc(W / 2, m, U * 0.03, 0, 7); c.fillStyle = '#fff'; c.fill(); c.lineWidth = U * 0.005; c.stroke(); star8(c, W / 2, m, U * 0.022); c.fillStyle = '#000'; c.fill(); }
  c.restore();
}
function ring(c, cx, cy, rx, ry, u, circle, print) {
  c.save(); const col = print ? '#000' : '#ffd54a'; c.strokeStyle = col; c.fillStyle = col; c.lineWidth = u * 0.012;
  if (!print) { c.shadowColor = 'rgba(255,230,120,.9)'; c.shadowBlur = u * 0.05; }
  c.beginPath();
  if (circle) c.ellipse(cx, cy, rx + u * 0.012, ry + u * 0.012, 0, 0, 7); else rr(c, cx - rx - u * 0.02, cy - ry - u * 0.02, 2 * rx + u * 0.04, 2 * ry + u * 0.04, u * 0.06);
  c.stroke(); c.shadowBlur = 0;
  if (circle) for (let i = 0; i < 44; i++) { const a = i * Math.PI / 22; c.beginPath(); c.arc(cx + Math.cos(a) * (rx + u * 0.035), cy + Math.sin(a) * (ry + u * 0.035), u * 0.0055, 0, 7); c.fill(); }
  c.restore();
}

/* ---------- extra polish: bunting, sparkles, clouds ---------- */
function rng(seed) { let q = seed; return () => (q = (q * 16807) % 2147483647) / 2147483647; }
function sparkle(c, x, y, r) { c.beginPath(); c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y); c.quadraticCurveTo(x, y, x, y + r); c.quadraticCurveTo(x, y, x - r, y); c.quadraticCurveTo(x, y, x, y - r); c.closePath(); c.fill(); }
function cloud(c, x, y, s) { c.beginPath(); [[0, 0, 1], [1, 0.15, 0.8], [-1, 0.2, 0.75], [0.5, -0.35, 0.7], [-0.5, -0.25, 0.6]].forEach(a => { const r = a[2] * s * 0.5; c.moveTo(x + a[0] * s + r, y + a[1] * s); c.arc(x + a[0] * s, y + a[1] * s, r, 0, 7); }); c.fill(); }
function decor(c, W, H, kind, print) {
  if (print || kind !== 'poster') return;
  const r = rng(7);
  c.save(); c.fillStyle = 'rgba(255,255,255,.10)'; cloud(c, W * 0.2, H * 0.2, W * 0.09); cloud(c, W * 0.82, H * 0.27, W * 0.075); cloud(c, W * 0.12, H * 0.42, W * 0.06);
  for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * H * 0.56, sz = W * (0.004 + r() * 0.008); c.fillStyle = i % 3 ? 'rgba(255,255,255,.55)' : 'rgba(255,224,130,.85)'; sparkle(c, x, y, sz); }
  const cols = ['#ffd54a', '#ffffff', '#ff7b5c', '#7fe0a5'], y0 = H * 0.036, sag = H * 0.02;
  [[0.05, 0.3], [0.7, 0.95]].forEach(sp => {
    const xa = W * sp[0], xb = W * sp[1];
    c.strokeStyle = 'rgba(255,224,130,.9)'; c.lineWidth = W * 0.003; c.beginPath();
    for (let i = 0; i <= 40; i++) { const t = i / 40, x = xa + t * (xb - xa), y = y0 + Math.sin(t * Math.PI) * sag; if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke();
    for (let i = 1; i < 7; i++) { const t = i / 7, x = xa + t * (xb - xa), y = y0 + Math.sin(t * Math.PI) * sag, w = W * 0.018, h = H * 0.026; c.fillStyle = cols[i % 4]; c.beginPath(); c.moveTo(x - w, y); c.lineTo(x + w, y); c.lineTo(x, y + h); c.closePath(); c.fill(); }
  });
  c.restore();
}
function info() {
  const pos = v('pos') === 'custom' ? v('posCustom') : v('pos');
  const slogan = v('slogan') === 'custom' ? v('sloganCustom') : v('slogan');
  return { name: v('name') || 'প্রার্থীর নাম', pos, union: v('union'), greet: v('greet'), slogan,
    credit: v('credit') ? (v('credit') + ' ' + v('creditText')).trim() : '', circle: $('#circle').checked };
}
function render() {
  const [W, H, kind] = dims(), cv = $('#cv');
  cv.width = W; cv.height = H;
  const c = cv.getContext('2d'), print = kind !== 'poster', I = info();
  const ink = print ? '#000' : '#fff', nameCol = print ? '#000' : v('nameColor');
  const U = Math.min(W, H);
  if (print) { c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); }
  else { const t = THEMES[v('theme')] || THEMES.green, g = c.createLinearGradient(0, 0, W * 0.4, H); g.addColorStop(0, t[0]); g.addColorStop(1, t[1]); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  scene(c, W, H, kind, print, v('bg'));
  decor(c, W, H, kind, print);
  panel(c, W, H, kind, print, !!I.slogan);
  border(c, W, H, print);
  const press = v('press') || 'মুদ্রণালয়ের নাম', addr = v('pressAddr') || 'ঠিকানা';
  const footer = `মুদ্রণ: ${press}, ${addr} | ছাপার তারিখ: ${v('pressDate')}`;

  if (kind === 'banner') {
    const pr = H * 0.31, pcx = pr + H * 0.1, sr = H * 0.26, scx = W - sr - H * 0.08, tx = (pcx + pr + scx - sr) / 2, tw = scx - sr - pcx - pr - H * 0.1;
    ring(c, pcx, H * 0.48, pr, I.circle ? pr : pr * 1.15, H, I.circle, print);
    photoBox(c, pcx, H * 0.48, pr * 2, I.circle ? pr * 2 : pr * 2.3, I.circle, '#000', H * 0.012);
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#000';
    if (I.greet) { c.font = `600 ${fit(c, I.greet, 600, H * 0.08, tw)}px ${FONT}`; c.fillText(I.greet, tx, H * 0.12); }
    const ns = fit(c, I.name, 700, +v('nameSize') / 90 * H * 0.17, tw); c.fillStyle = '#000'; c.fillText(I.name, tx, H * 0.34);
    pill(c, I.pos, tx, H * 0.53, fit(c, I.pos, 600, H * 0.07, tw * 0.9), null, '#000', '#000');
    c.fillStyle = '#000'; c.font = `500 ${fit(c, I.union, 500, H * 0.065, tw)}px ${FONT}`; c.fillText(I.union, tx, H * 0.67);
    c.font = `600 ${fit(c, I.slogan, 600, H * 0.075, tw)}px ${FONT}`; c.fillText(I.slogan, tx, H * 0.775);
    if (I.credit) { c.font = `500 ${fit(c, I.credit, 500, H * 0.045, tw)}px ${FONT}`; c.fillText(I.credit, tx, H * 0.872); }
    drawSym(c, scx, H * 0.46, sr, '#000', H * 0.012);
    c.font = `600 ${H * 0.045}px ${FONT}`; c.fillStyle = '#000'; c.fillText('প্রতীক: ' + symLabel(), scx, H * 0.46 + sr + H * 0.07);
    c.font = `${fit(c, footer, 400, H * 0.035, W * 0.9)}px ${FONT}`; c.fillText(footer, W / 2, H * 0.937);
  } else {
    c.textAlign = 'center'; c.textBaseline = 'middle';
    if (I.greet) { c.fillStyle = ink; c.font = `600 ${fit(c, I.greet, 600, W * 0.045, print ? W * 0.86 : W * 0.38)}px ${FONT}`; c.fillText(I.greet, W / 2, H * 0.055); }
    const pw = W * 0.46, ph = I.circle ? pw : pw * 1.2;
    ring(c, W / 2, H * 0.305, pw / 2, ph / 2, W, I.circle, print);
    photoBox(c, W / 2, H * 0.305, pw, ph, I.circle, ink, W * 0.01);
    const nameSize = +v('nameSize') / 90 * W * 0.085;
    c.fillStyle = nameCol; c.textAlign = 'center';
    if (!print) { c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = W * 0.01; c.shadowOffsetY = W * 0.004; }
    c.font = `700 ${fit(c, I.name, 700, nameSize, W * 0.9)}px ${FONT}`; if (!print) { c.lineJoin = 'round'; c.lineWidth = W * 0.009; c.strokeStyle = 'rgba(8,40,22,.8)'; c.strokeText(I.name, W / 2, H * 0.60); } c.fillText(I.name, W / 2, H * 0.60);
    c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0;
    pill(c, I.pos, W / 2, H * 0.665, fit(c, I.pos, 600, W * 0.042, W * 0.78), print ? null : '#ffd54a', print ? '#000' : null, print ? '#000' : '#14301f');
    c.fillStyle = ink; c.textAlign = 'center'; c.font = `500 ${fit(c, I.union, 500, W * 0.042, W * 0.9)}px ${FONT}`; c.fillText(I.union, W / 2, H * (print ? 0.725 : 0.716));
    if (I.slogan && print) { c.font = `600 ${W * 0.05}px ${FONT}`; const L = wrap(c, '“' + I.slogan + '”', W * 0.84); L.forEach((l, i) => c.fillText(l, W / 2, H * (print ? 0.77 : 0.785) + i * W * 0.064)); }
    if (!print) {
      if (I.credit) { c.fillStyle = '#ffe9a3'; c.textAlign = 'center'; c.font = `500 ${fit(c, I.credit, 500, W * 0.034, W * 0.8)}px ${FONT}`; c.fillText(I.credit, W / 2, H * 0.757); }
      if (I.slogan) { let fs = W * 0.046, L; do { c.font = `600 ${fs}px ${FONT}`; L = wrap(c, '“' + I.slogan + '”', W * 0.52); } while (L.length > 2 && (fs -= W * 0.002) > W * 0.03); c.fillStyle = '#fff'; c.textAlign = 'center'; const lh = fs * 1.3, y0 = H * 0.844 - (L.length - 1) * lh / 2; L.forEach((l, k) => c.fillText(l, W * 0.335, y0 + k * lh)); }
    }
    if (print) {
      const sr = W * 0.085, scx = W * 0.82, scy = H - W * (print ? 0.2 : 0.15);
      drawSym(c, scx, scy - W * 0.01, sr, ink, W * 0.007);
      c.fillStyle = ink; c.textAlign = 'center'; c.font = `600 ${W * 0.03}px ${FONT}`; c.fillText('প্রতীক: ' + symLabel(), scx, scy + sr + W * 0.005);
    } else {
      const sr = W * 0.11, scx = W * 0.775, scy = H * 0.862, cta = 'ভোট দিন: ' + symLabel() + ' প্রতীকে';
      c.save(); c.shadowColor = 'rgba(255,226,120,.95)'; c.shadowBlur = W * 0.05; c.fillStyle = '#ffd54a'; c.beginPath();
      for (let k = 0; k < 48; k++) { const a2 = k * Math.PI / 24, q = k % 2 ? sr * 1.12 : sr * 1.25; c.lineTo(scx + Math.cos(a2) * q, scy + Math.sin(a2) * q); }
      c.closePath(); c.fill(); c.restore();
      [[-1.25, -0.85, 1], [1.28, -0.75, 0.8], [-1.15, 0.8, 0.7]].forEach((q, k) => { c.fillStyle = k % 2 ? '#fff' : '#ffe9a3'; sparkle(c, scx + q[0] * sr, scy + q[1] * sr, W * 0.016 * q[2]); });
      c.beginPath(); c.arc(scx, scy, sr * 1.07, 0, 7); c.fillStyle = '#0c4a2a'; c.fill();
      drawSym(c, scx, scy, sr, '#ffd54a', W * 0.012);
      pill(c, cta, W * 0.335, H * 0.935, fit(c, cta, 600, W * 0.04, W * 0.5), '#ffd54a', null, '#3a2a00');
    }
    if (print && I.credit) { const fs = fit(c, I.credit, 500, W * 0.036, W * 0.5); c.font = `500 ${fs}px ${FONT}`; const cw = c.measureText(I.credit).width + W * 0.06, cy = H * 0.9 - W * 0.01; rr(c, W * 0.05, cy - W * 0.035, cw, W * 0.07, W * 0.035); c.fillStyle = print ? 'rgba(255,255,255,.95)' : 'rgba(0,0,0,.5)'; c.fill(); if (print) { c.strokeStyle = '#000'; c.lineWidth = W * 0.003; c.stroke(); } c.fillStyle = ink; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(I.credit, W * 0.08, cy + W * 0.003); }
    if (print) { c.textAlign = 'center'; c.fillStyle = '#000'; c.font = `${fit(c, footer, 400, W * 0.024, W * 0.9)}px ${FONT}`; c.fillText(footer, W / 2, H * 0.953); }
  }
  if (print) bw(c, W, H);
}

/* ---------- voter slips ---------- */
function renderSlips() {
  const lines = v('slipText').split('\n').map(s => s.trim()).filter(Boolean);
  const promo = $('#slipPromo').checked, I = info(), custom = v('sym') === 'custom' && S.symImg;
  const sym = custom ? `<img alt="" src="${S.symImg.src}">` : esc((P.symbols[+v('sym')] || { e: '' }).e);
  const slips = lines.map(l => {
    const [n, no, ctr, booth] = l.split(/[,，]/).map(s => s.trim());
    return `<div class="cell"><div class="vs"><div class="vh"><i>✦</i>ভোটার নম্বর স্লিপ<i>✦</i></div><div class="vb"><div class="vn">${esc(n)}</div><div class="vno"><span>ভোটার নং</span><b>${esc(no)}</b></div><div class="kv"><span>কেন্দ্র</span>${esc(ctr)}</div><div class="kv"><span>বুথ</span>${esc(booth)}</div></div>${promo ? `<div class="vp"><div class="sy">${sym}</div><div><b>${esc(I.name)}</b><br>${esc(I.pos)}<br>ভোট দিন: ${esc(symLabel())} প্রতীকে</div></div>` : ''}</div></div>`;
  });
  const bwc = $('#slipBW').checked ? ' bw' : '';
  let html = '';
  for (let i = 0; i < slips.length; i += 8) html += `<div class="slipPage${bwc}">${slips.slice(i, i + 8).join('')}</div>`;
  $('#slipSheet').innerHTML = html || '<p>কোনো ভোটার যোগ করা হয়নি।</p>';
  $('#slipCount').textContent = `${bn(slips.length)}টি স্লিপ, ${bn(Math.ceil(slips.length / 8))} পৃষ্ঠা`;
}

/* ---------- expenses ---------- */
let EXP = [];
function loadExp() {
  let d = null;
  try { d = JSON.parse(localStorage.getItem(EKEY)); } catch (e) {}
  if (!Array.isArray(d)) { d = DEMO_EXP.slice(); saveExp(d); }
  EXP = d;
}
function saveExp(d) { try { localStorage.setItem(EKEY, JSON.stringify(d || EXP)); } catch (e) {} }
function renderExp() {
  $('#eTable tbody').innerHTML = EXP.map((x, i) => `<tr><td>${esc(x.date)}</td><td>${esc(x.cat)}</td><td>${esc(x.desc)}</td><td>${bn(x.amt)}</td><td><button data-del="${i}" aria-label="মুছুন">✕</button></td></tr>`).join('');
  $('#eTotal').textContent = '৳ ' + bn(EXP.reduce((a, x) => a + (+x.amt || 0), 0));
}
function csv() {
  const q = s => '"' + String(s).replace(/"/g, '""') + '"';
  const rows = [['তারিখ', 'খাত', 'বিবরণ', 'টাকা']].concat(EXP.map(x => [x.date, x.cat, x.desc, x.amt]));
  rows.push(['', '', 'মোট', EXP.reduce((a, x) => a + (+x.amt || 0), 0)]);
  const blob = new Blob(['\ufeff' + rows.map(r => r.map(q).join(',')).join('\n')], { type: 'text/csv;charset=utf-8' });
  saveBlob(blob, 'procharbondhu-expenses.csv');
}

/* ---------- output: download / print / share ---------- */
const isFBIAB = /FBAN|FBAV|FB_IAB|FBIOS/i.test(navigator.userAgent);
function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.remove('hide'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.add('hide'), 4500); }
function saveBlob(blob, fn) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fn;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
function showModal() { $('#modalImg').src = $('#cv').toDataURL('image/png'); $('#modal').classList.remove('hide'); }
function download() {
  if (isFBIAB) return showModal();
  $('#cv').toBlob(b => { if (!b) return showModal(); saveBlob(b, 'procharbondhu-' + (S.tab === 'print' ? v('pType') : 'poster') + '.png'); }, 'image/png');
}
function doPrint(kind) {
  const pa = $('#printArea');
  if (kind === 'slips') { pa.innerHTML = $('#slipSheet').innerHTML; document.body.dataset.pm = 'slips'; }
  else { pa.innerHTML = `<img class="pimg" alt="" src="${$('#cv').toDataURL('image/png')}">`; document.body.dataset.pm = 'img'; }
  setTimeout(() => window.print(), 80);
}
async function share(kind) {
  const I = info(), text = `${I.name} — ${I.pos}, ${I.union}\n${I.slogan || ''}`.trim();
  if (kind === 'wa') {
    const blob = await new Promise(r => $('#cv').toBlob(r, 'image/png'));
    try {
      const f = new File([blob], 'procharbondhu.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], text }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
    toast('আগে PNG ডাউনলোড করে হোয়াটসঅ্যাপে ছবিটি সংযুক্ত করুন।');
  } else {
    window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(location.href) + '&quote=' + encodeURIComponent(text), '_blank');
    toast('পোস্টে ছবি যোগ করতে আগে PNG ডাউনলোড করুন।');
  }
}

/* ---------- photo drag ---------- */
function bindDrag() {
  const cv = $('#cv'); let d = null;
  cv.addEventListener('pointerdown', e => { if (!$('#dragMode').checked) return; d = { x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => {
    if (!d) return;
    const r = cv.getBoundingClientRect(), k = 200 / r.width;
    const clamp = n => Math.max(-100, Math.min(100, n));
    $('#px').value = clamp(+v('px') + (e.clientX - d.x) * k); $('#py').value = clamp(+v('py') + (e.clientY - d.y) * k * (cv.width / cv.height > 1 ? 1 : 0.8));
    d = { x: e.clientX, y: e.clientY }; render();
  });
  const end = () => { if (d) { d = null; save(); } };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
}
function readImg(file, cb) {
  if (!file) return;
  const fr = new FileReader();
  fr.onload = () => { const im = new Image(); im.onload = () => cb(im); im.src = fr.result; };
  fr.readAsDataURL(file);
}

/* ---------- landing page ---------- */
const TK = 'pb_terms_v1';
function drawHero() {
  const cv = $('#heroCv'); if (!cv) return;
  const W = 1600, H = 640; cv.width = W; cv.height = H; const c = cv.getContext('2d');
  const g = c.createLinearGradient(0, 0, W * 0.4, H); g.addColorStop(0, '#0b6b3a'); g.addColorStop(1, '#27b06a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  scene(c, W, H, 'banner', false, 'mix'); border(c, W, H, false);
  c.fillStyle = 'rgba(6,30,18,.55)'; rr(c, W * 0.17, H * 0.1, W * 0.66, H * 0.64, H * 0.05); c.fill();
  c.strokeStyle = 'rgba(255,213,74,.85)'; c.lineWidth = 4; c.stroke();
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#ffe066'; c.font = `700 ${H * 0.2}px ${FONT}`; c.fillText('প্রচারবন্ধু', W / 2, H * 0.28);
  c.fillStyle = '#fff'; c.font = `500 ${H * 0.07}px ${FONT}`; c.fillText('আপনার নির্বাচনী প্রচারের বিশ্বস্ত সঙ্গী', W / 2, H * 0.47);
  c.font = `400 ${H * 0.052}px ${FONT}`; c.fillText('পোস্টার  •  প্রিন্ট সামগ্রী  •  ভোটার স্লিপ  •  খরচের খাতা', W / 2, H * 0.62);
}
function showApp() { $('#landing').classList.add('hide'); $('#app').classList.remove('hide'); window.scrollTo(0, 0); render(); }
function showLanding() { $('#app').classList.add('hide'); $('#landing').classList.remove('hide'); $('#backApp').classList.remove('hide'); window.scrollTo(0, 0); drawHero(); }
function initLanding() {
  let ok = false; try { ok = !!localStorage.getItem(TK); } catch (e) {}
  $('#agree').checked = ok; $('#start').disabled = !ok;
  $('#agree').addEventListener('change', () => { $('#start').disabled = !$('#agree').checked; });
  $('#start').onclick = () => { try { localStorage.setItem(TK, '1'); } catch (e) {} showApp(); };
  $('#homeBtn').onclick = showLanding; $('#backApp').onclick = showApp;
  if (ok) showApp(); else drawHero();
}

/* ---------- init ---------- */
function refresh() { syncUI(); save(); render(); renderSlips(); }
async function init() {
  try { const r = await fetch('/api/presets'); if (r.ok) P = Object.assign(P, await r.json()); } catch (e) {}
  fillPresets(); load(); loadExp(); syncUI();

  $$('input,select,textarea').forEach(e => { if (e.type !== 'file' && FIELDS.includes(e.id)) { e.addEventListener('input', refresh); e.addEventListener('change', refresh); } });
  $('#dragMode').addEventListener('change', syncUI);
  $('#gallery').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $('#sym').value = b.dataset.i; refresh(); });
  $('#photoFile').addEventListener('change', e => readImg(e.target.files[0], im => { S.photo = im; render(); }));
  $('#symFile').addEventListener('change', e => readImg(e.target.files[0], im => { S.symImg = im; $('#sym').value = 'custom'; refresh(); }));

  $('#tabs').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    S.tab = b.dataset.tab; document.body.dataset.tab = S.tab;
    $$('#tabs button').forEach(x => x.classList.toggle('on', x === b));
    $$('.panel').forEach(p => p.classList.toggle('on', p.dataset.p === S.tab));
    render();
  });
  $('#bDl').onclick = download; $('#bPrint').onclick = () => doPrint('img');
  $('#bWa').onclick = () => share('wa'); $('#bFb').onclick = () => share('fb');
  $('#slipPrint').onclick = () => doPrint('slips');
  $('#modalClose').onclick = () => $('#modal').classList.add('hide');
  window.addEventListener('afterprint', () => { $('#printArea').innerHTML = ''; });

  $('#eDate').value = new Date().toISOString().slice(0, 10);
  $('#eAdd').onclick = () => {
    const amt = +v('eAmt'); if (!v('eDesc').trim() || !(amt > 0)) return toast('বিবরণ ও টাকার অঙ্ক দিন।');
    EXP.push({ date: v('eDate'), cat: v('eCat'), desc: v('eDesc').trim(), amt }); saveExp(); renderExp();
    $('#eDesc').value = ''; $('#eAmt').value = '';
  };
  $('#eTable').addEventListener('click', e => { const b = e.target.closest('[data-del]'); if (!b) return; EXP.splice(+b.dataset.del, 1); saveExp(); renderExp(); });
  $('#eCsv').onclick = csv;
  $('#eReset').onclick = () => { if (confirm('সব খরচের তথ্য মুছে ফেলবেন?')) { EXP = []; saveExp(); renderExp(); } };

  bindDrag(); renderExp(); renderSlips(); render(); initLanding();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { render(); drawHero(); });
}
init();
})();
