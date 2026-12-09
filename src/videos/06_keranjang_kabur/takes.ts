// Continuous camera takes for "Keranjang yang Kabur" — REMAKE v2 (9 Des 2026)
// Aturan KOREKSI tonton ulang (TONTON_ULANG.md + WORKFLOW_GABUNGAN §3.2/§3.3):
//   - 1 DUNIA (toko kelontong) + 4 ZONA + 1 perubahan waktu (day -> indoor ->
//     golden sore). Bukan "minimal 2 lokasi" (aturan lama itu SALAH).
//   - 1 beat = 2-4 framing; total 23 framing, rata-rata 2,54 dtk/framing
//     (referensi: 20-39 framing, median ~3,1 dtk).
//   - Rotasi skala: 7 dari 7 ukuran dipakai (ECU, CU, MCU, MS, FS, WS, EWS).
//   - 2 framing berurutan harus beda minimal 1 dari skala/sudut/gerak; boleh
//     mirip bila subjek/detail berubah, maks. 2 berturut-turut.
//   - Kosakata move engine: 'arc' | 'pullpush' | 'pan' | 'dolly' | 'whip';
//     push-in/crane/tilt adalah PARAMETER (push, crane, el), bukan move.
//     Engine TIDAK PUNYA dissolve — jangan tulis dissolve di sini.
//   - Caption 1-2 kata (engine sudah benar); kuning BELUM ADA di engine 3D.
//   - Push-in (hold + push creep, tanpa move eksplisit): 7/23 framing (30%).
//     Move eksplisit: dolly x6, arc x6, pullpush x2, pan x1, crane x1.
//   - PITA CAPTION (v3): caption engine 1 kata, pusat ~70,3% tinggi frame
//     (~68-72%). Saat kata tampil, wajah/badan/prop penting TIDAK BOLEH di
//     pita ~65-78%. Alatnya `sy` (geser framing rect ke atas, NDC): WS/EWS
//     +0.15, CU keranjang +0.18..0.2, ECU +0.15, MS keranjang +0.28, MCU
//     karakter +0.05..0.08 (kepala sudah dekat tepi atas — jangan lebih),
//     grup MCU +0.1. Roda keranjang = bagian cerita paling penting: wajib
//     di atas pita. Lantai kosong yang terbuka di bawah diisi foreground
//     prop (set.tsx: peti trotoar + peti/kaleng lorong), bukan dibiarkan.
//
// DAFTAR FRAMING per beat (zona | skala | az/el | gerak):
//   hook       Z1 jalan  FS  az 8   el 10  hold          -> CU  cart az -20 el 0  dolly
//   tokoh      Z2 depan  WS  az 180 el 6   hold          -> MCU goldman az 160 el 5 arc
//   korban1    Z3 lorong MS  az -12 el -5  hold          -> CU cart az 0 el -2 dolly -> MCU woman az 0 el 5 arc
//   korban2    Z3 lorong WS  az 0   el 8   hold          -> MCU kid az -8 el 5 arc
//   bukti      Z4 rak    CU  cart az 35  el -2 hold      -> MCU goldman az -20 el 6 arc -> ECU cart az 35 el -4 dolly
//   selidik    Z3 lorong WS  az 0   el 10  hold          -> EWS cart az -6 el 8 fov 22 dolly (OVER-SHOULDER: topi+pipi goldman di tepi kiri; goldman di -9.5, 3,5 m dari kamera)
//   temu       Z4 rak    MS  cart az 0  el -4  pan       -> CU cart az -25 el 2 pullpush -> MCU goldman az 0 el 4 arc
//   penjelasan Z2 depan  MCU grup az 0  el 8   hold      -> CU woman az 10 el 5 arc -> CU marble az 20 el 4 dolly
//   end        Z1 jalan  WS  grup az -18 el 2  crane 8   -> MS grup az -18 el 2 dolly -> MCU goldman az 8 el 6 pullpush
// Zona: Z1 jalan depan toko, Z2 depan toko (kasir/pintu), Z3 lorong tengah,
// Z4 rak roti (ujung lorong). Pindah zona 7x. Waktu: pagi (day) -> siang
// (indoor) -> sore (golden, end).
//
// Wajib ada (TONTON_ULANG §5): wide/establishing ✓ (WS/FS/EWS), low angle ✓
// (el -5/-4/-2), high angle/crane ✓ (crane 8, el 10), over-shoulder ✓
// (selidik K2 EWS), ECU insert prop ✓ (bukti K3 ECU cart, ecu: true).
//
// Aturan lorong sempit (dari v1, tetap berlaku): |az| ≤ 14° untuk shot
// lorong dalam (rak x ±1.12); CU cart single-subject (cart:0); setiap key
// set arc: 0 supaya ARC_DRIFT ±5° tidak mendorong kamera ke dalam rak.
// ECU pada prop/cart memakai rect GROUP (single=false untuk non-char) —
// framing ketat yang benar; opsi ecu: true membebaskan checker head-box.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  rak_roti: [[0, 0.55, -12.6], [0.7, 0.55, 0.35]],
  // kelereng demo: posisi AKHIR (sudah berhenti di mulut lorong saat "tidak kabur")
  marble: [[0.3, 0.05, -2.5], 0.12],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Z1 JALAN (pagi): FS toko + keranjang di trotoar, lalu CU keranjang saat "rak"',
    keys: [
      K(R.hook, ['goldman', 'cart:0'], 'FS', 8, 10, 52, {push: 1.04, arc: 0}),
      // v3: sy +0.18 — roda keranjang naik dari ~75% ke ~66% tinggi frame,
      // keluar dari pita caption (~68-72% untuk 1 kata); ujung atas keranjang
      // tetap di dalam frame
      K(T('hook', 'rak'), 'cart:0', 'CU', -20, 0, 40, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.07, arc: 0, sy: 0.18}),
    ],
  },
  {
    name: 'tokoh',
    why: 'Z2 DEPAN TOKO: WS dari mulut lorong ke arah pintu (goldman + deret keranjang + kasir), lalu MCU goldman saat "berbaris"',
    keys: [
      // v3: WS sy +0.15 — apron Goldman (pinggang) naik keluar dari pita
      // caption; caption jatuh di keset/lantai di bawah kaki + keranjang.
      // MCU sy +0.05 — kepala tetap jauh dari tepi atas (head top 0.85)
      K(R.tokoh, 'goldman', 'WS', 180, 6, 55, {push: 1.04, arc: 0, sy: 0.15}),
      K(T('tokoh', 'berbaris'), 'goldman', 'MCU', 160, 5, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.09, arc: 0, sy: 0.05}),
    ],
  },
  {
    name: 'korban1',
    why: 'Z3 LORONG: MS low-angle mengikuti woman mendorong keranjang, CU roda saat "berbelok", MCU reaksi woman saat "rak"',
    keys: [
      K(R.korban1, 'woman', 'MS', -12, -5, 44, {push: 1.06, arc: 0, sy: 0.08}), // v3.2: 0.05→0.08 — roda keranjang di atas pita caption (0.12 membuat kamera di bawah lantai)
      K(T('korban1', 'berbelok'), 'cart:0', 'CU', 0, -2, 40, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.07, arc: 0, sy: 0.18}),
      K(T('korban1', 'rak'), 'woman', 'MCU', 0, 5, 40, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.08, arc: 0, sy: 0.05}),
    ],
  },
  {
    name: 'korban2',
    why: 'Z3 LORONG: WS vista lorong (kid kecil di ujung jauh), lalu MCU kid saat "kabur"',
    keys: [
      // v3: WS sy +0.15 (badan kid naik keluar dari pita caption); MCU kid
      // sy +0.08 — wajah + dada di atas pita, caption hanya menyentuh kaki
      K(R.korban2, 'kid', 'WS', 0, 8, 50, {push: 1.04, arc: 0, sy: 0.15}),
      K(T('korban2', 'kabur'), 'kid', 'MCU', -8, 5, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.09, arc: 0, sy: 0.08}),
    ],
  },
  {
    name: 'bukti',
    why: 'Z4 RAK ROTI: CU roda dari samping bawah, MCU goldman bingung saat "tidak", ECU roda saat "rata" (insert ekstrem)',
    keys: [
      // v3: CU roda sy +0.2, ECU roda sy +0.15 — roda (bukti cerita) naik
      // keluar dari pita caption; ECU boleh memotong ujung atas keranjang.
      // el -2 (bukan -4): sy menekan kamera ke bawah, el -4 jatuh ke
      // y=0.04 (CAMIN gagal) — el -2 tetap low-angle, kamera di atas lantai
      K(R.bukti, 'cart:0', 'CU', 35, -2, 40, {push: 1.06, arc: 0, sy: 0.2}),
      K(T('bukti', 'tidak'), 'goldman', 'MCU', -20, 6, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.09, arc: 0, sy: 0.05}),
      K(T('bukti', 'rata'), 'cart:0', 'ECU', 35, -4, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.75, push: 1.07, arc: 0, sy: 0.15}),
    ],
  },
  {
    name: 'selidik',
    why: 'Z3 LORONG: WS goldman kecil mengintai di tepi rak, lalu EWS over-shoulder (bahu goldman di tepi kiri, keranjang di ujung lorong) saat "menunggu"',
    keys: [
      K(R.selidik, 'goldman', 'WS', 0, 10, 50, {push: 1.04, arc: 0, sy: 0.15}),
      K(T('selidik', 'menunggu'), 'cart:0', 'EWS', -6, 8, 22, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.07, arc: 0, sy: 0}), // v3.2: 0.1→0 — sy mendorong goldman keluar frame (over-shoulder hilang)
    ],
  },
  {
    name: 'temu',
    why: 'Z4 RAK ROTI: MS low-angle tripod mengikuti keranjang menggelinding sendiri, CU saat "sendiri", MCU reaksi goldman saat "depan"',
    keys: [
      // v3: MS keranjang sy +0.28 — roda naik ke ~66% (di atas pita caption),
      // ujung atas keranjang hanya terpotong ~1%; CU sy +0.2
      K(R.temu, 'cart:0', 'MS', 0, -4, 44, {pan: true, push: 1.05, arc: 0, sy: 0.28}),
      K(T('temu', 'sendiri'), 'cart:0', 'CU', -25, 2, 40, {move: 'pullpush', lead: 0.2, dur: 0.75, push: 1.07, arc: 0, sy: 0.2}),
      K(T('temu', 'depan'), 'goldman', 'MCU', 0, 4, 40, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.08, arc: 0, sy: 0.05}),
    ],
  },
  {
    name: 'penjelasan',
    why: 'Z2 DEPAN TOKO: MCU grup dari mulut lorong (az 0 — az 35 menutupi wajah woman di balik goldman), CU woman mendengarkan saat "roda", CU kelereng yang sudah berhenti saat "tidak"',
    keys: [
      K(R.penjelasan, ['goldman', 'woman', 'kid'], 'MCU', 0, 8, 50, {push: 1.05, arc: 0, sy: 0.1}),
      K(T('penjelasan', 'roda'), 'woman', 'CU', 10, 5, 40, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.05, sx: 0.08, arc: 0, sy: 0.05}),
      K(T('penjelasan', 'tidak'), 'prop:marble', 'CU', 20, 4, 40, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.07, arc: 0}),
    ],
  },
  {
    name: 'end',
    why: 'Z1 JALAN (sore, golden): WS crane-up ketiganya mengikuti keranjang keluar pintu, MS rombongan saat "kabur", MCU goldman menoleh ke kamera saat "mengikutinya"',
    keys: [
      K(R.end, ['goldman', 'woman', 'kid'], 'WS', -18, 2, 55, {crane: 8, push: 1.04, arc: 0, sy: 0.1}),
      K(T('end', 'kabur'), ['goldman', 'woman', 'kid'], 'MS', -18, 2, 50, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.07, arc: 0, sy: 0.08}),
      K(T('end', 'mengikutinya'), 'goldman', 'MCU', 8, 6, 40, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.07, arc: 0, sy: 0.05}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: 13.27, a: 0.012, z: 0.012}, // cart turns around mid-aisle (korban1)
  {t: 38.1, a: 0.014, z: 0.014},  // cart starts moving by itself (temu)
  {t: 51.37, a: 0.01, z: 0.01},   // "menggelinding." (penjelasan)
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
