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
| 10 | bukti | Z4 | CU cart | 35 / -4 | hold |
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
