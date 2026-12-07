/* Navigasi, tampilan materi, dan penggambaran grafik. */
const icons = {
  home:'<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-6h6v6"/>',
  lab:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h1m6 0h1m-8 4h1m6 0h1m-8 3h1m6 0h1"/>',
  book:'<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v14"/>',
  pen:'<path d="M12 20H4v-8m3 5 2.5-.5L20 6l-3-3L6.5 13.5zM15 5l3 3"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  external:'<path d="M13 4h7v7m0-7-9 9m7 0v7H4V6h7"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  search:'<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  moon:'<path d="M20 14.3A8.3 8.3 0 0 1 9.7 4 8.4 8.4 0 1 0 20 14.3Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const esc = value => String(value).replace(/[&<>"']/g, char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const padded = n => String(n).padStart(2,'0');
const normalize = value => value.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
const byId = id => document.getElementById(id);
const view=byId('view');
const sidebar=byId('sidebar');
const nav=byId('site-nav');
const crumb=byId('crumb');
const menu=byId('menu-toggle');
const scrim=byId('scrim');
const workspace=document.querySelector('.workspace');
const chapters=window.CHAPTERS;
const weeks=chapters.filter(c=>c.week);
const chapterById=new Map(chapters.map(c=>[c.id,c]));
const sourceData=window.SOURCES;
const modelData=window.MODELS;
const formulaLabs=window.FORMULA_LABS;
const math=window.MathNotation;
const levels=['Mudah','Sedang','Sulit','Sangat sulit'];
const modelOrder=['pasar','usaha','laba','surplus','fungsi','konsumsi','dua','keynes','islm','turunan','biaya','elastisitas','produksi'];
const extraModels={'keseimbangan-pasar':['dua','usaha'],'keseimbangan-makro':['keynes'],'fungsi-mikro':['pasar','produksi'],'rata-rata-marjinal':['produksi'],'pajak-subsidi':['surplus'],'uas':['surplus','biaya']};
const routes={beranda:'Beranda',kalkulator:'Rumus & Kalkulator',ujian:'Latihan UTS & UAS',referensi:'Referensi'};
const validTabs=['materi','simulasi','latihan','spreadsheet','rujukan'];
const tabTitles={materi:'Materi',simulasi:'Simulasi',latihan:'Contoh soal',spreadsheet:'Excel / GeoGebra',rujukan:'Rujukan'};
const quickLinks=[
  ['kalkulator','Kalkulator ekonomi','Ubah angka dan baca grafik','lab'],
  ['ujian','Latihan UTS & UAS','Soal dengan pembahasan','pen'],
  ['multivariabel','Turunan multivariabel','Materi tambahan dari RPS','layers']
];
const progressKey='feb60004-progres-v1';
const lastKey='feb60004-modul-terakhir-v1';
const languageKey='feb60004-bahasa-v1';
const themeKey='feb60004-tema-v1';

function loadLocal(key,fallback){
  try {
    const stored=localStorage.getItem(key);
    return stored===null ? fallback : JSON.parse(stored);
  } catch { return fallback; }
}
function saveLocal(key,value){
  try { localStorage.setItem(key,JSON.stringify(value)); } catch {}
}
const storedProgress=loadLocal(progressKey,[]);
const completed=new Set(Array.isArray(storedProgress)?storedProgress.filter(id=>chapterById.get(id)?.week):[]);
let cleanGraph=()=>{};
let cleanFormulaDemos=()=>{};
let mathFitFrame=0;

function setMenu(open,returnFocus=false) {
  sidebar.classList.toggle('open',open);
  scrim.hidden=!open;
  menu.setAttribute('aria-expanded',String(open));
  workspace.inert=open;
  document.body.classList.toggle('menu-open',open);
  if(open) (sidebar.querySelector('[aria-current]')||sidebar.querySelector('a')).focus();
  else if(returnFocus) menu.focus();
}
menu.innerHTML=icon('menu');
menu.addEventListener('click',()=>setMenu(true));
byId('sidebar-close').innerHTML=icon('close');
byId('sidebar-close').addEventListener('click',()=>setMenu(false,true));
scrim.addEventListener('click',()=>setMenu(false,true));
window.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&sidebar.classList.contains('open')) setMenu(false,true);
});
const mobile=matchMedia('(max-width: 910px)');
mobile.addEventListener('change',event=>{
  if(!event.matches) setMenu(false);
});
byId('header-reference').insertAdjacentHTML('beforeend',icon('book'));

const preferencesRoot=document.documentElement;
const languageSelect=byId('language-select');
const themeSwitch=byId('theme-switch');
const colorPreference=matchMedia('(prefers-color-scheme: dark)');
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const compactHeader=matchMedia('(max-width: 650px)');
const updateCrumb=()=>{crumb.textContent=(compactHeader.matches?crumb.dataset.short:crumb.dataset.full)||'';};
compactHeader.addEventListener('change',updateCrumb);
languageSelect.value=preferencesRoot.dataset.language;
languageSelect.addEventListener('change',()=>{
  preferencesRoot.dataset.language=languageSelect.value;
  saveLocal(languageKey,languageSelect.value);
  queueMathFit();
});
function setTheme(theme){
  const dark=theme==='dark';
  preferencesRoot.dataset.theme=theme;
  themeSwitch.setAttribute('aria-label',dark?'Tema terang':'Tema gelap');
  themeSwitch.title=dark?'Beralih ke tema terang':'Beralih ke tema gelap';
  themeSwitch.innerHTML=icon(dark?'sun':'moon')+'<span aria-hidden="true">'+(dark?'Terang':'Gelap')+'</span>';
  document.querySelector('meta[name="theme-color"]').content=dark?'#181422':'#f8f8fc';
  document.dispatchEvent(new Event('study-theme'));
}
themeSwitch.addEventListener('click',()=>{
  const next=preferencesRoot.dataset.theme==='dark'?'light':'dark';
  saveLocal(themeKey,next);
  setTheme(next);
});
colorPreference.addEventListener('change',event=>{
  if(!['light','dark'].includes(loadLocal(themeKey,null))) setTheme(event.matches?'dark':'light');
});
setTheme(preferencesRoot.dataset.theme);

