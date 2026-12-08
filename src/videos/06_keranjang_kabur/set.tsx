// Set & hero props for "Keranjang yang Kabur" — REMAKE v2 (9 Des 2026)
// NEW props v2: MarbleProp (kelereng kaca — demo lantai miring di penjelasan).
// Reused: BreadRackProp (rak roti kayu di ujung lorong, dari v1), kit <Cart>,
// toko kelontong + Town (jalan depan toko) + StreetClock (08:00).
// Lokasi v2: jalan depan toko (hook + end) + depan toko (tokoh + penjelasan)
// + lorong dalam (korban1/2, bukti, selidik, temu).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, Cart, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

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
    {/* loaves on each shelf */}
    {[0.25, 0.6, 0.95].map((y, si) =>
      [-0.42, 0, 0.42].map((x, i) => (
        <mesh key={`${si}-${i}`} position={[x, y + 0.095, (i % 2 === 0 ? -0.08 : 0.1)]} rotation={[0, (i - 1) * 0.12, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.3, 0.13, 0.2]} />
          <meshStandardMaterial color={i === 1 ? '#c98f3e' : '#d9a04a'} roughness={0.6} />
        </mesh>
      )),
    )}
    {/* small cream plaque on the top shelf front */}
    <mesh position={[0, 1.12, 0.3]} castShadow>
      <boxGeometry args={[0.5, 0.18, 0.03]} />
      <meshStandardMaterial color="#fbf3e0" roughness={0.6} />
    </mesh>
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
      {sh.name === 'penjelasan' && <MarbleProp p={st.marble} />}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
