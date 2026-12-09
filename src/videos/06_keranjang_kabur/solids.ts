// Solids & gate waivers for "Keranjang yang Kabur" — REMAKE v2 (9 Des 2026)
// v2 memakai 3 lokasi, jadi solids = townSolids() (jalan: fasad tetangga,
// lampu, jam jalan, hydrant, bak sampah, mailbox, mobil jauh) + kotak
// interior toko (dari v1) + fasad/awning/papan-A toko sendiri.
// Pintu depan (x -1.2..1.2, y 0..2.6) TIDAK punya kotak — orang dan
// keranjang berjalan keluar-masuk lewat sana di shot end (dan kamera
// tidak boleh menganggap dinding itu menutupi subjek).
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];
const STORE: Box[] = [
  // interior shell (diukur dari kits/grocery/store.tsx)
  [-4.1, -3.9, 0, 3.6, -14, 4, 'wall west'],
  [3.9, 4.1, 0, 3.6, -14, 4, 'wall east'],
  [-4, 4, 0, 3.6, -14.1, -13.9, 'wall back'],
  [-4, -1.2, 0, 3.6, 3.9, 4.1, 'wall front L'],
  [1.2, 4, 0, 3.6, 3.9, 4.1, 'wall front R'],
  [-1.2, 1.2, 2.6, 3.6, 3.9, 4.1, 'wall front top'],
  [-1.48, -1.12, 0, 2.1, -11.85, -2.25, 'aisle shelf W'],
  [1.12, 1.48, 0, 2.1, -11.85, -2.25, 'aisle shelf E'],
  [-3.9, -2.75, 0, 2.1, -13.88, -13.52, 'back shelf W'],
  [-0.8, 3.9, 0, 2.1, -13.88, -13.52, 'back shelf E'],
  [-3.93, -3.51, 0.95, 2.21, 0.55, 2.65, 'side shelf'],
  [-3.2, -1.6, 0, 1.05, 1.25, 1.95, 'counter'],
  [-0.7, 0.7, 0, 1.3, -12.95, -12.25, 'bread rack'],
  [3.3, 3.9, 0, 0.62, 3.25, 3.85, 'barrel'],
  // fasad toko sendiri (di luar dinding depan; papan nama + cornice sampai y 4.8)
  [-4.1, -1.2, 0, 4.8, 4.05, 4.35, 'facade grocery L'],
  [1.2, 4.1, 0, 4.8, 4.05, 4.35, 'facade grocery R'],
  [-1.2, 1.2, 2.6, 4.8, 4.05, 4.35, 'facade grocery top'],
  // awning di atas pintu (kamera jalan tidak boleh masuk ke dalamnya)
  [-4.1, 4.1, 2.3, 3.0, 4.2, 5.3, 'awning grocery'],
  // papan A-frame di trotoar (x 2.6 dan -2.7, z 4.85)
  [2.28, 2.92, 0, 0.95, 4.6, 5.1, 'aframe R'],
  [-3.02, -2.38, 0, 0.95, 4.6, 5.1, 'aframe L'],
  // v3: peti foreground trotoar (SidewalkProps) + peti/karung ujung lorong (AisleProps)
  // v3.2: peti trotoar pindah dari ambang pintu (z 7.2, tersembunyi dinding
  // depan) ke trotoar (z 8.5, x ±1.5) agar terlihat di shot end; karung
  // trotoar di depan tumpuk kiri (x -1.5, z 8.15).
  [-2.15, -1.65, 0, 0.7, 8.25, 8.75, 'sidewalk crates L'],
  [1.25, 1.75, 0, 0.35, 8.25, 8.75, 'sidewalk crate R'],
  [-2.06, -1.74, 0, 0.22, 7.99, 8.31, 'sidewalk sack L'],
  // v3-rev2: peti lorong mengapit rak (x ±0.82..1.12, z -12.65..-12.25) —
  // di luar jangkauan PS goldman bukti (0.85, -11.9) karena pemisahan z;
  // v3.2: karung pindah dari x ±0.63..0.93/z -11.35..-11.05 (menutupi
  // bukti CU/ECU) ke tepi lorong x ±0.95..1.25/z -11.15..-10.85.
  [-1.12, -0.82, 0, 0.45, -12.65, -12.25, 'aisle crate L'],
  [0.82, 1.12, 0, 0.45, -12.65, -12.25, 'aisle crate R'],
  [-1.25, -0.95, 0, 0.28, -11.15, -10.85, 'aisle sack L'],
  [0.95, 1.25, 0, 0.28, -11.15, -10.85, 'aisle sack R'],
  // v3.1: papan gantung lorong (y 2.33-2.67 — di atas LOGIC, hanya untuk
  // kamera/oklusi; batang penggantung tipis tidak dicatat)
  [-0.48, 0.48, 2.33, 2.67, -4.02, -3.98, 'sign canned goods'],
  [-0.48, 0.48, 2.33, 2.67, -13.02, -12.98, 'sign fresh bread'],
];
export const SOLIDS: Box[] = [...townSolids(), ...STORE];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
