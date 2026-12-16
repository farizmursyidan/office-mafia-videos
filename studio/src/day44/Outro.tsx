import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, SANS} from '../theme';
import {King, Sfx} from '../components';
import {Reveal} from '../day37/Outro';
import {CL, INOUT, OUT, mix, useT} from './kit';
import {Shell} from './shell';
import {LeaveCard, POP, Tag} from './Hook';
import {Check, Person, SK, useT2} from './stick';

/* 5. Punch line in the dimmed room: the left leave card stays PENDING and sags, the right one gets APPROVED and an
   amber tick. */
export const Punch: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  const sag = interpolate(t2, [1.6, 2.2], [0, 1], {...CL, easing: INOUT});
  const ok = interpolate(t, [4.1, 4.45], [0, 1], {...CL, easing: POP});
  const tick = interpolate(t, [4.5, 4.9], [0, 1], {...CL, easing: INOUT});
  return (
    <>
      <Shell dim={0.42} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 5.4, x: 540, y: 900, z: 1.04}]}>
        <g transform={`rotate(${sag * -5} 280 1100)`} opacity={1 - sag * 0.35}>
          <LeaveCard x={80} y={990} name="YOU" color={SK.red} asked="Asked Dec 2" w={400} />
          <Tag x={385} y={1072} kind="pending" s={0.7} />
        </g>
        <LeaveCard x={600} y={990} name="YOU" color={SK.red} asked="Asked Dec 2" w={400} />
        {ok > 0 ? <Tag x={895} y={1072} kind="approved" s={0.7 * (1.5 - 0.5 * ok)} rot={-6} /> : null}
        <Check x={900} y={975} p={tick} color={SK.amber} s={1.4} />
      </Shell>
      <AbsoluteFill style={{padding: '420px 100px 0 90px', gap: 34, display: 'flex', flexDirection: 'column'}}>
        <Reveal at={0.4} se={2.4} size={84}>
          Wait politely, and you get the leftovers.
        </Reveal>
        <Reveal at={2.73} se={4.56} size={84} color={C.amber} italic mark={{word: 'yes.', color: C.white, at: 4.3}}>
          Make it easy, and you get a yes.
        </Reveal>
      </AbsoluteFill>
      <Sfx at={0.4} name="pop" volume={0.22} />
      <Sfx at={1.6} name="blip" volume={0.14} />
      <Sfx at={2.73} name="pop" volume={0.3} />
      <Sfx at={4.1} name="hit" volume={0.22} />
      <Sfx at={4.5} name="ring" volume={0.16} />
    </>
  );
};

/* 6. End card: the question with you thinking under it, then the logo. */
export const End: React.FC = () => {
  const {t} = useT();
  const out = interpolate(t, [3.4, 3.7], [1, 0], {...CL, easing: INOUT});
  const logo = interpolate(t, [3.7, 4.3], [0, 1], {...CL, easing: OUT});
  const wave = Math.sin(t * 8) * 30;
  return (
    <>
      <Shell dim={0.5} shots={[{t: 0, x: 540, y: 900, z: 1.0}, {t: 8.7, x: 540, y: 900, z: 1.04}]}>
        <g opacity={out}>
          <Person x={540} k={0.38} shirt={SK.red} facing={1} front={{x: 64, y: -36}} mood="smile" look={-0.3} seed={1} />
        </g>
        <g opacity={logo}>
          <Person x={540} k={0.38} shirt={SK.red} facing={-1} back={{x: -150 + wave * 0.5, y: -190 - wave * 0.4}} mood="smile" seed={1} />
        </g>
      </Shell>
      <AbsoluteFill style={{padding: '390px 90px 0 90px', gap: 28, display: 'flex', flexDirection: 'column', opacity: out, translate: `0px ${(1 - out) * -40}px`}}>
        <div style={{maxWidth: 900}}>
          <Reveal at={0.4} se={2.13} size={78}>
            Has your leave ever been stuck on pending?
          </Reveal>
        </div>
        <Reveal at={2.52} se={3.29} size={62} color={C.amber} italic>
          Tell me in the comments.
        </Reveal>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 290, opacity: logo, translate: `0px ${(1 - logo) * 40}px`}}>
        <div style={{scale: String(mix(0.6, 1, logo)), rotate: `${mix(-12, 0, logo)}deg`}}>
          <King size={120} />
        </div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 88, letterSpacing: interpolate(t, [3.75, 4.65], [24, 12], {...CL, easing: OUT}), color: C.white, marginTop: 30, whiteSpace: 'nowrap'}}>OFFICE MAFIA</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: 'rgba(255,255,255,0.8)', marginTop: 30, opacity: interpolate(t, [3.75, 4.25], [0, 1], {...CL, easing: OUT})}}>Full playbook: link on the channel</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.amber, marginTop: 12, opacity: interpolate(t, [4.0, 4.5], [0, 1], {...CL, easing: OUT})}}>officemafia.gumroad.com</div>
      </AbsoluteFill>
      <Sfx at={0.4} name="pop" volume={0.2} />
      <Sfx at={3.7} name="pop" volume={0.35} />
    </>
  );
};
