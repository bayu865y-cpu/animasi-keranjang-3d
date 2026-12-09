# Kit additions — "Keranjang yang Kabur" (06_keranjang_kabur) — REMAKE v2

REMAKE v2 (9 Des 2026): story v1 dibuang dan ditulis ulang karena L menilai
hasilnya jauh dari referensi — shot monoton (push-in MS berulang), 1 lokasi,
dunia kosong. Naskah dan timing kata TETAP (138 kata, 9 shot, 1755 frame);
yang berubah: staging (1 dunia + 4 zona + perubahan waktu), kamera (23
framing, 7 ukuran), set (kelereng + mobil parkir), cahaya (TOD day/indoor/
golden).

## Aturan koreksi tonton ulang (TONTON_ULANG.md, 9 Des 2026) — yang dipakai v2

- **Tempat: 1 dunia + minimal 3 zona + minimal 1 perubahan waktu/cuaca.**
  Aturan lama "minimal 2 lokasi berbeda" SALAH (19/19 referensi = 1 dunia
  dengan 3-9 zona). Dunia video ini: toko kelontong. Zona: Z1 jalan depan
  toko, Z2 depan toko (kasir/pintu), Z3 lorong tengah, Z4 rak roti (ujung
  lorong). Pindah zona 7x. Perubahan waktu: pagi (day) -> siang (indoor)
  -> sore golden (end, "besoknya" sore hari).
- **Framing: 1 beat = 2-4 framing, total 20-39 per video, ~3 dtk/framing.**
  Video ini: 23 framing, rata-rata 2,54 dtk/framing (58,49 dtk / 23).
  Dalam 1 video pakai minimal 5 dari 7 ukuran — video ini memakai 7/7
  (ECU, CU, MCU, MS, FS, WS, EWS).
- **Variasi shot yang jujur:** 2 framing berurutan harus beda minimal 1 dari
  skala/sudut/gerak; boleh mirip bila subjek/detail berubah, maks. 2
  berturut-turut, lalu wajib ganti. Yang dilarang: 3+ framing berturut-turut
  yang sama persis, dan pola yang sama untuk semua shot.
- **Kosakata move:** `move` hanya 'arc' | 'pullpush' | 'pan' | 'dolly' |
  'whip'; push-in/crane/tilt adalah PARAMETER (push, crane, el), bukan move.
  Push-in (hold + push creep, tanpa move eksplisit): 7/23 framing (30%).
  Move eksplisit: dolly x6, arc x6, pullpush x2, pan x1, crane x1.
- **Engine v1 TIDAK PUNYA dissolve** — gaya A di engine = take panjang
  dengan travelling internal antar key, bukan dissolve.
- **Caption 1-2 kata** (engine sudah benar); kata kunci kuning BELUM ADA di
  engine 3D — jangan pakai kuning di 3D sampai diimplementasi.

## New props (v2)

- **MarbleProp** (`set.tsx`, story-local): kelereng kaca biru (r 0,05 m) +
  titik kilau putih. Di shot `penjelasan` menggelinding dari area depan
  (0.3, 1.2) ke mulut lorong (0.3, -2.5) mulai kata "miring" dan berhenti
  sebelum kata "tidak" — CU insert `prop:marble` membingkai posisi
  akhirnya. Posisi dari `stage.ts` (`st.marble`); hanya dirender saat
  `penjelasan`. Dicatat di `takes.ts` PROPS sebagai `marble` (posisi akhir
  statis — prop bergerak tidak bisa jadi subjek kamera sebelum berhenti).

## Reused props (dari v1)

- **BreadRackProp** (`set.tsx`, story-local): rak roti kayu di ujung lorong
  (0, -12.6) — 2 tiang, 3 rak, 9 roti, plakat krem. Footprint x ±0.7,
  z -12.95..-12.25, tinggi 1,3 — tercatat di `solids.ts` sebagai 'bread rack'.
- **`<Cart>`** (kit): keranjang belanja hero; pertama kali dirender story
  adalah v1 video ini. SetBefore memetakan `st.carts` ke `<Cart>`.
- **Parked cars** (`stage.ts` `STREET_CARS`, kit `<Car>`): 2 mobil parkir
  (-14, 9.45) dan (13, 9.45) sebagai latar jalan di shot hook + end.

