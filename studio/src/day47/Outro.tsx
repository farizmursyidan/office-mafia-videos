import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, SANS} from '../theme';
import {King, Sfx} from '../components';
import {Reveal} from '../day37/Outro';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {POP} from './Hook';
import {Stamp} from './Rule';
import {Check, Person, SK, Txt, useT2} from './stick';

/** Small card: your name chip and one line of what you did after the bonus letter. */
const WorkCard: React.FC<{x: number; y: number; line: string; w?: number}> = ({x, y, line, w = 420}) => (
  <g>
    <rect x={x + 8} y={y + 10} width={w} height={120} rx={14} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
    <rect x={x} y={y} width={w} height={120} rx={14} fill={SK.white} stroke={SK.ink} strokeWidth={7} />
    <rect x={x + 18} y={y + 18} width={110} height={44} rx={10} fill={SK.red} stroke={SK.ink} strokeWidth={5} />
    <Txt x={x + 73} y={y + 50} size={30} anchor="middle" color={SK.white}>
      YOU
    </Txt>
    <Txt x={x + 22} y={y + 104} size={30} weight={800}>
      {line}
    </Txt>
  </g>
);

/* 5. Punch line in the dimmed room: the left card "Complained." gets a grey EXCUSES stamp and sags, the right one
   "Asked for the rules." gets the amber TARGET stamp and a tick. */
export const Punch: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const bad = interpolate(t, [1.3, 1.6], [0, 1], {...CL, easing: POP});
  const sag = interpolate(t2, [1.6, 2.2], [0, 1], {...CL, easing: INOUT});
  const ok = interpolate(t, [3.9, 4.2], [0, 1], {...CL, easing: POP});
  const tick = interpolate(t, [4.2, 4.6], [0, 1], {...CL, easing: INOUT});
  return (
    <>
      <Shell dim={0.42} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 5.4, x: 540, y: 900, z: 1.04}]}>
        <g transform={`rotate(${sag * -5} 280 1100)`} opacity={1 - sag * 0.45}>
          <WorkCard x={70} y={1000} line="Complained." />
          {bad > 0 ? <Stamp x={330} y={1040} text="EXCUSES" s={0.62 * (1.5 - 0.5 * bad)} rot={6} color={SK.shade} w={210} /> : null}
        </g>
        <WorkCard x={580} y={1000} line="Asked for the rules." />
        {ok > 0 ? <Stamp x={890} y={1040} text="TARGET" s={0.62 * (1.5 - 0.5 * ok)} rot={-6} w={190} /> : null}
        <Check x={930} y={968} p={tick} color={SK.amber} s={1.4} />
      </Shell>
      <AbsoluteFill style={{padding: '420px 100px 0 90px', gap: 34, display: 'flex', flexDirection: 'column'}}>
        <Reveal at={0.53} se={1.98} size={86}>
          Complain, and you get excuses.
        </Reveal>
        <Reveal at={2.53} se={4.42} size={86} color={C.amber} italic mark={{word: 'target.', color: C.white, at: 4.1}}>
          Ask for the rules, and you get a target.
        </Reveal>
      </AbsoluteFill>
      <Sfx at={0.53} name="pop" volume={0.22} />
      <Sfx at={1.3} name="blip" volume={0.14} />
      <Sfx at={2.53} name="pop" volume={0.3} />
      <Sfx at={3.9} name="hit" volume={0.22} />
      <Sfx at={4.2} name="ring" volume={0.16} />
    </>
  );
};

/* 6. End card: the question with you thinking under it, then the logo. */
export const End: React.FC = () => {
  const {t} = useT();
  const out = interpolate(t, [2.95, 3.25], [1, 0], {...CL, easing: INOUT});
  const logo = interpolate(t, [3.25, 3.85], [0, 1], {...CL, easing: OUT});
  const wave = Math.sin(t * 8) * 30;
  return (
    <>
      <Shell dim={0.5} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 8, x: 540, y: 900, z: 1.04}]}>
        <g opacity={out}>
          <Person x={540} k={0.38} shirt={SK.red} facing={1} front={{x: 64, y: -36}} mood="smile" look={-0.3} seed={1} />
        </g>
        <g opacity={logo}>
          <Person x={540} k={0.38} shirt={SK.red} facing={-1} back={{x: -150 + wave * 0.5, y: -190 - wave * 0.4}} mood="smile" seed={1} />
        </g>
      </Shell>
      <AbsoluteFill style={{padding: '390px 90px 0 90px', gap: 28, display: 'flex', flexDirection: 'column', opacity: out, translate: `0px ${(1 - out) * -40}px`}}>
        <div style={{maxWidth: 900}}>
          <Reveal at={0.48} se={1.39} size={86}>
            Did your bonus make sense?
          </Reveal>
        </div>
        <Reveal at={1.94} se={2.64} size={62} color={C.amber} italic>
          Tell me in the comments.
        </Reveal>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 290, opacity: logo, translate: `0px ${(1 - logo) * 40}px`}}>
        <div style={{scale: String(mix(0.6, 1, logo)), rotate: `${mix(-12, 0, logo)}deg`}}>
          <King size={120} />
        </div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 88, letterSpacing: interpolate(t, [3.3, 4.2], [24, 12], {...CL, easing: OUT}), color: C.white, marginTop: 30, whiteSpace: 'nowrap'}}>OFFICE MAFIA</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: 'rgba(255,255,255,0.8)', marginTop: 30, opacity: interpolate(t, [3.3, 3.8], [0, 1], {...CL, easing: OUT})}}>Full playbook: link on the channel</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.amber, marginTop: 12, opacity: interpolate(t, [3.55, 4.05], [0, 1], {...CL, easing: OUT})}}>officemafia.gumroad.com</div>
      </AbsoluteFill>
      <Sfx at={0.48} name="pop" volume={0.2} />
      <Sfx at={3.25} name="pop" volume={0.35} />
    </>
  );
};
