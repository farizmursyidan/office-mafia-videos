import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, mix, useT} from './kit';
import {Shell} from './shell';
import {FLOOR, Hand, Loop, Person, SK, Txt, handAt, useT2} from './stick';

/* 1. Hook. Frame 0: the boss (navy, middle) is already handing a gold BIG LAUNCH card to your coworker (green, right),
   who grins and takes it. "You're on maintenance": a grey MAINTENANCE card drops into your hands (red, left) and
   your face falls. "Again": an older grey card slides out behind yours and a red ring circles the pair. */
export const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

/** A project card held in front of the chest: coloured header, name in big type. */
export const Card: React.FC<{x: number; y: number; body: string; head?: string; w?: number; h?: number; size?: number; color?: string; hdr?: string; opacity?: number}> = ({
  x,
  y,
  body,
  head = '2027 PROJECT',
  w = 240,
  h = 160,
  size = 36,
  color = SK.ink,
  hdr = SK.amber,
  opacity = 1,
}) => (
  <g opacity={opacity}>
    <rect x={x + 8} y={y + 10} width={w} height={h} rx={10} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
    <rect x={x} y={y} width={w} height={h} rx={10} fill={SK.white} stroke={SK.ink} strokeWidth={7} />
    <path d={`M${x + 4},${y + 4} H${x + w - 4} V${y + 52} H${x + 4} Z`} fill={hdr} />
    <path d={`M${x + 4},${y + 54} H${x + w - 4}`} stroke={SK.ink} strokeWidth={5} />
    <Txt x={x + w / 2} y={y + 40} size={26} anchor="middle">
      {head}
    </Txt>
    <Txt x={x + w / 2} y={y + 54 + (h - 54) / 2 + size * 0.36} size={size} anchor="middle" color={color}>
      {body}
    </Txt>
  </g>
);

const YX = 120;
const GX = 930;
const BX = 540;
const HOLD = {x: 120, y: 210};
const W = 240;

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const give = interpolate(t, [0, 1.1], [0, 1], {...CL, easing: INOUT});
  const handed = t2 >= 1.1;
  const drop = interpolate(t, [2.9, 3.3], [0, 1], {...CL, easing: POP});
  const old = interpolate(t, [4.45, 4.8], [0, 1], {...CL, easing: INOUT});
  const ring = interpolate(t, [4.7, 5.2], [0, 1], {...CL, easing: INOUT});
  const bounce = Math.sin(t2 * 5) * 6;
  const youMood = t2 < 2.9 ? 'flat' : t2 < 4.45 ? 'worried' : 'sad';
  const bossFace: 1 | -1 = t2 < 2.7 ? 1 : -1;
  const bossFront = handed ? undefined : {x: 170, y: 150};
  const bh = handAt(BX, FLOOR - 10, 0.62, 1, {x: 170, y: 150});
  const gh = handAt(GX, FLOOR - 10, 0.62, -1, {x: HOLD.x, y: HOLD.y + bounce});
  const yh = handAt(YX, FLOOR - 10, 0.62, 1, HOLD);
  // launch card: left edge slides from the boss's hand to the coworker's hand
  const lx = mix(bh.x - 30, gh.x - W + 6, give);
  const ly = mix(bh.y - 70, gh.y - 70, give);
  // maintenance card drops into your hands
  const my = mix(430, yh.y - 70, drop);
  return (
    <>
      <Shell
        hook={{lines: ['They got the launch.', 'YOU got maintenance.'], hl: 'YOU', until: 5.0}}
        shots={[
          {t: 0, x: 600, y: 820, z: 1.03},
          {t: 2.9, x: 480, y: 820, z: 1.06},
          {t: 4.5, x: 470, y: 820, z: 1.07},
          {t: 5.7, x: 540, y: 820, z: 1.05},
        ]}
        caps={[
          {text: "Your coworker's leading the big launch next year.", start: 0.0, end: 2.7, key: 'big launch', se: 2.37},
          {text: "You're on maintenance.", start: 2.75, end: 4.3, key: 'maintenance.', se: 3.97},
          {text: 'Again.', start: 4.35, end: 5.7, key: 'Again.', se: 5.0},
        ]}
      >
        <Person x={BX} shirt={SK.navy} facing={bossFace} front={bossFront} mood="smile" look={bossFace === 1 ? 0.3 : -0.3} seed={2} />
        <Person x={YX} shirt={SK.red} facing={1} front={drop > 0 ? HOLD : undefined} mood={youMood} brow={t2 > 2.9 ? 0.6 : 0} look={t2 < 2.9 ? 0.5 : 0.1} seed={1} />
        <Person x={GX} shirt={SK.green} facing={-1} front={{x: HOLD.x, y: HOLD.y + bounce}} mood={handed ? 'smug' : 'smile'} look={0.2} seed={3} />
        <Card x={lx} y={ly} w={W} body="BIG LAUNCH" />
        {handed ? null : <Hand p={bh} />}
        <Hand p={gh} />
        {drop > 0 ? (
          <>
            {old > 0 ? <Card x={yh.x - 6 - 22 * old} y={my - 24 * old} w={W} body="MAINTENANCE" head="2026 PROJECT" size={25} hdr={SK.shade} opacity={0.9} /> : null}
            <Card x={yh.x - 6} y={my} w={W} body="MAINTENANCE" size={25} hdr={SK.shade} />
            <Hand p={yh} />
          </>
        ) : null}
        <Loop cx={yh.x + 106} cy={yh.y + 4} rx={172} ry={128} p={ring} />
      </Shell>
      <Sfx at={0.05} name="whoosh" volume={0.1} />
      <Sfx at={1.1} name="blip" volume={0.14} />
      <Sfx at={2.9} name="hit" volume={0.2} />
      <Sfx at={4.45} name="pop" volume={0.14} />
      <Sfx at={4.7} name="snip" volume={0.16} />
    </>
  );
};