## Zones (1 dunia: toko kelontong)

- **Z1 jalan depan toko (eksterior)** — hook + end. Trotoar depan toko
  (x -4.1..4.1) bebas lampu jalan (lampu terdekat x -6,75 dan 15,75) dan
  bebas bak sampah/mailbox (x 13,1 / -12,5). Papan GROCERY, awning, dan
  papan A-frame memberi lapisan depan-tengah-belakang.
- **Z2 depan toko (interior)** — tokoh + penjelasan. Area lebar 8 m (kasir,
  timbangan, tong, peti, jendela) — satu-satunya zona interior yang
  mengizinkan az lateral (±35°). Penjelasan difilmkan dari mulut lorong
  (az 0) — az 35 menutupi wajah woman di balik goldman (OCCL, diperbaiki).
- **Z3 lorong tengah (interior)** — korban1/2, selidik. Lorong sempit
  ~2,2 m (rak x ±1,12).
- **Z4 rak roti (interior)** — bukti, temu. Ujung lorong + rak + dinding
  belakang sebagai latar.
- **Gudang belakang dipertimbangkan dan DITOLAK**: workshop kit (x=12)
  tidak punya garis pandang ke lorong — goldman mengintai dari sana akan
  kena OCCL (dinding toko menghalangi tatapan ke keranjang) dan narasi
  ("dari balik rak") tidak cocok. Sebagai gantinya selidik memakai
  over-shoulder dari tepi rak di lorong yang sama.

## Daftar framing v2 (23 framing — cek tetangga: tidak ada 3 yang sama)

| # | beat | zona | skala | az/el | gerak |
|---|---|---|---|---|---|
| 1 | hook | Z1 | FS | 8 / 10 | hold |
| 2 | hook | Z1 | CU cart | -20 / 0 | dolly |
| 3 | tokoh | Z2 | WS | 180 / 6 | hold |
| 4 | tokoh | Z2 | MCU goldman | 160 / 5 | arc |
| 5 | korban1 | Z3 | MS woman | -12 / -5 | hold |
| 6 | korban1 | Z3 | CU cart | 0 / -2 | dolly |
| 7 | korban1 | Z3 | MCU woman | 0 / 5 | arc |
| 8 | korban2 | Z3 | WS kid | 0 / 8 | hold |
| 9 | korban2 | Z3 | MCU kid | -8 / 5 | arc |
| 10 | bukti | Z4 | CU cart | 35 / -2 | hold |
| 11 | bukti | Z4 | MCU goldman | -20 / 6 | arc |
| 12 | bukti | Z4 | ECU cart | 35 / -4 | dolly |
| 13 | selidik | Z3 | WS goldman | 0 / 10 | hold |
| 14 | selidik | Z3 | EWS cart | -6 / 8 | dolly (over-shoulder) |
| 15 | temu | Z4 | MS cart | 0 / -4 | pan (tripod) |
| 16 | temu | Z4 | CU cart | -25 / 2 | pullpush |
| 17 | temu | Z4 | MCU goldman | 0 / 4 | arc |
| 18 | penjelasan | Z2 | MCU grup | 0 / 8 | hold |
| 19 | penjelasan | Z2 | CU woman | 10 / 5 | arc |
| 20 | penjelasan | Z2 | CU marble | 20 / 4 | dolly |
| 21 | end | Z1 | WS grup | -18 / 2 | crane 8 |
| 22 | end | Z1 | MS grup | -18 / 2 | dolly |
| 23 | end | Z1 | MCU goldman | 8 / 6 | pullpush |

Angka referensi (pembanding): 20-39 framing per video, median ~3,1 dtk/
framing; gaya B median ~4,1 dtk. Video ini: 23 framing, 2,54 dtk/framing
— di dalam rentang referensi, sedikit lebih cepat dari median (mendekati
gaya B tercepat ref05 2,0 dtk). Dilaporkan jujur di laporan akhir.

## New camera patterns (v2 — untuk dipakai video berikutnya)

- **ECU insert prop**: ukuran `ECU` + opsi `ecu: true` pada subjek
  `cart:0`/`prop:`. Untuk subjek non-char, `single=false` sehingga rect
  GROUP dipakai (bukan rect head) — framing ketat yang benar. Kamera
  ECU cart ~1,7 m dari keranjang; jaga jarak dari rak (x ±1,12).