function readingText(standard,simple=standard){
  if(standard===simple) return math.inline(standard);
  return `<span class="reading-standard">${math.inline(standard)}</span><span class="reading-simple">${math.inline(simple)}</span>`;
}
function easierStep(text){
  return window.SIMPLE_STEPS.reduce((result,[pattern,replacement])=>result.replace(pattern,replacement),text);
}
function expressionsFor(chapter,index){
  return (formulaLabs[chapter.id][index]||[]).map(lab=>lab.formula);
}
function notationList(expressions,context){
  const legend=window.NOTATION_LEGEND.legend(expressions,context);
  return legend.length?`<ul class="symbol-list">${legend.map(([symbol,description])=>`<li>${math.format(symbol)}<span class="symbol-dash" aria-hidden="true"> — </span>${math.inline(description)}</li>`).join('')}</ul>`:'';
}
function formulaBox(lab,context,index){
  const legend=notationList([lab.formula],context);
  const id=context+':'+index;
  return `<div class="formula-box"><div class="formula-equation">${math.format(lab.formula,true)}</div>
  <div class="formula-key"><strong>Keterangan notasi</strong>${legend||'<p>Angka yang diberikan dapat langsung disubstitusikan.</p>'}</div>
  <section class="formula-demo" data-formula-demo="${id}" aria-label="Visualisasi ${esc(lab.title)}">
    <div class="formula-demo-heading"><h4>${esc(lab.title)}</h4><button type="button" class="button secondary small formula-reset" aria-label="Atur ulang ${esc(lab.title)}">Atur ulang</button></div>
    ${lab.note?`<p class="formula-demo-note">${math.inline(lab.note)}</p>`:''}
    <div class="formula-demo-body">
      <div class="formula-inputs">${lab.fields.map(field=>`<label for="${id}-${field.id}"><span><span>${math.inline(field.label)}</span> <output for="${id}-${field.id}"></output></span>
      <input type="range" id="${id}-${field.id}" data-field="${field.id}" min="${field.min}" max="${field.max}" step="${field.step}" value="${field.value}" aria-label="${esc(field.label)}"></label>`).join('')}</div>
      <div class="formula-figure"><div class="formula-graphic"></div><dl class="formula-results" aria-live="polite" aria-atomic="true"></dl></div>
    </div>
  </section></div>`;
}
function compactLegend(texts,context){
  const list=notationList(texts.flatMap(math.expressions),context);
  return list?`<details class="notation-details"><summary>Keterangan notasi ${icon('down')}</summary>${list}</details>`:'';
}
function wordButton(chapter='all'){
  return `<button type="button" class="button secondary small word-download" data-word="${chapter}">${icon('download')} Unduh Word (.docx)</button>`;
}

function paintNav(current) {
  const item=(id,title,prefix,done=false)=>`<a class="nav-link" href="#${id}"${current===id?' aria-current="page"':''}>${prefix}<span>${esc(title)}</span>${done?`<span class="nav-done" aria-label="Selesai">${icon('check')}</span>`:''}</a>`;
  const weekItem=entry=>item(entry.id,entry.short,`<span class="nav-num">${padded(entry.week)}</span>`,completed.has(entry.id));
  const group=(heading,content)=>`<div class="nav-group"><p class="nav-caption">${heading}</p>${content}</div>`;
  const scroll=nav.scrollTop;
  nav.innerHTML=group('Ruang belajar',item('beranda','Beranda',icon('home'))+item('kalkulator','Rumus & Kalkulator',icon('lab'))+item('ujian','Latihan UTS & UAS',icon('pen'))+item('referensi','Referensi',icon('book')))
    +group('Minggu 1–8',weeks.slice(0,8).map(weekItem).join(''))
    +group('Minggu 9–16',weeks.slice(8).map(weekItem).join(''))
    +group('Materi tambahan',item('multivariabel','Turunan multivariabel',icon('layers')));
  nav.scrollTop=scroll;
  const active=nav.querySelector('[aria-current]');
  if(active&&active.getBoundingClientRect().bottom>nav.getBoundingClientRect().bottom)
    nav.scrollTop+=active.getBoundingClientRect().bottom-nav.getBoundingClientRect().bottom+12;
  if(active&&active.getBoundingClientRect().top<nav.getBoundingClientRect().top)
    nav.scrollTop-=nav.getBoundingClientRect().top-active.getBoundingClientRect().top+12;
  byId('progress').value=completed.size;
  byId('progress-label').textContent=`${completed.size}/16`;
}

