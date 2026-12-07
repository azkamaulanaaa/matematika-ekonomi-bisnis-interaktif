/*
  Setiap entri: metadata, konsep (judul | penjelasan), catatan, dan rujukan.
  Pemisah ganda hanya digunakan untuk data editorial, bukan untuk pengguna.
*/
function chapter(week, id, title, short, goal, model, sources, note, text, sheet = []) {
  const concepts = text.trim().split('\n').map(line => line.split(' | '));
  return {week, id, title, short, goal, model, sources: sources.split(' '), note, concepts, sheet};
}

window.CHAPTERS = [
chapter(1,'pengantar','Pengantar matematika ekonomi','Pengantar matematika ekonomi','Menerjemahkan masalah ekonomi menjadi model dan membaca arti hasilnya.','fungsi','rps jacques chiang ekawaty coremikro',
'Sebutkan satuan dan domain sebelum mengambil keputusan dari hasil model.',
`Dari cerita ke model | Mulai dengan pertanyaan ekonomi, tentukan besaran yang ingin dijelaskan, lalu nyatakan asumsi. Dalam model penerimaan kios, harga dan kuantitas menjelaskan penerimaan. Model yang baik membuat asumsi dan batas penggunaannya eksplisit.
Variabel, parameter, dan konstanta | Variabel dapat berubah dalam model. Parameter mengendalikan hubungan model dan dianggap tetap saat satu skenario dihitung. Pada C(Y) = a + bY, Y adalah pendapatan, C konsumsi, a konsumsi otonom, dan b kecenderungan mengonsumsi marjinal.
Ekonomi matematika dan ekonometrika | Pendekatan matematis menurunkan konsekuensi dari asumsi model. Ekonometrika menggunakan data dan metode statistik untuk mengestimasi atau menguji hubungan. Penalaran verbal dan grafik membantu menjelaskan mekanisme sebelum model ditulis.
Model positif dan keputusan | Model positif menjelaskan prediksi bersyarat. Pilihan normatif menambahkan tujuan, misalnya memaksimalkan laba atau menurunkan beban rumah tangga. Pisahkan perhitungan dari keputusan untuk memilih tujuan.
Satuan dan domain | Satuan mencegah salah tafsir. Jika P dalam ribu rupiah per unit dan Q dalam unit, TR dalam ribu rupiah. Kuantitas barang biasanya tidak negatif dan bagi barang diskret hasil kontinu perlu diperiksa terhadap pilihan bilangan bulat terdekat.`,
[['Penerimaan','A2 = kuantitas, B2 = harga per unit','=A2*B2']]),
chapter(2,'fungsi-linear','Himpunan, relasi, dan fungsi linear','Himpunan & fungsi linear','Membedakan relasi dan fungsi, menentukan domain, dan menggambar garis dari persamaan atau dua titik.','fungsi','fungsi linear sistem jacques geogebra dumairy',
'Gradien menunjukkan perubahan output untuk setiap tambahan satu unit input. Intersep harus dibaca dalam konteks domain.',
`Himpunan dan pasangan berurutan | Himpunan adalah kumpulan anggota berbeda. A ∪ B memuat anggota yang ada di salah satu himpunan atau keduanya. A ∩ B memuat anggota bersama. A × B adalah himpunan pasangan (a, b) dengan a dari A dan b dari B.
Relasi, fungsi, domain, dan range | Relasi dari A ke B adalah bagian dari A × B. Fungsi memberi tepat satu keluaran untuk setiap input di domain. Kodomain adalah himpunan tujuan dan range adalah keluaran yang benar-benar tercapai. Fungsi injektif memasangkan input berbeda dengan keluaran berbeda.
Fungsi linear | Dalam f(x) = a + bx, a adalah nilai f(0) dan b gradien. Fungsi konstan mempunyai b = 0. Persamaan x = c adalah garis vertikal dan tidak mendefinisikan y sebagai fungsi x.
Dua titik dan titik potong | Hitung b dari kedua titik, tentukan a dari a = y₁ − bx₁, lalu periksa dengan titik kedua. Intersep sumbu y adalah (0, a). Untuk intersep x, selesaikan 0 = a + bx; jika b = 0, periksa apakah garis berimpit dengan sumbu x.
Komposisi dan invers | Komposisi g(f(x)) memasukkan hasil f ke g selama hasilnya berada di domain g. Invers linear ada bila b ≠ 0 dan domain penggantinya sesuai range fungsi awal. Ini berguna untuk mengubah Q(P) menjadi P(Q).`,
[['Evaluasi garis','A2 = x, B2 = intersep, C2 = gradien','=B2+C2*A2'],['Gradien dua titik','A2:A3 = x, B2:B3 = y','=(B3-B2)/(A3-A2)']]),
chapter(3,'fungsi-mikro','Fungsi ekonomi mikro','Fungsi ekonomi mikro','Mengubah fungsi permintaan, penawaran, produksi, utilitas, biaya, dan penerimaan menjadi alat analisis.','usaha','pasar laba produksi biaya dumairy jacques coremikro',
'Harga dan kuantitas yang layak perlu diperiksa setelah menghitung. Utilitas adalah representasi preferensi dalam model.',
`Permintaan dan penawaran | Qd(P) menyatakan jumlah yang ingin dibeli dan Qs(P) jumlah yang ingin ditawarkan pada harga tertentu. Pada model linear biasa, gradien permintaan negatif dan gradien penawaran positif, dengan faktor lain dianggap tetap.
Penerimaan, biaya, dan laba | Penerimaan adalah harga kali kuantitas. Biaya total memuat biaya tetap FC dan biaya variabel VC(Q). Laba adalah selisih penerimaan dan biaya. Jika harga berubah mengikuti kuantitas, substitusikan P(Q) terlebih dahulu.
Produksi dan utilitas | Fungsi produksi memetakan kombinasi input menjadi output yang dapat dihasilkan. Fungsi utilitas merepresentasikan preferensi terhadap keranjang konsumsi. Contoh satu input menahan input lain tetap agar hubungan mudah divisualisasikan.
Interpretasi ekonomi grafik | Perubahan P sepanjang kurva mengubah kuantitas yang diminta atau ditawarkan. Perubahan pendapatan, preferensi, atau teknologi dapat menggeser kurva. Periksa penamaan sumbu saat beralih dari Q(P) ke kurva invers P(Q).`,
[['Penerimaan total','A2 = Q, B2 = P','=A2*B2'],['Laba','A2 = penerimaan total, B2 = biaya total','=A2-B2']]),
chapter(4,'fungsi-makro','Fungsi ekonomi makro','Fungsi ekonomi makro','Menjelaskan konsumsi, tabungan, pajak, investasi, pendapatan disposabel, dan impor.','konsumsi','pengeluaran coremakro jacques dumairy',
'Gunakan Yd saat fungsi konsumsi ditulis terhadap pendapatan disposabel. Bedakan tarif pajak t dari total penerimaan pajak T.',
`Pajak dan pendapatan disposabel | Dalam model pajak linear, pajak terdiri dari bagian otonom T₀ dan fraksi t dari pendapatan Y. Pendapatan disposabel adalah pendapatan setelah pajak dengan asumsi transfer nol.
Konsumsi dan tabungan | Konsumsi terdiri dari bagian otonom C₀ dan bagian yang bergantung pada pendapatan disposabel. S adalah tabungan rumah tangga. Jika 0 < c < 1, tambahan satu rupiah Yd menaikkan konsumsi sebesar c rupiah.
Investasi dan impor | Investasi dapat ditahan pada I₀ atau dimodelkan menurun saat tingkat bunga r naik. Impor memiliki bagian otonom dan bagian yang naik bersama pendapatan. Gunakan skala bunga konsisten, misalnya poin persentase.
Membaca respons marjinal | Efek perubahan Y terhadap C adalah c(1−t) pada model linear ini. Respons terhadap Y berbeda dari respons terhadap Yd. Jika ekspor X ditahan tetap, kenaikan impor menurunkan ekspor neto X−M.`,
[['Pendapatan disposabel','A2 = Y, B2 = T₀, C2 = tarif pajak','=A2-(B2+C2*A2)'],['Konsumsi','A2 = Yd, B2 = C₀, C2 = MPC','=B2+C2*A2']]),
chapter(5,'keseimbangan-pasar','Keseimbangan pasar dan titik impas','Keseimbangan pasar & titik impas','Menyelesaikan keseimbangan pasar satu barang, dua barang, dan titik impas usaha.','pasar','pasar sistem biaya laba jacques dumairy geogebra',
'Titik potong aljabar perlu lolos pemeriksaan ekonomi, seperti P ≥ 0 dan Q ≥ 0.',
`Pasar satu barang | Keseimbangan kompetitif terjadi saat Qd(P*) = Qs(P*). Substitusikan harga ke kedua fungsi untuk memeriksa Q*. Jika Qd > Qs pada harga tertentu, terdapat kelebihan permintaan pada harga tersebut.
Pasar dua barang | Kuantitas suatu barang dapat bergantung pada harga barang lain. Bentuk dua persamaan kliring pasar dengan harga P₁ dan P₂ sebagai variabel. Selesaikan dengan eliminasi atau substitusi, lalu cek keduanya.
Keunikan solusi | Determinan sistem dua persamaan adalah a₁b₂ − a₂b₁. Determinan bukan nol menjamin satu solusi aljabar. Determinan nol dapat menghasilkan garis sejajar atau berimpit, sehingga perlu memeriksa konsistensi.
Titik impas | Titik impas terjadi saat TR = TC. Jika P tetap, TC = F + vQ, dan P > v, setiap unit menyumbang margin P−v untuk menutup F. Jika kapasitas mengikat atau Q harus bulat, periksa kelayakan dan pembulatan ke atas.`,
[['Harga keseimbangan','A2 = a, B2 = b, C2 = c, D2 = d','=(A2-C2)/(B2+D2)'],['Kuantitas impas','A2 = F, B2 = harga, C2 = biaya variabel per unit','=A2/(B2-C2)']]),
chapter(6,'keseimbangan-makro','Pendapatan nasional dan IS–LM','Pendapatan nasional & IS–LM','Menghitung titik potong pengeluaran agregat serta keseimbangan pasar barang dan pasar uang.','islm','pengeluaran islm coremakro bi sistem chiang',
'IS–LM di sini adalah model jangka pendek dengan tingkat harga yang diasumsikan tetap. Nyatakan skala suku bunga sebelum menafsirkan koefisien.',
`Keseimbangan pendapatan nasional | Dalam Keynesian cross, pengeluaran terencana AE = C + I + G + X − M. Keseimbangan terjadi ketika output Y sama dengan AE. Tulis AE = A + sY, lalu isolasi Y.
Pengganda pengeluaran | Jika slope total AE adalah s = c(1−t) − m, kenaikan belanja otonom sebesar ΔA mengubah equilibrium sebesar ΔA/(1−s) dengan parameter dan tingkat bunga yang dipakai dalam model dianggap tetap. Batas agar proses penyesuaian sederhana stabil adalah |s| < 1.
Kurva IS | Pasar barang setimbang pada Y = A + sY − br. Bila b > 0, kenaikan r menurunkan investasi dan output keseimbangan, sehingga kurva IS menurun dalam diagram (Y, r).
Kurva LM dan solusi simultan | Dalam model permintaan uang linear, keseimbangan uang mensyaratkan penawaran uang riil M/P sama dengan kY−hr. Substitusikan r = (kY−M/P)/h ke IS dan periksa Y serta r dengan kedua persamaan.
Pergeseran kebijakan | Tambahan G masuk ke A dan menggeser IS. Tambahan M/P menurunkan r pada tingkat Y yang sama dan menggeser LM. Besar respons ditentukan oleh parameter model.`,
[['Keseimbangan Keynesian','A2 = A, B2 = s','=A2/(1-B2)'],['Output IS–LM','A2 = A, B2 = s, C2 = b, D2 = k, E2 = h, F2 = M/P','=(A2+C2*F2/E2)/(1-B2+C2*D2/E2)']]),
chapter(7,'pajak-subsidi','Pajak dan subsidi pasar','Pajak & subsidi pasar','Menghitung perubahan harga pembeli, harga penjual, kuantitas, serta pembagian beban.','pasar','pasar tarif elastis surplus dumairy jacques',
'Jelaskan basis pajak persentase terlebih dahulu. Bab ini memakai harga bersih produsen sebagai basis.',
`Pajak dan subsidi per unit | Bedakan Pb, yang dibayar pembeli, dan Ps, yang diterima penjual. Pajak t menciptakan selisih positif, subsidi s menciptakan selisih negatif. Kliring pasar membandingkan Qd pada Pb dengan Qs pada Ps.
Pajak dan subsidi persentase | Jika dasar pajak adalah Ps, pajak proporsional τ memberi Pb = (1+τ)Ps. Subsidi dengan basis yang sama memberi Pb = (1−σ)Ps untuk 0 ≤ σ < 1. Jika soal menyatakan persentase dari Pb, ubah persamaan terlebih dahulu.
Insiden dan anggaran | Beban pembeli per unit adalah kenaikan Pb dari harga awal. Beban penjual per unit adalah penurunan Ps dari harga awal. Penerimaan pajak spesifik adalah tQ setelah kebijakan. Pengeluaran subsidi adalah sQ. Untuk pajak proporsional per unit pada keseimbangan, gunakan τPs.
Dampak kesejahteraan | Pada pasar kompetitif linear tanpa eksternalitas, pajak yang menurunkan transaksi memunculkan kehilangan surplus total sebesar luas segitiga. Ketika menilai surplus total setelah subsidi, kurangi belanja pemerintah.`,
[['Harga penjual setelah pajak per unit','A2 = a, B2 = b, C2 = c, D2 = d, E2 = t','=(A2-C2-B2*E2)/(B2+D2)'],['Penerimaan pajak','A2 = Pb, B2 = Ps, C2 = Q','=(A2-B2)*C2']]),
chapter(8,'uts','Persiapan UTS','Persiapan UTS','Menggabungkan pemodelan linear, keseimbangan, dan analisis kebijakan dari Minggu 1–7.','pasar','rps linear sistem pasar tarif pengeluaran islm',
'Untuk latihan mandiri, tulis model dan jawab soal terlebih dahulu lalu buka langkah penyelesaiannya.',
`Petakan masalah | Identifikasi apa yang diketahui, yang ditanya, satuan, dan domain. Pilih apakah model memakai satu pasar, dua pasar, atau agregat makro. Tulis model dalam bentuk yang cocok sebelum melakukan eliminasi.
Uji fungsi dan persamaan | Periksa nilai dari dua titik yang diketahui. Masukkan kembali harga dan kuantitas ke persamaan awal. Untuk IS–LM, periksa persamaan pasar barang dan pasar uang.
Bandingkan skenario | Laporkan equilibrium awal dan akhir secara konsisten. Untuk pajak atau subsidi, laporkan dua harga. Untuk perubahan kebijakan makro, laporkan Y dan r sesuai satuannya.`),
chapter(9,'turunan','Limit dan turunan sederhana','Limit & turunan sederhana','Menghitung limit dan membaca turunan sebagai laju perubahan sesaat, termasuk turunan orde tinggi.','turunan','limit definisi aturan jacques dumairy',
'Turunan menggambarkan perubahan sesaat. Perubahan dari satu unit ke unit berikutnya bisa berbeda pada fungsi nonlinear.',
`Limit dan kontinuitas | Limit mencari nilai yang didekati fungsi ketika x menuju suatu titik. Jika limit kiri dan kanan berbeda, limit dua sisi tidak ada. Untuk bentuk 0/0 pada rasio polinomial, faktorkan dan sederhanakan sebelum mengambil limit.
Kuosien diferensi | Kemiringan garis sekan membandingkan perubahan nilai fungsi selama interval h. Bila h mendekati nol, limit kuosien diferensi memberi gradien garis singgung.
Kaidah penurunan | Pangkat, jumlah, hasil kali, hasil bagi, dan fungsi komposisi mempunyai aturan tersendiri. Untuk komposisi, kalikan turunan fungsi luar di titik dalam dengan turunan fungsi dalam.
Orde kedua dan seterusnya | Turunan kedua mengukur perubahan gradien. Untuk fungsi dua kali terdiferensiasi, f″ > 0 menandakan kecembungan lokal dan f″ < 0 kecekungan lokal pada interval terkait. Turunan orde tinggi diperoleh dengan mengulang diferensiasi.
Titik sudut | Untuk f(x) = |x|, kemiringan kiri di nol adalah −1 dan kemiringan kanan +1. Fungsi kontinu di nol tetapi tidak terdiferensiasi di titik itu.`,
[['Beda pusat (aproksimasi turunan)','A2 = h, B2 = f(x+h), C2 = f(x−h)','=(B2-C2)/(2*A2)']]),
chapter(10,'rata-rata-marjinal','Fungsi rata-rata dan marjinal','Rata-rata & marjinal','Menurunkan AP, AC, AR, APC, APS serta MP, MC, MR, MU, MPC, dan MPS.','biaya','biaya produksi aturan perusahaan jacques dumairy',
'Ukuran rata-rata memakai pembagi yang sesuai dan bukan nol. Turunan harus menyebutkan variabel yang berubah.',
`Ukuran rata-rata | Bagi besaran total dengan jumlah input atau output. Produk rata-rata AP = TP/L, biaya rata-rata AC = TC/Q, dan penerimaan rata-rata AR = TR/Q. Pada konsumsi, APC = C/Yd dan APS = S/Yd. Jika C + S = Yd, maka APC + APS = 1.
Ukuran marjinal | Turunkan total terhadap penyebab perubahan. MP = dTP/dL, MC = dTC/dQ, MR = dTR/dQ, dan MU = dTU/dx. MPC = dC/dYd dan MPS = dS/dYd. Jika C + S = Yd maka MPC + MPS = 1.
Rata-rata dan marjinal | Dari aturan pembagian, turunan rata-rata bergantung pada selisih marjinal dengan rata-rata. Bila MC < AC, AC turun. Bila MC > AC, AC naik. Periksa perubahan tanda sebelum menyebut titik MC = AC sebagai minimum.
Harga tetap atau menurun | Bila perusahaan menghadapi harga tetap, TR = PQ dan MR = P. Jika P menurun terhadap Q, kenaikan penjualan juga menurunkan harga pada unit yang dijual pada harga seragam.`,
[['Biaya rata-rata','A2 = Q, B2 = biaya total','=B2/A2'],['MPC pendekatan dua titik','A2,A3 = Yd; B2,B3 = C','=(B3-B2)/(A3-A2)']]),
chapter(11,'elastisitas','Elastisitas dan penerimaan','Elastisitas & penerimaan','Mengukur elastisitas titik dan busur serta membaca dampak perubahan harga pada penerimaan.','elastisitas','elastis tarif produksi monopoli jacques dumairy',
'Nyatakan apakah elastisitas permintaan ditulis bertanda atau dalam nilai mutlak. Pastikan harga dan kuantitas yang dipakai ada dalam domain model.',
`Elastisitas titik | Elastisitas y terhadap x adalah persentase perubahan y per persentase perubahan x untuk perubahan sangat kecil. Ukuran ini tanpa satuan jika x dan y dinyatakan konsisten.
Permintaan dan penawaran | Permintaan biasanya memiliki Ed < 0. Besaran |Ed| > 1 berarti elastis, |Ed| = 1 unit elastis, dan |Ed| < 1 inelastis. Elastisitas penawaran biasanya positif. Gradien tetap tidak berarti elastisitas tetap karena rasio P/Q dapat berubah.
Elastisitas busur | Gunakan perubahan dibandingkan nilai tengah ketika dua titik diketahui. Denominator perubahan harga dan nilai rata-rata yang dipakai perlu terdefinisi.
Penerimaan dan produksi | Untuk TR(P) = P·Q(P), turunannya adalah Q(1+Ed). Untuk produksi dengan input L, elastisitas output adalah MP·L/Q atau MP/AP. Pada Q = AKᵅLᵝ dengan K tetap, elastisitas terhadap L adalah β.`,
[['Elastisitas titik','A2 = dQ/dP, B2 = P, C2 = Q','=A2*B2/C2'],['Elastisitas busur','A2:A3 = harga, B2:B3 = kuantitas','=((B3-B2)/((B2+B3)/2))/((A3-A2)/((A2+A3)/2))']]),
chapter(12,'optimasi','Optimasi fungsi ekonomi','Optimasi fungsi ekonomi','Menemukan maksimum dan minimum dengan menguji titik kritis, batas, dan pembatas ekonomi.','laba','ekstrem optimasi perusahaan monopoli produksi biaya',
'Aturan MR = MC hanya menghasilkan kandidat interior. Selalu evaluasi kandidat yang layak dan batas domain.',
`Titik kritis | Definisikan tujuan dan domain layak. Untuk kandidat interior, cari titik dengan f′ = 0 atau titik fungsi terdefinisi tanpa turunan. Pada interval tertutup, sertakan kedua ujung.
Uji lokal dan global | Jika f′ = 0 dan f″ < 0, diperoleh maksimum lokal. Jika f″ > 0, diperoleh minimum lokal. Jika f″ = 0, uji tanda f′ atau bandingkan nilai. Global memerlukan perbandingan kandidat dan batas atau pembuktian bentuk fungsi.
Penerapan ekonomi | TP maksimum interior memenuhi MP = 0, TU maksimum interior memenuhi MU = 0, TR maksimum interior memenuhi MR = 0, dan TC minimum interior memenuhi MC = 0 bila titik layak. Untuk biaya rata-rata minimum, bandingkan MC dengan AC.
Pilih output yang bisa dijalankan | Pada kendala kapasitas, kandidat bebas dapat jatuh di luar domain. Untuk kuantitas diskret, evaluasi kandidat bilangan bulat dan batas relevan. Biaya tetap yang tak dapat dihindari memengaruhi laba tetapi tidak masuk MC.`,
[['Kandidat parabola','A2 = a, B2 = b untuk f(Q)=aQ²+bQ+c','=-B2/(2*A2)'],['Evaluasi laba','A2 = Q, B2 = a, C2 = b, D2 = c','=B2*A2^2+C2*A2+D2']]),
chapter(13,'integral-tak-tentu','Integral tak tentu dan fungsi total','Integral tak tentu','Membangun fungsi total dari fungsi marjinal dan menentukan konstanta melalui kondisi awal.','biaya','anti ftc biaya produksi jacques dumairy',
'Integral tak tentu memberi keluarga fungsi. Gunakan biaya tetap, nilai awal, atau kondisi yang diberikan untuk memilih satu fungsi.',
`Antiturunan | Jika F′ = f pada suatu interval, semua antiturunan f di interval tersebut berbeda sebesar konstanta. Terapkan linearitas dan kaidah pangkat. Untuk pangkat −1, gunakan logaritma.
Dari marjinal ke total | Integrasikan MC terhadap Q untuk memperoleh TC. Demikian pula integrasikan MR ke TR, MP ke TP, dan MU ke TU dengan variabel input masing-masing.
Kondisi awal | Jika diketahui TC(0) = FC, tetapkan konstanta agar nilai di nol sesuai. Kondisi awal juga dapat diberikan pada Q > 0. Periksa kembali dengan menurunkan fungsi total.
Konsumsi dan tabungan | Integrasikan MPC terhadap Yd untuk memperoleh C(Yd), lalu tentukan konstanta dari nilai konsumsi yang diberikan. Dengan S = Yd−C, MPS = 1−MPC. Verifikasi nilai dan turunannya.`,
[['Biaya total jika MC = a+bQ','A2 = Q, B2 = a, C2 = b, D2 = biaya tetap','=D2+B2*A2+C2*A2^2/2']]),
chapter(14,'integral-tentu','Integral tentu dan surplus pasar','Integral tentu & surplus','Membaca integral sebagai akumulasi, lalu menghitung surplus dengan kurva linear atau nonlinear.','surplus','tentu ftc surplus pasar coremikro jacques dumairy',
'Gunakan kurva harga invers P(Q). Batas kuantitas mengikuti jumlah transaksi yang layak.',
`Integral tentu | Pada f kontinu, integral dari a ke b menjumlahkan perubahan atau luas bertanda. Teorema dasar kalkulus memberi selisih antiturunan di dua batas.
Akumulasi ekonomi | Integral MC dari Q₁ ke Q₂ memberi perubahan biaya total. Ia menghapus konstanta biaya tetap. Jika kurva memotong sumbu dan yang diminta luas geometris, pisahkan interval pada titik nol.
Surplus konsumen | Untuk harga pembeli Pb yang seragam, luas antara kurva permintaan invers dan Pb hingga Q transaksi adalah surplus konsumen.
Surplus produsen | Untuk harga bersih penjual Ps yang seragam, luas antara Ps dan kurva penawaran invers hingga Q transaksi adalah surplus produsen. Dalam model biaya yang relevan, surplus produsen berbeda dari laba sebesar biaya tetap.
Perbandingan kebijakan | Dalam pasar linear dengan pajak per unit, tambahkan penerimaan pemerintah ke CS + PS. Untuk kurva nonlinear, hitung kehilangan surplus sebagai integral selisih kesediaan membayar dan biaya marjinal di antara kuantitas sesudah dan sebelum kebijakan.`,
[['Surplus konsumen linear','A2 = Q, B2 = intersep permintaan, C2 = harga pembeli','=A2*(B2-C2)/2'],['Surplus produsen linear','A2 = Q, B2 = intersep penawaran, C2 = harga penjual','=A2*(C2-B2)/2']]),
chapter(15,'review','Review kalkulus ekonomi','Review kalkulus ekonomi','Menghubungkan fungsi total, rata-rata, marjinal, elastisitas, optimasi, dan akumulasi.','laba','rps definisi aturan optimasi ftc surplus biaya',
'Urutkan pekerjaan mulai dari model, batas kelayakan, kalkulasi, verifikasi, lalu interpretasi ekonomi.',
`Dua arah antara total dan marjinal | Turunan bergerak dari total ke marjinal. Integral bergerak kembali ke total dengan kondisi awal. Integral tentu mengukur perubahan total pada rentang tertentu.
Elastisitas dan tujuan optimasi | Elastisitas mengukur respons persentase. Optimasi mencari input yang memaksimalkan atau meminimalkan sasaran. Bila tujuan adalah TR dengan harga sebagai variabel pilihan, elastisitas unit memberi kandidat interior.
Pilih rumus sesuai gambar | Untuk surplus, kurangi garis harga dari permintaan atau kurangi penawaran dari garis harga. Untuk usaha, kurangi biaya total dari penerimaan total. Perhatikan harga pasar yang tetap dibanding harga yang berubah menurut Q.
Uji keputusan | Periksa kapasitas, tanda harga dan kuantitas, dan kondisi penutupan usaha jika dinyatakan. Periksa juga apakah angka akhir mengukur level, perubahan, atau besaran per unit.`),
chapter(16,'uas','Persiapan UAS','Persiapan UAS','Menyelesaikan soal terpadu turunan dan integral dari Minggu 9–15.','laba','rps aturan elastis optimasi anti tentu ftc surplus',
'Latihan ini disusun untuk belajar mandiri. Jenis tugas dan bobot formal tetap mengacu pada RPS.',
`Strategi pengerjaan | Tandai variabel yang berubah dan pilih representasi, seperti permintaan invers untuk TR(Q) atau surplus. Tuliskan kondisi awal saat menemukan fungsi total. Simpan satuan sampai jawaban akhir.
Periksa kandidat dan nilai | Untuk optimasi, tuliskan domain dan evaluasi kandidat serta ujung interval. Untuk elastisitas, tuliskan konvensi tanda. Untuk integral, cek arah batas dan arti luas.
Gabungkan langkah lintas bab | Satu studi kasus dapat dimulai dengan MC, dipulihkan menjadi TC, digabung dengan TR menjadi laba, dan ditutup dengan perbandingan skenario untuk keputusan produksi.`),
chapter(null,'multivariabel','Pengantar turunan multivariabel','Turunan multivariabel','Menghitung turunan parsial dari model beberapa input dan menafsirkan produk marjinal.','produksi','rps multivariabel parsial produksi chiang',
'Topik ini ada di capaian dan pokok bahasan RPS. Letaknya di sini mengikuti struktur mingguan RPS.',
`Fungsi beberapa input | Fungsi Q(K, L) mengukur output untuk kombinasi modal K dan tenaga kerja L. Domain mengikuti besaran yang layak pada model. Kurva tingkat Q(K, L) = q̄ memetakan kombinasi input untuk output tetap.
Turunan parsial | Saat menghitung turunan parsial terhadap K, tahan L tetap. Selanjutnya tukarkan variabel untuk memperoleh turunan parsial terhadap L. Keduanya dapat dibaca sebagai produk marjinal masing-masing input.
Turunan orde kedua dan campuran | QKK dan QLL menunjukkan perubahan produk marjinal terhadap inputnya sendiri. QKL menunjukkan perubahan MPK terhadap L. Turunan campuran sama urutannya jika turunan kedua terkait kontinu di sekitar titik.
Kurva isoquant | Pada output tetap, perubahan kecil memenuhi dQ = MPK·dK + MPL·dL = 0. Jika MPK ≠ 0, kemiringan dK/dL adalah −MPL/MPK. Jumlah pangkat α+β menentukan skala hasil ketika semua input diskalakan bersama.`,
[['Cobb–Douglas','A2 = A, B2 = K, C2 = L, D2 = α, E2 = β','=A2*B2^D2*C2^E2']])
];
