import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Bubble, Check, Person, SK, Txt, useT2} from './stick';

/* 5. Move three. The checklist is pinned on the wall at your weekly 1:1 (tag "1:1 EVERY TUE").
   "Two of three are done": rows one and two get green ticks, a "2/3" badge pops. You point at the third row.
   "Still on track for March?": the boss answers "On track for March." and the third row gets an amber ring. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const PX = 230;
const ROWS = ['Lead the launch', 'Train the new hire', 'Present to the VP'];

const Page: React.FC<{t: number}> = ({t}) => {
  const tag = interpolate(t, [1.3, 1.6], [0, 1], {...CL, easing: POP});
  const badge = interpolate(t, [4.0, 4.3], [0, 1], {...CL, easing: POP});
  const ring = interpolate(t, [5.0, 5.5], [0, 1], {...CL, easing: INOUT});
  return (
    <g>
      <rect x={PX + 16} y={496} width={440} height={420} rx={10} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={PX} y={480} width={440} height={420} rx={10} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
      <circle cx={PX + 220} cy={496} r={12} fill={SK.red} stroke={SK.ink} strokeWidth={5} />
      <Txt x={PX + 220} y={566} size={40} anchor="middle">
        SENIOR BY MARCH
      </Txt>
      <path d={`M${PX + 30},584 H${PX + 410}`} stroke={SK.ink} strokeWidth={5} strokeLinecap="round" />
      {ROWS.map((r, i) => {
        const y = 650 + i * 80;
        const tick = i < 2 ? interpolate(t, [3.35 + i * 0.4, 3.65 + i * 0.4], [0, 1], CL) : 0;
        return (
          <g key={r}>
            <rect x={PX + 30} y={y - 22} width={40} height={40} rx={6} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
            <Check x={PX + 34} y={y - 2} p={tick} color={SK.green} s={0.8} />
            <Txt x={PX + 86} y={y + 12} size={34} weight={800} color={tick >= 1 ? '#6b665c' : SK.ink}>
              {r}
            </Txt>
          </g>
        );
      })}
      <rect x={PX + 22} y={792} width={400} height={56} rx={12} fill="none" stroke={SK.amber} strokeWidth={7} strokeDasharray="1 1" pathLength={1} strokeDashoffset={1 - ring} opacity={ring > 0 ? 1 : 0} />
      {tag > 0 ? (
        <g transform={`translate(${PX + 220} 950) rotate(-3) scale(${tag})`}>
          <rect x={-130} y={-30} width={260} height={60} rx={30} fill={SK.amber} stroke={SK.ink} strokeWidth={6} />
          <Txt x={0} y={12} size={32} anchor="middle">
            1:1 EVERY TUE
          </Txt>
        </g>
      ) : null}
      {badge > 0 ? (
        <g transform={`translate(${PX + 445} 905) rotate(10) scale(${badge})`}>
          <circle r={50} fill={SK.green} stroke={SK.ink} strokeWidth={8} />
          <Txt x={0} y={16} size={44} anchor="middle" color={SK.white}>
            2/3
          </Txt>
        </g>
      ) : null}
    </g>
  );
};

export const Move3: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const point = interpolate(t2, [4.4, 4.7], [0, 1], {...CL, easing: OUT});
  const reply = interpolate(t, [5.8, 6.1], [0, 1], {...CL, easing: POP});
  return (
    <>
      <Shell
        label={{n: 'MOVE 3', title: 'Bring it to every 1:1'}}
        shots={[
          {t: 0, x: 540, y: 800, z: 1.04},
          {t: 3.2, x: 480, y: 780, z: 1.02},
          {t: 6.4, x: 560, y: 800, z: 1.0},
        ]}
        caps={[
          {text: 'Move three: bring the list to every one on one.', start: 0.45, end: 3.2, key: 'list every', se: 2.9},
          {text: '"Two of three are done.', start: 3.28, end: 4.45, key: 'Two three', se: 4.21},
          {text: 'Are we still on track for March?"', start: 4.51, end: 6.5, key: 'track March?"', se: 5.73},
        ]}
      >
        <Page t={t} />
        <Person x={110} shirt={SK.red} facing={1} front={{x: 74 + point * 130, y: 270 - point * 120}} mood={t2 < 3.3 ? 'flat' : 'smile'} look={0.5} seed={1} />
        <Person x={900} shirt={SK.navy} facing={-1} mood={t2 < 5.8 ? 'flat' : 'smile'} look={0.3} seed={2} />
        <Bubble x={690} y={420} w={340} h={140} tx={880} ty={588} p={reply}>
          <Txt x={860} y={478} size={40} anchor="middle">
            On track
          </Txt>
          <Txt x={860} y={530} size={40} anchor="middle" color={SK.green}>
            for March.
          </Txt>
        </Bubble>
      </Shell>
      <Sfx at={1.3} name="pop" volume={0.16} />
      <Sfx at={3.35} name="click" volume={0.14} />
      <Sfx at={3.75} name="click" volume={0.14} />
      <Sfx at={4.0} name="ping" volume={0.18} />
      <Sfx at={5.0} name="snip" volume={0.14} />
      <Sfx at={5.8} name="pop" volume={0.2} />
    </>
  );
};
