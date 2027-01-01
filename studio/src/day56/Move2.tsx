import React from 'react';
import {interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, useT} from './kit';
import {Shell} from './shell';
import {Avatar, ChatPanel, Phone, POP} from './chat';
import {Check, FLOOR, Hand, Person, SK, Txt, handAt, useT2} from './stick';

/* 4. Move two. The planning chat up close: your teammate's "I'll take the launch" is already there. You type
   on your phone and post a JANUARY, OUR SIDE card listing three pieces of work; on "who's on each piece"
   an owner dot pops next to each one, then the boss reacts with a tick and smiles. */
const K = 0.62;
const X = 290;
const Y = 450;
const W = 500;
const H = 600;
const CX = X + 75;
const CY = Y + 165;
const CW = 410;
const ITEMS = [
  {text: 'Client report', c: SK.red, at: 5.3},
  {text: 'Budget sheet', c: SK.purple, at: 5.55},
  {text: 'Team deck', c: SK.green, at: 5.8},
];

export const Move2: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const card = interpolate(t, [3.3, 3.65], [0, 1], {...CL, easing: POP});
  const react = interpolate(t, [5.95, 6.2], [0, 1], {...CL, easing: POP});
  const tick = interpolate(t, [6.05, 6.35], [0, 1], CL);
  const typing = t2 > 0.8 && t2 < 3.3;
  const tap = typing ? Math.abs(Math.sin(t2 * 10)) * 14 : 0;
  const yF = {x: 110, y: 150};
  const yB = {x: 128, y: 96 + tap};
  const yh = handAt(160, FLOOR - 10, K, 1, yF);
  const yhB = handAt(160, FLOOR - 10, K, 1, yB);
  return (
    <>
      <Shell
        label={{n: 'MOVE 2', title: 'Post something useful'}}
        shots={[
          {t: 0, x: 540, y: 820, z: 1.0},
          {t: 3.2, x: 540, y: 820, z: 1.03},
          {t: 6.0, x: 560, y: 820, z: 1.04},
          {t: 7.1, x: 560, y: 820, z: 1.05},
        ]}
        caps={[
          {text: 'Move two: post something useful this week.', start: 0.4, end: 3.38, key: 'useful', se: 2.83},
          {text: '"Here\'s what our side owes in January,', start: 3.42, end: 5.2, key: 'January,', se: 5.09},
          {text: 'and who\'s on each piece."', start: 5.24, end: 7.1, key: 'each piece."', se: 6.26},
        ]}
      >
        <ChatPanel x={X} y={Y} w={W} h={H} title="2027 PLANNING">
          {/* the teammate's earlier message */}
          <Avatar x={X + 42} y={Y + 118} color={SK.green} r={22} />
          <rect x={X + 76} y={Y + 90} width={350} height={60} rx={16} fill="#e4e0d3" stroke={SK.ink} strokeWidth={4} />
          <Txt x={X + 96} y={Y + 131} size={31} weight={800}>
            I'll take the launch
          </Txt>
          {/* your message card */}
          {card > 0 ? (
            <g opacity={Math.min(1, card * 1.5)} transform={`translate(0 ${(1 - card) * 40})`}>
              <Avatar x={X + 42} y={CY + 26} color={SK.red} r={22} />
              <rect x={CX} y={CY} width={CW} height={320} rx={16} fill={SK.white} stroke={SK.red} strokeWidth={6} />
              <Txt x={CX + 24} y={CY + 50} size={32}>
                JANUARY, OUR SIDE
              </Txt>
              <path d={`M${CX + 22},${CY + 72} H${CX + CW - 22}`} stroke={SK.ink} strokeWidth={4} strokeLinecap="round" />
              {ITEMS.map((it, i) => {
                const ip = interpolate(t, [3.7 + i * 0.4, 3.95 + i * 0.4], [0, 1], CL);
                const dp = interpolate(t, [it.at, it.at + 0.25], [0, 1], {...CL, easing: POP});
                const y = CY + 128 + i * 70;
                return (
                  <g key={it.text} opacity={ip}>
                    <rect x={CX + 24} y={y - 24} width={26} height={26} rx={4} fill="none" stroke={SK.ink} strokeWidth={4} />
                    <Txt x={CX + 66} y={y} size={32} weight={800}>
                      {it.text}
                    </Txt>
                    {dp > 0 ? <Avatar x={CX + CW - 44} y={y - 11} color={it.c} r={22 * dp} /> : null}
                  </g>
                );
              })}
            </g>
          ) : null}
          {/* the boss's reaction */}
          {react > 0 ? (
            <g opacity={react} transform={`translate(${CX + 60} ${CY + 367}) scale(${0.6 + 0.4 * react}) translate(${-(CX + 60)} ${-(CY + 367)})`}>
              <rect x={CX} y={CY + 342} width={132} height={50} rx={25} fill={SK.white} stroke={SK.ink} strokeWidth={5} />
              <Avatar x={CX + 30} y={CY + 367} color={SK.navy} r={16} />
              <Check x={CX + 62} y={CY + 370} p={1} s={0.8} />
            </g>
          ) : null}
        </ChatPanel>
        <Person x={160} shirt={SK.red} facing={1} front={yF} back={yB} mood={card > 0.5 ? 'smile' : 'flat'} look={0.3} seed={1} />
        <Phone x={yh.x} y={yh.y - 34} rot={8} glow={typing ? 1 : 0} />
        <Hand p={yh} />
        <Hand p={yhB} />
        <Person x={920} shirt={SK.navy} facing={-1} mood={t2 < 5.95 ? 'flat' : 'smile'} brow={t2 > 3.6 && t2 < 5.95 ? 0.4 : 0} look={0.3} seed={2} />
        <g transform="translate(960 470)">
          {tick > 0 ? <circle r={44} fill={SK.white} stroke={SK.ink} strokeWidth={7} opacity={tick} /> : null}
          <Check x={-24} y={6} p={tick} s={1.1} />
        </g>
      </Shell>
      <Sfx at={0.9} name="click" volume={0.12} />
      <Sfx at={3.3} name="send" volume={0.2} />
      <Sfx at={5.3} name="blip" volume={0.14} />
      <Sfx at={5.55} name="blip" volume={0.14} />
      <Sfx at={5.8} name="blip" volume={0.14} />
      <Sfx at={5.95} name="ping" volume={0.2} />
    </>
  );
};