function listWeeks(query='') {
  const term=normalize(query.trim());
  const groups=[['Minggu 1–8 · Fungsi & keseimbangan',weeks.slice(0,8)],['Minggu 9–16 · Kalkulus ekonomi',weeks.slice(8)]];
  const listings=groups.map(([name,entries])=>{
    const filtered=entries.filter(c=>normalize(`${c.week} ${c.title} ${c.goal} ${c.concepts.map(row=>row[0]).join(' ')}`).includes(term));
    if(!filtered.length) return '';
    return `<section class="catalog-group"><h3>${esc(name)}</h3>${filtered.map(c=>`<a class="catalog-row" href="#${c.id}"><span class="week-num">${padded(c.week)}</span><span><strong>${esc(c.title)}</strong><small>${esc(c.goal)}</small></span>${icon(completed.has(c.id)?'check':'arrow')}</a>`).join('')}</section>`;
  }).join('');
  return listings||'<p class="panel">Modul belum ditemukan. Coba kata seperti “pasar”, “biaya”, atau “integral”.</p>';
}

function home() {
  const last=chapterById.get(loadLocal(lastKey,''));
  const primary=last?.week?last:weeks[0];
  return `<div class="wrap">
  <section class="hero">
    <div><h1 tabindex="-1">Matematika <span>Ekonomi &amp; Bisnis</span></h1>
      <p>Pelajari cara membaca pasar, menghitung laba, dan memahami keputusan ekonomi lewat grafik interaktif dan soal bertahap.</p>
      <div class="actions"><a class="button" href="#${primary.id}">${last?.week?'Lanjut Minggu '+primary.week:'Mulai belajar'} ${icon('arrow')}</a><a class="button secondary" href="#kalkulator">Buka kalkulator</a></div>
    </div>
    <section class="hero-graph" aria-label="Simulasi keseimbangan pasar">
      <p class="chart-heading">Keseimbangan pasar <small>Ilustrasi</small></p>
      <canvas class="chart" id="hero-plot" role="img" aria-label="Kurva permintaan dan penawaran dengan titik keseimbangan"></canvas>
      <ul id="hero-legend" class="legend" aria-label="Legenda"></ul>
      <div class="hero-control"><label for="hero-tax">Pajak per unit <output id="hero-tax-value" for="hero-tax"></output></label>
        <input id="hero-tax" type="range" min="0" max="12" value="0" step="1">
        <p class="hero-result" id="hero-result" aria-live="polite"></p></div>
    </section>
  </section>
  <nav class="quick" aria-label="Akses cepat">${quickLinks.map(([id,title,desc,mark])=>`<a href="#${id}"><span class="quick-icon">${icon(mark)}</span><span><strong>${title}</strong><small>${desc}</small></span><span class="direction">${icon('arrow')}</span></a>`).join('')}</nav>
  <section aria-labelledby="catalog-title"><div class="section-top"><div><h2 id="catalog-title">Peta belajar</h2><p>16 minggu berdasarkan RPS FEB60004.</p></div><label class="search-wrap">${icon('search')}<input type="search" id="topic-search" aria-label="Cari modul" placeholder="Cari modul"></label></div><div class="catalog" id="catalog">${listWeeks()}</div></section>
  </div>`;
}

