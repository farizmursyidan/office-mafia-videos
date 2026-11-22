import React from 'react';
import {Easing, interpolate} from 'remotion';
import {CrossedOff} from '@remotion/rough-notation';
import {C, SANS} from '../theme';
import {Sfx} from '../components';
import {Av, CL, Caps, KAREN, Label, Mark, Msg, Paper, Pill, Push, ez, useT} from './kit';

/* 5. Move 3: the boss's phone. A two-page doc attachment sits in the chat; three short bullets arrive below it,
   then the doc gets crossed off ("not a two-page doc") and the boss replies "Perfect, thanks." */
const POP = Easing.bezier(0.3, 1.5, 0.5, 1);
const BULLETS = ['Churn down 4%', 'Launch moves to Friday', 'Need: one more analyst'];

export const Move3: React.FC = () => {
  const {t} = useT();
  const phone = ez(t, 0.1, 0.55);
  const doc = ez(t, 0.55, 0.45);
  const bul = ez(t, 4.05, 0.45);
  const cross = interpolate(t, [5.55, 6.15], [0, 1], {...CL, easing: Easing.bezier(0.65, 0, 0.35, 1)});
  const reply = ez(t, 6.3, 0.4);
  const pill = interpolate(t, [6.5, 6.85], [0, 1], {...CL, easing: POP});
  const W = 640;
  const LEFT = (1080 - W) / 2;
  return (
    <Paper>
      <Push>
        <Mark />
        <Label n="3/3" title="Match how they read" />
        <div
          style={{
            position: 'absolute',
            left: LEFT,
            width: W,
            top: 430,
            height: 740,
            borderRadius: 60,
            background: '#1C1C1C',
            padding: 16,
            boxSizing: 'border-box',
            boxShadow: '0 30px 70px rgba(60,45,20,0.25)',
            opacity: phone,
            translate: `0px ${(1 - phone) * 50}px`,
          }}
        >
          <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 46, background: C.white, overflow: 'hidden'}}>
            <div style={{position: 'absolute', top: 12, left: '50%', width: 120, height: 30, marginLeft: -60, borderRadius: 15, background: '#1C1C1C'}} />
            <div style={{position: 'absolute', top: 56, left: 26, right: 26, display: 'flex', alignItems: 'center', gap: 14, paddingBottom: 12, borderBottom: '2px solid #EEEAE4'}}>
              <Av i="BO" bg={KAREN.shirt} size={44} />
              <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 28, color: C.ink}}>Boss</div>
            </div>
            <div style={{position: 'absolute', top: 132, left: 22, right: 22, display: 'flex', flexDirection: 'column', gap: 14}}>
              {/* the two-page doc */}
              <div style={{display: 'flex', justifyContent: 'flex-end', opacity: doc * (1 - 0.45 * cross), translate: `0px ${(1 - doc) * 20}px`}}>
                <CrossedOff color={C.red} strokeWidth={6} iterations={1} seed={11} progress={cross}>
                  <div style={{width: 400, background: '#F1EEE9', borderRadius: 22, padding: '16px 18px', boxSizing: 'border-box'}}>
                    <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                      <div style={{width: 34, height: 42, borderRadius: 5, background: '#6C9BD8'}} />
                      <div>
                        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 26, color: C.ink}}>Q4_update_v3.docx</div>
                        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 19, color: C.muted}}>2 pages</div>
                      </div>
                    </div>
                    {[1, 0.92, 0.97, 0.7, 0.88].map((w, k) => (
                      <div key={k} style={{height: 9, borderRadius: 5, background: '#D6CFC4', marginTop: 10, width: `${w * 100}%`}} />
                    ))}
                  </div>
                </CrossedOff>
              </div>
              {/* three bullets */}
              <div style={{display: 'flex', justifyContent: 'flex-end', opacity: bul, translate: `0px ${(1 - bul) * 24}px`, scale: String(0.92 + 0.08 * bul), transformOrigin: 'right bottom'}}>
                <div style={{background: C.amber, borderRadius: 24, padding: '16px 22px'}}>
                  {BULLETS.map((b, k) => (
                    <div key={b} style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: SANS, fontWeight: 800, fontSize: 33, color: C.ink, lineHeight: 1.45, opacity: ez(t, 4.15 + k * 0.18, 0.3)}}>
                      <div style={{width: 10, height: 10, borderRadius: 5, background: C.ink}} />
                      {b}
                    </div>
                  ))}
                </div>
              </div>
              <Msg p={reply} size={32}>
                Perfect, thanks.
              </Msg>
            </div>
          </div>
        </div>
        <Pill p={pill} bg={C.green} size={26} style={{left: 330, top: 1080}}>
          Read in 10 seconds
        </Pill>
      </Push>
      <Sfx at={0.55} name="pop" volume={0.16} />
      <Sfx at={4.05} name="send" volume={0.2} />
      <Sfx at={5.55} name="snip" volume={0.2} />
      <Sfx at={6.3} name="blip" volume={0.2} />
      <Sfx at={6.5} name="ping" volume={0.2} />
      <Caps
        top={1290}
        caps={[
          {text: 'Move three: match how they read.', start: 0.62, end: 3.05, key: 'read.', se: 2.55},
          {text: 'If they live on their phone, send three bullets,', start: 3.08, end: 5.48, key: 'three bullets,', se: 5.26},
          {text: 'not a two-page doc.', start: 5.5, end: 7.4, key: 'two-page', se: 6.46},
        ]}
      />
    </Paper>
  );
};
