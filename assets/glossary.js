/* Istilah baku dan arti lokal ketika satu simbol dipakai untuk dua hal berbeda. */
(() => {
  const common={
    a:'Angka awal atau intersep yang ditetapkan dalam model.',
    b:'Koefisien yang menentukan seberapa cepat hasil berubah.',
    c:'Konstanta atau koefisien yang ditetapkan dalam persamaan.',
    d:'Tanda perubahan yang sangat kecil dalam kalkulus.',
    f:'Fungsi atau aturan yang mengubah input menjadi output.',
    g:'Fungsi lain yang digunakan bersama fungsi pertama.',
    h:'Langkah kecil antara dua nilai input.',
    k:'Koefisien yang ditetapkan dalam model.',
    m:'Koefisien yang ditetapkan dalam model.',
    n:'Bilangan pangkat pada aturan pangkat.',
    p:'Harga per unit dalam model.',
    q:'Kuantitas. Di dalam integral, nilainya bergerak dari batas bawah ke batas atas.',
    r:'Suku bunga. Gunakan satuan yang ditentukan soal.',
    s:'Parameter yang nilainya ditentukan dalam model.',
    t:'Pajak per unit dalam model pasar.',
    u:'Fungsi pertama pada aturan turunan.',
    v:'Fungsi kedua pada aturan turunan.',
    w:'Upah atau biaya per unit tenaga kerja.',
    x:'Input, yaitu angka yang dimasukkan ke fungsi.',
    y:'Output, yaitu angka yang dihasilkan oleh fungsi.',
    A:'Konstanta yang diberikan atau dicari dalam model.',
    B:'Konstanta kedua atau nama himpunan sesuai konteks soal.',
    C:'Konsumsi, yaitu pengeluaran rumah tangga untuk barang dan jasa.',
    E:'Elastisitas, yaitu perbandingan dua perubahan dalam persen.',
    F:'Total biaya tetap, yang tetap dibayar ketika output nol.',
    G:'Belanja pemerintah.',
    I:'Investasi yang direncanakan.',
    K:'Input modal, misalnya jumlah mesin.',
    L:'Input tenaga kerja, misalnya jumlah pekerja atau jam kerja.',
    M:'Impor dalam model pendapatan nasional.',
    P:'Harga per unit.',
    Q:'Kuantitas, yaitu jumlah unit barang.',
    R:'Nama relasi yang berisi pasangan dari dua himpunan.',
    S:'Tabungan, yaitu pendapatan disposabel yang tersisa setelah konsumsi.',
    T:'Total pajak yang dibayarkan.',
    U:'Utilitas, yaitu angka yang mewakili tingkat kepuasan atau preferensi dalam model.',
    X:'Ekspor, yaitu belanja dari luar negeri untuk produk dalam negeri.',
    Y:'Pendapatan atau output total, sebelum dikurangi pajak jika pajak termasuk dalam model.',
    AE:'Pengeluaran agregat terencana, yaitu total rencana belanja dalam perekonomian.',
    AP:'Produk rata-rata per unit input.',
    AR:'Penerimaan rata-rata per unit barang terjual.',
    AC:'Biaya rata-rata per unit barang.',
    ATC:'Biaya total rata-rata per unit barang.',
    AFC:'Biaya tetap rata-rata per unit barang.',
    AVC:'Biaya variabel rata-rata per unit barang.',
    APC:'Bagian rata-rata dari pendapatan disposabel yang dibelanjakan.',
    APS:'Bagian rata-rata dari pendapatan disposabel yang ditabung.',
    CS:'Surplus konsumen, yaitu selisih total kesediaan membayar dengan uang yang benar-benar dibayar.',
    PS:'Surplus produsen, yaitu selisih total penerimaan dengan jumlah minimum yang bersedia diterima.',
    TS:'Surplus total, yaitu jumlah manfaat konsumen, produsen, dan pemerintah dalam contoh ini.',
    NX:'Ekspor bersih, yaitu ekspor dikurangi impor.',
    DWL:'Kehilangan surplus total karena transaksi yang bermanfaat tidak terjadi.',
    FC:'Biaya tetap, misalnya sewa yang tetap dibayar walaupun belum berproduksi.',
    VC:'Biaya variabel, yaitu biaya yang berubah bersama jumlah produksi.',
    MC:'Biaya marjinal, yaitu laju perubahan biaya total saat output bertambah.',
    MR:'Penerimaan marjinal, yaitu laju perubahan penerimaan total saat penjualan bertambah.',
    MP:'Produk marjinal, yaitu laju perubahan produksi ketika satu input ditambah.',
    MU:'Utilitas marjinal, yaitu laju perubahan kepuasan dalam model saat konsumsi bertambah.',
    MPK:'Produk marjinal modal saat tenaga kerja dipertahankan.',
    MPL:'Produk marjinal tenaga kerja saat modal dipertahankan.',
    MPC:'Kecenderungan konsumsi marjinal, yaitu bagian tambahan uang bersih yang dibelanjakan.',
    MPS:'Kecenderungan menabung marjinal, yaitu bagian tambahan uang bersih yang ditabung.',
    TC:'Biaya total, terdiri dari biaya tetap dan biaya variabel.',
    TR:'Penerimaan total, yaitu uang penjualan sebelum dikurangi biaya.',
    TU:'Total utilitas atau kepuasan dalam model.',
    TP:'Produk total, yaitu jumlah output yang dihasilkan.',
    Qd:'Kuantitas yang ingin dibeli pada harga tertentu.',
    Qs:'Kuantitas yang ingin dijual pada harga tertentu.',
    Qp:'Output atau jumlah produksi.',
    Qm:'Jumlah yang dipilih oleh monopoli.',
    Qc:'Jumlah keseimbangan pada pasar kompetitif.',
    Pb:'Harga per unit yang dibayar pembeli.',
    Ps:'Harga per unit yang diterima penjual setelah kebijakan jika ada.',
    Pd:'Harga pada kurva permintaan, atau kesediaan membayar untuk unit pada kuantitas yang ditinjau.',
    Psupply:'Harga pada kurva penawaran untuk unit pada kuantitas yang ditinjau.',
    Pm:'Harga per unit pada hasil monopoli.',
    Pc:'Harga per unit pada keseimbangan kompetitif.',
    Yd:'Pendapatan disposabel, yaitu uang yang tersedia setelah pajak dan transfer dalam model.',
    Ed:'Elastisitas harga permintaan. Tanda negatif menunjukkan arah yang berlawanan.',
    QK:'Turunan parsial jumlah produksi terhadap modal saat jumlah tenaga kerja tetap.',
    QL:'Turunan parsial jumlah produksi terhadap tenaga kerja saat jumlah modal tetap.',
    QKK:'Perubahan produk marjinal modal saat modal sendiri berubah.',
    QLL:'Perubahan produk marjinal tenaga kerja saat tenaga kerja sendiri berubah.',
    QKL:'Perubahan produk marjinal modal saat tenaga kerja berubah.',
    QLK:'Perubahan produk marjinal tenaga kerja saat modal berubah.',
    'π':'Laba, yaitu penerimaan total dikurangi biaya total.',
    'α':'Pangkat input modal dalam fungsi produksi Cobb–Douglas.',
    'β':'Pangkat input tenaga kerja dalam fungsi produksi Cobb–Douglas.',
    'τ':'Tarif pajak proporsional pada basis harga penjual.',
    'σ':'Tarif subsidi proporsional pada basis harga penjual.',
    'λ':'Faktor pengali yang dikenakan pada semua input sekaligus.',
    'Δ':'Selisih antara nilai sesudah dan sebelum perubahan.',
    lim:'Limit, yaitu nilai yang didekati suatu hasil ketika input mendekati angka tertentu.',
    '=':'Dibaca “sama dengan”. Bagian kiri dan kanan menyatakan nilai yang sama.',
    '×':'Dibaca “dikali”. Kalikan nilai di kiri dengan nilai di kanan.',
    '+':'Dibaca “ditambah”. Gabungkan nilai kedua bagian.',
    '−':'Dibaca “dikurangi” di antara dua nilai, atau “negatif” di depan satu angka.',
    '/':'Dibaca “dibagi”. Pada pecahan bertingkat, bagi angka di atas dengan angka di bawah.',
    '≈':'Dibaca “kira-kira sama dengan”. Hasil biasanya sudah dibulatkan.',
    '∫':'Tanda integral. Pada integral tentu, jumlahkan perubahan atau luas bertanda dari batas awal sampai akhir.',
    '∑':'Tanda penjumlahan untuk semua nilai dalam rentang indeks.',
    '√':'Akar kuadrat, yaitu angka nonnegatif yang jika dikuadratkan memberi nilai di dalam tanda akar.',
    '∪':'Gabungan yang memuat seluruh anggota dari kedua himpunan tanpa pengulangan.',
    '∩':'Irisan yang memuat anggota yang ada pada kedua himpunan.',
    '∂':'Tanda turunan parsial. Ubah satu input sambil mempertahankan input lain.',
    '→':'Dibaca “mendekati” pada limit atau “dipasangkan dengan” pada relasi.',
    'Pᵈ':'Harga pada kurva permintaan untuk jumlah yang dipilih.',
    'Pˢ':'Harga pada kurva penawaran untuk jumlah yang dipilih.',
    'P*':'Harga pada titik keseimbangan.',
    'Q*':'Kuantitas pada titik keseimbangan.',
    'Y*':'Pendapatan atau output pada titik keseimbangan.',
    'Q₀':'Jumlah transaksi sebelum kebijakan atau perubahan.',
    'Q₁':'Jumlah transaksi sesudah kebijakan atau perubahan.',
    'P₀':'Harga awal sebelum perubahan atau sebelum kebijakan.',
    'Q impas':'Jumlah minimum kontinu agar penerimaan sama dengan biaya total.',
    'E busur':'Elastisitas yang diukur di antara dua titik dengan titik tengah sebagai patokan.',
    'q̄':'Jumlah produksi tetap yang digunakan untuk menggambar satu kurva tingkat.'
  };

  const scope={
    pengantar:{a:'Konsumsi otonom, yaitu belanja saat pendapatan nol dalam model.',b:'Tambahan konsumsi untuk setiap tambahan satu unit pendapatan.'},
    'fungsi-linear':{A:'Himpunan pertama atau nama titik pertama sesuai soal.',B:'Himpunan kedua atau nama titik kedua sesuai soal.',a:'Intersep pada fungsi linear, atau anggota kelompok pertama dalam notasi pasangan.',b:'Gradien pada fungsi linear, atau anggota kelompok kedua dalam notasi pasangan.',c:'Nilai tetap yang menentukan posisi garis vertikal.'},
    'fungsi-linear:0':{A:'Himpunan pertama.',B:'Himpunan kedua.',a:'Anggota dari himpunan pertama.',b:'Anggota dari himpunan kedua.'},
    'fungsi-linear:2':{a:'Intersep. Nilai keluaran saat input nol.',b:'Gradien. Perubahan keluaran setiap input naik satu unit.'},
    'fungsi-linear:3':{a:'Intersep. Nilai keluaran saat input nol.',b:'Gradien garis yang ditentukan oleh dua titik.'},
    'fungsi-linear:soal-3':{S:'Harga dasar sebelum biaya layanan ditambahkan.'},
    'fungsi-mikro':{a:'Intersep kuantitas permintaan.',b:'Besar penurunan kuantitas permintaan jika harga naik satu unit.',c:'Intersep kuantitas penawaran.',d:'Tambahan kuantitas penawaran jika harga naik satu unit.',x:'Jumlah barang atau input pertama pada keranjang konsumsi.',y:'Jumlah barang atau input kedua pada keranjang konsumsi.'},
    'fungsi-makro':{'T₀':'Pajak otonom, yaitu bagian pajak yang tetap pada model.','C₀':'Konsumsi otonom, yaitu belanja saat uang bersih nol.','I₀':'Investasi otonom, yaitu nilai investasi saat bunga nol dalam model.','M₀':'Impor otonom, yaitu bagian impor yang tidak berubah bersama pendapatan.',b:'Besar penurunan investasi saat suku bunga naik satu satuan.',c:'Bagian tambahan pendapatan disposabel yang dibelanjakan.',m:'Tambahan impor untuk setiap tambahan satu unit pendapatan.',t:'Tarif pajak atas pendapatan, ditulis sebagai proporsi.'},
    'keseimbangan-pasar':{a:'Intersep kuantitas permintaan dalam model satu barang.',b:'Besar penurunan permintaan saat harga naik satu unit.',c:'Intersep kuantitas penawaran dalam model satu barang.',d:'Tambahan penawaran saat harga naik satu unit.',v:'Biaya variabel per unit barang.'},
    'keseimbangan-pasar:2':{D:'Determinan, yaitu selisih hasil kali dua diagonal koefisien pada sistem persamaan.'},
    'keseimbangan-pasar:soal-2':{'Q₁':'Kuantitas barang pertama pada keseimbangan.','Q₂':'Kuantitas barang kedua pada keseimbangan.'},
    'uts:soal-3':{'Q₁':'Kuantitas barang pertama pada keseimbangan.','Q₂':'Kuantitas barang kedua pada keseimbangan.'},
    'keseimbangan-makro:0':{M:'Impor yang dikurangkan dari total pengeluaran.'},
    'keseimbangan-makro:3':{M:'Penawaran uang nominal.',P:'Tingkat harga. Uang nominal dibagi tingkat harga untuk memperoleh uang riil.'},
    'keseimbangan-makro':{A:'Belanja otonom, yaitu bagian belanja yang tidak bergantung pada output atau bunga.',M:'Penawaran uang nominal dalam persamaan LM dan impor dalam persamaan belanja agregat.',P:'Tingkat harga yang dipakai untuk mengubah uang nominal menjadi uang riil.',s:'Bagian dari tambahan pendapatan yang kembali menjadi pengeluaran agregat.',b:'Sensitivitas investasi terhadap bunga.',c:'Bagian tambahan pendapatan bersih yang dikonsumsi.',t:'Tarif pajak atas pendapatan.',m:'Tambahan impor dari satu unit pendapatan.',k:'Sensitivitas permintaan uang terhadap pendapatan.',h:'Besarnya penurunan permintaan uang untuk setiap kenaikan tingkat bunga.'},
    'pajak-subsidi':{s:'Subsidi per unit, yaitu bantuan untuk setiap satu unit yang ditransaksikan.',R:'Total penerimaan pemerintah dari pajak.'},
    turunan:{u:'Fungsi pertama pada aturan hasil kali atau hasil bagi.',v:'Fungsi kedua pada aturan hasil kali atau hasil bagi.'},
    elastisitas:{x:'Besaran penyebab perubahan, misalnya harga atau jumlah input.',y:'Besaran yang merespons, misalnya permintaan atau output.'},
    'integral-tak-tentu':{C:'Konstanta integrasi pada rumus umum. Dalam fungsi rumah tangga, C berarti konsumsi.',F:'Antiturunan, yaitu fungsi yang turunannya menghasilkan fungsi yang diketahui.'},
    'integral-tak-tentu:0':{C:'Konstanta integrasi, yaitu angka tetap yang ditetapkan dari nilai awal.'},
    'integral-tak-tentu:3':{C:'Konsumsi, yaitu total uang yang dibelanjakan rumah tangga.'},
    'integral-tak-tentu:soal-0':{C:'Konstanta integrasi, ditentukan dari biaya saat tidak memproduksi barang.'},
    'integral-tak-tentu:soal-1':{C:'Konstanta integrasi, ditentukan dari penerimaan saat tidak menjual barang.'},
    'integral-tak-tentu:soal-2':{C:'Konsumsi, yaitu total pengeluaran rumah tangga.',A:'Konstanta integrasi yang dicari dari nilai konsumsi yang sudah diketahui.'},
    'uas:soal-0':{C:'Konstanta integrasi pada penerimaan total.'},
    'integral-tentu:1':{'Q₁':'Kuantitas awal.','Q₂':'Kuantitas akhir.','d':'Tanda yang menentukan besaran integrasi.'},
    'integral-tentu:4':{R:'Total penerimaan pemerintah dari pajak.'},
    'integral-tentu':{F:'Antiturunan dari fungsi yang diintegralkan.',a:'Batas bawah atau nilai awal input.',b:'Batas atas atau nilai akhir input.'},
    multivariabel:{A:'Tingkat produktivitas dasar dalam fungsi produksi Cobb–Douglas.'},
    'model-pasar':{a:'Harga pada kurva permintaan saat jumlah barang nol.',b:'Besar penurunan harga permintaan jika jumlah naik satu unit.',c:'Harga pada kurva penawaran saat jumlah barang nol.',d:'Kenaikan harga penawaran jika jumlah naik satu unit.'},
    'model-surplus':{a:'Harga pada kurva permintaan saat kuantitas nol.',b:'Besar penurunan harga permintaan jika jumlah naik satu unit.',c:'Harga pada kurva penawaran saat kuantitas nol.',d:'Kenaikan harga penawaran jika jumlah naik satu unit.'},
    'model-laba':{a:'Intersep harga permintaan, yaitu harga saat kuantitas nol.',b:'Besar penurunan harga permintaan jika jumlah naik satu unit.',c:'Koefisien suku kuadrat pada biaya total.',v:'Biaya marjinal awal.'},
    'model-biaya':{a:'Biaya marjinal pada output nol.',b:'Kenaikan biaya marjinal setiap output bertambah satu unit.',C:'Konstanta integrasi yang sama dengan biaya tetap pada model.'},
    'model-fungsi':{a:'Nilai awal fungsi saat input nol.',b:'Gradien yang menunjukkan perubahan nilai fungsi setiap input naik satu unit.'},
    'model-produksi':{A:'Tingkat produktivitas dasar pada fungsi Cobb–Douglas.'},
    'model-keynes':{A:'Pengeluaran otonom, yaitu bagian yang tidak berubah bersama output.',s:'Bagian tambahan output yang kembali dibelanjakan.'},
    'model-islm':{P:'Tingkat harga untuk menghitung penawaran uang riil.',M:'Jumlah uang nominal yang tersedia.',r:'Suku bunga yang dinyatakan dalam poin persentase.'}
  };
  const subs='₀₁₂₃₄₅₆₇₈₉';
  function describe(symbol,context){
    const lookup=scope[context];
    if(lookup&&Object.hasOwn(lookup,symbol)) return lookup[symbol];
    const base=scope[context.split(':')[0]];
    if(base&&Object.hasOwn(base,symbol)) return base[symbol];
    if(Object.hasOwn(common,symbol)) return common[symbol];
    if(/^[A-Z][1-9]\d*$/u.test(symbol)) return 'Alamat sel spreadsheet. Huruf menunjukkan kolom dan angka menunjukkan baris.';
    if(/^[abc][₁₂]$/u.test(symbol)) return 'Koefisien atau konstanta pada persamaan '+(symbol.endsWith('₁')?'pertama.':'kedua.');
    if(/^[PQxy][₁₂]$/u.test(symbol)) {
      const labels={P:'Harga',Q:'Kuantitas',x:'Koordinat mendatar',y:'Koordinat tegak'};
      return labels[symbol[0]]+(symbol.endsWith('₁')?' pada barang atau titik pertama.':' pada barang atau titik kedua.');
    }
    if(/^Q[ds][₁₂]$/u.test(symbol)) return 'Jumlah yang '+(symbol[1]==='d'?'diminta':'ditawarkan')+' untuk barang '+(symbol.endsWith('₁')?'pertama.':'kedua.');
    if(/^[CTIM][₀]$/u.test(symbol)) return 'Nilai awal yang ditetapkan saat besaran penggerak bernilai nol.';
    if(/^Δ./u.test(symbol)) return 'Perubahan nilai ini, yaitu nilai akhir dikurangi nilai awal.';
    if(/^d./u.test(symbol)) return 'Perubahan yang sangat kecil pada '+(symbol.slice(1)==='x'?'input x':symbol.slice(1)==='q'?'kuantitas q':'besaran '+symbol.slice(1))+'.';
    if(/[′″‴]$/u.test(symbol)) {
      const order={ '′':'pertama', '″':'kedua', '‴':'ketiga' };
      return 'Turunan '+order[symbol.at(-1)]+' dari '+symbol.slice(0,-1)+', dihitung terhadap input yang berubah.';
    }
    if(symbol.endsWith('*')) return 'Nilai pada titik yang memenuhi kondisi keseimbangan atau pilihan optimum.';
    if(subs.includes(symbol.at(-1))) return 'Nilai pada keadaan atau titik yang ditunjukkan oleh angka kecil di bawah huruf.';
    if(symbol==='B'||symbol==='A') return 'Nama himpunan atau nilai yang diketahui sesuai soal.';
    return 'Besaran yang ditetapkan atau dicari sesuai hubungan pada soal.';
  }

  function legend(expressions,context){
    const all=expressions.flatMap(window.MathNotation.identifiers);
    if(!all.length||context==='pengantar:0') {
      for(const operator of ['×','+','−','/','=','≈'])
        if(expressions.some(expression=>expression.includes(operator))) all.push(operator);
    }
    return [...new Set(all)].map(symbol=>[symbol,describe(symbol,context)]);
  }

  window.NOTATION_LEGEND={legend,describe};
})();