function pageHeader(title,sub='',over='') {
  return `<header class="page-head"><h1 tabindex="-1">${esc(title)}</h1>${over?`<div class="meta">${esc(over)}</div>`:''}${sub?`<p>${math.inline(sub)}</p>`:''}</header>`;
}
function refs(ids) {
  return `<ul class="source-list">${ids.map(id=>{
    const [,title,desc,href]=sourceData[id];
    return `<li>${href?`<a href="${esc(href)}" target="_blank" rel="noopener">${esc(title)}</a>`:`<strong>${esc(title)}</strong>`}<small>${esc(desc)}</small></li>`;
  }).join('')}</ul>`;
}
function sideRefs(c) {
  return `<aside class="panel reader-aside"><h2>Rujukan bab</h2><a href="#${c.id}/rujukan">Buka daftar rujukan ${icon('arrow')}</a><hr><h2>Materi dan soal</h2><p>Rumus dapat diedit sebagai persamaan di Word.</p>${wordButton(c.id)}</aside>`;
}
function content(c) {
  return `<div class="reader"><article class="panel"><h2>Konsep dan rumus</h2>${c.concepts.map(([title,text],i)=>{
    const labs=formulaLabs[c.id][i]||[];
    const simple=window.SIMPLE_CONCEPTS[c.id][i];
    const context=c.id+':'+i;
    return `<h3>${math.inline(title)}</h3><p>${readingText(text,simple)}</p>${labs.map((lab,index)=>formulaBox(lab,context,index)).join('')||compactLegend([text],context)}`;
  }).join('')}<p class="note"><strong>Periksa saat menghitung</strong>${math.inline(c.note)}</p></article>${sideRefs(c)}</div>`;
}
function questions(c) {
  return `<div class="panel"><h2>Contoh soal dan pembahasan</h2><p>Buka soal sesuai tingkat kesulitan dan coba kerjakan sebelum membuka langkah penyelesaian.</p>
  ${window.EXERCISES[c.id].map((ex,i)=>{
    const context=c.id+':soal-'+i;
    return `<details class="question"><summary><span class="level level-${i}">${levels[i]}</span><span>${math.inline(ex.title)}</span>${icon('down')}</summary><div class="answer"><p class="reading-simple simple-note"><strong>Cara membayangkannya</strong> ${math.inline(window.SIMPLE_EXERCISES[c.id][i])}</p><p>${math.inline(ex.prompt)}</p>${compactLegend([ex.prompt],context)}<details class="solution"><summary><span class="show-solution">Buka langkah penyelesaian</span><span class="hide-solution">Tutup langkah penyelesaian</span>${icon('down')}</summary><ol>${ex.steps.map(step=>`<li>${readingText(step,easierStep(step))}</li>`).join('')}</ol><p class="answer-result">${math.inline(ex.result)}</p>${compactLegend([...ex.steps,ex.result],context)}</details></div></details>`;
  }).join('')}</div>`;
}
const spreadsheetNote={
  'fungsi-linear':'Masukkan y = 5 + 4x untuk contoh garis. Tandai A = (2, 13) dan B = (5, 25), lalu periksa apakah kedua titik berada pada grafik.',
  'keseimbangan-pasar':'Masukkan y = (90−x)/2 dan y = (x−10)/2 untuk kasus permintaan dan penawaran dengan x sebagai kuantitas. Gunakan alat Perpotongan untuk membaca solusi.',
  'pajak-subsidi':'Masukkan kurva invers yang dinyatakan dalam kuantitas, lalu tambahkan pajak ke sisi penawaran untuk memperoleh kurva dalam harga pembeli.',
  'optimasi':'Masukkan kurva laba, lalu periksa titik kritis dan kedua batas secara terpisah.',
  'integral-tentu':'Plot kurva invers dan garis harga keseimbangan. Periksa luas di antara keduanya pada interval dari 0 hingga kuantitas transaksi.'
};
function spreadsheets(c) {
  const rows=c.sheet.map(([title,inputs,formula])=>`<tr><td><strong>${math.inline(title)}</strong><br><small>${math.inline(inputs)}</small></td><td><code>${esc(formula)}</code></td><td><button class="button secondary small copy" type="button" data-formula="${esc(formula)}" aria-label="Salin rumus ${esc(title)}">Salin</button></td></tr>`);
  return `<section class="panel"><h2>Excel dan Google Sheets</h2>
    ${rows.length?`<p>Isi sel input sesuai keterangan, lalu tempel rumus pada sel hasil terpisah.</p><div class="sheet-table-wrap"><table class="sheet-table"><thead><tr><th scope="col">Perhitungan dan input</th><th scope="col">Rumus</th><th scope="col">Aksi</th></tr></thead><tbody>${rows.join('')}</tbody></table></div><p class="copy-status" id="copy-status" role="status"></p>`:'<p>Gunakan panduan pada bab yang terkait dengan soal. Susun input, langkah perhitungan, dan hasil pada kolom terpisah agar mudah diperiksa.</p>'}
    <h3>GeoGebra</h3><p>${math.inline(spreadsheetNote[c.id]||'Salin persamaan dari bagian materi atau contoh soal. Atur sumbu agar input dan output terbaca, kemudian bandingkan hasil grafik dengan solusi aljabar.')}</p>
    <a class="button secondary" href="https://www.geogebra.org/graphing" target="_blank" rel="noopener">Buka GeoGebra ${icon('external')}</a></section>`;
}
function chapterPage(c,tab,modelId) {
  const section=tab==='latihan'?questions(c):tab==='simulasi'?labModule(modelId,[c.model,...(extraModels[c.id]||[])],`${c.id}/simulasi`)
    :tab==='spreadsheet'?spreadsheets(c):tab==='rujukan'?`<article class="panel"><h2>Rujukan bab</h2>${refs(c.sources)}</article>`:content(c);
  const before=c.week?weeks[c.week-2]:null;
  const after=c.week?weeks[c.week]:null;
  return `<div class="wrap">${pageHeader(c.title,c.goal,c.week?`Minggu ${c.week} dari 16`:'Materi tambahan RPS')}
  <nav class="chapter-tabs" aria-label="Bagian modul">${validTabs.map(t=>`<a href="#${c.id}/${t}"${t===tab?' aria-current="true"':''}>${tabTitles[t]}</a>`).join('')}</nav>
  ${section}
  <div class="chapter-foot"><a class="button secondary small" href="#${before?.id||'beranda'}">${before?'Minggu '+before.week:'Beranda'}</a>
    ${c.week?`<label class="done-label"><input id="chapter-done" type="checkbox"${completed.has(c.id)?' checked':''}> Tandai selesai</label>`:''}
    <a class="button secondary small" href="#${after?.id||'beranda'}">${after?'Minggu '+after.week:'Peta belajar'} ${icon('arrow')}</a></div></div>`;
}
function examPage() {
  const entries=[
    ['uts','UTS','Minggu 1–7','Fungsi, keseimbangan pasar, pajak/subsidi, pendapatan nasional, dan IS–LM.'],
    ['review','Review kalkulus','Minggu 15','Cocokkan turunan, elastisitas, optimasi, dan integral sebelum mencoba soal terpadu.'],
    ['uas','UAS','Minggu 9–15','Turunan, marjinal, elastisitas, optimasi, pemulihan fungsi total, dan surplus.']
  ];
  return `<div class="wrap">${pageHeader(routes.ujian,'Pilih materi yang ingin ditinjau, lalu kerjakan soal dari mudah sampai sangat sulit.')}
  ${entries.map(([id,title,scope,about])=>`<article class="panel source-group"><h2>${title}</h2><p><strong>${scope}</strong> · ${about}</p><div class="actions"><a class="button" href="#${id}/latihan">Buka soal ${icon('arrow')}</a><a class="button secondary" href="#${id}/materi">Tinjau materi</a></div></article>`).join('')}
  </div>`;
}
function referencePage(){
  const groups=new Map();
  for(const [key,[group]] of Object.entries(sourceData)){
    if(!groups.has(group)) groups.set(group,[]);
    groups.get(group).push(key);
  }
  return `<div class="wrap">${pageHeader('Referensi','RPS menentukan cakupan dan urutan belajar. Buku acuan, materi terbuka, dan dokumentasi berikut mendukung pembahasan per bab.')}
  <section class="panel source-group word-panel"><div><h2>Materi, rumus, dan latihan</h2><p>Unduh semua modul untuk dibaca atau diedit di Microsoft Word.</p></div>${wordButton()}</section>
  ${Array.from(groups,([name,ids])=>`<section class="panel source-group"><h2>${esc(name)}</h2>${refs(ids)}</section>`).join('')}</div>`;
}

