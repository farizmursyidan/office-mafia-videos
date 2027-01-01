import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, SANS} from '../theme';
import {King, Sfx} from '../components';
import {Reveal} from '../day37/Outro';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {POP} from './chat';
import {Check, FLOOR, Person, SK, Txt} from './stick';

/* 5. Punch line in the dimmed room: a green ASK card reading 1 MIN gets a tick, then a red STAY OUT card
   reading 1 YEAR gets a LEFT OUT stamp. */
const Card: React.FC<{x: number; y: number; band: string; head: string; big: string; rot: number}> = ({x, y, band, head, big, rot}) => (
  <g transform={`rotate(${rot} ${x + 140} ${y + 90})`}>
    <rect x={x + 12} y={y + 14} width={280} height={180} rx={16} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
    <rect x={x} y={y} width={280} height={180} rx={16} fill={SK.white} stroke={SK.ink} strokeWidth={9} />
    <path d={`M${x + 5},${y + 5} H${x + 275} V${y + 58} H${x + 5} Z`} fill={band} />
    <path d={`M${x},${y + 58} H${x + 280}`} stroke={SK.ink} strokeWidth={7} />
    <Txt x={x + 140} y={y + 42} size={28} anchor="middle" color={SK.white}>
      {head}
    </Txt>
    <Txt x={x + 140} y={y + 138} size={54} anchor="middle">
      {big}
    </Txt>
  </g>
);

export const Punch: React.FC = () => {
  const {t} = useT();
  const a = interpolate(t, [0.4, 0.8], [0, 1], CL);
  const tick = interpolate(t, [1.5, 1.9], [0, 1], {...CL, easing: INOUT});
  const b = interpolate(t, [2.4, 2.8], [0, 1], CL);
  const stamp = interpolate(t, [3.7, 3.95], [0, 1], {...CL, easing: POP});
  return (
    <>
      <Shell dim={0.42} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 5.3, x: 540, y: 900, z: 1.04}]}>
        <g opacity={a}>
          <Card x={90} y={FLOOR - 250} band={SK.green} head="ASK" big="1 MIN" rot={-6} />
          <g transform={`translate(330 ${FLOOR - 250})`}>
            {tick > 0 ? <circle r={44} fill={SK.white} stroke={SK.ink} strokeWidth={7} opacity={tick} /> : null}
            <Check x={-24} y={6} p={tick} s={1.1} />
          </g>
        </g>
        <g opacity={b}>
          <Card x={620} y={FLOOR - 260} band={SK.red} head="STAY OUT" big="1 YEAR" rot={5} />
          {stamp > 0 ? (
            <g opacity={stamp} transform={`translate(770 ${FLOOR - 60}) rotate(-10) scale(${interpolate(stamp, [0, 1], [1.8, 1])})`}>
              <rect x={-130} y={-36} width={260} height={72} rx={10} fill="rgba(200,65,43,0.94)" stroke={SK.ink} strokeWidth={8} />
              <Txt x={0} y={14} size={36} anchor="middle" color={SK.white}>
                LEFT OUT
              </Txt>
            </g>
          ) : null}
        </g>
      </Shell>
      <AbsoluteFill style={{padding: '420px 100px 0 90px', gap: 34, display: 'flex', flexDirection: 'column'}}>
        <Reveal at={0.45} se={2.19} size={84}>
          Asking feels awkward for a minute.
        </Reveal>
        <Reveal at={2.39} se={4.39} size={94} color={C.amber} italic mark={{word: 'year.', color: C.white, at: 4.1}}>
          Staying out costs you the whole year.
        </Reveal>
      </AbsoluteFill>
      <Sfx at={0.45} name="pop" volume={0.22} />
      <Sfx at={1.5} name="ping" volume={0.2} />
      <Sfx at={2.39} name="pop" volume={0.3} />
      <Sfx at={3.7} name="hit" volume={0.22} />
    </>
  );
};

/* 6. End card: the question with you thinking under it, then the logo. */
export const End: React.FC = () => {
  const {t} = useT();
  const out = interpolate(t, [3.2, 3.5], [1, 0], {...CL, easing: INOUT});
  const logo = interpolate(t, [3.5, 4.1], [0, 1], {...CL, easing: OUT});
  const wave = Math.sin(t * 8) * 30;
  return (
    <>
      <Shell dim={0.5} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 8.2, x: 540, y: 900, z: 1.04}]}>
        <g opacity={out}>
          <Person x={540} k={0.38} shirt={SK.red} facing={1} front={{x: 64, y: -36}} mood="smile" look={-0.3} seed={1} />
        </g>
        <g opacity={logo}>
          <Person x={540} k={0.38} shirt={SK.red} facing={-1} back={{x: -150 + wave * 0.5, y: -190 - wave * 0.4}} mood="smile" seed={1} />
        </g>
      </Shell>
      <AbsoluteFill style={{padding: '390px 90px 0 90px', gap: 28, display: 'flex', flexDirection: 'column', opacity: out, translate: `0px ${(1 - out) * -40}px`}}>
        <div style={{maxWidth: 880}}>
          <Reveal at={0.44} se={1.89} size={86}>
            Ever been left out of a chat like this?
          </Reveal>
        </div>
        <Reveal at={2.21} se={2.97} size={62} color={C.amber} italic>
          Tell me in the comments.
        </Reveal>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 290, opacity: logo, translate: `0px ${(1 - logo) * 40}px`}}>
        <div style={{scale: String(mix(0.6, 1, logo)), rotate: `${mix(-12, 0, logo)}deg`}}>
          <King size={120} />
        </div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 88, letterSpacing: interpolate(t, [3.65, 4.55], [24, 12], {...CL, easing: OUT}), color: C.white, marginTop: 30, whiteSpace: 'nowrap'}}>OFFICE MAFIA</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: 'rgba(255,255,255,0.8)', marginTop: 30, opacity: interpolate(t, [4.05, 4.55], [0, 1], {...CL, easing: OUT})}}>Full playbook: link on the channel</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.amber, marginTop: 12, opacity: interpolate(t, [4.25, 4.75], [0, 1], {...CL, easing: OUT})}}>officemafia.gumroad.com</div>
      </AbsoluteFill>
      <Sfx at={0.44} name="pop" volume={0.2} />
      <Sfx at={3.5} name="pop" volume={0.35} />
    </>
  );
};
