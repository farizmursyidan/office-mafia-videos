import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, SANS} from '../theme';
import {King, Sfx} from '../components';
import {Reveal} from '../day37/Outro';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {Check, FLOOR, Person, SK, Txt, useT2} from './stick';

/* 5. Punch line in the dimmed room: an hourglass slowly runs out on the left (waiting),
   on the right the boss's clipboard reads "You: happy" and gets a green tick. */
const Hourglass: React.FC<{x: number; t: number}> = ({x, t}) => {
  const p = interpolate(t, [0, 4.8], [0, 1], CL);
  const top = FLOOR - 230;
  const mid = FLOOR - 120;
  const bot = FLOOR - 14;
  const topSand = 70 * (1 - p);
  return (
    <g>
      <rect x={x - 80 + 14} y={top - 14 + 16} width={160} height={250} rx={12} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
      <rect x={x - 90} y={top - 22} width={180} height={22} rx={6} fill="#e3c47c" stroke={SK.ink} strokeWidth={7} />
      <rect x={x - 90} y={bot} width={180} height={22} rx={6} fill="#e3c47c" stroke={SK.ink} strokeWidth={7} />
      <path d={`M${x - 70},${top} L${x + 70},${top} L${x + 8},${mid} L${x + 70},${bot} L${x - 70},${bot} L${x - 8},${mid} Z`} fill="rgba(245,243,236,0.18)" stroke={SK.ink} strokeWidth={8} strokeLinejoin="round" />
      {/* sand */}
      <path d={`M${x - (topSand / 70) * 56},${mid - 10 - topSand} L${x + (topSand / 70) * 56},${mid - 10 - topSand} L${x},${mid - 6} Z`} fill={SK.amber} opacity={topSand > 1 ? 1 : 0} />
      <path d={`M${x - 62},${bot - 2} L${x + 62},${bot - 2} L${x},${bot - 2 - 20 - 50 * p} Z`} fill={SK.amber} />
      {p < 1 ? <path d={`M${x},${mid - 6} V${bot - 10}`} stroke={SK.amber} strokeWidth={4} /> : null}
    </g>
  );
};

const Clipboard: React.FC<{x: number; tick: number}> = ({x, tick}) => (
  <g>
    <rect x={x + 16} y={FLOOR - 236} width={270} height={236} rx={12} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
    <rect x={x} y={FLOOR - 250} width={270} height={240} rx={12} fill="#e3c47c" stroke={SK.ink} strokeWidth={9} />
    <rect x={x + 20} y={FLOOR - 228} width={230} height={200} rx={6} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
    <rect x={x + 85} y={FLOOR - 268} width={100} height={40} rx={8} fill={SK.shade} stroke={SK.ink} strokeWidth={7} />
    <Txt x={x + 40} y={FLOOR - 166} size={34} weight={800} color="#55524a">
      You:
    </Txt>
    <Txt x={x + 36} y={FLOOR - 96} size={44}>
      happy
    </Txt>
    <Check x={x + 190} y={FLOOR - 108} p={tick} s={1.1} />
  </g>
);

export const Punch: React.FC = () => {
  const {t} = useT();
  const tick = interpolate(t, [3.95, 4.3], [0, 1], CL);
  return (
    <>
      <Shell dim={0.42} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 5.3, x: 540, y: 900, z: 1.04}]}>
        <Hourglass x={300} t={t} />
        <Clipboard x={600} tick={tick} />
      </Shell>
      <AbsoluteFill style={{padding: '420px 110px 0 90px', gap: 34, display: 'flex', flexDirection: 'column'}}>
        <Reveal at={0.5} se={2.05} size={100}>
          Waiting feels polite.
        </Reveal>
        <Reveal at={2.25} se={4.35} size={96} color={C.amber} italic mark={{word: 'happy.', color: C.white, at: 4.05}}>
          To your boss, it sounds like you're happy.
        </Reveal>
      </AbsoluteFill>
      <Sfx at={0.5} name="pop" volume={0.22} />
      <Sfx at={2.25} name="pop" volume={0.3} />
      <Sfx at={3.95} name="ping" volume={0.18} />
    </>
  );
};

/* 6. End card: the question with you thinking under it, then the logo. */
export const End: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const out = interpolate(t, [3.05, 3.35], [1, 0], {...CL, easing: INOUT});
  const logo = interpolate(t, [3.35, 3.95], [0, 1], {...CL, easing: OUT});
  const wave = Math.sin(t2 * 8) * 30;
  return (
    <>
      <Shell dim={0.5} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 8.0, x: 540, y: 900, z: 1.04}]}>
        <g opacity={out}>
          <Person x={540} k={0.38} shirt={SK.red} facing={1} front={{x: 64, y: -36}} mood="smile" look={-0.3} seed={1} />
        </g>
        <g opacity={logo}>
          <Person x={540} k={0.38} shirt={SK.red} facing={-1} back={{x: -150 + wave * 0.5, y: -190 - wave * 0.4}} mood="smile" seed={1} />
        </g>
      </Shell>
      <AbsoluteFill style={{padding: '390px 90px 0 90px', gap: 28, display: 'flex', flexDirection: 'column', opacity: out, translate: `0px ${(1 - out) * -40}px`}}>
        <div style={{maxWidth: 880}}>
          <Reveal at={0.4} se={1.66} size={86}>
            Are you asking for a raise this year?
          </Reveal>
        </div>
        <Reveal at={1.97} se={2.97} size={62} color={C.amber} italic>
          Tell me in the comments.
        </Reveal>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 290, opacity: logo, translate: `0px ${(1 - logo) * 40}px`}}>
        <div style={{scale: String(mix(0.6, 1, logo)), rotate: `${mix(-12, 0, logo)}deg`}}>
          <King size={120} />
        </div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 88, letterSpacing: interpolate(t, [3.4, 4.3], [24, 12], {...CL, easing: OUT}), color: C.white, marginTop: 30, whiteSpace: 'nowrap'}}>OFFICE MAFIA</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: 'rgba(255,255,255,0.8)', marginTop: 30, opacity: interpolate(t, [3.8, 4.3], [0, 1], {...CL, easing: OUT})}}>Full playbook: link on the channel</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.amber, marginTop: 12, opacity: interpolate(t, [4.0, 4.5], [0, 1], {...CL, easing: OUT})}}>officemafia.gumroad.com</div>
      </AbsoluteFill>
      <Sfx at={0.4} name="pop" volume={0.2} />
      <Sfx at={3.35} name="pop" volume={0.35} />
    </>
  );
};