function labModule(modelId,choices,base) {
  const model=modelData[modelId];
  return `${choices.length>1?`<nav class="lab-tabs" aria-label="Pilih kalkulator">${choices.map(id=>`<a href="#${base}/${id}"${id===modelId?' aria-current="true"':''}>${esc(modelData[id].title)}</a>`).join('')}</nav>
  <div class="lab-picker"><label for="lab-picker">Pilih kalkulator</label><select id="lab-picker">${choices.map(id=>`<option value="${base}/${id}"${id===modelId?' selected':''}>${esc(modelData[id].title)}</option>`).join('')}</select></div>`:''}
  <section class="panel model" id="model" data-id="${modelId}"><h2>${esc(model.title)}</h2><p>${readingText(model.about,window.SIMPLE_MODELS[modelId])}</p>
    <div class="lab-layout"><div><canvas id="model-plot" class="chart" role="img" aria-label="Grafik ${esc(model.title)}"></canvas><ul id="model-legend" class="legend" aria-label="Legenda"></ul></div>
      <div class="sliders" aria-label="Parameter model">
       ${model.fields.map(field=>field.options?`<label><span class="slider-label">${math.inline(field.label)}</span><select data-field="${field.id}">${field.options.map(([value,label])=>`<option value="${value}"${value===field.value?' selected':''}>${label}</option>`).join('')}</select></label>`:
       `<label><span class="slider-label"><span>${math.inline(field.label)}</span> <output id="value-${field.id}"></output></span><input data-field="${field.id}" type="range" min="${field.min}" max="${field.max}" step="${field.step}" value="${field.value}" aria-label="${esc(field.label)}"></label>`).join('')}
       <button type="button" class="button secondary small" id="model-reset">Kembalikan ke nilai awal</button>
      </div>
    </div>
    <div id="model-metrics" class="metrics" aria-live="polite"></div>
    <div class="worked"><h3>Langkah perhitungan</h3><ol id="model-steps"></ol><div id="model-key"></div></div>
  </section>`;
}
function labPage(id) {
  return `<div class="wrap">${pageHeader('Rumus & kalkulator ekonomi','Pilih model dan ubah parameternya. Grafik, hasil, dan langkah hitung mengikuti angka yang Anda masukkan.')}${labModule(id,modelOrder,'kalkulator')}</div>`;
}