- **EWS over-shoulder** (`selidik` K2, terverifikasi still frame):
  ukuran `EWS` + fov sempit (22) pada `cart:0`, az -6, el 8 — kamera
  ~6 m dari keranjang, ~3,5 m di depan tokoh yang mengintai; topi + pipi
  tokoh muncul di tepi kiri frame, keranjang tetap di tengah (anchor
  tidak tertutup -> lolos FGBLOCK). Syarat geometri yang terukur:
  tokoh pengintai HARUS berdiri ≥3 m dari kamera dan ≥0,4 m dari garis
  kamera-subjek (di sini goldman di (-0.85, -9.5), 3,5 m dari kamera,
  0,6 m dari sumbu). PERINGATAN: fov 35/30 menempatkan kamera HANYA
  ~4 m dari keranjang (keranjang kecil: CART_K 0.65, lebar efektif
  ~0,31 m) — kamera jatuh DI ANTARA tokoh dan keranjang sehingga tokoh
  tidak terlihat sama sekali (bukan over-shoulder; ketahuan dari still
  frame, diperbaiki ke fov 22 + goldman digeser -7.5 -> -9.5).
  PERINGATAN 2: wajah tokoh yang menoleh ke subjek menjorok ~0,36 m ke
  arah sumbu kamera — pipi bisa melintasi anchor dan memicu FGBLOCK
  (kotak FGBLOCK checker memakai cheekL..cheekR x top..feet, kasar).
  Jangan tebak angka: ukur posisi kamera + proyeksi titik wajah dengan
  `camAt()`/`charPts()` (script probe) SEBELUM render still, lalu
  konfirmasi dengan still frame. Gates TIDAK memeriksa ada/tidaknya
  tokoh di frame — still frame adalah satu-satunya bukti over-shoulder
  benar terjadi. Warning EDGE "face cut by the frame edge" pada key ini
  adalah EXPECTED (wajah di tepi = komposisi over-shoulder itu sendiri),
  bukan cacat.
- **Low angle (el negatif)**: el -2..-5 — kamera di level lantai/roda
  (korban1, bukti, temu). Kamera tetap di atas lantai (y ≥ 0,05, dicek CAMIN).
- **Crane**: `crane: 8` pada WS end — kamera naik selama shot.
- **Dolly**: travel `move: 'dolly'` — kamera dan aim bergerak bersama;
  bedakan dari `arc` (orbit) dan `pullpush` (maju-mundur dengan bump).
- **Tripod pan**: `pan: true` pada MS cart temu — kamera diam di mulut
  lorong, mengarah mengikuti keranjang yang menjauh.
- **Shot dari luar melihat ke dalam**: FS/WS jalan membingkai toko +
  subjek di ambang pintu (hook, end) — garis pandang lewat celah pintu
  (x ±1,2) tanpa menembus dinding; solids fasad dipecah L/R/top agar
  checker tahu ada celah.
- **TOD ganti di cut**: `look.ts` TOD `day` (pagi, jalan) -> `indoor`
  (siang, interior) -> `golden` (sore, jalan). INTERIOR hanya berisi shot
  interior.

## Story-local helpers (diwarisi v1, tidak berubah)

- **`cartPose()` di `stage.ts`**: pose keranjang dari path `[lf, x, z]` —
  posisi via `pathAt`, ry dari arah segmen (blend 20% awal tiap segmen),
  `spin` roda dari jarak kumulatif / 0,036 m.
- **`marbleP()` di `stage.ts`**: posisi kelereng — diam sampai lf 38,
  lalu smoothstep ke (0.3, -2.5) pada lf 38..200.

## Camera / staging rules (v1, tetap berlaku + tambahan v2)

- Lorong dalam hanya ~2,2 m lebar (rak x ±1,12): keep |az| ≤ 14° untuk
  shot lorong; area depan toko dan jalan bebas az lateral.
- Orang tidak boleh berdiri di jalur gelinding keranjang; pendorong
  menepi setelah mendorong (woman korban1, kid korban2) atau keranjang
  menembus mereka (PC gate).
- `hold.p` adalah **pusat keranjang** (rig menghitung gagang dari situ),
  bukan posisi gagang; `hold.id` harus cocok dengan indeks di `st.carts`.
