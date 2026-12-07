/* Demonstrations are authored against the displayed equations. No expression evaluation at runtime. */
(() => {
  const input=(id,label,min,max,value,step=1)=>range(id,label,min,max,step,value);
  const trace=(title,fn,color=palette.purple,dash=false)=>series(title,color,fn,dash);
  const amount=(id,label,value,max=100)=>input(id,label,0,max,value);
  const positive=(id,label,value,max=50)=>input(id,label,1,max,value);
  const rate=(id,label,value,max=.95)=>input(id,label,0,max,value,.05);
  const reading=(name,value,unit='')=>metric(name,value,unit);
  const plot=(xLabel,yLabel,begin,end,curves,points=[],fills=[])=>chart(xLabel,yLabel,end,curves,points,fills,begin);
  const fill=(from,to,top,bottom)=>({from,to,top,bottom,color:'#64b89e65'});
  const entry=(formula,title,fields,solve,note='')=>({formula,title,fields,solve,note});
  const seriesResult=(name,value,graph,additional=[])=>({metrics:[reading(name,value),...additional],plot:graph});

  // Along the horizontal axis, only the first input varies. The other controls set the curve.
  function response(formula,title,fields,compute,axis,result=title,note='',comparison=null){
    return entry(formula,title,fields,values=>{
      const work=fields[0];
      const evaluate=x=>compute({...values,[work.id]:x});
      const current=values[work.id];
      const value=evaluate(current);
      const curves=[trace(result,evaluate)];
      if(comparison)curves.push(trace(comparison[0],x=>comparison[1]({...values,[work.id]:x}),palette.green,'long'));
      const graph=plot(axis,result,work.min,work.max,curves,Number.isFinite(value)?[marker(current,value,'Pilihan')]:[]);
      return Number.isFinite(value)?seriesResult(result,value,graph):{metrics:[[result,'Tidak terdefinisi']],plot:graph};
    },note);
  }

  function compare(formula,title,fields,measure,test=null,note=''){
    return entry(formula,title,fields,values=>{
      const data=measure(values);
      const metrics=data.map(([name,value])=>reading(name,value));
      if(test)metrics.push(['Kondisi',test(values,data)?'Terpenuhi':'Tidak terpenuhi']);
      return {metrics,bars:data};
    },note);
  }

  const quantity=()=>amount('q','Kuantitas terjual',6,20);
  const price=()=>positive('p','Harga per unit',12,40);
  const marginPrice=()=>positive('p','Harga per unit',20,45);
  const z=()=>input('x','Posisi yang diuji',-6,6,2,.25);
  const condition=(formula,title,fields,pick,test,note='')=>compare(formula,title,fields,pick,test,note);

  function sets(formula,kind){
    const titles={union:'Gabungan dua himpunan',intersection:'Irisan dua himpunan',product:'Pasangan berurutan'};
    return entry(formula,titles[kind],[positive('a','Anggota terakhir A',3,6),positive('b','Anggota pertama B',2,6)],({a,b})=>{
      const values=Array.from({length:6},(_,i)=>i+1);
      const left=values.slice(0,a),right=values.slice(b-1);
      const result=kind==='union'?values.filter(x=>left.includes(x)||right.includes(x))
        :kind==='intersection'?left.filter(x=>right.includes(x)):left.flatMap(x=>right.map(y=>'('+x+', '+y+')'));
      return {setRows:[['Himpunan A',left],['Himpunan B',right],['Hasil',result]],metrics:[reading('Jumlah anggota hasil',result.length)]};
    },'Anggota A mulai dari 1 dan anggota B berakhir pada 6. Geser salah satu batas, lalu lihat anggota hasilnya.');
  }

  const revenue=(formula='TR = P × Q')=>response(formula,'Penerimaan pada harga tetap',[quantity(),positive('p','Harga per unit (ribu rupiah)',12,40)],({q,p})=>p*q,'Kuantitas','Penerimaan (ribu rupiah)');
  const consumption=(formula='C = C₀ + cYd')=>response(formula,'Belanja rumah tangga',[amount('y','Pendapatan disposabel',40),amount('a','Konsumsi otonom',4,24),rate('c','Bagian tambahan uang yang dibelanjakan',.65)],({y,a,c})=>a+c*y,'Pendapatan disposabel','Konsumsi');
  const demand=(formula='Qd = a − bP')=>response(formula,'Jumlah yang diminta',[positive('p','Harga per unit',12,20),input('a','Intersep permintaan',80,160,100),input('b','Penurunan per satu unit harga',.5,4,2,.1)],({p,a,b})=>a-b*p,'Harga','Jumlah yang diminta');
  const supply=(formula='Qs = c + dP, b,d > 0')=>response(formula,'Jumlah yang ditawarkan',[price(),amount('c','Intersep penawaran',10,35),input('d','Kenaikan per satu unit harga',.5,4,1.2,.1)],({p,c,d})=>c+d*p,'Harga','Jumlah yang ditawarkan');
  const breakEven=(formula='Q impas = F/(P − v)')=>response(formula,'Volume untuk menutup biaya',[input('p','Harga per unit',12,45,22),positive('f','Biaya tetap',130,300),input('v','Biaya variabel per unit',1,11,9)],({p,f,v})=>f/(p-v),'Harga per unit','Jumlah impas','Harga pada contoh selalu lebih besar dari biaya variabel per unit.');
  const averageCost=(formula='AC(Q) = TC(Q)/Q, Q > 0')=>response(formula,'Biaya rata-rata per unit',[positive('q','Kuantitas produksi',8,30),amount('f','Biaya tetap',30,120),amount('v','Biaya per unit',7,15),input('c','Koefisien kuadrat biaya',0,1,.2,.05)],({q,f,v,c})=>(f+v*q+c*q*q)/q,'Kuantitas','Biaya rata-rata','Untuk contoh ini, biaya total terdiri dari biaya tetap, biaya linear, dan biaya kuadrat.');
  const profit=(formula='π(Q) = TR(Q) − TC(Q)')=>response(formula,'Keuntungan setelah biaya',[quantity(),marginPrice(),amount('f','Biaya tetap',42,120),amount('v','Biaya variabel per unit',8,15)],({q,p,f,v})=>(p-v)*q-f,'Kuantitas terjual','Laba','Contoh memakai harga tetap dan biaya variabel per unit yang tetap.');
  const aggregate=(formula='Y* = A/(1 − s)')=>response(formula,'Titik seimbang pendapatan',[amount('a','Pengeluaran otonom',30),rate('s','Bagian belanja yang dipicu pendapatan',.6)],({a,s})=>a/(1-s),'Pengeluaran otonom','Pendapatan seimbang');
  const priceGap=(formula='Pb − Ps = t')=>compare(formula,'Selisih harga per unit',[price(),positive('s','Harga penjual',8,40)],({p,s})=>[['Harga pembeli',p],['Harga penjual',s],['Selisih harga',p-s]],null,'Penggeser harga per unit pertama adalah harga pembeli. Selisih negatif menunjukkan subsidi.');
  const totalRevenue=(formula='TR(Q) = P(Q)Q')=>response(formula,'Penerimaan saat harga berubah',[quantity(),input('a','Intersep harga',30,70,42),input('b','Penurunan harga per unit',.2,1.2,.9,.1)],({q,a,b})=>(a-b*q)*q,'Kuantitas','Penerimaan','Dalam contoh ini, harga turun secara linear ketika kuantitas meningkat.');
  const productFields=()=>[positive('l','Tenaga kerja',16,40),positive('k','Modal',9,40),input('a','Produktivitas',1,8,4,.5),input('alpha','Pangkat modal',.1,.9,.5,.05),input('beta','Pangkat tenaga kerja',.1,.9,.5,.05)];
  const cobb=({a,k,l,alpha,beta})=>a*k**alpha*l**beta;
  const production=(formula='Q = AKᵅLᵝ')=>response(formula,'Produksi Cobb–Douglas',productFields(),cobb,'Tenaga kerja','Output');
  const positiveQuantity=(formula='Q > 0')=>condition(formula,'Domain biaya rata-rata',[amount('q','Kuantitas',5,25)],({q})=>[['Kuantitas',q],['Batas bawah',0]],({q})=>q>0,'Dengan kuantitas nol, biaya rata-rata per unit akan membagi bilangan dengan nol.');
  const curvePrice=(formula,title,fields,fn,note='')=>response(formula,title,fields,fn,'Harga penjual','Harga pembeli',note,['Harga penjual',({s})=>s]);
  const pSeller=()=>positive('s','Harga penjual',12,40);

  function equilibrium(formula='P* = (a − c)/(b + d)'){
    const params=[input('a','Intersep jumlah permintaan',70,155,100),amount('c','Intersep jumlah penawaran',20,50),input('b','Penurunan permintaan',.5,4,2,.1),input('d','Kenaikan penawaran',.5,4,1,.1)];
    return entry(formula,'Pertemuan permintaan dan penawaran',params,({a,c,b,d})=>{
      const p=(a-c)/(b+d), q=a-b*p;
      return seriesResult('Harga seimbang',p,plot('Harga','Jumlah',0,a/b,[
        trace('Permintaan',x=>a-b*x),trace('Penawaran',x=>c+d*x,palette.green,'long')
      ],[marker(p,q,'Seimbang')]),[reading('Kuantitas seimbang',q)]);
    });
  }

  function relatedMarket(formula,which){
    const fields=[positive('p','Harga barang pertama',8,30),positive('c','Konstanta persamaan',30,65),input('a','Koefisien harga pertama',-3,3,which===1?2:-1,.5),input('b','Koefisien harga kedua',1,5,which===1?1:3,.5)];
    return response(formula,'Kombinasi harga di pasar '+(which===1?'pertama':'kedua'),fields,({p,c,a,b})=>(c-a*p)/b,'Harga barang pertama','Harga barang kedua','Setiap titik pada garis memenuhi satu persamaan pasar. Harga pada model bisa berada di luar rentang layak secara ekonomi.');
  }

  function averageAndMarginal(formula,kind){
    const labor=kind==='product';
    const label=labor?'Input tenaga kerja':'Kuantitas';
    const total=labor?'Produk':'Biaya';
    const fields=labor?[positive('q',label,8,24),input('v','Koefisien produksi linear',4,20,10),input('c','Besar kelengkungan produksi',.05,.15,.1,.01)]
      :[positive('q',label,8,24),amount('f','Biaya tetap',35,100),input('v','Koefisien biaya linear',3,15,8),input('c','Koefisien biaya kuadrat',.05,1,.3,.05)];
    return entry(formula,total+' rata-rata dan marjinal',fields,values=>{
      const {q,f=0,v,c}=values;
      const coefficient=labor?-c:c;
      const av=x=>f/x+v+coefficient*x;
      const marginal=x=>v+2*coefficient*x;
      const slope=(marginal(q)-av(q))/q;
      return seriesResult('Kemiringan nilai rata-rata',slope,plot(label,total+' per unit',1,24,[
        trace(total+' rata-rata',av),trace(total+' marjinal',marginal,palette.green,'long')
      ],[marker(q,av(q),'Rata-rata'),marker(q,marginal(q),'Marjinal')]),[
        reading(total+' rata-rata',av(q)),reading(total+' marjinal',marginal(q))
      ]);
    },'Bandingkan tinggi kurva marjinal dengan kurva rata-rata pada input yang sama.');
  }

  function minimumCost(formula,testSlope){
    const fields=[positive('q','Kuantitas',6,24),input('f','Biaya tetap',6,96,36),input('c','Koefisien biaya kuadrat',.25,2,1,.25),input('v','Koefisien biaya linear',1,12,6)];
    return entry(formula,testSlope?'Titik datar biaya rata-rata':'Perpotongan biaya rata-rata dan marjinal',fields,({q,f,c,v})=>{
      const av=x=>f/x+v+c*x, mc=x=>v+2*c*x;
      const minimum=Math.sqrt(f/c), slope=c-f/q**2;
      const graph=plot('Kuantitas','Biaya per unit',1,24,[trace('Biaya rata-rata',av),trace('Biaya marjinal',mc,palette.green,'long')],[
        marker(q,av(q),'Pilihan'),marker(minimum,av(minimum),'Minimum')
      ]);
      return seriesResult(testSlope?'Turunan biaya rata-rata':'Selisih marjinal − rata-rata',testSlope?slope:mc(q)-av(q),graph,[reading('Kuantitas minimum',minimum)]);
    },'Ubah kuantitas pilihan dan bandingkan dengan posisi minimum biaya rata-rata.');
  }

  function curvature(formula,relation,result){
    const controls=[z(),input('a','Koefisien kuadrat',-3,3,result,.25)];
    const tests={'<':n=>n<0,'>':n=>n>0,'=':n=>Math.abs(n)<1e-9};
    return entry(formula,'Arah lengkung kurva',controls,({x,a})=>{
      const fn=t=>a*t*t+t;
      const second=2*a;
      return seriesResult('Turunan kedua',second,plot('Posisi','Nilai fungsi',-6,6,[trace('Kurva kuadrat',fn)],[marker(x,fn(x),'Pilihan')]),[['Kondisi',tests[relation](second)?'Terpenuhi':'Tidak terpenuhi']]);
    },'Contohnya adalah fungsi kuadrat ditambah sebuah suku linear. Nilai turunan kedua menentukan lengkungan kurva contoh ini.');
  }

  const elastic=(formula,relation='value',defaultPrice=12)=>{
    const fields=[input('p','Harga per unit',1,23,defaultPrice),input('a','Intersep permintaan',40,120,60,2),input('b','Besar gradien permintaan',.4,1.7,1.5,.1)];
    return entry(formula,'Kepekaan permintaan terhadap harga',fields,({p,a,b})=>{
      const ed=x=>-b*x/(a-b*x);
      const value=ed(p), abs=Math.abs(value);
      const pass={'<0':value<0,'>1':abs>1,'=1':Math.abs(abs-1)<1e-8,'<1':abs<1};
      return seriesResult('Elastisitas bertanda',value,plot('Harga','Elastisitas',1,23,[
        trace('Elastisitas',ed),trace('Batas unit elastis',()=>-1,palette.green,'long')
      ],[marker(p,value,'Pilihan')]),[reading('Besar elastisitas',abs),...(relation==='value'?[]:[['Kondisi',pass[relation]?'Terpenuhi':'Tidak terpenuhi']])]);
    },'Contoh memakai permintaan linear. Garis putus-putus menunjukkan batas elastisitas unit.');
  };

  function integralBound(formula='∫ₐᵇ f(x) dx = F(b) − F(a)'){
    const fields=[input('a','Batas bawah',-3,3,0,.5),input('b','Batas atas',3,9,6,.5),input('s','Kemiringan',-2,3,1,.25),input('k','Nilai awal',-4,8,2,.5)];
    return entry(formula,'Luas bertanda dan akumulasi',fields,({a,b,s,k})=>{
      const fn=x=>s*x+k, anti=x=>s*x*x/2+k*x;
      return seriesResult('Integral tentu',anti(b)-anti(a),plot('Posisi','Nilai fungsi',-4,10,[trace('Fungsi yang dijumlahkan',fn)],[marker(a,fn(a),'Awal'),marker(b,fn(b),'Akhir')],[fill(a,b,fn,()=>0)]),[reading('Nilai antiturunan di awal',anti(a)),reading('Nilai antiturunan di akhir',anti(b))]);
    },'Kurva contoh adalah sebuah garis. Daerah di bawah sumbu mendatar berkontribusi negatif.');
  }

  function surplus(formula,producer=false){
    const label=producer?'Surplus produsen':'Surplus konsumen';
    const fields=[input('a','Harga awal kurva',producer?3:45,producer?28:85,producer?12:60),input('b','Besar gradien harga',.4,2,1.2,.2),input('q','Kuantitas transaksi',1,20,12)];
    return entry(formula,label,fields,({a,b,q})=>{
      const fn=x=>a+(producer?b:-b)*x, price=fn(q),flat=()=>price;
      return seriesResult(label,b*q*q/2,plot('Kuantitas','Harga',0,20,[
        trace(producer?'Penawaran':'Permintaan',fn),trace('Harga transaksi',flat,palette.green,'long')
      ],[marker(q,price,'Transaksi')],[fill(0,q,producer?flat:fn,producer?fn:flat)]),[reading('Harga transaksi',price)]);
    },'Kurva harga pada contoh ini linear. Harga transaksi berada di titik kurva pada kuantitas yang dipilih.');
  }

  const catalog={
    pengantar:{
      0:[revenue()],
      1:[response('C(Y) = a + bY','Konsumsi dari pendapatan',[amount('y','Pendapatan',40),amount('a','Konsumsi awal',5,30),rate('b','Bagian tambahan yang dibelanjakan',.7)],({y,a,b})=>a+b*y,'Pendapatan','Konsumsi')]
    },
    'fungsi-linear':{
      0:[sets('A ∪ B','union'),sets('A ∩ B','intersection'),sets('A × B','product')],
      2:[
        response('f(x) = a + bx','Nilai fungsi linear',[z(),input('a','Intersep',-12,12,3),input('b','Gradien',-4,4,2,.25)],({x,a,b})=>a+b*x,'Input','Nilai fungsi'),
        entry('b = (y₂ − y₁)/(x₂ − x₁), x₂ ≠ x₁','Gradien antara dua titik',[
          input('x1','Koordinat mendatar titik pertama',-6,0,-2),input('y1','Koordinat tegak titik pertama',-8,8,1),
          input('x2','Koordinat mendatar titik kedua',1,6,4),input('y2','Koordinat tegak titik kedua',-8,8,7)
        ],({x1,y1,x2,y2})=>{
          const slope=(y2-y1)/(x2-x1);
          return seriesResult('Gradien',slope,plot('Koordinat mendatar','Koordinat tegak',-6,6,[trace('Garis melalui dua titik',x=>y1+slope*(x-x1))],[marker(x1,y1,'Titik 1'),marker(x2,y2,'Titik 2')]),[
            reading('Perubahan mendatar',x2-x1),reading('Perubahan tegak',y2-y1)
          ]);
        })
      ],
      3:[response('y − y₁ = b(x − x₁)','Garis melalui satu titik',[z(),input('x1','Posisi titik acuan',-5,5,1),input('y1','Tinggi titik acuan',-8,8,2),input('b','Gradien',-3,3,1.5,.25)],({x,x1,y1,b})=>y1+b*(x-x1),'Posisi mendatar','Tinggi garis')],
      4:[
        response('f⁻¹(y) = (y − a)/b','Menelusuri input asal',[input('y','Keluaran yang diketahui',-10,25,12),input('a','Intersep',-10,10,2),input('b','Gradien',.5,4,2,.25)],({y,a,b})=>(y-a)/b,'Keluaran yang diketahui','Input yang dicari','Perhatikan bahwa keluaran lama menjadi masukan pada fungsi invers.'),
        compare('g(f(x)) = b(x + a)','Menerapkan dua fungsi berurutan',[z(),input('a','Angka yang ditambahkan fungsi pertama',-5,9,3),input('b','Pengali fungsi kedua',-3,5,2,.5)],({x,a,b})=>[['Input awal',x],['Keluaran fungsi pertama',x+a],['Hasil komposisi',b*(x+a)]],null,'Ini contoh komposisi. Fungsi pertama menambahkan angka tetap, lalu fungsi kedua mengalikan hasilnya.')
      ]
    },
    'fungsi-mikro':{
      0:[demand(),supply('Qs = c + dP, d > 0')],
      1:[totalRevenue(),response('TC(Q) = FC + VC(Q)','Biaya tetap dan berubah',[quantity(),amount('f','Biaya tetap',20,70),positive('v','Biaya variabel per unit',6,20)],({q,f,v})=>f+v*q,'Kuantitas','Biaya total','Di sini biaya variabel sebanding dengan kuantitas.'),profit()],
      2:[
        response('Q = f(L, K)','Output dari tenaga kerja dan modal',[positive('l','Tenaga kerja',16,40),positive('k','Modal',9,40)],({l,k})=>Math.sqrt(l*k),'Tenaga kerja','Output','Contoh menggunakan akar kuadrat dari hasil kali tenaga kerja dan modal.'),
        response('U = U(x, y)','Nilai utilitas dua barang',[positive('x','Jumlah barang pertama',4,20),positive('y','Jumlah barang kedua',9,20)],({x,y})=>Math.sqrt(x*y),'Jumlah barang pertama','Utilitas','Contoh memakai akar kuadrat dari hasil kali dua jumlah barang.')
      ]
    },
    'fungsi-makro':{
      0:[
        response('T = T₀ + tY','Pajak yang dibayar',[amount('y','Pendapatan awal',50),amount('a','Pajak otonom',3,25),rate('t','Tarif pajak',.15,.65)],({y,a,t})=>a+t*y,'Pendapatan awal','Pajak'),
        compare('Yd = Y − T','Sisa setelah pajak',[input('y','Pendapatan awal',40,120,80),amount('t','Total pajak',12,35)],({y,t})=>[['Pendapatan awal',y],['Pajak',t],['Pendapatan disposabel',y-t]])
      ],
      1:[
        consumption(),
        response('S = Yd − C = −C₀ + (1 − c)Yd','Pendapatan yang ditabung',[amount('y','Pendapatan disposabel',40),amount('a','Konsumsi otonom',4,24),rate('c','Bagian tambahan uang yang dibelanjakan',.65)],({y,a,c})=>y-a-c*y,'Pendapatan disposabel','Tabungan','Nilai negatif berarti belanja melebihi pendapatan disposabel.')
      ],
      2:[
        response('I = I₀ − br','Investasi dan bunga',[input('r','Suku bunga (poin persentase)',0,10,4,.25),input('a','Investasi otonom',35,100,60),input('b','Dampak kenaikan bunga',.5,3,2,.25)],({r,a,b})=>a-b*r,'Suku bunga','Investasi'),
        response('M = M₀ + mY','Impor berdasarkan pendapatan',[amount('y','Pendapatan',50),amount('a','Impor otonom',4,25),rate('m','Bagian tambahan pendapatan untuk impor',.25)],({y,a,m})=>a+m*y,'Pendapatan','Impor')
      ],
      3:[
        compare('c(1 − t)','Respons konsumsi pada pendapatan bruto',[rate('c','Bagian uang bersih yang dibelanjakan',.65),rate('t','Tarif pajak',.25)],({c,t})=>[['Tambahan pendapatan awal',1],['Pendapatan tersisa setelah pajak',1-t],['Tambahan konsumsi',c*(1-t)]]),
        compare('NX = X − M','Ekspor bersih',[amount('x','Ekspor',18),amount('m','Impor',12)],({x,m})=>[['Ekspor',x],['Impor',m],['Ekspor bersih',x-m]])
      ]
    },
    'keseimbangan-pasar':{
      0:[equilibrium(),equilibrium('Qd(P*) = Qs(P*)'),demand(),supply('Qs = c + dP')],
      1:[relatedMarket('a₁P₁ + b₁P₂ = c₁',1),relatedMarket('a₂P₁ + b₂P₂ = c₂',2)],
      2:[compare('D = a₁b₂ − a₂b₁','Determinan sistem dua persamaan',[
        input('a','Koefisien pertama persamaan 1',-5,5,2),input('b','Koefisien kedua persamaan 1',-5,5,1),
        input('c','Koefisien pertama persamaan 2',-5,5,2),input('d','Koefisien kedua persamaan 2',-5,5,3)
      ],({a,b,c,d})=>[['Hasil kali diagonal pertama',a*d],['Hasil kali diagonal kedua',c*b],['Determinan',a*d-c*b]],null,'Determinan yang bukan nol menunjukkan dua persamaan memiliki satu solusi.')],
      3:[breakEven(),compare('TR = TC','Mencoba posisi sebelum dan sesudah impas',[
        quantity(),input('p','Harga per unit',16,40,20),amount('f','Biaya tetap',48,100),input('v','Biaya variabel per unit',1,12,8)
      ],({q,p,f,v})=>[['Penerimaan',q*p],['Biaya total',f+v*q],['Laba',q*(p-v)-f]],({q,p,f,v})=>Math.abs(q*(p-v)-f)<1e-9)]
    },
    'keseimbangan-makro':{
      0:[
        aggregate(),
        compare('AE = C + I + G + X − M','Komponen pengeluaran terencana',[
          amount('c','Konsumsi',40),amount('i','Investasi',15),amount('g','Belanja pemerintah',15),amount('x','Ekspor',10),amount('m','Impor',6)
        ],({c,i,g,x,m})=>[['Belanja domestik',c+i+g],['Ekspor neto',x-m],['Pengeluaran agregat',c+i+g+x-m]]),
        condition('s ≠ 1','Cek penyebut pengganda',[input('s','Bagian belanja terpicu pendapatan',0,1.2,.7,.05)],({s})=>[['Bagian belanja',s],['Penyebut',1-s]],({s})=>Math.abs(s-1)>1e-9,'Saat bagian belanja sama dengan satu, penyebutnya nol.')
      ],
      1:[
        compare('s = c(1−t) − m','Belanja setelah pajak dan impor',[rate('c','Kecenderungan mengonsumsi',.7),rate('t','Tarif pajak',.15),rate('m','Kecenderungan mengimpor',.15)],({c,t,m})=>[['Konsumsi dari satu unit pendapatan bruto',c*(1-t)],['Impor dari satu unit pendapatan',m],['Bagian yang menjadi belanja agregat',c*(1-t)-m]]),
        condition('|s| < 1','Cek batas kestabilan',[input('s','Bagian belanja terpicu pendapatan',-1.5,1.5,.7,.05)],({s})=>[['Besar bagian belanja',Math.abs(s)],['Ambang kestabilan',1]],({s})=>Math.abs(s)<1),
        response('ΔY = ΔA/(1−s)','Dampak tambahan pengeluaran',[input('a','Perubahan pengeluaran otonom',-20,50,10),rate('s','Bagian belanja terpicu pendapatan',.6)],({a,s})=>a/(1-s),'Perubahan pengeluaran','Perubahan pendapatan')
      ],
      2:[response('(1 − s)Y + br = A','Kurva IS',[input('y','Output',10,90,50),rate('s','Bagian tambahan belanja',.5,.75),input('b','Sensitivitas investasi pada bunga',1,12,5),input('a','Belanja otonom',45,100,65)],({y,s,b,a})=>(a-(1-s)*y)/b,'Output','Suku bunga','Kurva memuat kombinasi output dan bunga yang memenuhi persamaan pasar barang.')],
      3:[response('kY − hr = M/P','Kurva LM',[input('y','Output',10,90,55),input('k','Tambahan permintaan uang',.2,2,1,.1),input('h','Sensitivitas uang pada bunga',1,12,5),input('m','Penawaran uang riil',4,50,15)],({y,k,h,m})=>(k*y-m)/h,'Output','Suku bunga','Contoh menggunakan penawaran uang riil langsung sebagai satu input.')]
    },
    'pajak-subsidi':{
      0:[
        curvePrice('Pb = Ps + t','Harga setelah pajak',[pSeller(),amount('t','Pajak per unit',5,20)],({s,t})=>s+t),
        curvePrice('Pb = Ps − s','Harga setelah subsidi',[input('s','Harga penjual',15,40,22),amount('g','Subsidi per unit',5,12)],({s,g})=>s-g)
      ],
      1:[
        curvePrice('Pb = (1+τ)Ps','Pajak persentase',[pSeller(),rate('t','Tarif pajak',.25,.75)],({s,t})=>(1+t)*s),
        curvePrice('Pb = (1−σ)Ps','Subsidi persentase',[pSeller(),rate('g','Tarif subsidi',.2,.95)],({s,g})=>(1-g)*s),
        condition('0 ≤ σ < 1','Cek batas tarif subsidi',[input('s','Tarif subsidi',-.2,1.2,.25,.05)],({s})=>[['Tarif yang diuji',s],['Batas bawah',0],['Batas atas',1]],({s})=>s>=0&&s<1)
      ],
      2:[
        priceGap(),
        response('R = (Pb − Ps)Q','Penerimaan pajak total',[quantity(),input('b','Harga pembeli',15,45,25),positive('s','Harga penjual',15,40)],({q,b,s})=>(b-s)*q,'Kuantitas','Penerimaan bersih','Jika harga penjual lebih tinggi, nilai negatif mencerminkan pengeluaran subsidi.')
      ],
      3:[response('DWL = ½(Pb − Ps)(Q₀ − Q₁)','Luas kehilangan surplus',[
        amount('p','Selisih harga karena pajak',8,28),input('a','Kuantitas sebelum pajak',24,60,40),amount('b','Kuantitas sesudah pajak',18,24)
      ],({p,a,b})=>.5*p*(a-b),'Selisih harga','Kehilangan surplus','Dalam model linear, luas segitiga adalah setengah dari selisih harga dikali perubahan kuantitas.')]
    },
    uts:{
      0:[revenue()],
      1:[equilibrium()],
      2:[priceGap()]
    }
  };

  const marketMarginal=(formula,title,shape='received')=>{
    const fields=[amount('q','Kuantitas',9,24),input('a','Intersep harga',30,70,40),input('b','Besar gradien permintaan',.3,1.2,.8,.1)];
    return response(formula,title,fields,({q,a,b})=>(shape==='received'?(a-2*b*q):(a-b*q)*q),'Kuantitas',shape==='received'?'Penerimaan marjinal':'Penerimaan total','Contoh memakai kurva permintaan terbalik linear.');
  };
  const averageRatio=(formula,title,denominator,metricName)=>response(formula,title,[
    positive('x',denominator,8,30),positive('t','Besaran total',48,180)
  ],({x,t})=>t/x,denominator,metricName,'Contoh ini menahan besaran total tetap saat pembagi diubah.');
  const shareRatio=(formula,title,part)=>response(formula,title,[
    input('y','Pendapatan disposabel',35,100,50),amount('c',part,25,35)
  ],({y,c})=>c/y,'Pendapatan disposabel','Proporsi');
  const derivativeModel=(formula,title,fields,fn,slope,axis='Input')=>entry(formula,title,fields,values=>{
    const field=fields[0],x=values[field.id];
    const curve=u=>fn(u,values), m=slope(x,values);
    const tangent=u=>curve(x)+m*(u-x);
    return seriesResult('Turunan pada posisi pilihan',m,plot(axis,'Nilai fungsi',field.min,field.max,[
      trace('Fungsi',curve),trace('Garis singgung',tangent,palette.green,'long')
    ],[marker(x,curve(x),'Pilihan')]));
  });
  const costDerivative=(formula='MC(Q) = TC′(Q)')=>response(formula,'Biaya tambahan pada output pilihan',[
    amount('q','Kuantitas',8,24),input('v','Koefisien biaya linear',1,15,6),input('c','Koefisien biaya kuadrat',.1,1,.3,.05)
  ],({q,v,c})=>v+2*c*q,'Kuantitas','Biaya marjinal','Biaya tetap tidak memengaruhi turunan biaya total.');
  const recovery=(formula,title,cost)=>entry(formula,title,[
    amount('q','Kuantitas',8,24),input('a','Nilai marjinal saat kuantitas nol',6,25,12),input('b','Perubahan marjinal per unit',-.2,1.1,.4,.1),
    ...(cost?[amount('f','Biaya tetap',20,70)]:[])
  ],({q,a,b,f=0})=>{
    const total=x=>f+a*x+b*x*x/2;
    return seriesResult(cost?'Biaya total':'Penerimaan total',total(q),plot('Kuantitas','Nilai total',0,24,[
      trace(cost?'Biaya total':'Penerimaan total',total)
    ],[marker(q,total(q),'Pilihan')]),[reading('Nilai marjinal pada kuantitas pilihan',a+b*q)]);
  },cost?'Biaya awal ditentukan oleh biaya tetap.':'Di sini penerimaan awal sama dengan nol.');
  const criticalProfit=(formula='π′ = MR − MC = 0')=>entry(formula,'Titik kritis laba',[
    amount('q','Kuantitas pilihan',10,25),input('a','Intersep harga',35,75,55),input('v','Biaya marjinal tetap',6,24,20),input('b','Besar gradien permintaan',.5,1.4,1,.1)
  ],({q,a,v,b})=>{
    const mr=x=>a-2*b*x, mc=()=>v, difference=mr(q)-v;
    const feasibleMax=Math.min(25,a/b);
    const critical=(a-v)/(2*b);
    const points=[marker(q,mr(q),'Pilihan')];
    if(critical<=feasibleMax)points.push(marker(critical,v,'Titik kritis'));
    return seriesResult('Turunan laba pada pilihan',difference,plot('Kuantitas','Penerimaan dan biaya per unit',0,25,[
      trace('Penerimaan marjinal',mr),trace('Biaya marjinal',mc,palette.green,'long')
    ],points),[reading('Kuantitas calon titik kritis',critical)]);
  },'Di titik potong, penerimaan marjinal sama dengan biaya marjinal.');
  const mpcMps=(formula='MPS = 1 − MPC')=>compare(formula,'Membagi tambahan uang bersih',[
    rate('c','Proporsi tambahan untuk konsumsi',.65)
  ],({c})=>[['Bagian konsumsi',c],['Bagian tabungan',1-c],['Jumlah kedua bagian',1]]);
  const calculateSavings=(formula='S = Yd − C')=>compare(formula,'Sisa setelah konsumsi',[
    input('y','Pendapatan disposabel',40,120,70),amount('c','Konsumsi',45,100)
  ],({y,c})=>[['Pendapatan disposabel',y],['Konsumsi',c],['Tabungan',y-c]]);
  const elasticitySlope=()=>response('E(y,x) = (dy/dx)(x/y)','Elastisitas fungsi linear',[
    positive('x','Input',12,30),input('a','Intersep keluaran',5,45,20),input('b','Gradien',.25,3,1.5,.25)
  ],({x,a,b})=>b*x/(a+b*x),'Input','Elastisitas','Dalam contoh, keluaran bertambah secara linear ketika input naik.');
  const composeDerivative=()=>entry('(f∘g)′ = f′(g)g′','Turunan fungsi bertingkat',[
    z(),input('a','Gradien fungsi dalam',-3,3,2,.25),input('b','Intersep fungsi dalam',-5,5,1)
  ],({x,a,b})=>{
    const inside=z=>a*z+b, composed=z=>inside(z)**2, slope=2*inside(x)*a;
    const tan=z=>composed(x)+slope*(z-x);
    return seriesResult('Turunan gabungan',slope,plot('Input','Nilai fungsi',-6,6,[
      trace('Hasil komposisi',composed),trace('Garis singgung',tan,palette.green,'long')
    ],[marker(x,composed(x),'Pilihan')]),[reading('Turunan fungsi luar pada hasil fungsi dalam',2*inside(x)),reading('Turunan fungsi dalam',a)]);
  },'Fungsi luar menguadratkan nilai. Fungsi dalam adalah garis lurus.');

  Object.assign(catalog,{
    turunan:{
      0:[entry('lim(x → 2) (x² − 4)/(x − 2) = 4','Mendekati titik yang berlubang',[
        input('x','Posisi yang didekati dari kiri atau kanan',.1,3.9,1.6,.1)
      ],({x})=>{
        const line=t=>Math.abs(t-2)<1e-9?NaN:t+2;
        const graph=plot('Posisi','Nilai fungsi',.1,3.9,[trace('Rasio setelah disederhanakan',line)],[{...marker(2,4,'Limit'),hollow:true}]);
        return {metrics:[Number.isFinite(line(x))?reading('Nilai fungsi pada input',line(x)):['Nilai fungsi pada input','Tidak terdefinisi'],reading('Nilai limit',4)],plot:graph};
      },'Saat posisi tepat dua, rasio asal tidak terdefinisi. Nilai dari kiri dan kanan tetap mendekati empat.')],
      1:[entry('f′(x) = lim(h → 0) [f(x+h) − f(x)]/h','Garis sekan mendekati garis singgung',[
        z(),input('h','Jarak antar titik',.1,3,1.5,.1)
      ],({x,h})=>{
        const fn=t=>t*t, secant=(fn(x+h)-fn(x))/h, m=2*x;
        return seriesResult('Kemiringan sekan',secant,plot('Posisi','Nilai fungsi',-6,9,[
          trace('Kurva kuadrat',fn),trace('Sekan',t=>fn(x)+secant*(t-x),palette.green,'long'),trace('Singgung',t=>fn(x)+m*(t-x),palette.orange,true)
        ],[marker(x,fn(x),'Titik awal'),marker(x+h,fn(x+h),'Titik kedua')]),[reading('Turunan pada titik awal',m)]);
      },'Kurva contohnya adalah kuadrat input. Perkecil jarak untuk membuat kedua kemiringan makin dekat.')],
      2:[
        derivativeModel('(xⁿ)′ = nxⁿ⁻¹','Aturan pangkat',[input('x','Input',-3,3,1.5,.1),input('n','Pangkat bilangan bulat',1,5,3)],(x,{n})=>x**n,(x,{n})=>n*x**(n-1)),
        compare('(uv)′ = u′v + uv′','Aturan hasil kali',[z(),input('a','Intersep fungsi pertama',-6,6,2),input('b','Gradien fungsi kedua',-3,3,2,.25)],({x,a,b})=>{
          const u=x+a,v=b*x+1;
          return [['Kontribusi turunan fungsi pertama',v],['Kontribusi turunan fungsi kedua',u*b],['Turunan hasil kali',v+u*b]];
        },null,'Fungsi pertama adalah input ditambah intersep. Fungsi kedua adalah gradien kali input ditambah satu.'),
        compare('(u/v)′ = (u′v − uv′)/v²','Aturan hasil bagi',[input('x','Input',1,10,3,.25),amount('a','Bagian tetap pembilang',4,12),positive('b','Bagian tetap penyebut',2,8)],({x,a,b})=>{
          const u=x*x+a,v=x+b, left=2*x*v,right=u;
          return [['Suku pertama pembilang turunan',left],['Suku kedua pembilang turunan',right],['Pembilang turunan',left-right],['Penyebut turunan',v*v],['Turunan hasil bagi',(left-right)/(v*v)]];
        },null,'Pada contoh ini, fungsi pembilang adalah kuadrat input ditambah nilai tetap. Fungsi penyebut adalah input ditambah nilai tetap.'),
        composeDerivative()
      ],
      3:[curvature('f″ > 0','>',1),curvature('f″ < 0','<',-1)],
      4:[entry('f(x) = |x|','Sudut fungsi nilai mutlak',[z()],({x})=>{
        const slope=x===0?'Tidak terdefinisi':number(Math.sign(x));
        return seriesResult('Nilai mutlak input',Math.abs(x),plot('Input','Nilai mutlak',-6,6,[trace('Nilai mutlak',Math.abs)],[marker(x,Math.abs(x),'Pilihan')]),[['Kemiringan pada pilihan',slope]]);
      },'Tepat di nol, kemiringan dari kiri dan kanan berbeda.')]
    },
    'rata-rata-marjinal':{
      0:[
        averageCost(),
        averageRatio('AP = TP/L','Produk rata-rata','Tenaga kerja','Produk per unit tenaga kerja'),
        averageRatio('AR = TR/Q','Penerimaan rata-rata','Kuantitas penjualan','Penerimaan per unit'),
        shareRatio('APC = C/Yd','Bagian uang yang dibelanjakan','Konsumsi'),
        shareRatio('APS = S/Yd','Bagian uang yang ditabung','Tabungan'),
        compare('APC + APS = 1','Pembagian rata-rata uang bersih',[input('y','Pendapatan disposabel',35,100,60),amount('c','Konsumsi',25,35)],({y,c})=>[['Bagian konsumsi',c/y],['Bagian tabungan',(y-c)/y],['Jumlah proporsi',1]])
      ],
      1:[
        costDerivative(),
        response('MP = dTP/dL','Produk marjinal tenaga kerja',[positive('l','Tenaga kerja',8,24),input('a','Koefisien produksi linear',9,20,12),input('b','Besar penurunan marjinal',.1,.3,.2,.05)],({l,a,b})=>a-2*b*l,'Tenaga kerja','Produk marjinal','Contoh memakai produk total linear dikurangi satu suku kuadrat.'),
        marketMarginal('MR = dTR/dQ','Penerimaan marjinal'),
        response('MU = dTU/dx','Tambahan utilitas',[positive('x','Jumlah yang dikonsumsi',5,25),input('a','Pengali utilitas',2,16,8)],({x,a})=>a/(2*Math.sqrt(x)),'Konsumsi','Utilitas marjinal','Dalam contoh, utilitas total sebanding dengan akar kuadrat jumlah yang dikonsumsi.'),
        response('MPC = dC/dYd','Bagian tambahan yang dibelanjakan',[amount('y','Pendapatan disposabel',40),rate('c','Proporsi marjinal konsumsi',.6)],({c})=>c,'Pendapatan disposabel','Bagian marjinal konsumsi','Jika fungsi konsumsi linear, bagian marjinalnya sama pada setiap tingkat pendapatan.'),
        mpcMps('MPS = dS/dYd = 1 − MPC')
      ],
      2:[averageAndMarginal('AC′ = (MC − AC)/Q','cost'),averageAndMarginal('AP′ = (MP − AP)/L','product')],
      3:[marketMarginal('MR = P + QP′','Harga dan penerimaan marjinal')]
    },
    elastisitas:{
      0:[
        elasticitySlope(),
        condition('x, y > 0','Cek domain elastisitas',[input('x','Input',-5,10,4),input('y','Keluaran',-5,10,7)],({x,y})=>[['Input',x],['Keluaran',y]],({x,y})=>x>0&&y>0)
      ],
      1:[elastic('Ed < 0','<0'),elastic('|Ed| > 1','>1',22),elastic('|Ed| = 1','=1',20),elastic('|Ed| < 1','<1',10)],
      2:[entry('E busur = [(Q₂−Q₁)/((Q₁+Q₂)/2)] / [(P₂−P₁)/((P₁+P₂)/2)]','Elastisitas antara dua pengamatan',[
        input('p1','Harga pada titik pertama',2,14,8),input('p2','Harga pada titik kedua',15,30,20),
        input('q1','Jumlah pada titik pertama',60,100,80),input('q2','Jumlah pada titik kedua',12,60,52)
      ],({p1,p2,q1,q2})=>{
        const changesQ=2*(q2-q1)/(q1+q2),changesP=2*(p2-p1)/(p1+p2);
        const decline=(q2-q1)/(p2-p1);
        return seriesResult('Elastisitas busur',changesQ/changesP,plot('Harga','Kuantitas',0,30,[trace('Segmen permintaan',x=>x<p1||x>p2?NaN:q1+decline*(x-p1))],[marker(p1,q1,'Titik 1'),marker(p2,q2,'Titik 2')]),[
          reading('Perubahan kuantitas tengah',100*changesQ,'%'),reading('Perubahan harga tengah',100*changesP,'%')
        ]);
      },'Setiap perubahan dibagi nilai tengahnya sendiri sebelum kedua persentase dibandingkan.')],
      3:[
        response('TR(P) = P·Q(P)','Harga dan penerimaan total',[input('p','Harga',1,30,14),input('a','Intersep kuantitas',65,110,85),input('b','Besar gradien permintaan',.5,2,1.5,.1)],({p,a,b})=>p*(a-b*p),'Harga','Penerimaan total'),
        response('TR′(P) = Q(1 + Ed)','Perubahan penerimaan saat harga bergerak',[input('p','Harga',1,30,14),input('a','Intersep kuantitas',65,110,85),input('b','Besar gradien permintaan',.5,2,1.5,.1)],({p,a,b})=>a-2*b*p,'Harga','Turunan penerimaan terhadap harga','Dalam contoh linear, titik ketika turunan ini nol juga merupakan titik elastisitas unit.'),
        production(),
        compare('E(Q,L) = MP·L/Q = MP/AP','Elastisitas produksi',productFields(),values=>{
          const q=cobb(values), ap=q/values.l, mp=values.beta*q/values.l;
          return [['Rasio produk marjinal terhadap produk rata-rata',mp/ap],['Rasio produk marjinal kali tenaga kerja terhadap output',mp*values.l/q]];
        },null,'Pada Cobb–Douglas, rasio ini sama dengan pangkat tenaga kerja.')
      ]
    },
    optimasi:{
      0:[criticalProfit()],
      1:[
        entry('f′ = 0','Kemiringan nol pada titik kritis',[z(),input('a','Letak titik kritis',-4,4,1,.25)],({x,a})=>{
          const fn=t=>(t-a)**2, m=2*(x-a);
          return seriesResult('Turunan pada pilihan',m,plot('Posisi','Nilai fungsi',-6,6,[trace('Fungsi kuadrat',fn),trace('Garis singgung',t=>fn(x)+m*(t-x),palette.green,'long')],[marker(x,fn(x),'Pilihan'),marker(a,0,'Titik kritis')]));
        }),
        curvature('f″ < 0','<',-1),curvature('f″ > 0','>',1),curvature('f″ = 0','=',0)
      ],
      2:[positiveQuantity(),minimumCost('AC′ = 0',true),minimumCost('MC = AC',false)],
      3:[profit()]
    },
    'integral-tak-tentu':{
      0:[
        response('∫xⁿ dx = xⁿ⁺¹/(n+1) + C, n ≠ −1','Antiturunan aturan pangkat',[
          input('x','Input positif',1,5,2,.1),input('n','Pangkat bilangan bulat',0,4,2),input('c','Konstanta integrasi',-12,12,3)
        ],({x,n,c})=>x**(n+1)/(n+1)+c,'Input','Antiturunan','Ubah konstanta untuk menggeser kurva tanpa mengubah turunannya.'),
        response('∫dx/x = ln|x| + C','Antiturunan fungsi kebalikan',[
          input('x','Input positif',.2,10,2,.1),input('c','Konstanta integrasi',-5,5,1,.25)
        ],({x,c})=>Math.log(x)+c,'Input','Antiturunan','Contoh memakai cabang positif dari logaritma nilai mutlak.')
      ],
      1:[recovery('TC(Q) = ∫MC(Q) dQ','Biaya total dari biaya marjinal',true),recovery('TR(Q) = ∫MR(Q) dQ','Penerimaan dari penerimaan marjinal',false)],
      2:[
        entry('TC(0) = FC','Menentukan biaya awal',[
          amount('f','Biaya tetap',20,100),input('v','Koefisien biaya linear',1,12,6)
        ],({f,v})=>seriesResult('Biaya pada kuantitas nol',f,plot('Kuantitas','Biaya total',0,20,[trace('Biaya total',q=>f+v*q)],[marker(0,f,'Titik awal')]))),
        positiveQuantity()
      ],
      3:[calculateSavings(),mpcMps()]
    },
    'integral-tentu':{
      0:[
        integralBound(),
        derivativeModel('F′ = f','Turunan untuk memeriksa antiturunan',[z(),input('a','Koefisien kuadrat',-2,2,.5,.25),input('c','Konstanta integrasi',-6,6,2)],(x,{a,c})=>a*x*x+c,(x,{a})=>2*a*x)
      ],
      1:[entry('TC(Q₂) − TC(Q₁) = ∫_{Q₁}^{Q₂} MC(q) dq','Akumulasi biaya marjinal',[
        amount('q1','Kuantitas awal',4,10),input('q2','Kuantitas akhir',10,24,14),input('a','Biaya marjinal awal',2,15,7),input('b','Kenaikan biaya marjinal',.1,1,.5,.1)
      ],({q1,q2,a,b})=>{
        const fn=q=>a+b*q, difference=a*(q2-q1)+b*(q2*q2-q1*q1)/2;
        return seriesResult('Kenaikan biaya total',difference,plot('Kuantitas','Biaya marjinal',0,24,[trace('Biaya marjinal',fn)],[marker(q1,fn(q1),'Awal'),marker(q2,fn(q2),'Akhir')],[fill(q1,q2,fn,()=>0)]));
      },'Daerah yang diarsir menunjukkan kenaikan biaya total dari kuantitas awal hingga akhir.')],
      2:[surplus('CS = ∫₀^Q [Pᵈ(q) − Pb] dq')],
      3:[surplus('PS = ∫₀^Q [Ps − Pˢ(q)] dq',true)],
      4:[compare('TS = CS + PS + R','Surplus total setelah pajak',[
        amount('c','Surplus konsumen',35),amount('s','Surplus produsen',30),amount('r','Penerimaan pajak',12)
      ],({c,s,r})=>[['Surplus konsumen',c],['Surplus produsen',s],['Penerimaan pemerintah',r],['Surplus total',c+s+r]])]
    },
    review:{
      0:[costDerivative(),recovery('TC(Q) = ∫MC(Q) dQ','Memulihkan biaya total',true)],
      1:[elastic('Ed = −1','=1',20),criticalProfit()],
      2:[surplus('CS = ∫₀^Q [Pᵈ(q) − Pb] dq'),profit()]
    },
    uas:{
      0:[totalRevenue()],
      1:[integralBound()],
      2:[profit(),criticalProfit()]
    },
    multivariabel:{
      0:[
        response('Q(K, L) = q̄','Kombinasi input dengan output sama',[positive('l','Tenaga kerja',12,40),positive('q','Target output',18,40),input('a','Produktivitas',1,6,2,.5)],({l,q,a})=>(q/a)**2/l,'Tenaga kerja','Modal','Contoh memakai akar dari hasil kali modal dan tenaga kerja, dikalikan produktivitas.')
      ],
      1:[
        production(),
        response('MPK = αQ/K','Produk marjinal modal',[
          productFields()[1],productFields()[0],...productFields().slice(2)
        ],values=>values.alpha*cobb(values)/values.k,'Modal','Produk marjinal modal'),
        response('MPL = βQ/L','Produk marjinal tenaga kerja',productFields(),values=>values.beta*cobb(values)/values.l,'Tenaga kerja','Produk marjinal tenaga kerja'),
        condition('K, L > 0','Cek domain produk marjinal',[amount('k','Modal',8,20),amount('l','Tenaga kerja',10,20)],({k,l})=>[['Modal',k],['Tenaga kerja',l]],({k,l})=>k>0&&l>0)
      ],
      2:[compare('QKL = QLK','Memeriksa turunan campuran',[
        positive('k','Modal',6,15),positive('l','Tenaga kerja',9,15)
      ],({k,l})=>[['Turunan modal lalu tenaga kerja',2*k+6*l],['Turunan tenaga kerja lalu modal',2*k+6*l]],null,'Contoh menggunakan produksi dari kuadrat modal kali tenaga kerja ditambah tiga kali modal kali kuadrat tenaga kerja.')],
      3:[
        response('dK/dL = −MPL/MPK','Kemiringan isoquant di titik pilihan',productFields(),values=>{
          const ratio=values.beta*values.k/(values.alpha*values.l);
          return -ratio;
        },'Tenaga kerja','Kemiringan isoquant','Rasio produk marjinal menentukan seberapa banyak modal berubah agar output tetap.'),
        entry('Q(λK, λL) = λᵅ⁺ᵝQ(K, L)','Skala hasil produksi',[
          input('s','Pengali kedua input',.25,3,1.5,.05),...productFields()
        ],values=>{
          const {s,k,l,alpha,beta}=values, base=cobb(values);
          const y=x=>x**(alpha+beta)*base;
          return seriesResult('Output sesudah skala',y(s),plot('Pengali input','Output produksi',.25,3,[
            trace('Output setelah skala',y),trace('Output awal',()=>base,palette.green,'long')
          ],[marker(s,y(s),'Pilihan')]),[reading('Output awal',base),reading('Output dari input baru',cobb({...values,k:s*k,l:s*l}))]);
        },'Ubah pengali dan bandingkan output dari rumus skala dengan hasil memasukkan kedua input yang baru.')
      ]
    }
  });

  window.FORMULA_LABS=catalog;
})();
