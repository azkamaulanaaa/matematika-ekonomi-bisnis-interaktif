/* Model numerik murni. Semua nilai nominal simulator bersifat ilustratif. */
const IDNumber = new Intl.NumberFormat('id-ID', {maximumFractionDigits: 2});
const number = value => IDNumber.format(Math.abs(value) < 1e-9 ? 0 : value);
const f = number;
const palette = {purple:'#593bc4', green:'#13765c', orange:'#a45321', neutral:'#5d6576'};
const range = (id,label,min,max,step,value,unit='') => ({id,label,min,max,step,value,unit});
const choice = (id,label,options,value) => ({id,label,options,value});
const series = (name,color,fn,dash=false) => ({name,color,fn,dash});
const marker = (x,y,label) => ({x,y,label});
const chart = (xLabel,yLabel,xMax,curves,points=[],fills=[],xMin=0) => ({xLabel,yLabel,xMax,curves,points,fills,xMin});
const metric = (name,value,unit='') => [name, f(value)+(unit?' '+unit:'')];
const money = 'rb Rp';
const fieldsMarket = [
  range('a','Harga saat permintaan nol',60,130,1,100,money),
  range('c','Intersep penawaran',10,45,1,20,money),
  range('b','Gradien permintaan (magnitudo)',0.5,3,0.1,1),
  range('d','Gradien penawaran',0.4,2,0.1,0.6)
];

function market(a,c,b,d,w,mode) {
  const baseQ = (a-c)/(b+d);
  const nextQ = mode==='persen' ? (a-(1+w/100)*c)/(b+(1+w/100)*d) : (a-c-w)/(b+d);
  const q = Math.max(0,nextQ);
  return {baseQ,q,pb:a-b*q,ps:c+d*q};
}
function marketModel(a,c,b,d,w,mode,withArea) {
  const {baseQ,q,pb,ps} = market(a,c,b,d,w,mode);
  const demand = x => a-b*x;
  const supply = x => c+d*x;
  const p0=demand(baseQ);
  const tax=pb-ps;
  const signedPercent=(w<0?'−':'+')+' '+f(Math.abs(w))+'%';
  const cs=(a-pb)*q/2;
  const psArea=(ps-c)*q/2;
  const gov=tax*q;
  const dwl=Math.abs(tax*(baseQ-q))/2;
  const qMax=Math.min(a/b,Math.max(q*1.24,baseQ*1.3));
  const curves=[series('Permintaan',palette.purple,demand),series('Penawaran',palette.green,supply,'long')];
  const points=[marker(q,pb,w ? 'Pembeli' : 'Seimbang')];
  const fills=[];
  if(w || withArea) {
    curves.push(series('Harga pembeli',palette.neutral,()=>pb,true));
    if(w) {
      curves.push(series('Harga penjual',palette.orange,()=>ps,true));
      points.push(marker(q,ps,'Penjual'));
    }
  }
  if(withArea) {
    fills.push({from:0,to:q,top:demand,bottom:()=>pb,color:'#baa7f373'},{from:0,to:q,top:()=>ps,bottom:supply,color:'#8bd5b785'});
  }
  return {
    plot:chart('Kuantitas','Harga (rb Rp)',qMax,curves,points,fills),
    metrics:withArea?[metric('Surplus konsumen',cs,money),metric('Surplus produsen',psArea,money),metric('Anggaran bersih',gov,money),metric('Kehilangan surplus',dwl,money)]
      :[metric('Kuantitas',q,'unit'),metric('Harga pembeli',pb,money),metric('Harga penjual',ps,money),metric('Harga awal',p0,money)],
    steps:[
      `Gunakan Pᵈ(Q) = ${f(a)} − ${f(b)}Q dan Pˢ(Q) = ${f(c)} + ${f(d)}Q. Tanpa kebijakan, Q₀ = (${f(a)} − ${f(c)}) / (${f(b)} + ${f(d)}) = ${f(baseQ)}.`,
      mode==='persen' ? `Samakan Pᵈ(Q) dengan (1 ${signedPercent})Pˢ(Q). Hasilnya Q = ${f(q)}.` : `Gunakan Pᵈ(Q) − Pˢ(Q) = ${f(w)}. Dari (${f(a)} − ${f(c)} − (${f(w)})) / (${f(b)} + ${f(d)}) diperoleh Q = ${f(q)}.`,
      `Evaluasi kedua kurva di Q untuk memperoleh harga pembeli ${f(pb)} dan harga penjual ${f(ps)} ribu rupiah per unit.`,
      ...(withArea?[`Luas CS = Q(${f(a)} − ${f(pb)})/2 = ${f(cs)}. Luas PS = Q(${f(ps)} − ${f(c)})/2 = ${f(psArea)}.`,`Penerimaan bersih pemerintah = (${f(pb)} − ${f(ps)})Q = ${f(gov)}. Kehilangan surplus = ½|Pᵦ − Pₛ|·|Q₀ − Q| = ${f(dwl)} ribu rupiah.`]:[])
    ]
  };
}

