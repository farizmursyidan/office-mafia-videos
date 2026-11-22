import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Circle, CrossedOff} from '@remotion/rough-notation';
import {C, SANS} from '../theme';
import {Sfx} from '../components';
import {Av, CL, Caps, INOUT, KAREN, Label, Mark, Msg, Paper, Pill, Push, card, ez, useT} from './kit';

/* 4. Move 2: an options card (A or B) sits above your chat with the boss. "What should I do?" gets crossed out,
   option B gets circled, you send "I'd go with option B. Okay with you?" and the boss replies "Yes. Go." */
const POP = Easing.bezier(0.3, 1.5, 0.5, 1);
const OPTS = [
  {k: 'A', text: 'Delay the launch two weeks'},
  {k: 'B', text: 'Launch Friday, export comes later'},
];

export const Move2: React.FC = () => {
  const {t} = useT();
  const opts = ez(t, 0.15, 0.5);
  const chat = ez(t, 0.35, 0.5);
  const q = ez(t, 3.4, 0.4);
  const cross = interpolate(t, [4.2, 4.8], [0, 1], {...CL, easing: INOUT});
  const ring = interpolate(t, [5.3, 5.9], [0, 1], {...CL, easing: INOUT});
  const ans = ez(t, 5.4, 0.45);
  const reply = ez(t, 6.95, 0.45);
  const pill = interpolate(t, [7.15, 7.5], [0, 1], {...CL, easing: POP});
  return (
    <Paper>
      <Push>
        <Mark />
        <Label n="2/3" title="Answers, not questions" />
        {/* options */}
        <div style={{...card, top: 430, height: 230, padding: '22px 36px', boxSizing: 'border-box', opacity: opts, translate: `0px ${(1 - opts) * 40}px`}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 22, letterSpacing: 2, color: C.muted}}>LAUNCH SLIPPING: OPTIONS</div>
          {OPTS.map((o) => {
            const tile = <div style={{width: 48, height: 48, borderRadius: 12, background: o.k === 'B' ? C.amber : '#F1EEE9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 28, color: C.ink}}>{o.k}</div>;
            return (
              <div key={o.k} style={{marginTop: 14, display: 'flex', alignItems: 'center', gap: 18, marginLeft: -6, padding: '4px 6px', borderRadius: 16, background: o.k === 'B' ? `rgba(224,169,59,${0.22 * ring})` : 'transparent'}}>
                {o.k === 'B' ? (
                  <Circle color={C.red} strokeWidth={4} iterations={1} seed={6} padding={{top: 6, bottom: 6, left: 6, right: 6}} progress={ring}>
                    {tile}
                  </Circle>
                ) : (
                  tile
                )}
                <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: C.ink, whiteSpace: 'nowrap'}}>{o.text}</div>
              </div>
            );
          })}
        </div>
        {/* chat with the boss */}
        <div style={{...card, top: 690, height: 460, padding: '22px 36px', boxSizing: 'border-box', opacity: chat, translate: `0px ${(1 - chat) * 40}px`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, paddingBottom: 14, borderBottom: '2px solid #EEEAE4'}}>
            <Av i="BO" bg={KAREN.shirt} size={50} />
            <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 32, color: C.ink}}>Boss</div>
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 16, marginTop: 20}}>
            <div style={{opacity: 1 - 0.45 * cross}}>
              <Msg p={q} out size={33}>
                <CrossedOff color={C.red} strokeWidth={5} iterations={1} seed={2} progress={cross}>
                  <span>What should I do?</span>
                </CrossedOff>
              </Msg>
            </div>
            <Msg p={ans} out size={33}>
              I'd go with option B. Okay with you?
            </Msg>
            <Msg p={reply} size={33}>
              Yes. Go.
            </Msg>
          </div>
        </div>
        <Pill p={pill} bg={C.green} size={26} style={{left: 320, top: 1065}}>
          Decided in 5 seconds
        </Pill>
      </Push>
      <Sfx at={0.3} name="blip" volume={0.22} />
      <Sfx at={3.4} name="pop" volume={0.18} />
      <Sfx at={4.2} name="snip" volume={0.2} />
      <Sfx at={5.4} name="send" volume={0.2} />
      <Sfx at={6.95} name="pop" volume={0.2} />
      <Sfx at={7.15} name="ping" volume={0.2} />
      <Caps
        top={1290}
        caps={[
          {text: 'Move two: bring answers, not questions.', start: 0.5, end: 3.35, key: 'answers,', se: 2.92},
          {text: 'Instead of "What should I do?", say', start: 3.38, end: 5.28, key: 'do?",', se: 5.17},
          {text: '"I\'d go with option B. Okay with you?"', start: 5.3, end: 8.2, key: 'option B.', se: 7.28},
        ]}
      />
    </Paper>
  );
};
