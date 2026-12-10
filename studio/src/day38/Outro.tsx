import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {C, SANS} from '../theme';
import {King, Sfx} from '../components';
import {Reveal} from '../day37/Outro';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {Coins, FLOOR, Person, SK, Txt, useT2} from './stick';

const POP = Easing.bezier(0.3, 1.4, 0.5, 1);

const Folder: React.FC<{x: number; label: string; color?: string}> = ({x, label, color = SK.ink}) => (
  <g>
    <rect x={x + 16} y={FLOOR - 196} width={250} height={190} rx={10} fill="#000" opacity={0.35} filter="url(#sk-shadow)" />
    <path d={`M${x},${FLOOR - 210} h90 l20,-26 h70 l20,26 h50 v200 h-250 Z`} fill="#e3c47c" stroke={SK.ink} strokeWidth={9} strokeLinejoin="round" />
    <Txt x={x + 125} y={FLOOR - 92} size={44} anchor="middle" color={color}>
      {label}
    </Txt>
  </g>
);

/* 6. Punch line in the dimmed room: "QUIET" folder gets cut in two and falls apart,
   the "40 HRS" folder gets a stack of coins. */
export const Punch: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const cut = interpolate(t, [1.2, 1.5], [0, 1], {...CL, easing: INOUT});
  const fall = interpolate(t2, [1.5, 2.3], [0, 1], {...CL, easing: Easing.in(Easing.quad)});
  const coins = Math.round(interpolate(t2, [3.1, 3.9], [0, 7], CL));
  return (
    <>
      <Shell dim={0.42} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 5.1, x: 540, y: 900, z: 1.05}]}>
        {/* quiet folder, cut in two */}
        <g>
          <g transform={`translate(${-fall * 40} ${fall * 30}) rotate(${-fall * 14} 200 ${FLOOR})`}>
            <clipPath id="cutL">
              <rect x={0} y={0} width={295} height={1920} />
            </clipPath>
            <g clipPath="url(#cutL)">
              <Folder x={170} label="QUIET" color="#6b665c" />
            </g>
          </g>
          <g transform={`translate(${fall * 40} ${fall * 30}) rotate(${fall * 14} 420 ${FLOOR})`}>
            <clipPath id="cutR">
              <rect x={295} y={0} width={400} height={1920} />
            </clipPath>
            <g clipPath="url(#cutR)">
              <Folder x={170} label="QUIET" color="#6b665c" />
            </g>
          </g>
          {cut > 0 && fall === 0 ? <path d={`M295,${FLOOR - 250} V${FLOOR - 250 + 260 * cut}`} stroke={SK.red} strokeWidth={8} strokeDasharray="16 10" /> : null}
        </g>
        {/* numbered folder gets funded */}
        <Folder x={620} label="40 HRS" />
        {coins > 0 ? <Coins x={930} y={FLOOR - 14} n={coins} r={38} /> : null}
      </Shell>
      <AbsoluteFill style={{padding: '420px 110px 0 90px', gap: 34, display: 'flex', flexDirection: 'column'}}>
        <Reveal at={0.35} se={1.68} size={100}>
          Quiet projects get cut.
        </Reveal>
        <Reveal at={2.28} se={4.07} size={100} color={C.amber} italic mark={{word: 'funded.', color: C.white, at: 3.95}}>
          Projects with a number get funded.
        </Reveal>
      </AbsoluteFill>
      <Sfx at={0.35} name="pop" volume={0.22} />
      <Sfx at={1.2} name="snip" volume={0.25} />
      <Sfx at={2.28} name="pop" volume={0.3} />
      <Sfx at={3.1} name="ring" volume={0.18} />
    </>
  );
};

/* 7. End card: the question with you thinking under it, then the logo. */
export const End: React.FC = () => {
  const {t} = useT();
  const out = interpolate(t, [3.45, 3.75], [1, 0], {...CL, easing: INOUT});
  const logo = interpolate(t, [3.75, 4.35], [0, 1], {...CL, easing: OUT});
  const wave = Math.sin(t * 8) * 30;
  return (
    <>
      <Shell dim={0.5} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 8.8, x: 540, y: 900, z: 1.04}]}>
        <g opacity={out}>
          <Person x={540} k={0.38} shirt={SK.red} facing={1} front={{x: 64, y: -36}} mood="smile" look={-0.3} seed={1} />
        </g>
        <g opacity={logo}>
          <Person x={540} k={0.38} shirt={SK.red} facing={-1} back={{x: -150 + wave * 0.5, y: -190 - wave * 0.4}} mood="smile" seed={1} />
        </g>
      </Shell>
      <AbsoluteFill style={{padding: '390px 90px 0 90px', gap: 28, display: 'flex', flexDirection: 'column', opacity: out, translate: `0px ${(1 - out) * -40}px`}}>
        <div style={{maxWidth: 880}}>
          <Reveal at={0.4} se={1.86} size={86}>
            Is your project in next year's budget?
          </Reveal>
        </div>
        <Reveal at={2.54} se={3.28} size={62} color={C.amber} italic>
          Tell me in the comments.
        </Reveal>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 290, opacity: logo, translate: `0px ${(1 - logo) * 40}px`}}>
        <div style={{scale: String(mix(0.6, 1, logo)), rotate: `${mix(-12, 0, logo)}deg`}}>
          <King size={120} />
        </div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 88, letterSpacing: interpolate(t, [3.8, 4.7], [24, 12], {...CL, easing: OUT}), color: C.white, marginTop: 30, whiteSpace: 'nowrap'}}>OFFICE MAFIA</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: 'rgba(255,255,255,0.8)', marginTop: 30, opacity: interpolate(t, [4.2, 4.7], [0, 1], {...CL, easing: OUT})}}>Full playbook: link on the channel</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.amber, marginTop: 12, opacity: interpolate(t, [4.4, 4.9], [0, 1], {...CL, easing: OUT})}}>officemafia.gumroad.com</div>
      </AbsoluteFill>
      <Sfx at={0.4} name="pop" volume={0.2} />
      <Sfx at={3.75} name="pop" volume={0.35} />
    </>
  );
};