- Subjek prop di `takes.ts` butuh prefix `'prop:'`; keranjang `'cart:N'`.
- **Jangan masukkan keranjang rendah (0,68 m) ke daftar subjek MS
  bersama orang**: kamera turun ke tinggi lutut (y ≈ 0,4–0,6), memotong
  wajah. Bingkai orang saja; keranjang tetap terlihat. Pengecualian v2:
  MS `cart:0` SENDIRI di `temu` (low tracking shot — memang itu maunya).
- **Setiap key butuh `arc: 0` di interior sempit**: engine menambah
  ARC_DRIFT ±5° ke azimuth, yang pada jarak 3–6 m mendorong kamera
  ~0,3–0,5 m ke samping — lurus ke dalam rak.
- **Titik pipi karakter ~0,29 m di samping badan** (saat kepala menoleh):
  pejalan kaki jaga jarak ≥ 0,45 m dari muka rak (x = ±1,12), yakni badan
  di |x| ≤ 0,65 di lorong, atau garis pandang pipi menyentuh rak (OCCL).
- **FGBLOCK clamping**: orang di dekat kamera CU (~1 m) dan 0,3 m+ lebih
  dekat dari subjek menutupi "100%" frame (clamping proyeksi). Atur waktu
  insert CU supaya orang lain ada di belakang kamera atau sejajar subjek.
- **v2 — kamera jalan**: kamera WS/FS jalan bisa sampai z ~13; mobil
  jauh (z 16,95) dan lampu (x -6,75 / 15,75) jauh dari area toko
  (x -4..4) — aman. Kamera tidak boleh masuk kotak awning
  (y 2,3–3,0, z 4,2–5,3) atau fasad (z 4,05–4,35).
- **v2 — CU wajah**: push creep besar (1,08) + wajah menoleh bisa
  mendorong pipi keluar frame di akhir hold (CROP 1 frame). Pakai push
  ≤1,05 + az ke arah hadap wajah + `sx` bila perlu (penjelasan K2:
  az 10, push 1,05, sx 0,08).
- **v2 — CU/ECU keranjang di rak**: kamera di sisi yang SAMA dengan
  goldman membuat wajahnya menempel di tepi frame (EDGE warning puluhan
  frame). Pindah kamera ke sisi berlawanan (az 35) — goldman jadi di
  belakang kamera, warning hilang.

## REMAKE v3 (9 Des 2026) — perbaikan 7 cacat dari still v2 vs referensi

Naskah/timeline TIDAK berubah (138 kata, 9 shot, 1755 frame). Yang berubah:
staging, kamera (`sy`), set, cahaya, dan 2 perbaikan kit.

### 1. Ruang kosong di sepertiga bawah frame (hook-fs, temu-cu, end-ms)
- **Story (`set.tsx`)**: `SidewalkProps` — tumpuk 2 peti + 1 peti + karung
  goni di trotoar (z 6.85–7.4, x ±1.65–2.0, di luar jalur tokoh) mengisi
  sudut bawah frame hook/end. `AisleProps` — peti kecil di tepi lorong
  (x ±0.92, z -9.6, menempel rak, di luar jalur keranjang/kid) + 4 kaleng
  tumpah terbaring di dekat rak (x ±0.42–0.55, z -11.0–-11.5) mengisi
  bawah frame bukti/temu sekaligus menceritakan "menabrak tumpukan
  kaleng". Kotak peti dicatat di `solids.ts`.
- **Kamera (`takes.ts`)**: `sy` menggeser subjek ke atas sehingga lantai
  di bawahnya terisi prop foreground, bukan dibiarkan kosong.

### 2. Caption menutupi subjek (tokoh-ws apron, korban2 badan kid, bukti-ecu + temu-cu roda)
- **Aturan baru (takes.ts)**: pita caption = ~65–78% tinggi frame
  (caption 1 kata, pusat 70,3%). Bagian penting (wajah/badan/prop)
  wajib di luar pita. Alatnya `sy` (geser framing rect ke atas, NDC):
  WS/EWS +0.15, CU keranjang +0.18–0.2, ECU +0.15, MS keranjang +0.28,
  MCU karakter +0.05–0.08 (kepala sudah dekat tepi atas — jangan lebih),
  grup MCU +0.1. Roda keranjang = bagian cerita paling penting: wajib di
  atas pita. EDGE adalah warning lunak (tidak memblokir gates) — `sy`
  pada MCU single menaikkan head-top ke ~0.88–0.9, masih aman.
