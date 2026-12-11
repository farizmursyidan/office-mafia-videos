import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {FLOOR, Hand, Loop, Person, SK, Scribble, Txt, handAt, useT2} from './stick';

/* 2. The rule. A board between you and the boss: "HOLIDAY COVER =" then "A FAVOR" (amber) "or" "A CHORE" (grey).
   The boss holds the cover list. "You decide which": you raise your hand first, A CHORE is scribbled out,
   A FAVOR gets an amber loop and the boss smiles. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const K = 0.62;
const BX = 910;

const Board: React.FC<{t: number}> = ({t}) => {
  const favor = interpolate(t, [3.55, 3.9], [0, 1], {...CL, easing: POP});
  const or = interpolate(t, [4.2, 4.45], [0, 1], {...CL, easing: OUT});
  const chore = interpolate(t, [4.5, 4.85], [0, 1], {...CL, easing: POP});
  const strike = interpolate(t, [6.2, 6.6], [0, 1], {...CL, easing: INOUT});
  const ring = interpolate(t, [6.7, 7.2], [0, 1], {...CL, easing: INOUT});
  const pill = (p: number, y: number, text: string, bg: string, fg: string) =>
    p > 0 ? (
      <g opacity={Math.min(1, p)} transform={`translate(540 ${y}) scale(${0.7 + 0.3 * p}) translate(-540 ${-y})`}>
        <rect x={380} y={y - 50} width={320} height={96} rx={48} fill={bg} stroke={SK.ink} strokeWidth={8} />
        <Txt x={540} y={y + 16} size={50} anchor="middle" color={fg}>
          {text}
        </Txt>
      </g>
    ) : null;
  return (
    <g>
      <rect x={352} y={496} width={400} height={440} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={330} y={470} width={420} height={440} rx={10} fill={SK.white} stroke={SK.ink} strokeWidth={10} />
      <Txt x={540} y={548} size={44} anchor="middle">
        HOLIDAY COVER =
      </Txt>
      <path d="M380,570 Q540,560 700,572" fill="none" stroke={SK.ink} strokeWidth={6} strokeLinecap="round" />
      {pill(favor, 640, 'A FAVOR', SK.amber, SK.ink)}
      <Txt x={540} y={748} size={38} anchor="middle" weight={700} color="#5b5a55" opacity={or}>
        or
      </Txt>
      {pill(chore, 830, 'A CHORE', '#cfcac0', '#5b5a55')}
      <Scribble x1={400} x2={680} y={824} p={strike} w={12} />
      <Loop cx={540} cy={640} rx={190} ry={64} p={ring} color={SK.amber} w={9} />
    </g>
  );
};

export const Rule: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const raise = interpolate(t2, [5.4, 5.8], [0, 1], {...CL, easing: OUT});
  const youF = {x: interpolate(raise, [0, 1], [74, 190]), y: interpolate(raise, [0, 1], [270, -230])};
  const hold = {x: 60, y: 200};
  const clip = handAt(BX, FLOOR - 10, K, -1, hold);
  const pen = t2 > 6.9 ? 1 : 0;
  return (
    <>
      <Shell
        label={{n: 'THE RULE', title: 'Favor or chore?'}}
        shots={[
          {t: 0, x: 540, y: 800, z: 1.0},
          {t: 3.4, x: 540, y: 720, z: 1.05},
          {t: 5.3, x: 400, y: 760, z: 1.04},
          {t: 8.3, x: 540, y: 800, z: 1.0},
        ]}
        caps={[
          {text: "Here's the rule nobody tells you.", start: 0.65, end: 2.15, key: 'rule', se: 2.01},
          {text: 'Holiday cover is either a favor or a chore.', start: 2.26, end: 5.25, key: 'favor chore.', se: 5.09},
          {text: 'You decide which, before your name goes on the list.', start: 5.35, end: 8.3, key: 'decide', se: 7.89},
        ]}
      >
        <Board t={t} />
        <Person x={170} shirt={SK.red} facing={1} front={youF} mood={t2 < 5.4 ? 'flat' : 'smile'} look={0.5} seed={1} />
        <Person x={BX} shirt={SK.navy} facing={-1} front={hold} mood={t2 < 7.0 ? 'flat' : 'smile'} look={t2 > 5.6 ? 0.6 : 0} seed={2} />
        {/* the cover list in the boss's hand */}
        <g>
          <rect x={clip.x - 118} y={clip.y - 150} width={120} height={160} rx={8} fill={SK.white} stroke={SK.ink} strokeWidth={7} />
          <rect x={clip.x - 82} y={clip.y - 162} width={48} height={22} rx={6} fill={SK.ink} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${clip.x - 100},${clip.y - 108 + i * 36} H${clip.x - 20}`} stroke={i < 2 ? '#8a877e' : SK.red} strokeWidth={6} strokeLinecap="round" strokeDasharray={i < 2 ? undefined : '10 8'} opacity={i < 2 || !pen ? 1 : 0.9} />
          ))}
          <Hand p={clip} />
        </g>
      </Shell>
      <Sfx at={3.55} name="pop" volume={0.18} />
      <Sfx at={4.5} name="pop" volume={0.16} />
      <Sfx at={5.4} name="whoosh" volume={0.12} />
      <Sfx at={6.2} name="snip" volume={0.2} />
      <Sfx at={6.7} name="ping" volume={0.18} />
    </>
  );
};