function graphColors() {
  const properties=getComputedStyle(preferencesRoot);
  const read=name=>properties.getPropertyValue('--plot-'+name).trim();
  return {ink:read('ink'), grid:read('grid'), axis:read('axis'), paper:read('paper'), dot:read('dot'),font:properties.getPropertyValue('--body-font').trim(),
    curve:Object.fromEntries(Object.entries(palette).map(([name,color])=>[color,read(name)||color]))};
}
function draw(canvas,plot,colors) {
  const width=canvas.clientWidth, height=canvas.clientHeight;
  if(width<30||height<30) return;
  const ratio=Math.min(window.devicePixelRatio||1,3);
  canvas.width=Math.round(width*ratio);
  canvas.height=Math.round(height*ratio);
  const ctx=canvas.getContext('2d');
  ctx.scale(ratio,ratio);
  const left=width<310?45:56, right=width-12, top=26, bottom=height-35;
  const xSpan=plot.xMax-plot.xMin;
  const domain=Array.from({length:121},(_,i)=>plot.xMin+xSpan*i/120);
  const values=[0,...plot.points.map(p=>p.y)];
  for(const curve of plot.curves)
    if(curve.vertical===undefined) for(const x of domain) values.push(curve.fn(x));
  const dataMin=plot.yRange?.[0]??Math.min(...values.filter(Number.isFinite));
  const dataMax=plot.yRange?.[1]??Math.max(...values.filter(Number.isFinite));
  const span=dataMax-dataMin||1;
  const metricStep=rough=>{
    const size=10**Math.floor(Math.log10(rough));
    return ([1,2,2.5,5,10].find(n=>n>=rough/size)||10)*size;
  };
  const yTick=metricStep(span/4);
  const minimum=Math.floor(dataMin/yTick)*yTick, maximum=Math.ceil((dataMax||1)/yTick)*yTick;
  const ySpan=maximum-minimum||1;
  const sx=x=>left+(x-plot.xMin)*(right-left)/xSpan;
  const sy=y=>bottom-(y-minimum)*(bottom-top)/ySpan;
  ctx.font='10px '+colors.font;
  ctx.fillStyle=colors.ink;
  ctx.textAlign='left';
  ctx.fillText(plot.yLabel,left,12);
  ctx.textAlign='right';
  ctx.fillText(plot.xLabel,right,height-4);
  ctx.textBaseline='middle';
  for(let y=minimum;y<=maximum+yTick/100;y+=yTick){
    const py=sy(y);
    ctx.strokeStyle=colors.grid;
    ctx.beginPath();
    ctx.moveTo(left,py);
    ctx.lineTo(right,py);
    ctx.stroke();
    ctx.fillText(number(y),left-6,py);
  }
  const xTick=metricStep(xSpan/4);
  ctx.textAlign='center';
  ctx.textBaseline='alphabetic';
  for(let x=Math.ceil(plot.xMin/xTick)*xTick;x<=plot.xMax+xTick/100;x+=xTick){
    const px=sx(x);
    ctx.strokeStyle=colors.grid;
    ctx.beginPath();
    ctx.moveTo(px,top);
    ctx.lineTo(px,bottom+4);
    ctx.stroke();
    ctx.fillText(number(x),px,bottom+16);
  }
  ctx.strokeStyle=colors.axis;
  ctx.beginPath();
  ctx.moveTo(left,top);
  ctx.lineTo(left,bottom);
  ctx.lineTo(right,bottom);
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.rect(left,top,right-left,bottom-top);
  ctx.clip();
  for(const fill of plot.fills){
    const samples=Array.from({length:41},(_,i)=>fill.from+(fill.to-fill.from)*i/40);
    ctx.beginPath();
    for(const [index,x] of samples.entries()) ctx[index===0?'moveTo':'lineTo'](sx(x),sy(fill.top(x)));
    for(const x of samples.reverse()) ctx.lineTo(sx(x),sy(fill.bottom(x)));
    ctx.closePath();
    ctx.fillStyle=fill.color;
    ctx.fill();
  }
  for(const curve of plot.curves){
    ctx.strokeStyle=colors.curve[curve.color]||curve.color;
    ctx.lineWidth=2.4;
    ctx.lineJoin='round';
    ctx.setLineDash(curve.dash==='long'?[9,4]:curve.dash?[3,4]:[]);
    ctx.beginPath();
    if(curve.vertical!==undefined){
      const x=sx(curve.vertical);
      ctx.moveTo(x,top);
      ctx.lineTo(x,bottom);
    }else{
      let visible=false;
      for(const x of domain){
        const y=curve.fn(x);
        if(!Number.isFinite(y)){ visible=false; continue; }
        ctx[visible?'lineTo':'moveTo'](sx(x),sy(y));
        visible=true;
      }
    }
    ctx.stroke();
  }
  ctx.restore();
  ctx.setLineDash([]);
  const labels=[];
  for(const point of plot.points){
    const px=sx(point.x), py=sy(point.y);
    if(px<left-1||px>right+1||py<top-1||py>bottom+1) continue;
    ctx.beginPath();
    ctx.arc(px,py,4,0,2*Math.PI);
    ctx.fillStyle=point.hollow?colors.paper:colors.dot;
    ctx.fill();
    ctx.lineWidth=1.3;
    ctx.strokeStyle=point.hollow?colors.dot:colors.paper;
    ctx.stroke();
    ctx.font='700 10px '+colors.font;
    const textWidth=ctx.measureText(point.label).width;
    const labelX=px+textWidth+10>right?Math.max(left,px-textWidth-7):px+7;
    let labelY=py-8<top?py+14:py-8;
    if(labels.some(y=>Math.abs(labelY-y)<12)) labelY=Math.min(bottom,py+16);
    labels.push(labelY);
    ctx.textAlign='left';
    ctx.lineWidth=3;
    ctx.strokeStyle=colors.paper;
    ctx.strokeText(point.label,labelX,labelY);
    ctx.fillStyle=colors.dot;
    ctx.fillText(point.label,labelX,labelY);
  }
}
function paintLegend(element,curves,colors) {
  element.innerHTML=curves.map(c=>`<li><i class="${c.dash==='long'?'dashed':c.dash?'dotted':''}" style="--series:${colors.curve[c.color]||c.color}"></i>${math.inline(c.name)}</li>`).join('');
}

function queueMathFit(){
  cancelAnimationFrame(mathFitFrame);
  mathFitFrame=requestAnimationFrame(()=>{
    const contentWidth=new Map();
    const sizes=[];
    for(const element of view.querySelectorAll('.formula-equation > math, .math-run')){
      if(!element.getClientRects().length) continue;
      const container=element.parentElement.closest('.formula-equation, p, li, td, dt, dd, summary, h2, h3, h4, .formula-inputs, .panel');
      if(!container) continue;
      if(!contentWidth.has(container)){
        const style=getComputedStyle(container);
        contentWidth.set(container,container.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)-2);
      }
      const intrinsic=element.getBoundingClientRect().width/(Number(element.style.zoom)||1);
      const limit=contentWidth.get(container);
      if(intrinsic>0&&limit>0) sizes.push([element,Math.min(1,limit/intrinsic)]);
    }
    for(const [element,zoom] of sizes) element.style.zoom=zoom<.999?String(zoom):'';
  });
}
window.addEventListener('resize',queueMathFit);
view.addEventListener('toggle',queueMathFit,true);
document.fonts?.addEventListener('loadingdone',queueMathFit);

