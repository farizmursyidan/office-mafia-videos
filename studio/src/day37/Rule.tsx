import React from 'react';
import {Easing, interpolate} from 'remotion';
import {CrossedOff, Highlight} from '@remotion/rough-notation';
import {C, SANS} from '../theme';
import {Sfx} from '../components';
import {Av, CL, Caps, INOUT, KAREN, Mark, Night, ez, useT} from './kit';
import {Reveal} from './Outro';

/* 2. The rule: the boss's "How I pick my favorite" card. "Talent" is the first reason and gets crossed off,
   then "Makes my week easier" lifts, gets highlighted and a green check. */
const POP = Easing.bezier(0.3, 1.5, 0.5, 1);
const row: React.CSSProperties = {position: 'absolute', left: 40, right: 40, height: 96, borderRadius: 20, display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px', boxSizing: 'border-box', fontFamily: SANS, fontWeight: 900, fontSize: 40, color: C.ink};

export const Rule: React.FC = () => {
  const {t} = useT();
  const panel = ez(t, 0.15, 0.55);
  const r1 = ez(t, 0.5, 0.4);
  const r2 = ez(t, 0.7, 0.4);
  const r3 = ez(t, 0.9, 0.4);
  const cross = interpolate(t, [3.0, 3.6], [0, 1], {...CL, easing: INOUT});
  const swap = interpolate(t, [4.7, 5.4], [0, 1], {...CL, easing: INOUT});
  const hl = interpolate(t, [5.4, 6.0], [0, 1], {...CL, easing: INOUT});
  const check = interpolate(t, [5.9, 6.25], [0, 1], {...CL, easing: POP});
  const TOP = 130;
  const GAP = 116;
  const yTalent = TOP;
  const yEasy = TOP + GAP * 2;
  return (
    <Night>
      <Mark dark />
      <div style={{position: 'absolute', top: 200, left: 80, right: 80}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: C.amber, opacity: ez(t, 0.2)}}>THE RULE NOBODY TELLS YOU</div>
        <div style={{marginTop: 26, maxWidth: 900}}>
          <Reveal at={4.66} se={6.37} size={64} mark={{word: 'easier.', color: C.amber, at: 6.2}}>
            They pick the person who makes their week easier.
          </Reveal>
        </div>
      </div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 520, height: 520, borderRadius: 30, background: C.paper, overflow: 'hidden', opacity: panel, translate: `0px ${(1 - panel) * 40}px`}}>
        <div style={{position: 'absolute', left: 40, top: 36, display: 'flex', alignItems: 'center', gap: 16}}>
          <Av i="BO" bg={KAREN.shirt} size={54} />
          <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 34, color: C.ink}}>How the boss picks a favorite</div>
        </div>
        <div style={{...row, top: yTalent, background: C.white, opacity: r1 * (1 - 0.45 * cross), translate: `0px ${(1 - r1) * 20}px`}}>
          <span style={{color: C.muted, fontSize: 32}}>#1</span>
          <CrossedOff color={C.red} strokeWidth={6} iterations={1} seed={3} progress={cross}>
            <span>Talent</span>
          </CrossedOff>
        </div>
        <div style={{...row, top: TOP + GAP, background: C.white, opacity: r2 * (1 - 0.45 * swap), translate: `0px ${(1 - r2) * 20}px`}}>
          <span style={{color: C.muted, fontSize: 32}}>#2</span>
          <span>Longest hours</span>
        </div>
        <div style={{...row, top: yEasy, background: C.white, opacity: r3, translate: `0px ${(1 - r3) * 20}px`, boxShadow: `0 12px 30px rgba(60,45,20,${0.2 * swap})`, scale: String(1 + 0.03 * swap)}}>
          <span style={{color: C.muted, fontSize: 32}}>#3</span>
          <Highlight color="rgba(224,169,59,0.85)" iterations={1} seed={8} padding={{left: 8, right: 8, top: 0, bottom: 0}} progress={hl}>
            <span>Makes my week easier</span>
          </Highlight>
          <div style={{marginLeft: 'auto', width: 52, height: 52, borderRadius: 14, background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: check, scale: String(0.7 + 0.3 * check)}}>
            <svg width={30} height={30} viewBox="0 0 26 26">
              <path d="M5 13 L11 19 L21 7" stroke={C.white} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
      <Sfx at={0.3} name="blip" volume={0.26} />
      <Sfx at={3.0} name="snip" volume={0.2} />
      <Sfx at={4.7} name="whoosh" volume={0.14} />
      <Sfx at={5.9} name="ping" volume={0.2} />
      <Caps
        top={1290}
        dark
        caps={[
          {text: "Here's the rule nobody tells you.", start: 0.38, end: 2.08, key: 'rule', se: 1.53},
          {text: "Bosses don't pick favorites for talent.", start: 2.1, end: 4.6, key: 'talent.', se: 4.15},
          {text: 'They pick the person who makes their week easier.', start: 4.63, end: 7.2, key: 'easier.', se: 6.37},
        ]}
      />
    </Night>
  );
};
