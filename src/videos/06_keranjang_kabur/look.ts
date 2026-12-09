// Light story for "Keranjang yang Kabur" — REMAKE v2 (9 Des 2026)
// 1 dunia (toko kelontong) + PERUBAHAN WAKTU (koreksi tonton ulang):
// pagi di jalan depan toko (TOD 'day', jam 08:00) untuk hook, interior toko
// (TOD 'indoor') untuk tokoh s.d. penjelasan, dan SORE keemasan (TOD
// 'golden') untuk end — "besoknya" sore hari, cahaya hangat membedakan
// hari berikutnya dari pagi di hook. TOD berganti tepat pada cut
// (hook->tokoh di 5.95 dtk, penjelasan->end di 52.19 dtk). Mood naik saat
// Goldman memeriksa dan mengintai (bukti/selidik), puncak saat keranjang
// bergerak sendiri (temu), lalu reda untuk penjelasan.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [
  [0, 'day'],
  [5.95, 'indoor'],
  [52.19, 'golden'],
];
export const INTERIOR = {
  shots: ['tokoh', 'korban1', 'korban2', 'bukti', 'selidik', 'temu', 'penjelasan'],
  // v3: kolam lampu digeser dari z -5 ke z -8 — lampu gantung kini
  // menerangi lorong tengah SAMPAI rak roti (bukti/selidik/temu), bukan
  // hanya mulut lorong; area rak yang dulu datar kini dapat kolam hangat
  // + bayangan, sementara area depan (tokoh/penjelasan) tetap terang
  // karena MOOD-nya rendah + cahaya depan
  centre: [0, -8] as [number, number],
  pool: [0, 0, -8] as [number, number, number],
  lamp: [0, 2.95, -8] as [number, number, number],
  lampPt: [0, 2.9, -8] as [number, number, number],
  cool: [0, 2.2, -8] as [number, number, number],
  warm: [0, 2.7, -8] as [number, number, number],
};
/** store mood 0..1 (0 = bright, 1 = deep tension) */
export const MOOD = (f: number) => {
  const t = f / 30;
  // v3: naik lebih tinggi di beat tegang — bukti 0.55, selidik 0.65
  // (puncak ketegangan, mengintai), temu 0.6 (keranjang bergerak sendiri);
  // pagi 0.35, penjelasan + end 0.3 (end golden tetap jadi patokan hangat)
  // v3.1 (cacat 9, identitas zona): lorong tengah (korban1/2, Z3) 0.45 —
  // lebih redup/dingin dari area depan (tokoh, Z2) 0.35, supaya penonton
  // merasakan pindah dari area kasir yang terang ke lorong yang dalam
  if (t < 11.77) return 0.35;
  if (t < 25.09) return 0.45;
  if (t < 31.49) return 0.55;
  if (t < 36.77) return 0.65;
  if (t < 42.99) return 0.6;
  return 0.3;
};
