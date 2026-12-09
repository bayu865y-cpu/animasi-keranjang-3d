// stage.ts — Keranjang yang Kabur (REMAKE v2, 9 Des 2026)
// 3D Engine v1 · 3 lokasi: jalan depan toko (eksterior) + depan toko (interior)
// + lorong dalam & rak roti (interior). REMAKE karena v1 monoton: 1 lokasi,
// shot push-in MS berulang. v2: lokasi & shot bervariasi mengikuti referensi.
//
// Peta dunia (toko kelontong di x -4.1..4.1, fasad z 4.12; trotoar z 4.25-8.3;
// jalan z 8.3-22; lorong dalam x ±1.1, z -11.85..-2.25; rak roti (0, -12.6)):
//   hook       JALAN: goldman + keranjang di trotoar depan toko
//   tokoh      DEPAN TOKO: goldman di pintu; 3 keranjang berbaris di dalam
//   korban1    LORONG: woman dorong keranjang ke kasir, keranjang berbelok
//   korban2    LORONG: kid dorong 2x, kejar ke rak, dorong lagi
//   bukti      LORONG/RAK: goldman periksa roda keranjang di rak
//   selidik    LORONG: goldman mengintai dari balik rak
//   temu       LORONG: keranjang bergerak sendiri ke rak
//   penjelasan DEPAN TOKO: goldman jelaskan ke woman+kid; kelereng menggelinding
//              membuktikan lantai miring (kelereng = prop baru v2)
//   end        JALAN: keranjang kabur keluar pintu, ketiganya mengikuti
//
// Aturan kamera v2: lorong dalam sempit (~2,2 m) — |az| ≤ 14° untuk shot
// lorong; area depan toko (lebar 8 m) dan jalan bebas az lateral.

import {TOTAL, shotAt, W, cl, sm01} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  /** posisi kelereng demo (hanya dipakai shot penjelasan; di luar itu [0,-10,0]) */
  marble: [number, number, number];
};

// ---------------------------------------------------------------- carts ---
// Cart pose from a path: position via pathAt, ry from the direction of the
// current segment (blended over the first 20% of each segment so the cart
// visibly turns around instead of snapping), spin from cumulative distance.
type CartKey = [number, number, number];

function cartPose(keys: CartKey[], lf: number): CartP {
  const [x, z] = pathAt(keys, lf);
  let ry = Math.PI / 2;
  const segDir = (i: number): number | null => {
    const dx = keys[i + 1][1] - keys[i][1];
    const dz = keys[i + 1][2] - keys[i][2];
    if (Math.hypot(dx, dz) < 1e-6) return null;
    return Math.atan2(-dz, dx);
  };
  if (lf <= keys[0][0]) {
    for (let i = 0; i < keys.length - 1; i++) {
      const d = segDir(i);
      if (d !== null) { ry = d; break; }
    }
  } else if (lf >= keys[keys.length - 1][0]) {
    for (let i = keys.length - 2; i >= 0; i--) {
      const d = segDir(i);
      if (d !== null) { ry = d; break; }
    }
  } else {
    for (let i = 1; i < keys.length; i++) {
      if (lf <= keys[i][0]) {
        const [a] = keys[i - 1];
        const [b] = keys[i];
        const u = (lf - a) / (b - a);
        let rCur = segDir(i - 1);
        let rPrev: number | null = null;
        for (let j = i - 2; j >= 0; j--) {
          rPrev = segDir(j);
          if (rPrev !== null) break;
        }
        if (rCur === null) rCur = rPrev ?? Math.PI / 2;
        if (rPrev === null) rPrev = rCur;
        let d = rCur - rPrev;
        while (d > Math.PI) d -= 2 * Math.PI;
        while (d < -Math.PI) d += 2 * Math.PI;
        ry = rPrev + d * sm01(Math.min(1, u / 0.2));
        break;
      }
    }
  }
  // cumulative rolled distance (wheel spin; wheel radius ≈ 0.036 m at CART_K)
  let dist = 0;
  let px = keys[0][1];
  let pz = keys[0][2];
  const end = Math.min(lf, keys[keys.length - 1][0]);
  for (let f = keys[0][0] + 1; f <= end; f++) {
    const [qx, qz] = pathAt(keys, f);
    dist += Math.hypot(qx - px, qz - pz);
    px = qx;
    pz = qz;
  }
  return {p: [x, 0, z], ry, spin: dist / 0.036};
}

