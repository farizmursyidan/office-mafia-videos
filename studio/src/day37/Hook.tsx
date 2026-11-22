import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Circle} from '@remotion/rough-notation';
import {C, SANS} from '../theme';
import {Sfx} from '../components';
import {Person} from '../characters';
import {CL, Camera, Caps, Floor, INOUT, KAREN, Mark, Paper, Pill, RAJ, YOU, card, ez, useT} from './kit';

/* 1. Hook: from frame 0 the boss stands next to Raj, who has a gold "Favorite" star floating over his head.
   You stand on the left. On "It isn't you" a small red "Not you" tag lands over you. Then a scoreboard shows
   You 12 tasks done vs Raj 5, Raj's star gets circled and a red "Not about the work" pill lands. */
const POP = Easing.bezier(0.3, 1.5, 0.5, 1);

const Star: React.FC<{size?: number}> = ({size = 90}) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    <path d="M20 3 L25 15 L38 15.5 L28 24 L31.5 37 L20 29.5 L8.5 37 L12 24 L2 15.5 L15 15 Z" fill={C.amber} stroke="#B9862A" strokeWidth={1.5} strokeLinejoin="round" />
  </svg>
);

const Bar: React.FC<{label: string; n: number; max: number; p: number; color: string}> = ({label, n, max, p, color}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 16}}>
    <div style={{width: 110, fontFamily: SANS, fontWeight: 900, fontSize: 34, color: C.ink}}>{label}</div>
    <div style={{flex: 1, height: 40, borderRadius: 12, background: '#F1EEE9', overflow: 'hidden'}}>
      <div style={{width: `${(n / max) * 100 * p}%`, height: '100%', background: color, borderRadius: 12}} />
    </div>
    <div style={{width: 70, textAlign: 'right', fontFamily: SANS, fontWeight: 900, fontSize: 34, color: C.ink}}>{Math.round(n * p)}</div>
  </div>
);

export const Hook: React.FC = () => {
  const {t} = useT();
  const star = interpolate(t, [0, 0.35], [0.75, 1], {...CL, easing: POP});
  const starFloat = Math.sin(t * 2.2) * 8;
  const glow = 0.5 + 0.5 * Math.sin(t * 3);
  const notYou = interpolate(t, [2.3, 2.65], [0, 1], {...CL, easing: POP});
  const board = ez(t, 3.35, 0.5);
  const bars = interpolate(t, [3.6, 4.4], [0, 1], {...CL, easing: INOUT});
  const ring = interpolate(t, [4.5, 5.1], [0, 1], {...CL, easing: INOUT});
  const pill = interpolate(t, [4.75, 5.1], [0, 1], {...CL, easing: POP});
  const breathe = (k: number) => Math.sin(t * 2.4 + k) * 2;
  // the boss leans toward Raj, a small approving gesture
  const bossArm = interpolate(t, [0.2, 0.9], [20, 62], {...CL, easing: INOUT});
  return (
    <Paper>
      <Mark />
      <Camera
        shots={[
          {t: 0, x: 600, y: 860, z: 1.07},
          {t: 2.2, x: 540, y: 860, z: 1.0},
          {t: 3.4, x: 540, y: 700, z: 1.0},
          {t: 5.6, x: 540, y: 700, z: 1.03},
        ]}
      >
        <AbsoluteFill>
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
            <Floor />
            <Person x={210} y={1180} scale={1.2} facing={1} armL={6} armR={4} bob={breathe(0)} {...YOU} />
            <Person x={590} y={1180} scale={1.2} facing={1} armL={8} armR={6} bob={breathe(1.1)} {...RAJ} />
            <Person x={880} y={1180} scale={1.25} facing={-1} armL={bossArm} armR={4} bob={breathe(2.2)} {...KAREN} />
          </svg>
          {/* favorite star over Raj */}
          <div style={{position: 'absolute', left: 590 - 40, top: 650 + starFloat, width: 340, display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 30, transformOrigin: '50px 50%', scale: String(star)}}>
            <div style={{filter: `drop-shadow(0 0 ${10 + 14 * glow}px rgba(224,169,59,0.8))`}}>
              <Circle color={C.red} strokeWidth={5} iterations={1} seed={7} padding={{top: 8, bottom: 8, left: 8, right: 8}} progress={ring}>
                <Star size={80} />
              </Circle>
            </div>
            <div style={{background: C.ink, color: C.amber, fontFamily: SANS, fontWeight: 900, fontSize: 26, letterSpacing: 2, padding: '6px 16px', borderRadius: 999}}>FAVORITE</div>
          </div>
          {/* "Not you" tag over you */}
          <div style={{position: 'absolute', left: 210 - 90, top: 712, width: 180, display: 'flex', justifyContent: 'center', opacity: notYou, scale: String(0.7 + 0.3 * notYou)}}>
            <div style={{background: C.white, color: C.red, border: `4px solid ${C.red}`, fontFamily: SANS, fontWeight: 900, fontSize: 30, padding: '6px 18px', borderRadius: 999, whiteSpace: 'nowrap'}}>Not you</div>
          </div>
        </AbsoluteFill>
        {/* scoreboard */}
        <div style={{...card, top: 375, height: 240, padding: '20px 40px', boxSizing: 'border-box', opacity: board, translate: `0px ${(1 - board) * -40}px`}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: C.muted, height: 56, display: 'flex', alignItems: 'center'}}>TASKS DONE THIS MONTH</div>
          <Bar label="You" n={12} max={12} p={bars} color={C.amber} />
          <Bar label="Raj" n={5} max={12} p={bars} color="#8FB98E" />
        </div>
      </Camera>
      <Pill p={pill} bg={C.red} size={30} style={{right: 105, top: 388}}>
        Not about the work
      </Pill>
      <Sfx at={0.05} name="ping" volume={0.18} />
      <Sfx at={2.3} name="hit" volume={0.2} />
      <Sfx at={3.35} name="whoosh" volume={0.14} />
      <Sfx at={4.5} name="snip" volume={0.18} />
      <Sfx at={4.75} name="pop" volume={0.2} />
      <Caps
        top={1290}
        caps={[
          {text: 'Your boss has a favorite on the team.', start: 0.2, end: 2.2, key: 'favorite', se: 1.91},
          {text: "It isn't you.", start: 2.25, end: 3.38, key: 'you.', se: 3.1},
          {text: 'And it has nothing to do with your work.', start: 3.42, end: 5.6, key: 'nothing', se: 5.15},
        ]}
      />
    </Paper>
  );
};
