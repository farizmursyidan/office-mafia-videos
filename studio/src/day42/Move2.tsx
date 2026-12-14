import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, useT} from './kit';
import {Shell} from './shell';
import {Bubble, FLOOR, Person, SK, Scribble, Txt, useT2} from './stick';

/* 4. Move two. A flip chart "SENIOR BY MARCH" says only "Keep doing great!", which gets scribbled out.
   Three empty checkboxes appear ("checklist"). You ask "What does senior look like by March? Can we agree on
   three things?"; the rows fill in (Lead the launch, Train the new hire, Present to the VP), the boss nods,
   an AGREED stamp lands. */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const ROWS = [
  {text: 'Lead the launch', at: 5.0},
  {text: 'Train the new hire', at: 5.4},
  {text: 'Present to the VP', at: 5.8},
];

const Chart: React.FC<{t: number}> = ({t}) => {
  const vague = interpolate(t, [0.4, 0.7], [0, 1], CL) * interpolate(t, [2.0, 2.3], [1, 0], CL);
  const strike = interpolate(t, [1.2, 1.6], [0, 1], {...CL, easing: INOUT});
  return (
    <g>
      <path d={`M340,1000 L300,${FLOOR + 2} M740,1000 L780,${FLOOR + 2} M540,1000 L540,${FLOOR - 40}`} stroke={SK.ink} strokeWidth={13} strokeLinecap="round" />
      <rect x={316} y={636} width={470} height={380} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={290} y={610} width={500} height={390} rx={8} fill={SK.white} stroke={SK.ink} strokeWidth={10} />
      <rect x={280} y={596} width={520} height={30} rx={8} fill={SK.ink} />
      <Txt x={540} y={690} size={46} anchor="middle">
        SENIOR BY MARCH
      </Txt>
      <path d="M350,708 Q540,700 730,710" fill="none" stroke={SK.ink} strokeWidth={6} strokeLinecap="round" />
      {vague > 0 ? (
        <g opacity={vague}>
          <Txt x={540} y={830} size={44} anchor="middle" weight={700} color="#6b665c">
            Keep doing great!
          </Txt>
          <Scribble x1={360} x2={720} y={816} p={strike} w={12} />
        </g>
      ) : null}
      {ROWS.map((r, i) => {
        const box = interpolate(t, [2.2 + i * 0.25, 2.5 + i * 0.25], [0, 1], {...CL, easing: POP});
        const txt = interpolate(t, [r.at, r.at + 0.35], [0, 1], {...CL, easing: OUT});
        const y = 790 + i * 76;
        return (
          <g key={i}>
            {box > 0 ? (
              <g transform={`translate(340 ${y}) scale(${box})`}>
                <rect x={-22} y={-22} width={44} height={44} rx={6} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
              </g>
            ) : null}
            <g opacity={txt} transform={`translate(${(1 - txt) * -14} 0)`}>
              <Txt x={386} y={y + 14} size={38} weight={800}>
                {r.text}
              </Txt>
            </g>
          </g>
        );
      })}
    </g>
  );
};

export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const ask1 = interpolate(t, [3.1, 3.4], [0, 1], {...CL, easing: POP}) * interpolate(t, [4.7, 4.8], [1, 0], CL);
  const ask2 = interpolate(t, [4.8, 5.0], [0, 1], {...CL, easing: POP}) * interpolate(t, [6.25, 6.4], [1, 0], CL);
  const stamp = interpolate(t, [6.3, 6.6], [0, 1], {...CL, easing: POP});
  const nod = t2 > 6.2 && t2 < 6.9 ? Math.sin(t2 * 18) : 0;
  const point = interpolate(t2, [3.0, 3.3], [0, 1], {...CL, easing: OUT});
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: 'Turn it into a checklist'}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.04},
          {t: 2.8, x: 540, y: 800, z: 1.0},
          {t: 7.0, x: 540, y: 800, z: 1.04},
        ]}
        caps={[
          {text: 'Move two: turn the promise into a checklist.', start: 0.43, end: 3.05, key: 'checklist.', se: 2.82},
          {text: '"What does senior look like by March?', start: 3.12, end: 4.75, key: 'senior March?', se: 4.65},
          {text: 'Can we agree on three things?"', start: 4.81, end: 7.0, key: 'three things?"', se: 6.09},
        ]}
      >
        <Chart t={t} />
        <Person x={150} shirt={SK.red} facing={1} front={{x: 74 + point * 110, y: 270 - point * 220}} mood={t2 < 1.2 ? 'flat' : t2 < 6.3 ? 'smile' : 'smug'} look={0.5} seed={1} />
        <Person x={930} shirt={SK.navy} facing={-1} mood={t2 < 5.0 ? 'flat' : 'smile'} look={nod * 0.8} brow={t2 > 3.2 && t2 < 5.0 ? 0.5 : 0} seed={2} />
        <Bubble x={60} y={420} w={720} h={140} tx={190} ty={586} p={ask1}>
          <Txt x={420} y={478} size={40} anchor="middle">
            What does senior look like
          </Txt>
          <Txt x={420} y={530} size={40} anchor="middle" color={SK.red}>
            by March?
          </Txt>
        </Bubble>
        <Bubble x={60} y={420} w={720} h={110} tx={190} ty={586} p={ask2}>
          <Txt x={420} y={490} size={40} anchor="middle">
            Can we agree on <tspan fill={SK.red}>three things?</tspan>
          </Txt>
        </Bubble>
        {stamp > 0 ? (
          <g transform={`translate(700 980) rotate(-6) scale(${0.6 + 0.4 * stamp})`} opacity={stamp}>
            <rect x={-130} y={-44} width={260} height={88} rx={14} fill={SK.amber} stroke={SK.ink} strokeWidth={8} />
            <Txt x={0} y={18} size={50} anchor="middle">
              AGREED
            </Txt>
          </g>
        ) : null}
      </Shell>
      <Sfx at={0.4} name="pop" volume={0.14} />
      <Sfx at={1.2} name="snip" volume={0.2} />
      <Sfx at={2.2} name="click" volume={0.12} />
      <Sfx at={3.1} name="pop" volume={0.18} />
      <Sfx at={5.0} name="click" volume={0.14} />
      <Sfx at={5.4} name="click" volume={0.14} />
      <Sfx at={5.8} name="click" volume={0.14} />
      <Sfx at={6.3} name="hit" volume={0.2} />
    </>
  );
};
