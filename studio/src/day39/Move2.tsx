import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {Check, Desk, Laptop, Person, SK, Txt, useT2} from './stick';

/* 4. Move two. The empty office between the holidays: you at your desk, an OUT note on the empty desk behind,
   your laptop counts closed issues. "Send one short note": an envelope flies to the boss's phone on the right,
   which then shows the note: While you were out, client issues 2 closed, launch on track. The boss replies "Great work". */
const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

const Phone: React.FC<{t: number}> = ({t}) => {
  const head = interpolate(t, [3.6, 3.9], [0, 1], {...CL, easing: OUT});
  const r0 = interpolate(t, [4.4, 4.75], [0, 1], {...CL, easing: OUT});
  const r1 = interpolate(t, [5.0, 5.35], [0, 1], {...CL, easing: OUT});
  const c1 = interpolate(t, [5.6, 5.9], [0, 1], CL);
  const r2 = interpolate(t, [6.25, 6.6], [0, 1], {...CL, easing: OUT});
  const c2 = interpolate(t, [6.6, 6.9], [0, 1], CL);
  const hl = interpolate(t, [6.0, 6.4], [0, 1], {...CL, easing: INOUT});
  const reply = interpolate(t, [7.2, 7.5], [0, 1], {...CL, easing: POP});
  return (
    <g>
      <rect x={622} y={492} width={400} height={640} rx={52} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
      <rect x={600} y={470} width={400} height={640} rx={52} fill={SK.white} stroke={SK.ink} strokeWidth={10} />
      <rect x={624} y={524} width={352} height={540} rx={20} fill={SK.screen} />
      <rect x={760} y={492} width={80} height={14} rx={7} fill={SK.ink} />
      <g opacity={head}>
        <circle cx={668} cy={576} r={26} fill={SK.red} stroke={SK.white} strokeWidth={4} />
        <Txt x={708} y={588} size={30} color={SK.white} weight={800}>
          From: You
        </Txt>
        <path d="M648,618 H952" stroke="#4a5563" strokeWidth={3} />
      </g>
      <Txt x={648} y={672} size={32} color="#cfd6de" weight={700} opacity={r0}>
        While you were out:
      </Txt>
      <g opacity={r1} transform={`translate(${(1 - r1) * 20} 0)`}>
        <Txt x={648} y={736} size={32} color="#cfd6de" weight={700}>
          Client issues
        </Txt>
        {hl > 0 ? <rect x={644} y={752} width={228 * hl} height={60} rx={8} fill={SK.amber} opacity={0.85} /> : null}
        <Txt x={652} y={798} size={48} color={hl > 0.5 ? SK.ink : SK.white}>
          2 closed
        </Txt>
        <Check x={900} y={784} p={c1} color="#7fd08a" s={0.8} />
      </g>
      <g opacity={r2} transform={`translate(${(1 - r2) * 20} 0)`}>
        <Txt x={648} y={872} size={32} color="#cfd6de" weight={700}>
          Launch
        </Txt>
        <Txt x={652} y={932} size={48} color={SK.white}>
          on track
        </Txt>
        <Check x={900} y={918} p={c2} color="#7fd08a" s={0.8} />
      </g>
      {reply > 0 ? (
        <g opacity={reply} transform={`translate(800 1010) scale(${0.7 + 0.3 * reply}) translate(-800 -1010)`}>
          <rect x={660} y={970} width={290} height={70} rx={35} fill={SK.navy} stroke={SK.white} strokeWidth={4} />
          <Txt x={805} y={1016} size={32} anchor="middle" color={SK.white}>
            Boss: Great work!
          </Txt>
        </g>
      ) : null}
    </g>
  );
};

export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const count = Math.round(interpolate(t, [0.8, 2.4], [0, 2], CL));
  const typing = t2 < 2.8 ? Math.sin(t2 * 20) * 10 : 0;
  const send = interpolate(t, [2.85, 3.6], [0, 1], {...CL, easing: INOUT});
  const ex = mix(440, 800, send);
  const ey = mix(840, 640, send) - Math.sin(send * Math.PI) * 160;
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: 'Make quiet weeks visible'}}
        shots={[
          {t: 0, x: 540, y: 860, z: 1.06},
          {t: 2.7, x: 540, y: 800, z: 1.0},
          {t: 7.7, x: 760, y: 780, z: 1.04},
        ]}
        caps={[
          {text: 'Move two: make the quiet weeks visible.', start: 0.46, end: 2.8, key: 'visible.', se: 2.7},
          {text: 'Send one short note:', start: 2.85, end: 4.3, key: 'note:', se: 3.93},
          {text: '"While you were out, I closed two client issues and kept the launch on track."', start: 4.38, end: 7.73, key: 'two client track."', se: 7.27},
        ]}
      >
        {/* an empty desk behind with an OUT note */}
        <g opacity={0.9}>
          <rect x={250} y={640} width={130} height={86} rx={6} fill="#f3e6be" stroke={SK.ink} strokeWidth={6} transform="rotate(-4 315 683)" />
          <Txt x={315} y={698} size={40} anchor="middle" color={SK.red}>
            OUT
          </Txt>
          <rect x={400} y={600} width={130} height={86} rx={6} fill="#f3e6be" stroke={SK.ink} strokeWidth={6} transform="rotate(5 465 643)" />
          <Txt x={465} y={658} size={40} anchor="middle" color={SK.red}>
            OUT
          </Txt>
        </g>
        <Person x={130} shirt={SK.red} facing={1} front={{x: 210 + typing, y: 200}} back={{x: 150 - typing, y: 214}} mood={t2 < 7.2 ? 'flat' : 'smile'} look={0.3} seed={1} />
        <Desk x={180} w={380} top={960} />
        <Laptop x={400} y={956} w={260}>
          <Txt x={400} y={866} size={24} anchor="middle" color="#cfd6de" weight={700}>
            Client issues
          </Txt>
          <Txt x={400} y={914} size={44} anchor="middle" color={SK.amber}>
            {`${count} closed`}
          </Txt>
        </Laptop>
        {send > 0 && send < 1 ? (
          <g transform={`translate(${ex} ${ey}) rotate(${send * 20 - 10}) scale(${1 - send * 0.3})`}>
            <rect x={-60} y={-40} width={120} height={80} rx={8} fill={SK.white} stroke={SK.ink} strokeWidth={7} />
            <path d="M-56,-36 L0,8 L56,-36" fill="none" stroke={SK.ink} strokeWidth={6} strokeLinejoin="round" />
          </g>
        ) : null}
        <Phone t={t} />
      </Shell>
      <Sfx at={0.8} name="click" volume={0.14} />
      <Sfx at={2.85} name="send" volume={0.2} />
      <Sfx at={3.6} name="ping" volume={0.18} />
      <Sfx at={5.6} name="click" volume={0.14} />
      <Sfx at={6.6} name="click" volume={0.14} />
      <Sfx at={7.2} name="pop" volume={0.2} />
    </>
  );
};