function setupFormulaDemos(){
  const elements=Array.from(view.querySelectorAll('[data-formula-demo]'));
  if(!elements.length) return;
  const plots=new Map();
  const pending=new Set();
  let frame=0;
  function queuePlot(canvas){
    pending.add(canvas);
    if(frame) return;
    frame=requestAnimationFrame(()=>{
      const colors=graphColors();
      for(const target of pending) draw(target,plots.get(target),colors);
      pending.clear();
      frame=0;
    });
  }
  const observer=new ResizeObserver(elements=>elements.forEach(({target})=>queuePlot(target)));
  const refreshPlots=()=>{
    const colors=graphColors();
    for(const [canvas,plot] of plots){
      paintLegend(canvas.nextElementSibling,plot.curves,colors);
      queuePlot(canvas);
    }
  };

  for(const element of elements){
    const [chapter,concept,index]=element.dataset.formulaDemo.split(':');
    const {fields,solve}=formulaLabs[chapter][concept][index];
    const inputs=Array.from(element.querySelectorAll('input[type=range]'));
    const graphic=element.querySelector('.formula-graphic');
    const results=element.querySelector('.formula-results');
    let canvas;
    let lastCurves;
    function update(){
      const values=Object.fromEntries(inputs.map(control=>[control.dataset.field,Number(control.value)]));
      for(const control of inputs){
        const value=number(values[control.dataset.field]);
        control.closest('label').querySelector('output').textContent=value;
        control.setAttribute('aria-valuetext',value);
      }
      const model=solve(values);
      results.innerHTML=model.metrics.map(([name,value])=>`<div><dt>${math.inline(name)}</dt><dd>${esc(value)}</dd></div>`).join('');
      if(model.plot){
        if(!canvas){
          graphic.innerHTML='<canvas class="formula-chart" aria-hidden="true"></canvas><ul class="legend formula-chart-legend" aria-label="Legenda grafik"></ul>';
          canvas=graphic.firstElementChild;
          observer.observe(canvas);
        }
        plots.set(canvas,model.plot);
        const curves=model.plot.curves.map(line=>line.name).join('|');
        if(curves!==lastCurves){paintLegend(canvas.nextElementSibling,model.plot.curves,graphColors());lastCurves=curves;}
        queuePlot(canvas);
      }else if(model.bars){
        const max=Math.max(1e-9,...model.bars.map(row=>Math.abs(row[1])));
        const negatives=model.bars.some(row=>row[1]<0);
        graphic.innerHTML=`<ul class="formula-bars${negatives?' signed':''}" aria-hidden="true">${model.bars.map(([name,value])=>`<li><span>${esc(name)}</span><div class="formula-bar-track"><i class="${value<0?'negative':''}" style="--bar-width:${Math.abs(value)/max*(negatives?50:100)}%"></i></div></li>`).join('')}</ul>`;
      }else if(model.setRows){
        graphic.innerHTML=`<div class="formula-set">${model.setRows.map(([name,values])=>`<div><strong>${math.inline(name)}</strong><div class="formula-set-values">${values.length?values.map(value=>`<span>${math.inline(value)}</span>`).join(''):'<span>Kosong</span>'}</div></div>`).join('')}</div>`;
      }
    }
    for(const control of inputs) control.addEventListener('input',update);
    element.querySelector('.formula-reset').addEventListener('click',()=>{
      for(const [index,control] of inputs.entries()) control.value=fields[index].value;
      update();
    });
    update();
  }
  document.addEventListener('study-theme',refreshPlots);
  cleanFormulaDemos=()=>{
    observer.disconnect();
    document.removeEventListener('study-theme',refreshPlots);
    cancelAnimationFrame(frame);
  };
}
function attachPlot(canvas,legend,read) {
  let frame=0;
  const redraw=()=>{
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{
      const plot=read();
      const colors=graphColors();
      draw(canvas,plot,colors);
      paintLegend(legend,plot.curves,colors);
    });
  };
  const observer=new ResizeObserver(redraw);
  observer.observe(canvas);
  document.addEventListener('study-theme',redraw);
  document.fonts?.ready.then(()=>{ if(canvas.isConnected) redraw(); });
  cleanGraph=()=>{observer.disconnect();cancelAnimationFrame(frame);document.removeEventListener('study-theme',redraw);};
  return redraw;
}
function setupHome(){
  const search=byId('topic-search');
  search.addEventListener('input',()=>{ byId('catalog').innerHTML=listWeeks(search.value); });
  const slider=byId('hero-tax');
  const mini=()=>modelData.pasar.solve({a:100,c:20,b:1,d:0.6,mode:'unit',w:Number(slider.value)});
  const redraw=attachPlot(byId('hero-plot'),byId('hero-legend'),()=>mini().plot);
  const update=()=>{
    const {q,pb,ps}=market(100,20,1,0.6,Number(slider.value),'unit');
    const valueText=`Rp${number(slider.value*1000)}`;
    byId('hero-tax-value').textContent=valueText;
    slider.setAttribute('aria-valuetext',valueText);
    const status=`${number(q)} unit · Pembeli Rp${number(pb*1000)}${pb!==ps?` · Penjual Rp${number(ps*1000)}`:''}`;
    byId('hero-result').textContent=status;
    byId('hero-plot').setAttribute('aria-label',`Kurva permintaan dan penawaran. ${status}.`);
    redraw();
  };
  slider.addEventListener('input',update);
  update();
}
function setupModel(){
  const root=byId('model');
  if(!root) return;
  byId('lab-picker')?.addEventListener('change',event=>{ location.hash=event.target.value; });
  const {fields,solve}=modelData[root.dataset.id];
  const controls=Array.from(root.querySelectorAll('[data-field]'));
  const canvas=byId('model-plot');
  let current;
  const redraw=attachPlot(canvas,byId('model-legend'),()=>current.plot);
  const update=()=>{
    const values=Object.fromEntries(controls.map(el=>[el.dataset.field,el.type==='range'?Number(el.value):el.value]));
    current=solve(values);
    for(const field of fields.filter(f=>!f.options)){
      const unit=field.id==='w'&&values.mode?(values.mode==='unit'?'rb Rp':'%'):field.unit;
      byId('value-'+field.id).textContent=number(values[field.id])+(unit?' '+unit:'');
      const slider=controls.find(el=>el.dataset.field===field.id);
      slider.setAttribute('aria-valuetext',byId('value-'+field.id).textContent);
    }
    byId('model-metrics').innerHTML=current.metrics.map(([name,value])=>`<div class="metric"><span>${math.inline(name)}</span><strong>${math.inline(value)}</strong></div>`).join('');
    byId('model-steps').innerHTML=current.steps.map(step=>`<li>${readingText(step,easierStep(step))}</li>`).join('');
    const key=byId('model-key');
    const wasOpen=key.querySelector('details')?.open;
    key.innerHTML=compactLegend(current.steps,'model-'+root.dataset.id);
    if(wasOpen&&key.firstElementChild) key.firstElementChild.open=true;
    canvas.setAttribute('aria-label',`Grafik ${modelData[root.dataset.id].title}. ${current.metrics.map(pair=>pair.join(' ')).join('. ')}.`);
    redraw();
  };
  controls.forEach(el=>el.addEventListener(el.tagName==='SELECT'?'change':'input',update));
  byId('model-reset').addEventListener('click',()=>{
    for(const [i,field] of fields.entries()) controls[i].value=field.value;
    update();
  });
  update();
}

