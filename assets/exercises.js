/* Soal asli. Setiap baris memuat judul, soal, langkah berurutan, dan kesimpulan. */
function practice(text) {
  return text.trim().split('\n').map(line => {
    const [title, prompt, ...solution] = line.split(' | ');
    return {title, prompt, result: solution.pop(), steps: solution};
  });
}
window.EXERCISES = {
'pengantar': practice(`
Penerimaan kios | Sebuah kios menjual 40 gelas seharga Rp8.000 per gelas. Hitung penerimaan. | Ambil P = Rp8.000/gelas dan Q = 40 gelas. | Substitusikan ke TR = P×Q = 8.000×40. | Penerimaan adalah Rp320.000.
Laba dua skenario | Biaya tetap Rp90.000. Biaya variabel Rp5.000 per unit dan harga Rp8.000 per unit. Bandingkan laba saat menjual 20 dan 45 unit. | Margin per unit 8.000−5.000 = 3.000. | Bentuk π(Q) = 3.000Q−90.000. | Evaluasi π(20) = −30.000 dan π(45) = 45.000. | Pada 20 unit rugi Rp30.000. Pada 45 unit laba Rp45.000.
Dua dugaan dari satu observasi | Teramati penjualan 80 unit saat harga 10 ribu rupiah. Apakah Q = 100−2P dan Q = 130−5P sama-sama konsisten? Bandingkan prediksi saat P = 14. | Model pertama memberi 100−20 = 80. | Model kedua memberi 130−50 = 80. | Evaluasi pada P = 14. Model pertama 72, model kedua 60. | Satu observasi konsisten dengan keduanya. Prediksi pada harga baru berbeda 12 unit.
Memilih kebijakan harga yang tahan skenario | Harga P (ribu rupiah) boleh 8, 10, atau 12. Permintaan Q bisa 100−4P atau 140−8P. Biaya variabel 4 ribu per unit dan biaya tetap 120 ribu. Harga mana memaksimalkan laba terburuk? | Bentuk π = (P−4)Q−120. | Pada P=8, Q=68 atau 76, sehingga laba 152 atau 184 ribu. | Pada P=10, Q=60 pada kedua skenario, sehingga laba 240 ribu. | Pada P=12, Q=52 atau 44, sehingga laba 296 atau 232 ribu. | Bandingkan minimum masing-masing, 152, 240, dan 232 ribu. | Harga Rp10.000 memaksimalkan laba terburuk, Rp240.000.
`),
'fungsi-linear': practice(`
Irisan dan gabungan | A = {1, 2, 4} dan B = {2, 3, 4}. Cari A∩B dan A∪B. | Ambil anggota yang ada pada kedua himpunan untuk irisan. | Gabungkan semua anggota unik untuk gabungan. | A∩B = {2, 4}; A∪B = {1, 2, 3, 4}.
Garis dari dua titik | Cari fungsi linear melalui (2, 13) dan (5, 25), lalu hitung f(8). | Gradien b = (25−13)/(5−2) = 4. | Intersep a = 13−4(2) = 5. | Evaluasi f(8) = 5+4(8). | f(x) = 5+4x dan f(8) = 37.
Relasi, fungsi, dan invers | A={1, 2, 3}, B={4, 5, 6}. R={(1, 4),(2, 4),(3, 6)}. Apakah R fungsi A→B dan apakah relasi kebalikannya fungsi B→A? | Lacak keluaran setiap input di A: 1→4, 2→4, 3→6. | Balik pasangan: 4 dipasangkan dengan 1 dan 2, sedangkan 5 tidak punya pasangan. | Bedakan range {4, 6} dengan kodomain B. | R adalah fungsi A→B. Kebalikannya tidak merupakan fungsi B→A.
Komposisi, invers, dan titik potong | Permintaan Q(P) = 100−4P untuk 0≤P≤25. Harga setelah biaya layanan mengikuti P = 2+1,2S, dengan S harga dasar dan S≥0. Bentuk Q(S), cari domain, dan temukan S saat Q = 3S+14. | Substitusikan P untuk memperoleh Q(S) = 100−4(2+1,2S) = 92−4,8S. | Dari 2+1,2S ≤ 25, peroleh 0≤S≤115/6. | Samakan 92−4,8S = 3S+14 sehingga 7,8S = 78. | S = 10 layak; P = 14, Q = 44. Periksa S = (P−2)/1,2. | Harga dasar 10 dan harga akhir 14 menghasilkan 44 unit.
`),
'fungsi-mikro': practice(`
Penerimaan dari fungsi permintaan | Qd = 90−3P. Hitung Qd dan TR jika P = 12 ribu rupiah per unit. | Evaluasi Qd(12) = 90−36 = 54 unit. | Kalikan 12 ribu dengan 54. | Qd = 54 dan TR = Rp648.000.
Biaya tetap dan laba | TC = 200+6Q dalam ribu rupiah dan P = 14. Hitung TR, TC, dan laba saat Q = 40. | Hitung TR = 14×40 = 560. | Hitung TC = 200+6×40 = 440. | Kurangi TR dengan TC. | TR Rp560.000, TC Rp440.000, laba Rp120.000.
Ubah fungsi langsung menjadi invers | Qd(P) = 160−5P dengan P dalam ribu rupiah. Tulis TR sebagai fungsi Q dan hitung pada Q = 30 serta Q = 120. | Isolasi P = 32−0,2Q. Domain ekonomi 0≤Q≤160. | Bentuk TR(Q) = 32Q−0,2Q². | Evaluasi TR(30) = 960−180 dan TR(120) = 3.840−2.880. | TR(30) Rp780.000 dan TR(120) Rp960.000.
Produksi, permintaan, dan pilihan laba | Usaha dapat memakai L=4, 9, atau 16 dengan K=9 tetap. Produksi Q=4√(KL), harga P=60−Q/2, dan biaya TC=80+18L+4Q. Semua nilai uang dalam ribu rupiah. Bandingkan laba ketiga pilihan. | Q = 12√L sehingga output 24, 36, dan 48. | Harga masing-masing 48, 42, dan 36. Penerimaan 1.152, 1.512, dan 1.728. | Biaya masing-masing 248, 386, dan 560. | Selisihnya 904, 1.126, dan 1.168 ribu. | Di antara pilihan, L=16 memberi laba tertinggi Rp1.168.000.
`),
'fungsi-makro': practice(`
Pendapatan setelah pajak | Y = 500 dan T = 20+0,1Y. Hitung Yd. | T = 20+0,1×500 = 70. | Kurangkan T dari Y. | Yd = 430.
Konsumsi dan tabungan | C = 30+0,75Yd dan pendapatan disposabel 240. Hitung C dan S. | C = 30+0,75×240 = 210. | S = 240−210 = 30. | Konsumsi 210 dan tabungan 30.
Cari pendapatan saat tabungan nol | T = 40+0,2Y dan C = 50+0,75Yd. Pada Y berapa S = 0? | Dari S = Yd−C, peroleh S = −50+0,25Yd. | Saat S = 0, Yd = 200. | Gunakan Yd = 0,8Y−40 sehingga 0,8Y = 240. | Y = 300.
Perubahan dua skenario pajak dan bunga | Y = 800, C = 30+0,8Yd, T = 20+tY, I = 150−10r, M = 20+0,15Y, G = 120, dan X = 75. Bandingkan AE saat (t,r) = (0,15;5) dan (0,2;3). | Skenario awal memberi T=140, Yd=660, C=558 dan I=100. | Skenario baru memberi T=180, Yd=620, C=526 dan I=120. | M = 140, sehingga X−M = −65 pada keduanya. | AE awal = 558+100+120−65 = 713 dan AE baru = 526+120+120−65 = 701. | Pada Y tetap, AE turun 12. Kenaikan I sebesar 20 mengimbangi sebagian penurunan C sebesar 32.
`),
'keseimbangan-pasar': practice(`
Harga dan kuantitas pasar | Qd = 90−2P dan Qs = 10+2P. Hitung equilibrium. | Samakan 90−2P = 10+2P. | Dari 4P=80 dapat P=20. | Uji Qd(20)=50 dan Qs(20)=50. | Harga 20 dan kuantitas 50.
Titik impas bilangan bulat | Biaya tetap Rp312.000, harga Rp12.000, dan biaya variabel Rp7.000 per produk. Hitung volume minimum agar usaha tidak rugi. | Margin kontribusi Rp5.000 per unit. | Q impas kontinu = 312.000/5.000 = 62,4. | Cek 62 unit memberi rugi Rp2.000, sedangkan 63 unit memberi laba Rp3.000. | Minimum 63 unit.
Dua pasar saling terkait | Qd₁ = 80−2P₁+P₂, Qs₁ = 10+P₁; Qd₂ = 60+P₁−2P₂, Qs₂ = 12+P₂. Hitung harga dan kuantitas. | Dua kondisi kliring ialah 3P₁−P₂ = 70 dan −P₁+3P₂ = 48. | Substitusikan P₂=3P₁−70. Dapat 8P₁=258. | Maka P₁=32,25 dan P₂=26,75. | Evaluasi penawaran dan cek kembali permintaan. | Q₁ = 42,25 dan Q₂ = 38,75.
Pasar terkait, pembatas, dan impas | Pada dua pasar sebelumnya, sekarang Qd₁ = 96−2P₁+P₂. Penjual kecil mengambil P₁ sebagai harga pasar, memiliki biaya tetap 245 dan biaya per unit 13, kapasitas 10. Apakah bisa impas? | Kondisi pasar kini 3P₁−P₂ = 86 dan −P₁+3P₂ = 48. | Gunakan P₂=3P₁−86 sehingga 8P₁=306. Harga pasar pertama 38,25 dan kedua 28,75. | Margin penjual 38,25−13 = 25,25. | Q impas = 245/25,25 ≈ 9,703. Untuk barang bulat, periksa 10 unit. | Laba pada kapasitas 10 adalah 10×25,25−245 = 7,50. | Ya. Penjual kecil perlu menjual 10 unit agar tidak rugi.
`),
'keseimbangan-makro': practice(`
Titik potong pengeluaran agregat | AE = 120+0,6Y. Hitung Y equilibrium. | Di equilibrium Y=AE. | Maka 0,4Y=120. | Y = 300.
Pengganda dengan pajak dan impor | c=0,8, t=0,25, m=0,1. Berapa perubahan Y jika G naik 30, dengan r tetap? | Hitung s = c(1−t)−m = 0,8×0,75−0,1 = 0,5. | Pengganda 1/(1−0,5)=2. | Kalikan 2 dengan ΔG=30. | Y naik 60.
Dua keseimbangan simultan | IS: 0,4Y+20r=240. LM: 0,5Y−25r=100. Hitung Y dan r. | Dari LM, r=0,02Y−4. | Substitusi ke IS menghasilkan 0,4Y+0,4Y−80=240. | Maka Y=400 dan r=4. Cek 200−100=100 pada LM. | Y = 400 dan r = 4.
Kombinasi fiskal dan moneter | Kondisi awal IS 0,4Y+20r=240 dan LM 0,5Y−25r=100. Pemerintah ingin Y naik 80 dengan r tetap. Berapa perubahan G dan penawaran uang riil? Bandingkan dengan fiskal saja. | Karena Δr=0, perubahan IS memberi ΔG=0,4×80 = 32. | Perubahan LM memberi Δ(M/P)=0,5×80 = 40. | Dengan fiskal saja dan ΔG=32, LM memberi Δr=0,02ΔY. | Substitusi ke perubahan IS, 0,8ΔY=32, sehingga ΔY=40 dan Δr=0,8. | Target perlu ΔG=32 dan Δ(M/P)=40. Fiskal saja memberi tambahan output 40.
`),
'pajak-subsidi': practice(`
Selisih dua harga | Pajak 6 ribu per unit. Produsen menerima Rp24.000. Berapa harga pembeli? | Pajak per unit memenuhi Pb−Ps=6 ribu. | Tambahkan 6 ribu pada 24 ribu. | Harga pembeli Rp30.000.
Pajak spesifik dan pembagian beban | Qd = 100−2Pb dan Qs = 10+Ps. Pajak 9 per unit. Hitung P awal, Pb, Ps, dan Q baru. | Sebelum pajak, 100−2P=10+P, jadi P₀=30. | Setelah pajak, Pb=Ps+9 dan 100−2(Ps+9)=10+Ps. | Dari 3Ps=72 dapat Ps=24, Pb=33, Q=34. | Beban pembeli 3 dan penjual 6 per unit. | P₀=30, Pb=33, Ps=24, Q=34.
Subsidi persentase | Qd=90−2Pb, Qs=3Ps, dan subsidi 20% dari Ps. Hitung kedua harga, kuantitas, serta biaya program. | Gunakan Pb=0,8Ps. | Kliring: 90−1,6Ps=3Ps, jadi Ps=90/4,6 ≈ 19,565. | Pb≈15,652 dan Q≈58,696. | Pengeluaran = 0,2Ps×Q ≈229,68 dalam satuan uang model. | Pembeli membayar sekitar 15,65 dan produsen menerima sekitar 19,57.
Kalibrasi pajak pada jumlah sasaran | Pd(Q)=80−Q dan Ps(Q)=20+0,5Q. Pemerintah ingin Q=30. Temukan pajak per unit, tarif ekuivalen berbasis harga produsen, pendapatan, dan DWL. | Tanpa pajak, 80−Q=20+0,5Q sehingga Q₀=40 dan P₀=40. | Pada Q=30, Pb=50 dan Ps=35. | Pajak per unit = 15; tarif ekuivalen = 15/35 = 42,86%. | Pendapatan pemerintah = 15×30=450. | DWL = ½×15×(40−30) = 75. | Kedua skema mencapai Q=30 dengan pendapatan 450 dan DWL 75 dalam model ini.
`),
'uts': practice(`
Menemukan fungsi biaya | Biaya pada Q=10 adalah 130 dan pada Q=30 adalah 230. Asumsikan linear. Tentukan FC dan biaya variabel per unit. | Gradien = (230−130)/(30−10)=5. | Intersep = 130−5×10=80. | TC = 80+5Q. Biaya tetap 80 dan biaya variabel per unit 5.
Dari dua titik ke keseimbangan | Qd = 70 pada P=10 dan Qd = 30 pada P=30. Qs = 10+P. Temukan equilibrium. | Gradien permintaan = (30−70)/(30−10)=−2. | Intersep 90 sehingga Qd = 90−2P. | Samakan 90−2P=10+P. P=80/3 lalu Q=110/3. | Harga ≈26,67 dan kuantitas ≈36,67.
Ekonomi terbuka sederhana | C=50+0,8(Y−20−0,1Y), I=65, G=100, X=50 dan M=15+0,12Y. Cari Y dan efek ΔG=25. | Sederhanakan C menjadi 34+0,72Y. | AE = 234+0,60Y. | 0,40Y=234 memberi Y=585. | Pengganda 2,5 memberi kenaikan Y=62,5. | Output baru 647,5.
Dua pasar dan pajak lintas harga | Qd₁=80−2Pb+P₂, Qs₁=10+Ps. Pasar kedua memenuhi Qd₂=60+Pb−2P₂ dan Qs₂=12+P₂. Pajak 6 per unit di pasar pertama. Cari kedua harga di pasar 1, P₂, kuantitas, dan penerimaan pajak. | Tulis Pb=Ps+6. Kliring pasar pertama memberi 3Ps−P₂=58. | Pasar kedua memberi −Ps+3P₂=54. | Substitusikan P₂=3Ps−58 sehingga 8Ps=228. | Ps=28,5, Pb=34,5 dan P₂=27,5. | Gunakan penawaran untuk memperoleh Q₁=38,5 dan Q₂=39,5. Kalikan pajak 6×38,5. | Penerimaan 231. Substitusi kembali menghasilkan permintaan yang sama dengan penawaran di kedua pasar.
`),
'turunan': practice(`
Turunan polinomial | Turunkan f(x)=3x²+2x−7 dan evaluasi f′(4). | Terapkan aturan pangkat pada 3x² dan turunkan 2x menjadi 2. | Konstanta −7 turunannya nol. | f′(x)=6x+2 dan f′(4)=26.
Turunan dari definisi | Cari kemiringan f(x)=x² di x=3 dengan kuosien diferensi. | Bentuk [(3+h)²−9]/h. | Kembangkan menjadi (6h+h²)/h = 6+h untuk h≠0. | Ambil limit saat h→0. | Kemiringan garis singgung adalah 6.
Limit dan turunan orde tinggi | Hitung limit (x²−9)/(x−3) saat x→3. Untuk g(x)=x⁴−2x³, hitung g″(2) dan g‴(2). | Faktorkan pembilang menjadi (x−3)(x+3). Setelah penyederhanaan limitnya 6. | Turunkan g′=4x³−6x², g″=12x²−12x, dan g‴=24x−12. | Pada x=2 diperoleh 48−24 = 24 dan 48−12 = 36. | Limit 6, g″(2)=24, dan g‴(2)=36.
Model bertingkat yang mulus | TC(Q)=100+4Q+Q² untuk Q≤5, dan TC(Q)=A+BQ+2Q² untuk Q>5. Pilih A,B supaya biaya kontinu dan MC ada di Q=5. Periksa turunan kedua. | Dari sisi kiri, TC(5)=145 dan MC kiri = 4+2×5=14. | Syarat MC kanan B+4×5=14 memberi B=−6. | Kontinuitas memberi A−30+50=145 sehingga A=125. | Turunan kedua kiri 2, kanan 4. Laju perubahan MC tidak sama di kedua sisi. | A=125 dan B=−6. TC terdiferensiasi sekali di Q=5, tetapi TC″ di titik itu tidak ada.
`),
'rata-rata-marjinal': practice(`
Biaya rata-rata dan marjinal | TC = 80+4Q+Q². Hitung AC dan MC pada Q=10. | TC(10)=80+40+100=220. | AC(10)=220/10=22. | MC = 4+2Q sehingga MC(10)=24. | AC=22 dan MC=24. AC sedang naik karena MC>AC.
Konsumsi rata-rata dan marjinal | C = 20+0,7Yd saat Yd=100. Hitung APC, APS, MPC, dan MPS. | C=90 dan S=10. Bagi masing-masing dengan Yd. | Turunkan C dan S terhadap Yd. | Verifikasi kedua pasangan menjumlah satu. | APC=0,9, APS=0,1, MPC=0,7, MPS=0,3.
Puncak produk rata-rata | TP(L)=12L+6L²−L³ pada 0<L≤6. Temukan maksimum AP dan nilai MP di titik tersebut. | AP = 12+6L−L², sehingga AP′=6−2L. | Titik stasioner L=3. AP″=−2, sehingga puncak global parabola di domain. | AP(3)=21 dan MP(3)=12+12×3−3×9=21. | AP maksimum 21 pada L=3 dan sama dengan MP.
Minimalkan biaya rata-rata | TC(Q)=108+12Q+2Q² pada Q>0. Cari minimum AC dan jelaskan apakah MC minimum di titik yang sama. | AC=108/Q+12+2Q dan MC=12+4Q. | Samakan MC dengan AC untuk memperoleh 2Q²=108, sehingga Q=√54. | AC′′=216/Q³>0 untuk Q>0, sehingga titik itu minimum. AC di sana = MC = 12+4√54≈41,39. | MC′=4>0 sehingga MC terus naik. | AC minimum pada Q≈7,35. MC tidak memiliki minimum interior.
`),
'elastisitas': practice(`
Elastisitas titik permintaan | Q=120−3P. Hitung elastisitas pada P=20. | Q=60 dan dQ/dP=−3. | E=−3×20/60. | E=−1, permintaan unit elastis pada titik itu.
Elastisitas busur | Harga naik dari 10 ke 12, kuantitas turun dari 90 ke 78. Hitung elastisitas nilai tengah. | Perubahan relatif kuantitas −12/84. | Perubahan relatif harga 2/11. | Bagi keduanya sehingga E = −11/14. | E≈−0,786, permintaan inelastis pada busur ini.
Elastisitas produksi dan penawaran | Qp=5L⁰·⁴ dan Qs=10+2P. Hitung elastisitas produksi terhadap L dan elastisitas penawaran pada P=15. | Produk marjinal dQp/dL = 2L⁻⁰·⁶. | Kalikan MP dengan L/Qp sehingga E produksi = 0,4. | Qs(15)=40 dan slope 2 sehingga E penawaran = 2×15/40. | E produksi 0,4 dan elastisitas penawaran 0,75.
Harga pemaksimum penerimaan nonlinear | Q(P)=200/(1+P²) dengan P>0. Cari harga pemaksimum TR dan hubungkan dengan elastisitas titik. | Q′(P)=−400P/(1+P²)², jadi Ed=−2P²/(1+P²). | Dari Ed=−1 peroleh 2P²=1+P², sehingga P=1. | TR′=Q(1+Ed), positif untuk P<1 dan negatif untuk P>1. | TR(1)=200/(1+1)=100. | Harga 1 memberi maksimum global TR=100 pada domain P>0.
`),
'optimasi': practice(`
Maksimum laba parabola | π = −Q²+20Q−40 untuk Q ≥ 0. Cari Q pemaksimum laba. | Turunkan π′=−2Q+20. | Samakan dengan nol sehingga Q=10. | π″=−2 dan parabola cekung. Evaluasi π(10)=60. | Laba maksimum 60 pada Q=10.
Minimum biaya dengan batas | TC=Q²−10Q+60, 6≤Q≤12. Cari biaya minimum. | TC′=2Q−10, kandidat Q=5 di luar interval. | Pada interval layak TC′>0, jadi TC naik. | Nilai di ujung kiri TC(6)=36−60+60. | Minimum TC=36 pada Q=6.
Monopoli dan kendala kapasitas | P=60−Q dan TC=100+12Q. Kapasitas 18 unit. Cari Q, P, dan laba maksimum. | TR = 60Q−Q². Laba π=−Q²+48Q−100. | π′=−2Q+48 memberi kandidat 24, di luar 0≤Q≤18. | π′ positif sepanjang domain; pilih Q=18. | P=42, TR=756, TC=316. | Q=18, P=42, dan laba maksimum 440.
Dua titik kritis dan keputusan berhenti | Laba pada 0≤Q≤6 ialah π=−Q³+7,5Q²−12Q. Cari optimum global dan bandingkan dengan kandidat lokal. | Turunan π′=−3Q²+15Q−12=−3(Q−1)(Q−4). | π″=15−6Q. Kandidat Q=1 minimum lokal dan Q=4 maksimum lokal. | Evaluasi batas: π(0)=0, π(6)=−18. | Evaluasi titik kritis: π(1)=−5,5 dan π(4)=8. | Optimum global Q=4 dengan laba 8, mengungguli pilihan tidak berproduksi.
`),
'integral-tak-tentu': practice(`
Dari biaya marjinal ke total | MC=4+6Q dan biaya tetap 25. Cari TC. | Integrasikan 4 menjadi 4Q dan 6Q menjadi 3Q². | Tambahkan konstanta C. Dari TC(0)=25, C=25. | TC(Q)=25+4Q+3Q².
Penerimaan dari MR | MR=40−4Q dan TR(0)=0. Cari TR dan AR untuk Q>0. | Integrasikan MR menjadi 40Q−2Q²+C. | TR(0)=0 menetapkan C=0. | Bagikan TR dengan Q. | TR=40Q−2Q² dan AR=40−2Q.
Konsumsi dan tabungan nonlinear | MPC=0,8−0,002Yd, C(100)=100. Tentukan C dan S. | Integrasikan MPC sehingga C=0,8Yd−0,001Yd²+A. | Pada Yd=100, 100=80−10+A, maka A=30. | S=Yd−C. Turunkan untuk cek MPC+MPS=1. | C=30+0,8Yd−0,001Yd² dan S=−30+0,2Yd+0,001Yd².
Kondisi awal bukan nol dan integral logaritma | MC(Q)=8+Q+12/(Q+2), TC(2)=55. Cari TC(0) dan TC(6) pada Q≥0. | Integrasikan per suku untuk mendapatkan 8Q+Q²/2+12 ln(Q+2)+A. | Pada Q=2, A=55−16−2−12ln4 = 37−12ln4. | TC(0)=37−12ln2 ≈28,68. | TC(6)=48+18+37+12ln2 ≈111,32. | Biaya tetap ≈28,68 dan biaya total pada Q=6 ≈111,32.
`),
'integral-tentu': practice(`
Perubahan biaya | MC(Q)=4+2Q. Hitung kenaikan TC saat output bertambah 2 ke 5. | Antiturunan MC adalah 4Q+Q². | Evaluasi di 5 dan 2: 45 dan 12. | Kenaikan biaya total 33.
Surplus pasar linear | Pd(Q)=50−Q dan Ps(Q)=10+Q. Hitung CS dan PS pada keseimbangan. | Samakan kedua harga untuk memperoleh Q=20, P=30. | Tinggi CS adalah 50−30=20 dan tinggi PS adalah 30−10=20. | Hitung luas masing-masing ½×20×20. | CS=200, PS=200, dan total surplus 400.
Surplus dengan permintaan nonlinear | Pd(Q)=60−Q² dan Ps(Q)=10+Q². Hitung surplus pasar. | Keseimbangan dari 60−Q²=10+Q², sehingga Q=5 dan P=35. | CS = ∫₀⁵(25−Q²)dQ = 125−125/3. | PS menggunakan integran yang sama, 35−(10+Q²). | CS=PS=250/3≈83,33. Total sekitar 166,67.
Pajak dengan kurva nonlinear | Pd(Q)=70−Q² dan Ps(Q)=20+Q². Pajak per unit 18. Hitung CS, PS, penerimaan, dan DWL. | Tanpa pajak, 70−Q²=20+Q² sehingga Q₀=5. | Setelah pajak, 50−2Q²=18 sehingga Q₁=4, Pb=54, Ps=36. | CS=∫₀⁴(16−Q²)dQ=128/3. PS sama. | Penerimaan = 18×4=72. DWL=∫₄⁵(50−2Q²)dQ = 28/3. | CS dan PS masing-masing ≈42,67, penerimaan 72, dan DWL ≈9,33.
`),
'review': practice(`
Makna turunan dan integral | TC=10+6Q+Q². Cari MC dan kenaikan TC dari Q=0 ke Q=3. | Diferensiasikan TC menjadi MC=6+2Q. | Integrasikan MC antara 0 dan 3, yakni [6Q+Q²]₀³. | TC bertambah 27. TC(3)=37 dan TC(0)=10.
Integrasikan lalu optimalkan | MC=4+2Q, FC=10, dan harga konstan 20. Cari Q laba maksimum. | TC=10+4Q+Q². | TR=20Q, jadi π=−Q²+16Q−10. | Set π′=16−2Q=0. Karena π″<0, Q=8 memberi maksimum. | Laba maksimum π(8)=54.
Elastisitas, harga, dan penerimaan | Q=100−2P. Cari harga unit elastis dan cek maksimum TR. | Dari Ed=−2P/(100−2P)=−1, peroleh P=25. | Bentuk TR(P)=100P−2P², 0≤P≤50. | TR′(25)=0 dan TR″=−4. | P=25, Q=50, dan TR maksimum 1.250.
Bandingkan solusi kontinu dan diskret | Pd=47−Q, MC=10+2Q, FC=30, dan kapasitas 12. Cari laba maksimum kontinu dan untuk Q bulat. | TC=30+10Q+Q². TR=47Q−Q², maka π=37Q−2Q²−30. | π′=37−4Q=0 memberi Q=9,25, layak. Karena π″=−4, ini maksimum kontinu dengan π=141,125. | Untuk Q bulat, bandingkan tetangga Q=9 dan Q=10. Labanya 141 dan 140. | Fungsi naik hingga 9,25 dan turun setelahnya, sehingga tak ada bilangan bulat lain yang lebih baik. | Solusi kontinu Q=9,25. Solusi diskret Q=9 dengan laba 141.
`),
'uas': practice(`
Perubahan total dari laju marjinal | MR=32−2Q dan TR(0)=0. Hitung TR pada Q=7. | Integrasikan MR untuk memperoleh TR=32Q−Q²+C. | Gunakan TR(0)=0 sehingga C=0. | Hitung 224−49. | TR(7)=175.
Elastisitas titik dan perubahan penerimaan | Q=80−2P. Pada P=30, hitung Ed dan arah perubahan TR bila harga sedikit naik. | Q=20, Q′=−2. Hitung Ed=−2×30/20=−3. | TR′(P)=Q(1+Ed). | Evaluasi TR′(30)=20(−2)=−40. | Permintaan elastis dan kenaikan kecil harga menurunkan TR.
Studi usaha dengan biaya marjinal | P=70−Q dan MC=10+2Q. TC(0)=120. Jika kapasitas 14, hitung pilihan Q, harga dan laba. | TC=120+10Q+Q². TR=70Q−Q². | π=60Q−2Q²−120 dan π′=60−4Q. Kandidat bebas 15. | Pada 0≤Q≤14, laba meningkat karena π′ positif. | Q=14 memberi P=56, TR=784, dan TC=456. | Q=14, harga 56, dan laba 328.
Monopoli, pasar kompetitif, dan kehilangan surplus | Pd=100−2Q, MC=20+2Q, FC=60. Hitung Q dan laba monopoli, Q kompetitif, CS monopoli, dan DWL monopoli dengan asumsi harga seragam serta harga kompetitif sama dengan MC. | TC=60+20Q+Q². Laba monopoli π=80Q−3Q²−60; turunan nol memberi Qm=40/3. | π″=−6 memastikan maksimum; Pm=220/3 dan πm=1.420/3≈473,33. | Persamaan Pd=MC memberi Qc=20 dan Pc=60. | CS monopoli = ½×Qm×(100−Pm) = 1.600/9≈177,78. | DWL=∫_{40/3}^{20}(80−4Q)dQ=800/9≈88,89. | Q monopoli lebih rendah 20/3 unit. Dalam model ini, laba monopoli ≈473,33, CS ≈177,78, dan DWL ≈88,89.
`),
'multivariabel': practice(`
Turunan parsial pertama | Q(K,L)=3K²L. Cari QK dan QL. | Saat menurunkan terhadap K, tahan L tetap. | Saat menurunkan terhadap L, tahan K tetap. | QK=6KL dan QL=3K².
Produk marjinal Cobb–Douglas | Q=4√(KL). Hitung Q, MPK, dan MPL pada K=9,L=16. | Q=4×12=48. | MPK=½Q/K = 24/9. | MPL=½Q/L=24/16. | MPK=8/3 dan MPL=3/2.
Turunan campuran dan kemiringan isoquant | Q=K²L+3KL², pada K=2,L=1. Cari QKL, QLK, serta dK/dL pada isoquant. | QK=2KL+3L² dan QL=K²+6KL. | QKL=2K+6L dan QLK=2K+6L. Keduanya 10 pada titik itu. | MPK=7 dan MPL=16, jadi dK/dL=−MPL/MPK. | QKL=QLK=10 dan kemiringan isoquant adalah −16/7.
Kombinasi input terbaik dengan anggaran | Q=√(KL). Anggaran 120, sewa modal 6 per unit, upah 3 per unit. Cari K dan L yang memaksimalkan output dengan K,L≥0. | Karena Q naik pada input positif, gunakan seluruh anggaran: 6K+3L=120 atau L=40−2K. | Maksimalkan Q²=K(40−2K) pada 0≤K≤20 karena akar monoton. | Turunkan 40−4K=0 sehingga K=10 dan L=20. Turunan kedua −4, sedangkan kedua ujung menghasilkan output nol. | Di titik ini MPK/MPL=L/K=2, sama dengan rasio harga input 6/3. | K=10 dan L=20 memberi Q=√200≈14,14.
`)
};
