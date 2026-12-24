// The machine: a driving base of my own with real wheels and springs, a lift, and a KUKA LBR iiwa 14 on top (see CREDITS.txt).
import { LINKS } from './arm.js';

// Metres. The base frame lies on the floor under the middle of the machine, x forward.
export const BODY = { half: [0.56, 0.36], low: 0.1, high: 0.36, wheel: 0.13, track: 0.3, foot: 0.17, deck: 0.58, rise: 1.98, rack: -0.47, lean: 0.13, studs: [0.43, 0.42] };
export const TOOL = 0.15; // flange to working point, the same for every tool
export const SLOTS = { grip: -0.3, cup: -0.15, drive: 0, tape: 0.15, sand: 0.3 };
export const DOCK = 0.47; // how far in front of the arm the tools hang

// Mass, centre and inertia of the arm's links, from the MuJoCo Menagerie description.
const WEIGHT = [
  [5.76, '0 -0.03 0.12', '0.0333 0.033 0.0123'], [6.35, '0.0003 0.059 0.042', '0.0305 0.011 0.0304'], [3.5, '0 0.03 0.13', '0.025 0.0238 0.0076'], [3.5, '0 0.067 0.034', '0.017 0.006 0.0164'],
  [3.5, '0.0001 0.021 0.076', '0.01 0.0087 0.00449'], [1.8, '0 0.0006 0.0004', '0.0049 0.0036 0.0047'], [1.2, '0 0 0.02', '0.001 0.001 0.001'],
];
// The driven wheels carry most of the weight, or they would slip; the casters keep it level.
const spring = (stiffness, damping) => `stiffness="${stiffness}" damping="${damping}" range="-0.05 0.05" springref="-0.0125"`;

export function robotXml() {
  const [hx, hy] = BODY.half, mid = (BODY.low + BODY.high) / 2;
  const wheel = (name, y) => `<body name="${name}" pos="0 ${y} ${BODY.wheel}"><joint name="${name}_spring" type="slide" axis="0 0 1" ${spring(80000, 3600)}/><inertial pos="0 0 0" mass="2" diaginertia="0.01 0.01 0.01"/>
    <body name="${name}_roll"><joint name="${name}" type="hinge" axis="0 1 0" armature="0.05"/><geom type="ellipsoid" size="${BODY.wheel} 0.035 ${BODY.wheel}" mass="6" contype="0" conaffinity="1" friction="1.3 0.01 0.001" condim="4" priority="2"/></body></body>`;
  const caster = (name, x, y) => `<body name="${name}" pos="${x} ${y} 0.05"><joint type="slide" axis="0 0 1" ${spring(13000, 1000)}/><geom type="sphere" size="0.05" mass="1.5" contype="0" conaffinity="1" condim="1" priority="2"/></body>`;
  const arm = LINKS.reduceRight((inner, l, i) => {
    const [mass, pos, inertia] = WEIGHT[i];
    return `<body name="link${i + 1}" gravcomp="1" pos="${l.p.join(' ')}" quat="${l.q.join(' ')}"><inertial mass="${mass}" pos="${pos}" diaginertia="${inertia}"/><joint name="joint${i + 1}" axis="0 0 1" armature="0.3" damping="2"/>${inner}</body>`;
  }, `<body name="tool" pos="0 0 0.045"><geom name="tool" type="box" size="0.09 0.09 0.05" pos="0 0 0.09" mass="2" contype="8" conaffinity="0"/>
      <body name="load"><geom name="load" type="box" size="0.6 0.6 0.01" pos="0 0 ${TOOL + 0.012}" mass="0.05" contype="8" conaffinity="0"/></body></body>`);
  return `<body name="base"><freejoint/>
    <geom type="box" size="${hx} ${hy} ${(BODY.high - BODY.low) / 2}" pos="0 0 ${mid}" mass="210" contype="2" conaffinity="7" friction="0.35"/>
    <geom type="box" size="0.05 0.6 0.6" pos="${BODY.rack - 0.06} 0 0.92" mass="38" contype="0" conaffinity="0"/>
    <geom type="box" size="1.1 0.05 0.04" pos="0 ${BODY.studs[0]} ${BODY.studs[1]}" mass="14" contype="0" conaffinity="0"/>
    ${wheel('left', BODY.track)}${wheel('right', -BODY.track)}
    ${[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b], i) => caster(`caster${i}`, a * 0.45, b * 0.26)).join('')}
    <body name="deck" pos="${BODY.foot} 0 ${BODY.deck}"><joint name="lift" type="slide" axis="0 0 1" range="-0.02 ${BODY.rise}" armature="4"/>
      <geom type="box" size="0.36 0.27 0.03" pos="0 0 -0.03" mass="24" contype="0" conaffinity="0"/>${arm}</body></body>`;
}

export const actuators = `<velocity name="left" joint="left" kv="140" forcerange="-170 170"/><velocity name="right" joint="right" kv="140" forcerange="-170 170"/>
  <position name="lift" joint="lift" kp="45000" kv="4200" forcerange="-6000 6000"/>
  ${[9000, 9000, 6000, 6000, 3000, 3000, 1500].map((kp, i) => `<position name="arm${i + 1}" joint="joint${i + 1}" kp="${kp}" kv="${kp * 0.06}"/>`).join('')}`;
export const LAG = 0.06; // kv / kp of the arm: how far ahead to aim so that it arrives on time
