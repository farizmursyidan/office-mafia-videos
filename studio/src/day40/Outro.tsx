import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {C, SANS} from '../theme';
import {King, Sfx} from '../components';
import {Reveal} from '../day37/Outro';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {Check, FLOOR, Person, SK, Txt} from './stick';

const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

const Card: React.FC<{x: number; label: string; sub: string; color?: string; fill?: string}> = ({x, label, sub, color = SK.ink, fill = SK.white}) => (
  <g>
    <rect x={x + 16} y={FLOOR - 186} width={260} height={180} rx={14} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
    <rect x={x} y={FLOOR - 200} width={260} height={180} rx={14} fill={fill} stroke={SK.ink} strokeWidth={9} />
    <Txt x={x + 130} y={FLOOR - 112} size={46} anchor="middle" color={color}>
      {label}
    </Txt>
    <Txt x={x + 130} y={FLOOR - 58} size={28} anchor="middle" color="#5b5a55" weight={700}>
      {sub}
    </Txt>
  </g>
);

/* 6. Punch line in the dimmed room: a small "1 VOTE" card fades back, the "AGENDA" card gets a green check
   and an amber OUTCOME tag. */
export const Punch: React.FC = () => {
  const {t} = useT();
  const fade = interpolate(t, [1.8, 2.3], [1, 0.45], {...CL, easing: INOUT});
  const check = interpolate(t, [3.5, 3.95], [0, 1], {...CL, easing: INOUT});
  const tag = interpolate(t, [3.7, 4.05], [0, 1], {...CL, easing: POP});
  const cardIn = interpolate(t, [2.2, 2.6], [0, 1], {...CL, easing: OUT});
  return (
    <>
      <Shell dim={0.42} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 4.8, x: 540, y: 900, z: 1.04}]}>
        <g opacity={fade}>
          <Card x={170} label="1 VOTE" sub="of eight" color="#6b665c" />
        </g>
        <g opacity={cardIn} transform={`translate(0 ${(1 - cardIn) * 30})`}>
          <Card x={630} label="AGENDA" sub="written by you" />
          <Check x={850} y={FLOOR - 160} p={check} color={SK.green} s={1.1} />
        </g>
        {tag > 0 ? (
          <g transform={`translate(740 ${FLOOR - 250}) rotate(-5) scale(${tag})`}>
            <rect x={-130} y={-30} width={260} height={60} rx={30} fill={SK.amber} stroke={SK.ink} strokeWidth={7} />
            <Txt x={0} y={12} size={32} anchor="middle">
              OUTCOME
            </Txt>
          </g>
        ) : null}
      </Shell>
      <AbsoluteFill style={{padding: '420px 110px 0 90px', gap: 34, display: 'flex', flexDirection: 'column'}}>
        <Reveal at={0.47} se={1.75} size={92}>
          Show up, and you get a vote.
        </Reveal>
        <Reveal at={2.25} se={4.01} size={92} color={C.amber} italic mark={{word: 'outcome.', color: C.white, at: 3.9}}>
          Write the agenda, and you get the outcome.
        </Reveal>
      </AbsoluteFill>
      <Sfx at={0.47} name="pop" volume={0.22} />
      <Sfx at={2.25} name="pop" volume={0.3} />
      <Sfx at={3.7} name="ring" volume={0.18} />
    </>
  );
};

/* 7. End card: the question with you thinking under it, then the logo. */
export const End: React.FC = () => {
  const {t} = useT();
  const out = interpolate(t, [3.2, 3.5], [1, 0], {...CL, easing: INOUT});
  const logo = interpolate(t, [3.5, 4.1], [0, 1], {...CL, easing: OUT});
  const wave = Math.sin(t * 8) * 30;
  return (
    <>
      <Shell dim={0.5} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 8.4, x: 540, y: 900, z: 1.04}]}>
        <g opacity={out}>
          <Person x={540} k={0.38} shirt={SK.red} facing={1} front={{x: 64, y: -36}} mood="smile" look={-0.3} seed={1} />
        </g>
        <g opacity={logo}>
          <Person x={540} k={0.38} shirt={SK.red} facing={-1} back={{x: -150 + wave * 0.5, y: -190 - wave * 0.4}} mood="smile" seed={1} />
        </g>
      </Shell>
      <AbsoluteFill style={{padding: '390px 90px 0 90px', gap: 28, display: 'flex', flexDirection: 'column', opacity: out, translate: `0px ${(1 - out) * -40}px`}}>
        <div style={{maxWidth: 880}}>
          <Reveal at={0.4} se={1.78} size={86}>
            Who writes the agendas on your team?
          </Reveal>
        </div>
        <Reveal at={2.16} se={3.0} size={62} color={C.amber} italic>
          Tell me in the comments.
        </Reveal>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 290, opacity: logo, translate: `0px ${(1 - logo) * 40}px`}}>
        <div style={{scale: String(mix(0.6, 1, logo)), rotate: `${mix(-12, 0, logo)}deg`}}>
          <King size={120} />
        </div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 88, letterSpacing: interpolate(t, [3.55, 4.45], [24, 12], {...CL, easing: OUT}), color: C.white, marginTop: 30, whiteSpace: 'nowrap'}}>OFFICE MAFIA</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: 'rgba(255,255,255,0.8)', marginTop: 30, opacity: interpolate(t, [3.95, 4.45], [0, 1], {...CL, easing: OUT})}}>Full playbook: link on the channel</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.amber, marginTop: 12, opacity: interpolate(t, [4.15, 4.65], [0, 1], {...CL, easing: OUT})}}>officemafia.gumroad.com</div>
      </AbsoluteFill>
      <Sfx at={0.4} name="pop" volume={0.2} />
      <Sfx at={3.5} name="pop" volume={0.35} />
    </>
  );
};