- **Tidak** mengubah posisi caption di engine (caption 1 kata di 70,3%
  adalah konvensi referensi) — yang diubah staging/kamera.

### 3. Wajah kid tersembunyi se-beat penuh di korban2
- **Story (`stage.ts`)**: kid tidak lagi mengejar sampai ke rak. Kejar
  dipendek jadi lf 50–95, berhenti di (0.8, -10.0) — 1,9 m dari
  keranjang — lalu DIAM menghadap kamera (lf 95–185: diam → view
  'front' otomatis, wajah terlihat). Urutan aksi: walk (dorong +
  kejar) → lookSide terkejut → shrug bingung saat kata "kabur" (lf 110).
  Back-shot hanya transisi kejar (~1,5 dtk), bukan satu beat penuh.
  Shove lf 150–165 (kode mati di v2 — beat hanya 185 frame, shove di
  luar jangkauan) dihapus. `gaze` ke keranjang aman: gaze hanya
  memutar kepala lateral (3/4), tidak 180°.
- **Kamera**: MCU 'kabur' (lf 110) kini menangkap kid yang sudah berhenti
  dan menghadap kamera; WS sy +0.15, MCU sy +0.08.

### 4. Teks WELCOME terbalik ("EMOCLEW") dari kamera dalam toko
- **Kit (`store.tsx`)**: keset diputar 180° (rotasi Y). Akar masalah:
  tekstur plakat di sisi atas box menghadap -z (ke dalam toko), jadi
  dari kamera dalam toko teks terbaca terbalik; dari jalan terbaca benar.
  Setelah diputar, terbaca benar dari dalam (kamera tokoh/penjelasan);
  dari jalan hanya terlihat kecil di ambang pintu. Diverifikasi dari
  sisi atas BoxGeometry (py: v=1 di -z) sebelum render still.
- **Pemeriksaan semua teks dunia**: GROCER (fasad, dari jalan ✓),
  KASIR (dari lorong ✓), chalkboard (dinding kiri, dari lorong ✓),
  price cards (dari lorong ✓), kalender/jam (dinding belakang ✓),
  display jendela (dari jalan ✓), plakat rak (lihat §5).

### 5. Prop berulang copy-paste + papan putih kosong (selidik-ews)
- **Kit (`draw.ts` + `store.tsx`)**: `drawCanLabel(word)` /
  `drawBoxLabel(word)` kini berparameter (dulu 1 tekstur acak dipakai
  SEMUA instance → semua kaleng PEAS, semua kotak OATS). `useMats`
  membuat 4 material kaleng (PEAS/SOUP/BEAN/PEAR) + 4 kotak
  (OATS/SOAP/RICE/TEA); `Products` membagi instance round-robin ke 4
  mesh (kaleng/kotak bersebelahan kini berlabel beda). Kata yang sama
  digambar di kedua sisi kaleng agar terbaca dari arah mana pun.
- **Story (`set.tsx`)**: plakat krem rak roti (0.5×0.18, dulu polos —
  itulah "papan putih kosong" di tengah rak) kini berteks **ROTI 5¢**
  via `drawPlaque` (lazy, sekali saja). Sisi depan box (+z) terbaca
  tegak dari lorong (pz: v=1 di +y).

### 6. Pose Goldman sama berulang (hook/tokoh/end)
- **Story (`stage.ts`)**: hook tetap `present` (sambutan pembuka, lengan
  terentang); tokoh `present` → `wave` (melambai di pintu) lalu `point`
  saat "berbaris" (menunjuk deret keranjang); end `wink` → `proud`
  (tangan di pinggang, dada membusung, menonton keranjangnya kabur);
  penjelasan `present` pertama → `talk` (sedang menjelaskan),
  `present` hanya tersisa di payoff "Keranjangnya". Empat pose berbeda
  di empat kemunculan.