window.MODELS = {
pasar: {
  title:'Keseimbangan pasar', about:'Ubah kurva dan kebijakan untuk melihat harga serta volume transaksi. Nilai kebijakan negatif mewakili subsidi. Persentase dihitung dari harga penjual.',
  fields:[...fieldsMarket,choice('mode','Jenis kebijakan',[['unit','Per unit (ribu rupiah)'],['persen','Persentase harga produsen']],'unit'),range('w','Pajak atau subsidi',-12,12,1,0)],
  solve:({a,c,b,d,w,mode})=>marketModel(a,c,b,d,w,mode,false)
},
usaha:{
  title:'Titik impas usaha', about:'Bandingkan penerimaan dan biaya pada model harga dan biaya variabel per unit yang tetap.',
  fields:[range('p','Harga per unit',10,60,1,32,money),range('v','Biaya variabel per unit',2,45,1,14,money),range('fc','Biaya tetap',50,1000,25,450,money),range('q','Volume yang dievaluasi',0,100,1,35,'unit')],
  solve({p,v,fc,q}) {
    const tr=x=>p*x, tc=x=>fc+v*x, margin=p-v;
    const be=margin>0?fc/margin:null;
    const xmax=Math.max(55,q*1.2, Math.min(140,(be??0)*1.16));
    const points=be!==null&&be<=xmax?[marker(be,tr(be),'Impas')]:[];
    return {plot:chart('Output','Total (rb Rp)',xmax,[series('Penerimaan',palette.purple,tr),series('Biaya total',palette.green,tc)],points),metrics:[metric('Margin per unit',margin,money),be===null?['Impas','Tidak tercapai']:metric('Impas kontinu',be,'unit'),metric('Laba pada volume pilihan',tr(q)-tc(q),money)],steps:[`TR = ${f(p)}Q dan TC = ${f(fc)} + ${f(v)}Q.`,`Margin kontribusi = ${f(p)} − ${f(v)} = ${f(margin)} ribu rupiah per unit.`,be===null?'Margin nol atau negatif membuat volume nonnegatif tidak bisa menutup biaya tetap.':`Q impas = ${f(fc)} / ${f(margin)} = ${f(be)}. Bila unit harus bulat, minimum volume agar tidak rugi adalah ${f(Math.ceil(be))}.`,`Pada Q = ${f(q)}, laba = ${f(tr(q))} − ${f(tc(q))} = ${f(tr(q)-tc(q))} ribu rupiah.`]};
  }
},
laba:{
  title:'Optimasi laba', about:'Cari produksi terbaik pada permintaan invers linear dan biaya yang naik kuadratik. Biaya tetap diasumsikan tetap dikeluarkan pada Q = 0.',
  fields:[range('a','Intersep harga',40,120,1,75,money),range('b','Magnitudo gradien permintaan',0.4,2,0.1,1),range('v','Komponen biaya marjinal dasar',3,55,1,21,money),range('c','Koefisien biaya kuadratik',0.2,2,0.1,0.5),range('fc','Biaya tetap',0,400,10,150,money),range('cap','Kapasitas',5,55,1,30,'unit')],
  solve({a,b,v,c,fc,cap}) {
    const xmax=Math.min(cap,a/b);
    const tr=x=>(a-b*x)*x, tc=x=>fc+v*x+c*x*x, profit=x=>tr(x)-tc(x);
    const free=(a-v)/(2*(b+c));
    const q=Math.min(xmax,Math.max(0,free));
    return {plot:chart('Output','Total (rb Rp)',xmax,[series('Penerimaan',palette.purple,tr),series('Biaya total',palette.green,tc),series('Laba',palette.orange,profit)],[marker(q,profit(q),'Laba maksimum')]),metrics:[metric('Output optimal',q,'unit'),metric('Harga pada output itu',a-b*q,money),metric('Laba maksimum',profit(q),money)],steps:[`TR = (${f(a)} − ${f(b)}Q)Q dan TC = ${f(fc)} + ${f(v)}Q + ${f(c)}Q².`,`MR − MC = ${f(a-v)} − ${f(2*(b+c))}Q. Kandidat tanpa kendala Q = ${f(free)}.`,`Harga nonnegatif dan kapasitas membatasi Q antara 0 dan ${f(xmax)}. Karena laba cekung, optimum layak adalah Q = ${f(q)}.`,`Pada Q tersebut, TR − TC = ${f(tr(q))} − ${f(tc(q))} = ${f(profit(q))} ribu rupiah.`]};
  }
},
surplus:{
  title:'Surplus pasar', about:'Baca luas surplus konsumen dan produsen pada kurva invers linear. Nilai negatif untuk kebijakan mewakili subsidi.',
  fields:[...fieldsMarket,range('w','Pajak atau subsidi per unit',-12,12,1,0,money)],
  solve:({a,c,b,d,w})=>marketModel(a,c,b,d,w,'unit',true)
},
fungsi:{
  title:'Fungsi linear', about:'Ubah intersep, gradien, dan input untuk membaca nilai fungsi serta makna koefisien.',
  fields:[range('a','Intersep',-20,35,1,8),range('b','Gradien',-4,4,0.25,1.5),range('x','Input x',0,20,0.5,8)],
  solve({a,b,x}) {
    const y=u=>a+b*u;
    return {plot:chart('Input','Keluaran',20,[series('f(x)',palette.purple,y)],[marker(x,y(x),'Pilihan')]),metrics:[metric('Nilai f(x)',y(x)),metric('Gradien',b),metric('Intersep',a)],steps:[`Bentuk f(x) = ${f(a)} + (${f(b)})x.`,`Substitusikan x = ${f(x)}: f(x) = ${f(a)} + (${f(b)})×${f(x)} = ${f(y(x))}.`,`Jika input naik satu unit, keluaran berubah sebesar ${f(b)}.`]};
  }
},
konsumsi:{
  title:'Konsumsi dan tabungan', about:'Amati konsumsi dan tabungan rumah tangga saat pajak dan pendapatan berubah.',
  fields:[range('a','Konsumsi otonom',0,80,1,30),range('b','MPC',0.1,0.95,0.05,0.75),range('t','Tarif pajak',0,0.5,0.01,0.2),range('y','Pendapatan',0,500,5,300)],
  solve({a,b,t,y}) {
    const yd=x=>x*(1-t), c=x=>a+b*yd(x), s=x=>yd(x)-c(x);
    return {plot:chart('Pendapatan','Satuan uang',500,[series('Konsumsi',palette.purple,c),series('Tabungan',palette.green,s)],[marker(y,c(y),'Konsumsi'),marker(y,s(y),'Tabungan')]),metrics:[metric('Disposabel',yd(y)),metric('Konsumsi',c(y)),metric('Tabungan',s(y))],steps:[`Yd = (1 − ${f(t)}) × ${f(y)} = ${f(yd(y))}.`,`C = ${f(a)} + ${f(b)} × ${f(yd(y))} = ${f(c(y))}.`,`S = Yd − C = ${f(s(y))}. Kecenderungan menabung marjinal dari Yd = ${f(1-b)}.`]};
  }
},
dua:{
  title:'Keseimbangan dua pasar', about:'Kedua permintaan saling terkait melalui harga barang lain. Garis menunjukkan dua syarat kliring dalam ruang harga.',
  fields:[range('a','Intersep permintaan 1',60,120,1,80),range('b','Intersep permintaan 2',45,100,1,60),range('k','Pengaruh silang',0,1.5,0.1,1)],
  solve({a,b,k}) {
    const u=a-10, v=b-12, determinant=9-k*k;
    const p1=(3*u+k*v)/determinant, p2=(3*v+k*u)/determinant;
    const curve1=k===0?series('Pasar 1',palette.purple,()=>0):series('Kliring pasar 1',palette.purple,x=>(3*x-u)/k);
    if(k===0)curve1.vertical=p1;
    const plot=chart('Harga barang 1','Harga barang 2',p1*1.4,[curve1,series('Kliring pasar 2',palette.green,x=>(v+k*x)/3)],[marker(p1,p2,'Seimbang')]);
    plot.yRange=[0,p2*1.5];
    return {plot,metrics:[metric('P₁',p1),metric('P₂',p2),metric('Q₁',10+p1),metric('Q₂',12+p2)],steps:[`Kondisi kliring: 3P₁ − ${f(k)}P₂ = ${f(u)} dan −${f(k)}P₁ + 3P₂ = ${f(v)}.`,`Determinan 9 − ${f(k)}² = ${f(determinant)}. Selesaikan sistem untuk P₁ = ${f(p1)} dan P₂ = ${f(p2)}.`,`Cek kuantitas pada penawaran Q₁ = 10 + P₁ dan Q₂ = 12 + P₂, kemudian substitusikan ke permintaan.`]};
  }
},
keynes:{
  title:'Pengeluaran agregat', about:'Titik potong pengeluaran terencana dan garis 45° menentukan output keseimbangan.',
  fields:[range('a','Pengeluaran otonom',30,200,1,120),range('s','Kecenderungan belanja agregat',0.1,0.85,0.05,0.6)],
  solve({a,s}) {
    const y=a/(1-s);
    return {plot:chart('Pendapatan nasional','Pengeluaran (AE)',1.22*y,[series('AE',palette.purple,x=>a+s*x),series('Garis 45°',palette.green,x=>x)],[marker(y,y,'Seimbang')]),metrics:[metric('Output setimbang',y),metric('Pengganda',1/(1-s))],steps:[`Setarakan Y dan AE = ${f(a)} + ${f(s)}Y.`,`Dengan memindahkan ${f(s)}Y, diperoleh Y = ${f(a)} / (1 − ${f(s)}) = ${f(y)}.`,`Setiap tambahan satu satuan pengeluaran otonom mengubah output sebesar ${f(1/(1-s))}.`]};
  }
},
islm:{
  title:'Keseimbangan IS–LM', about:'Geser kurva dengan mengubah pengeluaran otonom atau penawaran uang riil. Suku bunga ditampilkan dalam poin persentase.',
  fields:[range('a','Pengeluaran otonom',170,420,5,240),range('m','Penawaran uang riil',45,135,5,100),range('s','Kecenderungan belanja agregat',0.35,0.75,0.05,0.6)],
  solve({a,m,s}) {
    const is=x=>(a-(1-s)*x)/20, lm=x=>(0.5*x-m)/25;
    const y=(a+20*m/25)/(1-s+20*0.5/25), r=is(y);
    return {plot:chart('Pendapatan nasional','Suku bunga (p.p.)',y*1.3,[series('IS',palette.purple,is),series('LM',palette.green,lm)],[marker(y,r,'Seimbang')]),metrics:[metric('Output setimbang',y),metric('Suku bunga',r,'p.p.')],steps:[`Pasar barang: (1 − ${f(s)})Y + 20r = ${f(a)}.`,`Pasar uang: 0,5Y − 25r = ${f(m)}. Substitusikan r = (0,5Y − ${f(m)})/25 ke IS.`,`Penyelesaian menghasilkan Y = ${f(y)} dan r = ${f(r)} poin persentase.`]};
  }
},
turunan:{
  title:'Sekan menuju garis singgung', about:'Perkecil langkah h untuk melihat kemiringan sekan mendekati turunan fungsi kuadrat.',
  fields:[range('a','Koefisien kuadrat',0.2,1,0.1,0.5),range('x','Titik pengamatan x',1,8,0.5,4),range('h','Langkah h',0.1,3,0.1,2)],
  solve({a,x,h}) {
    const y=u=>a*u*u, tangent=2*a*x, secant=2*a*x+a*h;
    return {plot:chart('Input','Nilai fungsi',11,[series('f(x)',palette.purple,y),series('Sekan',palette.green,u=>y(x)+secant*(u-x),true),series('Singgung',palette.orange,u=>y(x)+tangent*(u-x),true)],[marker(x,y(x),'Titik awal'),marker(x+h,y(x+h),'Titik kedua')]),metrics:[metric('Kemiringan sekan',secant),metric('Turunan di x',tangent),metric('Selisih',secant-tangent)],steps:[`Dengan f(x) = ${f(a)}x², f(${f(x)}) = ${f(y(x))} dan f(${f(x+h)}) = ${f(y(x+h))}.`,`Kuosien diferensi [f(x+h) − f(x)]/h = ${f(secant)}.`,`f′(x) = 2×${f(a)}×${f(x)} = ${f(tangent)}. Selisih sekan adalah ${f(a)}×h.`]};
  }
},
biaya:{
  title:'Biaya total, rata-rata, dan marjinal', about:'Bandingkan biaya per unit dan marjinal. Biaya total direkonstruksi dari MC dan biaya tetap.',
  fields:[range('fc','Biaya tetap',10,150,5,80,money),range('a','Intersep MC',2,25,1,6,money),range('b','Kemiringan MC',0.3,3,0.1,1.4),range('q','Output pilihan',2,60,1,17,'unit')],
  solve({fc,a,b,q}) {
    const tc=x=>fc+a*x+b*x*x/2, ac=x=>tc(x)/x, mc=x=>a+b*x, min=Math.sqrt(2*fc/b);
    return {plot:chart('Output','Biaya per unit (rb Rp)',60,[series('Biaya rata-rata',palette.purple,ac),series('Biaya marjinal',palette.green,mc)],[marker(min,mc(min),'Biaya minimum'),marker(q,mc(q),'Pilihan')],[],1),metrics:[metric('TC',tc(q),money),metric('AC',ac(q),money),metric('MC',mc(q),money)],steps:[`Mulai dari MC = ${f(a)} + ${f(b)}Q. Integrasikan menjadi TC = ${f(a)}Q + (${f(b)}/2)Q² + C.`,`Dari TC(0) = ${f(fc)}, tentukan C. Pada Q=${f(q)}, bagi TC dengan Q untuk memperoleh AC = ${f(ac(q))}.`,`AC minimum ketika AC = MC. Dari FC/Q = (b/2)Q diperoleh Q ≈ ${f(min)}.`]};
  }
},
elastisitas:{
  title:'Elastisitas permintaan', about:'Geser harga untuk melihat perubahan elastisitas titik, kuantitas dan penerimaan.',
  fields:[range('a','Intersep permintaan',80,180,1,120),range('b','Magnitudo gradien permintaan',1,3,0.1,2),range('p','Harga',1,25,0.5,20,money)],
  solve({a,b,p}) {
    const demand=x=>a-b*x, q=demand(p), e=-b*p/q, pUnit=a/(2*b);
    return {plot:chart('Harga (rb Rp)','Kuantitas',a/b,[series('Permintaan',palette.purple,demand)],[marker(p,q,'Harga pilihan'),marker(pUnit,demand(pUnit),'Elastisitas unit')]),metrics:[metric('Kuantitas',q,'unit'),metric('Elastisitas bertanda',e),metric('Penerimaan',p*q,money)],steps:[`Q(${f(p)}) = ${f(a)} − ${f(b)} × ${f(p)} = ${f(q)}.`,`Ed = (−${f(b)}) × ${f(p)} / ${f(q)} = ${f(e)}.`,`TR = P×Q = ${f(p*q)} ribu rupiah. Harga unit elastis pada model ini = ${f(pUnit)}.`]};
  }
},
produksi:{
  title:'Produksi Cobb–Douglas', about:'Kurva menahan K tetap dan menunjukkan perubahan output terhadap L. Turunan parsial modal dihitung pada titik yang sama.',
  fields:[range('k','Modal K',1,40,1,9),range('l','Tenaga kerja L',1,40,1,16),range('a','Produktivitas A',1,10,0.5,4),range('alpha','Pangkat modal α',0.1,0.9,0.05,0.5),range('beta','Pangkat tenaga kerja β',0.1,0.9,0.05,0.5)],
  solve({k,l,a,alpha,beta}) {
    const output=x=>a*k**alpha*x**beta, q=output(l), mpk=alpha*q/k, mpl=beta*q/l;
    return {plot:chart('Tenaga kerja','Output',40,[series('Output pada K tetap',palette.purple,output)],[marker(l,q,'Output')]),metrics:[metric('Produksi',q),metric('Produk marjinal modal',mpk),metric('Produk marjinal tenaga kerja',mpl)],steps:[`Q = ${f(a)} × ${f(k)}^(${f(alpha)}) × ${f(l)}^(${f(beta)}) = ${f(q)}.`,`MPK = αQ/K = ${f(mpk)} dan MPL = βQ/L = ${f(mpl)}.`,`Jika K dan L naik dengan faktor yang sama, output berubah menurut pangkat α+β = ${f(alpha+beta)}.`]};
  }
}
};
