import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {ChatPanel, Chip, Member, Phone, POP} from './chat';
import {PH, PW, PX, PY, ROW} from './Hook';
import {FLOOR, Hand, Person, SK, handAt, useT2} from './stick';

/* 2. The rule. The boss (left) makes the chat on their phone, adding names from memory: BOSS, TEAMMATE, FINANCE
   pop in one by one, and the fourth row stays an empty dashed slot while you (right) go sad.
   On "that's where this year's work gets handed out" amber task chips LAUNCH and BUDGET drop onto the
   teammate's and finance's rows. */
const K = 0.62;

export const Rule: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const tap = Math.abs(Math.sin(t2 * 8)) * 14;
  const bF = {x: 120, y: 150};
  const bB = {x: 140, y: 100 + (t2 > 2.0 && t2 < 4.0 ? tap : 0)};
  const bh = handAt(180, FLOOR - 10, K, 1, bF);
  const bhB = handAt(180, FLOOR - 10, K, 1, bB);
  const r0 = interpolate(t, [2.2, 2.5], [0, 1], {...CL, easing: POP});
  const r1 = interpolate(t, [2.8, 3.1], [0, 1], {...CL, easing: POP});
  const r2 = interpolate(t, [3.4, 3.7], [0, 1], {...CL, easing: POP});
  const empty = interpolate(t, [4.05, 4.4], [0, 1], {...CL, easing: OUT});
  const c1 = interpolate(t, [5.5, 6.0], [0, 1], {...CL, easing: INOUT});
  const c2 = interpolate(t, [6.2, 6.7], [0, 1], {...CL, easing: INOUT});
  const chipX = PX + PW - 134;
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: 'The chat hands out work'}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.0},
          {t: 2.2, x: 520, y: 820, z: 1.03},
          {t: 5.2, x: 560, y: 820, z: 1.04},
          {t: 7.9, x: 560, y: 820, z: 1.05},
        ]}
        caps={[
          {text: 'Usually nobody meant it.', start: 0.4, end: 1.98, key: 'nobody', se: 1.58},
          {text: "Someone added names from memory, and yours didn't come up.", start: 2.0, end: 4.83, key: "didn't come up.", se: 4.59},
          {text: "But that's where this year's work gets handed out.", start: 4.85, end: 7.9, key: 'handed out.', se: 7.42},
        ]}
      >
        <ChatPanel x={PX} y={PY} w={PW} h={PH} title="2027 PLANNING">
          <Member x={PX + 14} y={ROW(0)} w={PW - 28} color={SK.navy} name="BOSS" p={r0} />
          <Member x={PX + 14} y={ROW(1)} w={PW - 28} color={SK.green} name="TEAMMATE" p={r1} />
          <Member x={PX + 14} y={ROW(2)} w={PW - 28} color={SK.purple} name="FINANCE" p={r2} />
          <Member x={PX + 14} y={ROW(3)} w={PW - 28} color={SK.red} name="" dashed p={empty} />
          <Chip x={chipX} y={interpolate(c1, [0, 1], [PY + 40, ROW(1)])} text="LAUNCH" p={c1} />
          <Chip x={chipX} y={interpolate(c2, [0, 1], [PY + 40, ROW(2)])} text="BUDGET" p={c2} />
        </ChatPanel>
        {/* the boss making the chat */}
        <Person x={180} shirt={SK.navy} facing={1} front={bF} back={bB} mood={t2 < 1.6 ? 'smile' : 'flat'} look={0.3} seed={2} />
        <Phone x={bh.x} y={bh.y - 34} rot={8} glow={1} />
        <Hand p={bh} />
        <Hand p={bhB} />
        {/* you */}
        <Person x={910} shirt={SK.red} facing={-1} mood={t2 < 4.05 ? 'flat' : t2 < 5.5 ? 'worried' : 'sad'} look={0.4} brow={t2 > 4.05 ? 0.5 : 0} seed={1} />
      </Shell>
      <Sfx at={2.2} name="blip" volume={0.16} />
      <Sfx at={2.8} name="blip" volume={0.16} />
      <Sfx at={3.4} name="blip" volume={0.16} />
      <Sfx at={4.05} name="snip" volume={0.14} />
      <Sfx at={5.9} name="pop" volume={0.18} />
      <Sfx at={6.6} name="pop" volume={0.18} />
    </>
  );
};