### 7. Cahaya datar tanpa bayangan/atmosfer
- **Story (`look.ts`)**: MOOD naik di beat tegang — bukti 0.55, selidik
  0.65, temu 0.6 (v2: 0.45/0.55/0.55); pagi 0.35, penjelasan + end 0.3.
  Kolam lampu interior digeser z -5 → -8 (lamp/pool/lampPt/cool/warm/
  centre) sehingga lampu gantung menerangi lorong sampai rak roti —
  area rak yang dulu hanya dapat ambient datar kini dapat kolam hangat
  + bayangan; kontras hangat/dingin seperti lentera ref01. End golden
  tetap jadi patokan. Intensitas lampu TIDAK diubah di engine
  (`LOOK_PREM.interior` milik bersama semua story) — yang diubah hanya
  posisi + MOOD milik story ini.

## REMAKE v3.1 (9 Des 2026) — kritik tambahan L: cacat 8 + 9

### 8. Set tidak terbaca sebagai supermarket ("kayu perpustakaan")
Akar masalah: rak kayu polos + deretan kotak kecil warna-warni (mirip
punggung buku) + roti kotak polos. Perbaikan:
- **Kit (`store.tsx` ShelfUnits)**: rak DICAT — papan rak hijau tua
  (`m.green` #2e5a4a), tiang/kornis/ujung hijau gelap (`m.greenD`),
  panel belakang krem (`m.cream`); lis harga krem tetap. Kayu hanya
  tersisa di balok, lis bawah, dan meja kasir (wajar untuk toko).
  Hijau/krem = palet toko kit sendiri (plang GROCERY hijau).
- **Kit (`store.tsx` Products)**: kotak dikurangi (tengah 2/7 → 1/7,
  atas 2/6 → 1/6) dan dibuat LEBAR (0.14–0.2, dulu 0.1–0.15) agar
  terbaca kotak produk, bukan buku; kaleng/toples/botol (bulat = barang
  dagangan) lebih banyak.
- **Story (`set.tsx`)**: papan gantung "CANNED GOODS" (z -4, hijau) +
  "FRESH BREAD" (z -13, merah) di balok langit-langit (y 2.5, batang
  besi ke y 3.5) — penanda lorong yang langsung terbaca supermarket.
  Sisi depan (+z) terbaca benar dari semua kamera lorong.
- **Story (`set.tsx` BreadRackProp)**: 9 roti kotak → roti BULAT
  elipsoid emas (3 corak #d9a04a/#c98f3e/#e8b868) — roti sungguhan.
- **Tidak diubah**: meja kasir kit (register + timbangan + kaleng) —
  meja kasir hampir tidak pernah masuk frame (di luar sumbu kamera
  tokoh/penjelasan), jadi bukan penanda zona yang efektif; identitas Z2
  datang dari cahaya terang + pintu/jendela + deret keranjang.

### 9. Zona terasa sama semua ("1 tok jadi bosen")
Tiap zona kini punya identitas sendiri (cahaya + warna dominan + prop khas):
- **Z1 jalan (hook/end)**: luar ruang, siang terang/golden, trotoar,
  etalase, papan A-frame, mobil parkir, peti trotoar (sudah beda sejak v2).
- **Z2 area depan/kasir (tokoh/penjelasan)**: TERANG (MOOD 0.35),
  krem/merah, pintu + jendela siang + deret keranjang + keset.
- **Z3 lorong tengah (korban1/2, selidik)**: REDUP (MOOD 0.45,
  selidik 0.65), rak HIJAU dicat penuh barang warna-warni, papan
  gantung "CANNED GOODS", peti/karung di ujung lorong.
- **Z4 sudut rak roti (bukti/temu)**: HANGAT (MOOD 0.55–0.6, kolam
  lampu di z -8), roti bulat emas + papan "ROTI 5¢" + papan gantung
  "FRESH BREAD" + kaleng tumpah + karung + peti mengapit rak.
- **MOOD (`look.ts`)**: dipisah per zona — tokoh (Z2) 0.35 vs
  korban1/2 (Z3) 0.45 (v3: keduanya 0.35, jadi Z2/Z3 terasa sama).
- **Uji zona**: bandingkan still Z2 vs Z3 vs Z4 — kalau 2 zona masih
  terlihat sama, zona itu belum jadi (warna dominan/cahaya/prop khas
  harus beda pada pandangan pertama).

## Pola baru v3.1 (untuk dipakai video berikutnya)

- **Rak toko = dicat, bukan kayu polos**: hijau/krem (atau merah/krem)
  + lis harga krem; kayu polos = perpustakaan.
- **Produk rak**: utamakan bentuk BULAT (kaleng/toples/botol) dan kotak
  LEBAR; kotak kecil tinggi berderet = punggung buku.
- **Papan gantung nama lorong**: penanda zona paling murah dan paling
  jelas — satu papan per zona, di balok langit-langit, sisi depan
  menghadap kamera utama zona itu.
- **Roti = bulat**: elipsoid emas, bukan kotak — kotak roti terbaca
  seperti buku/kardus.
- **Identitas zona**: tiap zona wajib beda di 3 hal — cahaya (MOOD/TOD),
  warna dominan, prop khas. Cek dengan still: 2 zona yang terlihat sama
  = 1 zona belum jadi.

- **`sy` untuk pita caption**: lihat §2 di atas — nilai per ukuran.
  Selalu verifikasi dengan still frame (angka NDC ≠ tampilan akhir).
- **Foreground bawah frame**: tiap zona butuh prop lantai/foreground
  (peti/karung/kaleng) — lantai kosong di sepertiga bawah = cacat.
- **Back-shot**: hanya transisi singkat; satu beat penuh wajib
  menampilkan wajah (berhenti + hadap kamera, atau `view: 'front'`).
- **Teks dunia**: periksa DARI sudut kamera yang dipakai — teks yang
  benar dari satu sisi bisa terbalik 180° dari sisi lain (keset).
- **Label produk kit**: 4 varian (PEAS/SOUP/BEAN/PEAR,
  OATS/SOAP/RICE/TEA) — jangan lagi satu tekstur untuk semua instance.

## v3.2 — Perbaikan setelah baca still v3 (9 Des 2026, ~10:30 WIB)

Still v3 (15 frame) dibaca satu per satu; 7 dari 9 cacat lolos, 2 cacat
baru muncul dari perbaikan v3 sendiri + 2 perbaikan v3 kurang dalam.
Naskah/timeline TIDAK diubah (138 kata tetap).

### A. Karung lorong menutupi bukti CU/ECU (cacat BARU dari v3)
Karung goni (±0.78, -11.2) hanya 0,3 m di depan kamera close-up bukti
(az 35, kamera di (0.72, 0.27, -10.88)) — di still bukti-cu/ecu v3,
karung blur raksasa menutupi 2/3 frame, keranjang tidak terlihat.
- **Story (`set.tsx` AisleProps + `solids.ts`)**: karung pindah ke
  tepi lorong (±1.1, -11.0) — keluar frame close-up (sudut >30° dari
  sumbu kamera), tetap terlihat di WS/MS sebagai prop lantai di tepi
  rak. Solid ikut pindah (±0.95..1.25, z -11.15..-10.85).
- Bukti: still v3.2 bukti-cu + bukti-ecu — keranjang penuh terlihat,
  kaleng tumpah (SOUP) jadi foreground, karung tidak ada di frame.

### B. Keset "WELCOME" terbalik dari jalan (cacat 4, perbaikan v3 salah arah)
Rotasi 180° di v3 membuat keset benar dari DALAM toko (tokoh-ws) tapi
terbalik "EMOCLEW" dari LUAR (hook-fs, end-ws/ms/mcu) — teks di bidang
datar hanya bisa benar dari satu sisi. Solusi: hilangkan teksnya.
- **Kit (`draw.ts` baru `drawDoormat()`)**: pola SIMETRIS 180° tanpa
  teks — border ganda krem + belah ketupat tengah (bintang ★) + belah
  ketupat kecil kiri/kanan, di atas merah bata #7a2a22. Terlihat sama
  dari dalam maupun luar, jadi tidak ada teks terbalik dari kamera mana
  pun.
- **Kit (`store.tsx`)**: `doormat: toon({map: drawDoormat(), ...})`
  (dulu `plq([['WELCOME'...]])`); rotasi 180° pada mesh keset dihapus
  (pola simetris tidak butuh rotasi). Mempengaruhi semua cerita yang
  memakai kit grocery (Roti, Kopi) — keset mereka kini berpola, bukan
  berteks (perubahan visual kecil, tanpa teks terbalik).
- Bukti: still v3.2 hook-fs + tokoh-ws + end-ws/ms/mcu — keset berpola
  belah ketupat, tanpa huruf dari sudut mana pun.

### C. Over-shoulder selidik hilang (cacat BARU dari v3)
`sy: 0.1` pada EWS selidik menggeser kamera sampai goldman hanya
sepotong kecil di tepi kiri (still v3) — pola over-shoulder v2 hilang.
- **Story (`takes.ts`)**: EWS selidik `sy: 0.1 → 0` — keranjang sudah
  di atas pita caption tanpa `sy` (roda di ~60-65%), jadi `sy` tidak
  diperlukan di EWS.
- Bukti: still v3.2 selidik-ews — topi + pipi goldman kembali terlihat
  jelas di tepi kiri (over-shoulder).

### D. Roda keranjang korban1-ms masih menyentuh caption (cacat 2, sisa)
`sy: 0.05` pada MS woman korban1 membuat roda di ~68-70% (pita caption
68-72%). `sy: 0.12` dicoba dulu tapi GAGAL gates (CAMIN: kamera di
bawah lantai y=0.04 di f354) — `sy` besar menurunkan kamera.
- **Story (`takes.ts`)**: MS woman korban1 `sy: 0.05 → 0.08`
  (maksimum yang lolos gates). Roda naik ke ~62-68% (puncak roda di
  atas caption, hanya ujung bawah roda menyentuh tepi atas caption).
- Sisa (jujur): roda korban1-ms TIDAK sepenuhnya di atas caption —
  batas `sy` adalah kamera (CAMIN), bukan framing. Perbaikan penuh
  butuh ubah elevasi kamera (el -5 → -2) — belum dicoba, risiko ubah
  sudut shot.

### E. Peti trotoar tersembunyi dinding + menutupi wajah kid (cacat 1, sisa)
Peti v3 di z 7.2 (ambang pintu) tersembunyi dinding depan dari kamera
jalan, jadi shot end tetap trotoar kosong. Pindah pertama ke (±1.5,
z 8.5) GAGAL gates (OCCL end1 x35: peti kiri menutupi wajah kid di
end-MS, kamera az -18).
- **Story (`set.tsx` SidewalkProps + `solids.ts`)**: peti kiri kembali
  ke x -1.9 (jauh dari garis pandang kid, kamera az -18), peti kanan
  di x 1.5, semua di z 8.5 (trotoar depan pintu, terlihat dari jalan);
  karung di depan tumpuk kiri (-1.9, 8.15). Solid ikut pindah.
- Bukti: still v3.2 tokoh-ws — peti + karung terlihat dari dalam
  melalui pintu; still v3.2 hook-fs/end-ws — peti di tepi kanan frame.
- Sisa (jujur): sepertiga bawah shot end-ws/ms TETAP trotoar polos di
  tengah (peti hanya di tepi frame — framing jalan terlalu sempit
  untuk prop samping mengisi tengah bawah; trotoar bertekstur ubin,
  bukan lantai kosong, tapi tanpa prop di tengah).

### Pola baru v3.2 (untuk dipakai video berikutnya)

- **Teks di bidang datar (keset, lantai) hanya benar dari satu sisi**:
  kalau dua kamera berlawanan arah melihatnya, pakai pola simetris
  tanpa teks (belah ketupat/bintang) atau hapus. Jangan "balik"
  tekstur — itu hanya memindahkan masalah ke sisi lain.
- **Prop lantai di dekat kamera close-up = bahaya**: prop yang 0,3-0,5 m
  dari kamera CU/ECU akan jadi blur raksasa menutupi frame. Prop lantai
  untuk close-up harus di TEPI frame (sudut >30° dari sumbu kamera)
  atau di belakang subjek, bukan di depan kamera.
- **`sy` punya batas kamera**: `sy` besar menurunkan kamera sampai ke
  bawah lantai (CAMIN). Kalau `sy` maksimum masih kurang, ubah `el`
  (naikkan kamera), jangan paksa `sy`.
- **Prop trotoar**: letakkan di trotoar (z di luar dinding depan),
  bukan di ambang pintu — ambang tersembunyi dinding dari kamera jalan.
  Dan cek OCCL: prop tinggi di sisi kamera (az negatif = kiri) bisa
  menutupi wajah tokoh.
