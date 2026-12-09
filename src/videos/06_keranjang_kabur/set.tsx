// Set & hero props for "Keranjang yang Kabur" — REMAKE v2 (9 Des 2026)
// NEW props v2: MarbleProp (kelereng kaca — demo lantai miring di penjelasan).
// Reused: BreadRackProp (rak roti kayu di ujung lorong, dari v1), kit <Cart>,
// toko kelontong + Town (jalan depan toko) + StreetClock (08:00).
// Lokasi v2: jalan depan toko (hook + end) + depan toko (tokoh + penjelasan)
// + lorong dalam (korban1/2, bukti, selidik, temu).
// NEW props v3 (9 Des 2026, perbaikan 7 cacat): SidewalkProps (peti + karung
// di trotoar — isi sepertiga bawah frame hook/end), AisleProps (peti di
// tepi lorong + kaleng tumpah di dekat rak — isi bawah frame bukti/temu dan
// menceritakan "menabrak tumpukan kaleng"), plakat rak roti berteks ROTI 5¢.
// v3.2 (9 Des 2026, setelah baca still v3): karung lorong (±0.78, -11.2)
// menutupi 2/3 frame bukti CU/ECU (0,3 m dari kamera) — dipindah ke
// (±1.1, -11.0) di tepi lorong (keluar frame close-up, tetap terlihat di
// WS/MS); peti trotoar dipindah dari ambang pintu (z 7.2, tersembunyi
// dinding depan) ke trotoar (z 8.5, x ±1.5) agar terlihat di shot end.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {drawPlaque} from '../../engine/look/draw';
import {useMats, Set, Cart, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// Plakat rak roti (v3): dulu polos krem tanpa teks (terbaca "papan putih
// kosong" di tengah rak). Sekarang berteks ROTI 5¢ — dibuat sekali saja
// (lazy, agar gates/tsx tanpa DOM tidak ikut membuat canvas).
let plaqueTex: THREE.Texture | null = null;
const getPlaqueTex = () => {
  if (!plaqueTex) plaqueTex = drawPlaque([['ROTI', 1, '#7a2a22'], ['5¢', 0.8, '#b2391f']], {w: 256, h: 96, bg: '#fbf3e0', border: '#7a2a22'});
  return plaqueTex;
};

// Papan gantung lorong (v3.1, cacat 8+9): penanda zona yang langsung
// terbaca "supermarket" — digantung di balok langit-langit (y 3.5).
let signTexA: THREE.Texture | null = null;
let signTexB: THREE.Texture | null = null;
const getSignTexA = () => {
  if (!signTexA) signTexA = drawPlaque([['CANNED GOODS', 1, '#f6e7b4']], {w: 512, h: 192, bg: '#27493f', border: '#e9b64a'});
  return signTexA;
};
const getSignTexB = () => {
  if (!signTexB) signTexB = drawPlaque([['FRESH BREAD', 1, '#f6e7b4']], {w: 512, h: 192, bg: '#b2391f', border: '#f6e7b4'});
  return signTexB;
};

// Wooden bread rack at the end of the central aisle — the cart's home.
// Footprint x ±0.7, z -12.95..-12.25, height 1.3 (see solids.ts).
const BreadRackProp: React.FC = () => (
  <group position={[0, 0, -12.6]} name="rak_roti_0600">
    {/* side posts */}
    {[-0.67, 0.67].map((x) => (
      <mesh key={x} position={[x, 0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.06, 1.1, 0.7]} />
        <meshStandardMaterial color="#5f3f24" roughness={0.7} />
      </mesh>
    ))}
    {/* three shelves */}
    {[0.25, 0.6, 0.95].map((y) => (
      <mesh key={y} position={[0, y, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 0.05, 0.7]} />
        <meshStandardMaterial color="#7a5230" roughness={0.7} />
      </mesh>
    ))}
    {/* loaves on each shelf (v3.1): ROTI BULAT sungguhan (elipsoid emas),
        bukan lagi kotak polos — kotak roti ikut membuat rak terbaca rak buku */}
    {[0.25, 0.6, 0.95].map((y, si) =>
      [-0.42, 0, 0.42].map((x, i) => (
        <mesh key={`${si}-${i}`} position={[x, y + 0.075, (i % 2 === 0 ? -0.08 : 0.1)]} rotation={[0, (i - 1) * 0.12, 0]} scale={[0.16, 0.075, 0.11]} castShadow receiveShadow>
          <sphereGeometry args={[1, 14, 10]} />
          <meshStandardMaterial color={['#d9a04a', '#c98f3e', '#e8b868'][(si + i) % 3]} roughness={0.6} />
        </mesh>
      )),
    )}
    {/* plakat rak roti (v3): berteks "ROTI 5¢", bukan lagi papan putih kosong */}
    <mesh position={[0, 1.12, 0.3]} castShadow>
      <boxGeometry args={[0.5, 0.18, 0.03]} />
      <meshStandardMaterial map={getPlaqueTex()} roughness={0.6} />
    </mesh>
  </group>
);

// Foreground trotoar (v3, cacat 1): sepertiga bawah frame hook/end dulu
// hanya trotoar kosong. Dua tumpuk peti kayu + karung goni di trotoar
// (v3.2: z 8.5, x ±1.5 — di trotoar depan pintu, BUKAN di ambang z 7.2
// yang tersembunyi dinding depan; di luar jalur jalan tokoh x -0.45..0.75)
// mengisi sudut bawah frame tanpa menutupi goldman/keranjang.
const SidewalkProps: React.FC<{m: Mats}> = ({m}) => (
  <group name="sidewalk_props_0600">
    {/* tumpuk peti kiri (2 peti) — x -1.9 agar tidak menutupi wajah kid di end-MS (kamera az -18) */}
    <mesh position={[-1.9, 0.175, 8.5]} material={m.crate} castShadow receiveShadow>
      <boxGeometry args={[0.45, 0.35, 0.45]} />
    </mesh>
    <mesh position={[-1.88, 0.525, 8.48]} rotation={[0, 0.25, 0]} material={m.crate} castShadow receiveShadow>
      <boxGeometry args={[0.4, 0.35, 0.4]} />
    </mesh>
    {/* peti kanan */}
    <mesh position={[1.5, 0.175, 8.5]} rotation={[0, -0.2, 0]} material={m.crate} castShadow receiveShadow>
      <boxGeometry args={[0.45, 0.35, 0.45]} />
    </mesh>
    {/* karung goni di depan tumpuk peti kiri (pola kit: bola + m.burlap) */}
    <mesh position={[-1.9, 0.17, 8.15]} scale={[0.32, 0.22, 0.32]} material={m.burlap} castShadow receiveShadow>
      <sphereGeometry args={[1, 12, 10]} />
    </mesh>
  </group>
);

// Foreground lorong (v3, cacat 1 + cerita "menabrak tumpukan kaleng"):
// Lorong hanya 2,2 m lebar dan tokoh berjalan di x ±0.8-0.85 — prop lantai
// TIDAK BOLEH di z -9.6 (jalur kid + goldman selidik; PS checker
// mengembangkan solid sejauh R*0.8 ≈ 0.19 m). Jadi prop diletakkan di
// ujung lorong, mengapit rak: peti menempel rak (x ±0.97, z -12.35) dan
// karung goni (v3.2: x ±1.1, z -11.0 — di tepi lorong, keluar frame
// close-up bukti/temu; posisi lama x ±0.78/z -11.2 menutupi 2/3 frame
// bukti CU/ECU), plus 4 kaleng tumpah (terbaring) di dekat rak.
// (v3-rev2: peti awal x ±0.92/z -9.6 dan revisi x ±1.03/z -9.6 keduanya
//  gagal PS — dipindah ke ujung lorong.)
const AisleProps: React.FC<{m: Mats}> = ({m}) => (
  <group name="aisle_props_0600">
    <mesh position={[-0.97, 0.225, -12.45]} rotation={[0, 0.1, 0]} material={m.crate} castShadow receiveShadow>
      <boxGeometry args={[0.3, 0.45, 0.4]} />
    </mesh>
    <mesh position={[0.97, 0.225, -12.45]} rotation={[0, -0.12, 0]} material={m.crate} castShadow receiveShadow>
      <boxGeometry args={[0.3, 0.45, 0.4]} />
    </mesh>
    <mesh position={[-1.1, 0.14, -11.0]} scale={[0.3, 0.2, 0.3]} material={m.burlap} castShadow receiveShadow>
      <sphereGeometry args={[1, 12, 10]} />
    </mesh>
    <mesh position={[1.1, 0.14, -11.0]} scale={[0.3, 0.2, 0.3]} material={m.burlap} castShadow receiveShadow>
      <sphereGeometry args={[1, 12, 10]} />
    </mesh>
    {/* kaleng tumpah: silinder terbaring (sumbu horizontal), label kit */}
    {([
      [[-0.55, 0.045, -11.2], [0, 0, Math.PI / 2], 0],
      [[0.55, 0.045, -11.0], [0, 0.4, Math.PI / 2], 1],
      [[-0.42, 0.045, -11.5], [Math.PI / 2, 0, 0.3], 2],
      [[0.48, 0.045, -11.45], [0, -0.3, Math.PI / 2], 3],
    ] as const).map(([p, r, li], i) => (
      <mesh key={i} position={p as unknown as [number, number, number]} rotation={r as unknown as [number, number, number]} material={m.canLab[li]} castShadow>
        <cylinderGeometry args={[0.045, 0.045, 0.13, 12]} />
      </mesh>
    ))}
  </group>
);

// Glass marble (kelereng) — rolls from the front area into the aisle mouth
// during 'penjelasan' to prove the floor tilts toward the bread rack.
// Position comes from stage (st.marble); only rendered in 'penjelasan'.
const MarbleProp: React.FC<{p: [number, number, number]}> = ({p}) => (
  <group position={p} name="marble_0600">
    <mesh castShadow>
      <sphereGeometry args={[0.05, 16, 12]} />
      <meshStandardMaterial color="#4fa8c9" roughness={0.15} metalness={0.1} />
    </mesh>
    <mesh position={[0.015, 0.02, 0.015]}>
      <sphereGeometry args={[0.012, 8, 6]} />
      <meshBasicMaterial color="#dff4ff" />
    </mesh>
  </group>
);

// Papan gantung penanda zona (v3.1, cacat 8+9): digantung di balok
// langit-langit (y 3.5) — "CANNED GOODS" di mulut lorong (Z3) dan
// "FRESH BREAD" di atas rak roti (Z4). Sisi depan (+z) terbaca benar dari
// kamera lorong (semua kamera lorong melihat dari +z ke -z); sisi belakang
// tidak terlihat kamera mana pun.
const AisleSign: React.FC<{p: [number, number, number]; tex: THREE.Texture}> = ({p, tex}) => (
  <group position={p} name="aisle_sign_0600">
    <mesh castShadow>
      <boxGeometry args={[0.95, 0.34, 0.03]} />
      <meshStandardMaterial map={tex} roughness={0.6} />
    </mesh>
    {[-0.35, 0.35].map((x) => (
      <mesh key={x} position={[x, 0.585, 0]}>
        <boxGeometry args={[0.02, 0.83, 0.02]} />
        <meshStandardMaterial color="#2e2a33" roughness={0.5} metalness={0.6} />
      </mesh>
    ))}
  </group>
);

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const sh = shotAt(f);
  return (
    <>
      <Set m={d} f={f} />
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {st.cars.map((c, i) => <Car key={i} c={c} />)}
      {st.carts.map((c, i) => <Cart key={i} m={d} c={c} f={f} />)}
      <BreadRackProp />
      <SidewalkProps m={d} />
      <AisleProps m={d} />
      <AisleSign p={[0, 2.5, -4]} tex={getSignTexA()} />
      <AisleSign p={[0, 2.5, -13]} tex={getSignTexB()} />
      {sh.name === 'penjelasan' && <MarbleProp p={st.marble} />}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
