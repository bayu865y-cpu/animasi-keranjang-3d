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
  centre: [0, -5] as [number, number],
  pool: [0, 0, -5] as [number, number, number],
  lamp: [0, 2.95, -5] as [number, number, number],
  lampPt: [0, 2.9, -5] as [number, number, number],
  cool: [0, 2.2, -5] as [number, number, number],
  warm: [0, 2.7, -5] as [number, number, number],
};
/** store mood 0..1 (0 = bright, 1 = deep tension) */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 25.09) return 0.3;
  if (t < 31.49) return 0.45;
  if (t < 42.99) return 0.55;
  return 0.3;
};
