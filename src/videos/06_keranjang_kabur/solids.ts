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
];
export const SOLIDS: Box[] = [...townSolids(), ...STORE];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
