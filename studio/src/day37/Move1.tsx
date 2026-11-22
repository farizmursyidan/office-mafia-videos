import React from 'react';
import {Easing, interpolate} from 'remotion';
import {C, SANS} from '../theme';
import {Sfx} from '../components';
import {Av, CL, Caps, INOUT, KAREN, Label, Mark, Msg, Paper, Pill, Push, card, ez, useT} from './kit';

/* 3. Move 1: a 1:1 chat with the boss. You ask "What's the one thing you're worried about this quarter?",
   the boss answers "Honestly? Q4 churn." Then your to-do list reorders: "Churn analysis" moves to the top. */
const POP = Easing.bezier(0.3, 1.5, 0.5, 1);
const TODO = ['Update the team wiki', 'Clean up old tickets', 'Churn analysis'];

export const Move1: React.FC = () => {
  const {t} = useT();
  const chat = ez(t, 0.15, 0.5);
  const ask = ez(t, 3.45, 0.45);
  const typing = t > 4.9 && t < 5.5;
  const reply = ez(t, 5.5, 0.45);
  const list = ez(t, 0.35, 0.5);
  const move = interpolate(t, [6.6, 7.3], [0, 1], {...CL, easing: INOUT});
  const pill = interpolate(t, [7.2, 7.55], [0, 1], {...CL, easing: POP});
  const ROW = 62;
  const TOP = 70;
  // churn row goes from slot 2 to slot 0, the other two shift down one slot
  const y = (k: number) => {
    if (k === 2) return TOP + ROW * 2 * (1 - move);
    return TOP + ROW * (k + move);
  };
  return (
    <Paper>
      <Push>
        <Mark />
        <Label n="1/3" title="Ask what keeps them up" />
        {/* 1:1 chat */}
        <div style={{...card, top: 430, height: 410, padding: '20px 36px', boxSizing: 'border-box', opacity: chat, translate: `0px ${(1 - chat) * 40}px`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, paddingBottom: 16, borderBottom: '2px solid #EEEAE4'}}>
            <Av i="BO" bg={KAREN.shirt} size={52} />
            <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 34, color: C.ink}}>1:1 with your boss</div>
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16}}>
            <Msg p={ez(t, 0.6, 0.4)} size={33}>
              Got 15 minutes today?
            </Msg>
            <Msg p={ask} out size={33}>
              What's the one thing you're worried about this quarter?
            </Msg>
            {typing && (
              <div style={{display: 'flex', gap: 8, padding: '16px 24px', background: '#F1EEE9', borderRadius: 24, width: 'fit-content'}}>
                {[0, 1, 2].map((k) => (
                  <div key={k} style={{width: 12, height: 12, borderRadius: 6, background: C.muted, opacity: 0.4 + 0.6 * Math.abs(Math.sin(t * 6 + k))}} />
                ))}
              </div>
            )}
            {t >= 5.5 && (
              <Msg p={reply} size={33}>
                Honestly? Q4 churn.
              </Msg>
            )}
          </div>
        </div>
        {/* your to-do list */}
        <div style={{...card, top: 860, height: 290, padding: '22px 36px', boxSizing: 'border-box', opacity: list, translate: `0px ${(1 - list) * 40}px`}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 22, letterSpacing: 2, color: C.muted}}>YOUR TO-DO THIS WEEK</div>
          {TODO.map((item, k) => {
            const hot = k === 2;
            return (
              <div
                key={item}
                style={{
                  position: 'absolute',
                  left: 28,
                  right: 28,
                  top: y(k),
                  height: 54,
                  borderRadius: 14,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  padding: '0 16px',
                  background: hot ? `rgba(224,169,59,${0.12 + 0.3 * move})` : 'transparent',
                  fontFamily: SANS,
                  fontWeight: 800,
                  fontSize: 32,
                  color: hot ? C.ink : `rgba(20,20,20,${1 - 0.45 * move})`,
                  zIndex: hot ? 2 : 1,
                }}
              >
                <div style={{width: 30, height: 30, borderRadius: 8, border: `3px solid ${hot ? C.ink : C.muted}`, boxSizing: 'border-box'}} />
                {item}
              </div>
            );
          })}
        </div>
        <Pill p={pill} bg={C.green} size={26} style={{right: 110, top: 868}}>
          Work on that first
        </Pill>
      </Push>
      <Sfx at={0.3} name="blip" volume={0.22} />
      <Sfx at={0.6} name="pop" volume={0.16} />
      <Sfx at={3.45} name="send" volume={0.2} />
      <Sfx at={5.5} name="pop" volume={0.2} />
      <Sfx at={6.6} name="whoosh" volume={0.14} />
      <Sfx at={7.2} name="ping" volume={0.2} />
      <Caps
        top={1290}
        caps={[
          {text: 'Move one: find out what keeps them up at night.', start: 0.6, end: 3.4, key: 'up night.', se: 3.01},
          {text: 'Ask "What\'s the one thing you\'re worried about this quarter?"', start: 3.45, end: 6.55, key: 'worried', se: 6.18},
          {text: 'Then work on that first.', start: 6.6, end: 8.2, key: 'first.', se: 7.84},
        ]}
      />
    </Paper>
  );
};
