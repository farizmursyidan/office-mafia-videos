import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {ChatPanel, Member, Phone, POP} from './chat';
import {FLOOR, Hand, Loop, Person, SK, Txt, handAt, useT2} from './stick';

/* 1. Hook. Frame 0: a big 2027 PLANNING chat screen on an easel with its members (BOSS, TEAMMATE, FINANCE);
   your green teammate on the right taps away on their phone; you (red) lean in from the left.
   On "your teammate's in it" the TEAMMATE row lights amber. On "you found out by accident" an empty dashed
   YOU row appears, a red loop circles it and you go from shock to worried. */
const K = 0.62;
export const PX = 305;
export const PY = 480;
export const PW = 470;
export const PH = 470;
export const ROW = (i: number) => PY + 135 + i * 80;

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const tap = Math.abs(Math.sin(t2 * 9)) * 16;
  const gF = {x: 110, y: 150};
  const gB = {x: 128, y: 96 + tap};
  const gh = handAt(910, FLOOR - 10, K, -1, gF);
  const ghB = handAt(910, FLOOR - 10, K, -1, gB);
  const ping = interpolate(t, [0.05, 0.35], [0, 1], {...CL, easing: POP});
  const mate = interpolate(t, [2.6, 3.1], [0, 1], {...CL, easing: INOUT});
  const you = interpolate(t, [3.88, 4.2], [0, 1], {...CL, easing: POP});
  const ring = interpolate(t, [4.2, 4.8], [0, 1], {...CL, easing: INOUT});
  const lean = interpolate(t2, [0, 1.6], [0, 8], {...CL, easing: OUT});
  const youMood = t2 < 3.9 ? 'flat' : t2 < 4.5 ? 'shock' : 'worried';
  return (
    <>
      <Shell
        hook={{lines: ['New planning chat.', 'Everyone but YOU'], hl: 'YOU', until: 5.2}}
        shots={[
          {t: 0, x: 540, y: 830, z: 1.04},
          {t: 2.5, x: 580, y: 820, z: 1.06},
          {t: 3.9, x: 500, y: 830, z: 1.05},
          {t: 5.8, x: 500, y: 830, z: 1.06},
        ]}
        caps={[
          {text: 'Your team has a new planning chat.', start: 0.05, end: 2.5, key: 'planning chat.', se: 1.93},
          {text: "Your teammate's in it.", start: 2.55, end: 3.82, key: "teammate's", se: 3.64},
          {text: 'You found out by accident.', start: 3.86, end: 5.75, key: 'accident.', se: 4.96},
        ]}
      >
        <ChatPanel x={PX} y={PY} w={PW} h={PH} title="2027 PLANNING">
          {/* new message dot in the header */}
          <circle cx={PX + PW - 38} cy={PY + 40} r={14 * ping} fill={SK.red} stroke={SK.ink} strokeWidth={4} />
          <Member x={PX + 14} y={ROW(0)} w={PW - 28} color={SK.navy} name="BOSS" />
          <Member x={PX + 14} y={ROW(1)} w={PW - 28} color={SK.green} name="TEAMMATE" hl={mate} />
          <Member x={PX + 14} y={ROW(2)} w={PW - 28} color={SK.purple} name="FINANCE" />
          <Member x={PX + 14} y={ROW(3)} w={PW - 28} color={SK.red} name="YOU?" dashed p={you} />
          <Loop cx={PX + PW / 2} cy={ROW(3)} rx={230} ry={50} p={ring} color={SK.red} w={8} />
        </ChatPanel>
        {/* green teammate on the phone */}
        <Person x={910} shirt={SK.green} facing={-1} front={gF} back={gB} mood={t2 < 2.6 ? 'flat' : 'smile'} look={0.3} seed={3} />
        <Phone x={gh.x} y={gh.y - 34} rot={-8} glow={1} />
        <Hand p={gh} />
        <Hand p={ghB} />
        {/* you */}
        <Person x={170} shirt={SK.red} facing={1} lean={lean} mood={youMood} look={0.6} brow={t2 > 3.9 ? 0.6 : 0} seed={1} />
        {you > 0.5 ? (
          <Txt x={175} y={505} size={54} anchor="middle" color={SK.red} opacity={Math.min(1, (you - 0.5) * 2)}>
            ?!
          </Txt>
        ) : null}
      </Shell>
      <Sfx at={0.05} name="blip" volume={0.16} />
      <Sfx at={2.6} name="ping" volume={0.18} />
      <Sfx at={3.88} name="pop" volume={0.18} />
      <Sfx at={4.2} name="hit" volume={0.2} />
    </>
  );
};