// hero cart paths, keyed by shot (local frames)
const CART_PATHS: Record<string, CartKey[]> = {
  hook: [[0, 0.6, 5.0], [174, 0.6, 5.0]],
  tokoh: [[0, -0.9, 2.6], [175, -0.9, 2.6]],
  korban1: [[0, 0, -6], [45, 0, -4.8], [200, 0, -11.9]],
  korban2: [[0, 0, -7], [20, 0, -6.2], [90, 0, -11.9], [150, 0, -11.9], [165, 0, -10.8], [185, 0, -11.9]],
  bukti: [[0, 0, -11.9], [192, 0, -11.9]],
  selidik: [[0, 0, -11.9], [158, 0, -11.9]],
  temu: [[0, 0, -6], [40, 0, -6], [160, 0, -11.9], [187, 0, -11.9]],
  penjelasan: [[0, 0, -11.9], [276, 0, -11.9]],
  end: [[0, 0, 3.5], [189, 0, 7.5]],
};

// the two extra carts in the tokoh row (parked by the door)
const ROW_CARTS: CartP[] = [
  {p: [0, 0, 2.6], ry: Math.PI / 2},
  {p: [0.9, 0, 2.6], ry: Math.PI / 2},
];

// parked cars on the street for the exterior shots (background richness)
const STREET_CARS: CarP[] = [
  {p: [-14, 0, 9.45], ry: Math.PI, col: '#7a2f2a'},
  {p: [13, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
];

// linear walk helper: [x, z0] → [x, z1] over local frames [a, b]
type V3 = [number, number, number];
function walkP(x: number, z0: number, z1: number, a: number, b: number, lf: number): V3 {
  const u = cl((lf - a) / (b - a), 0, 1);
  return [x, 0, z0 + (z1 - z0) * u];
}

// 2D walk helper: (x0, z0) → (x1, z1) over local frames [a, b]
function walkP2(x0: number, z0: number, x1: number, z1: number, a: number, b: number, lf: number): V3 {
  const u = cl((lf - a) / (b - a), 0, 1);
  return [x0 + (x1 - x0) * u, 0, z0 + (z1 - z0) * u];
}

// kelereng demo (penjelasan): diam di (0.3, 1.2) sampai kata "miring",
// lalu menggelinding ke mulut lorong (0.3, -2.5) dan berhenti di sana.
// CU insert pada "menggelinding" membingkai posisi akhirnya.
// (x 0.3: jalurnya 0,3 m dari kaki goldman, 0,4 m dari kid, 1,0 m dari woman)
function marbleP(lf: number): [number, number, number] {
  if (lf < 38) return [0.3, 0.05, 1.2];
  const u = sm01(cl((lf - 38) / 162, 0, 1));
  return [0.3, 0.05, 1.2 + (-2.5 - 1.2) * u];
}

// ----------------------------------------------------------------- stage ---
export function stage(f: number): Stage {
  const s = shotAt(f);
  const shot = s.name;
  const lf = s.lf;
  const P: PersonP[] = [];
  const carts: CartP[] = [];
  const Mt: MeterP[] = [];
  let marble: [number, number, number] = [0, -10, 0];

  if (shot === 'hook') {
    // JALAN: keranjang di trotoar depan toko, goldman di sampingnya
    carts.push(cartPose(CART_PATHS.hook, lf));
    P.push({
      who: 'goldman',
      p: [-0.7, 0, 5.5],
      ...seq(lf, [
        [0, 'present', 'happy'],
        [W('hook', 'kembali'), 'point', 'happy'],
      ]),
      gaze: 'cam',
    });
  } else if (shot === 'tokoh') {
    carts.push(cartPose(CART_PATHS.tokoh, lf), ...ROW_CARTS);
    P.push({
      who: 'goldman',
      p: [0, 0, 3.3],
      // v3: 'present' (lengan terentang) dipakai hook — di sini ia MELAMBAI
      // menyambut di pintu, lalu MENUNJUK deret keranjang saat "berbaris"
      ...seq(lf, [
        [0, 'wave', 'happy'],
        [W('tokoh', 'berbaris'), 'point', 'happy'],
      ]),
      gaze: 'cam',
    });
  } else if (shot === 'korban1') {
    const cart = cartPose(CART_PATHS.korban1, lf);
    carts.push(cart);
    // woman pushes the cart toward the cashier (lf 0..45), steps aside
    // (lf 45..70) so the rolling cart does not pass through her, then stands
    // and watches it roll back, surprised
    const pushing = lf < 45;
    const wp: V3 = pushing
      ? walkP(0, -6.85, -5.65, 0, 45, lf)
      : lf < 70
        ? walkP2(0, -5.65, 0.8, -5.65, 45, 70, lf)
        : [0.8, 0, -5.65];
    P.push({
      who: 'woman',
      p: wp,
      ...(pushing
        ? seq(lf, [[0, 'walk', 'happy']])
        : seq(lf, [
            [0, 'lookSide', 'surprised'],
            [W('korban1', 'kembali'), 'shrug', 'confused'],
          ])),
      gaze: [0, 0.6, cart.p[2]],
      hold: pushing ? {p: [cart.p[0], 0, cart.p[2]], ry: cart.ry ?? 0, id: 0} : undefined,
    });
  } else if (shot === 'korban2') {
    const cart = cartPose(CART_PATHS.korban2, lf);
    carts.push(cart);
    // v3: kid TIDAK lagi mengejar sampai ke rak dengan punggung ke kamera
    // se-beat penuh. Ia mendorong (lf 0..20), menghindar (20..40), mengejar
    // PENDEK ke rak (50..95, berhenti di z -10, 1,9 m dari keranjang), lalu
    // BERHENTI dan menghadap kamera (lf 95..185: diam -> view 'front',
    // wajah terlihat) — lookSide terkejut, lalu shrug bingung saat "kabur"
    // (lf 110). Back-shot hanya transisi kejar, bukan satu beat penuh.
    const pushing1 = lf < 20;
    const chasing = lf >= 50 && lf < 95;
    const kp: V3 = pushing1
      ? walkP(0, -7.9, -7.1, 0, 20, lf)
      : lf < 40
        ? walkP2(0, -7.1, 0.8, -7.1, 20, 40, lf)
        : lf < 50
          ? [0.8, 0, -7.1]
          : chasing
            ? walkP2(0.8, -7.1, 0.8, -10.0, 50, 95, lf)
            : [0.8, 0, -10.0];
    P.push({
      who: 'kid',
      p: kp,
      ...(pushing1 || chasing
        ? seq(lf, [[0, 'walk', 'determined']])
        : seq(lf, [
            [0, 'lookSide', 'surprised'],
            [W('korban2', 'kabur'), 'shrug', 'confused'],
          ])),
      gaze: [0, 0.6, cart.p[2]],
      hold: pushing1 ? {p: [cart.p[0], 0, cart.p[2]], ry: cart.ry ?? 0, id: 0} : undefined,
    });
  } else if (shot === 'bukti') {
    carts.push(cartPose(CART_PATHS.bukti, lf));
    P.push({
      who: 'goldman',
      p: [0.85, 0, -11.9],
      ...seq(lf, [
        [0, 'think', 'suspicious'],
        [W('bukti', 'Tidak'), 'lookSide', 'confused'],
      ]),
      gaze: [0, 0.6, -11.9],
    });
  } else if (shot === 'selidik') {
    carts.push(cartPose(CART_PATHS.selidik, lf));
    P.push({
      who: 'goldman',
      p: [-0.85, 0, -9.5],
      ...seq(lf, [
        [0, 'lookSide', 'suspicious'],
        [W('selidik', 'menunggu'), 'think', 'determined'],
      ]),
      gaze: [0, 0.8, -11.9],
    });
  } else if (shot === 'temu') {
    const cart = cartPose(CART_PATHS.temu, lf);
    carts.push(cart);
    // goldman watches from the shelf edge; his gaze tracks the moving cart
    P.push({
      who: 'goldman',
      p: [-0.85, 0, -7.5],
      ...seq(lf, [
        [0, 'lookSide', 'suspicious'],
        [W('temu', 'bergerak'), 'lookSide', 'surprised'],
      ]),
      gaze: [0, 0.6, cart.p[2]],
    });
  } else if (shot === 'penjelasan') {
    carts.push(cartPose(CART_PATHS.penjelasan, lf));
    marble = marbleP(lf);
    // kelompok dirapatkan (lebar 1,4 m) agar kamera MCU az 35 tetap di
    // dalam toko (kamera ≈ (2.0, 1.7, 2.6)); woman/kid menatap goldman
    const gg: V3 = [0, 1.2, 0.2];
    P.push(
      {
        who: 'goldman',
        p: [0, 0, 0.2],
        // v3: 'present' pertama diganti 'talk' (ia sedang MENJELASKAN);
        // 'present' hanya tersisa di payoff "Keranjangnya" (lengan terbuka)
        ...seq(lf, [
          [0, 'talk', 'happy'],
          [W('penjelasan', 'roda'), 'point', 'happy'],
          [W('penjelasan', 'Keranjangnya'), 'present', 'proud'],
        ]),
        gaze: [0.5, 0.3, -1.0],
      },
      {
        who: 'woman',
        p: [-0.7, 0, -0.6],
        ...seq(lf, [
          [0, 'idle', 'neutral'],
          [W('penjelasan', 'menggelinding'), 'eureka', 'surprised'],
        ]),
        gaze: gg,
      },
      {
        who: 'kid',
        p: [0.7, 0, -0.6],
        ...seq(lf, [
          [0, 'idle', 'neutral'],
          [W('penjelasan', 'menggelinding'), 'bounce', 'happy'],
        ]),
        gaze: gg,
      },
    );
  } else if (shot === 'end') {
    // JALAN: keranjang kabur keluar pintu ke trotoar, ketiganya mengikuti
    const cart = cartPose(CART_PATHS.end, lf);
    carts.push(cart);
    // mulai dekat pintu (z 3.2) dan digeser ke kanan: garis pandang pipi
    // woman lewat celah pintu (x -1.2..1.2), bukan menabrak kusen kiri
    const turnAt = W('end', 'mengikutinya');
    const gStop: V3 = walkP(0.75, 3.2, 6.5, 0, 189, Math.min(lf, turnAt));
    P.push(
      {
        who: 'goldman',
        p: lf < turnAt ? walkP(0.75, 3.2, 6.5, 0, 189, lf) : gStop,
        // v3: setelah berhenti ia tidak lagi 'wink' — ia BERDIRI BANGGA
        // (tangan di pinggang, dada membusung) menonton keranjangnya kabur;
        // 'present' (lengan terentang) hanya di hook, 'wave'/'point' di tokoh
        ...(lf < turnAt
          ? seq(lf, [[0, 'walk', 'happy']])
          : seq(lf, [[0, 'proud', 'happy']])),
        gaze: lf < turnAt ? [0, 0.6, cart.p[2]] : 'cam',
      },
      {
        who: 'woman',
        p: walkP(-0.45, 3.2, 6.5, 0, 189, lf),
        ...seq(lf, [[0, 'walk', 'happy']]),
        gaze: [0, 0.6, cart.p[2]],
      },
      {
        who: 'kid',
        p: walkP(0.1, 2.8, 6.2, 0, 189, lf),
        ...seq(lf, [[0, 'walk', 'happy']]),
        gaze: [0, 0.6, cart.p[2]],
      },
    );
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts,
    extra: [],
    cars: STREET_CARS,
    meters: Mt,
    things: {},
    clock: 8.0,
    nStoryCars: 2,
    marble,
  };
}