view.addEventListener('click',async event=>{
  const word=event.target.closest('.word-download');
  if(word){
    const id=word.dataset.word;
    const entry=chapterById.get(id);
    const modelSet=entry?Object.fromEntries([entry.model,...(extraModels[entry.id]||[])].map(name=>[name,modelData[name]])):modelData;
    const file=window.WordMath.create(entry?[entry]:chapters,window.EXERCISES,modelSet,expressionsFor);
    window.WordMath.download(file,`matematika-ekonomi-${entry?id:'semua-modul'}.docx`);
    return;
  }
  const button=event.target.closest('button.copy');
  if(!button) return;
  const formula=button.dataset.formula;
  const status=byId('copy-status');
  try{
    if(!navigator.clipboard) throw new Error('clipboard unavailable');
    await navigator.clipboard.writeText(formula);
    status.textContent='Rumus tersalin.';
  }catch{
    const field=document.createElement('textarea');
    field.value=formula;
    field.style.cssText='position:fixed;left:10px;top:10px;opacity:0';
    document.body.append(field);
    field.select();
    let copied=false;
    try { copied=document.execCommand('copy'); } catch {}
    field.remove();
    button.focus();
    status.textContent=copied?'Rumus tersalin.':'Pilih teks rumus pada tabel untuk menyalinnya.';
  }
});

function render(focus=false) {
  const hash=location.hash.slice(1);
  if(hash==='konten') return;
  const [name,tab,variation]=hash.split('/');
  const c=chapterById.get(name);
  const current=c?c.id:(Object.hasOwn(routes,name)?name:'beranda');
  const section=validTabs.includes(tab)?tab:'materi';
  const chapterModel=c&&[c.model,...(extraModels[c.id]||[])].includes(variation)?variation:c?.model;
  cleanGraph();
  cleanGraph=()=>{};
  cleanFormulaDemos();
  cleanFormulaDemos=()=>{};
  setMenu(false);
  if(c){
    if(c.week) saveLocal(lastKey,c.id);
    view.innerHTML=chapterPage(c,section,chapterModel);
    const checkbox=byId('chapter-done');
    checkbox?.addEventListener('change',()=>{
      if(checkbox.checked) completed.add(c.id);
      else completed.delete(c.id);
      saveLocal(progressKey,[...completed]);
      paintNav(c.id);
    });
  }else if(current==='kalkulator') view.innerHTML=labPage(modelOrder.includes(tab)?tab:'pasar');
  else if(current==='ujian') view.innerHTML=examPage();
  else if(current==='referensi') view.innerHTML=referencePage();
  else{
    view.innerHTML=home();
    setupHome();
  }
  setupModel();
  setupFormulaDemos();
  queueMathFit();
  const title=c?.title||routes[current];
  crumb.dataset.full=title;
  crumb.dataset.short=c?.week?`Minggu ${c.week}`:(c?.short||title);
  updateCrumb();
  document.title=`${title} · Matematika Ekonomi & Bisnis`;
  paintNav(current);
  if(focus){
    window.scrollTo(0,0);
    view.querySelector('h1')?.focus({preventScroll:true});
    view.getAnimations?.().forEach(animation=>animation.cancel());
    if(!motionPreference.matches) view.animate?.([
      {opacity:.55,transform:'translateY(5px)'},
      {opacity:1,transform:'translateY(0)'}
    ],{duration:185,easing:'cubic-bezier(.16,1,.3,1)'});
  }
}
sidebar.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');
  if(link?.getAttribute('href')===location.hash&&sidebar.classList.contains('open'))
    setMenu(false,true);
});
document.querySelector('.skip').addEventListener('click',event=>{
  event.preventDefault();
  byId('konten').focus();
  window.scrollTo(0,0);
});
window.addEventListener('hashchange',()=>render(true));
render();
if(!view.firstElementChild&&location.hash==='#konten'){
  history.replaceState(null,'','#beranda');
  render();
}
