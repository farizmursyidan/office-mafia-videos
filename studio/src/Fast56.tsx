import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {Sfx} from './components';
import {SANS} from './theme';
import {BG, BigCaps, Cuts, Line, OUT, POP, Shot, Sticker, ez, useT} from './fast/kit';
import {Person, Pt, SK, Txt, handAt} from './fast/stick';

/* "The Planning Chat", fast-paced pilot: 17.1 s, 17 shots. Same story as Day 56 (39 s, one room). */
export const FAST56_DURATION = 17.15;

const LINES: Line[] = [
  {text: 'Your team|has a|planning chat.', start: 0.045, end: 1.275, keys: ['planning', 'chat']},
  {text: "You're|not in it.", start: 1.435, end: 2.085, keys: ['not']},
  {text: "And that's where|this year's work|gets handed out.", start: 2.305, end: 4.095, keys: ['work', 'handed', 'out']},
  {text: "Don't get mad.", start: 4.335, end: 4.855, keys: ['mad']},
  {text: 'Send this.', start: 4.975, end: 5.645, keys: ['this']},
  {text: "Hey, I think|I'm missing|from the|planning chat.|Can you add me?", start: 5.805, end: 8.065, keys: ['missing', 'add', 'me']},
  {text: 'Then this week,', start: 8.365, end: 9.085, keys: ['week']},
  {text: 'post something|they need.', start: 9.185, end: 10.315, keys: ['they', 'need']},
  {text: "Here's what|our side owes|in January,|and who's on it.", start: 10.475, end: 12.595, keys: ['january', "who's"]},
  {text: "Now they'd notice|if you left.", start: 12.875, end: 14.045, keys: ['notice', 'left']},
  {text: 'Ever been|left out|like this?', start: 14.325, end: 15.395, keys: ['left', 'out']},
  {text: 'Go check.|Because I bet...', start: 15.575, end: 17.07, keys: ['check']},
];

export const P = {boss: SK.navy, mate: SK.green, fin: SK.purple, you: SK.red};
export const FY = 1690; // feet, behind the captions

export const Av: React.FC<{x: number; y: number; c: string; r?: number}> = ({x, y, c, r = 46}) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={c} stroke={SK.ink} strokeWidth={9} />
    <circle cx={x} cy={y - r * 0.16} r={r * 0.44} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
  </g>
);
export const Small: React.FC<{p: Pt; rot?: number; k?: number}> = ({p, rot = 0, k = 1}) => (
  <g transform={`translate(${p.x} ${p.y}) rotate(${rot}) scale(${k})`}>
    <rect x={-44} y={-98} width={88} height={150} rx={16} fill={SK.ink} />
    <rect x={-33} y={-84} width={66} height={116} rx={6} fill="#a9c8ef" />
  </g>
);
export const Ding: React.FC<{x: number; y: number; at: number; text: string; c?: string}> = ({x, y, at, text, c = '#fff'}) => {
  const p = ez(useT(), at, 0.16, POP);
  const w = text.length * 32 + 60;
  return p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <path d={`M-20,40 L0,86 L26,40 Z`} fill={c} stroke={SK.ink} strokeWidth={9} strokeLinejoin="round" />
      <rect x={-w / 2} y={-44} width={w} height={90} rx={30} fill={c} stroke={SK.ink} strokeWidth={9} />
      <rect x={-18} y={32} width={42} height={12} fill={c} />
      <Txt x={0} y={18} size={50} anchor="middle">{text}</Txt>
    </g>
  );
};
/** A phone filling the frame; children are drawn inside its screen (screen x 150..930, from y 300) */
export const Big: React.FC<{title?: string; y?: number; children?: React.ReactNode}> = ({title = '2027 PLANNING', y = 0, children}) => (
  <g transform={`translate(0 ${y})`}>
    <rect x={124} y={176} width={860} height={1900} rx={96} fill="#000" opacity={0.25} />
    <rect x={100} y={150} width={860} height={1900} rx={96} fill={SK.ink} />
    <rect x={134} y={186} width={792} height={1900} rx={66} fill="#fffdf7" />
    <path d="M134,252 a66,66 0 0 1 66,-66 h660 a66,66 0 0 1 66,66 v118 h-792 Z" fill={SK.navy} />
    <Txt x={200} y={318} size={62} color="#fff">{title}</Txt>
    {children}
  </g>
);
export const Row: React.FC<{y: number; c: string; name: string; tag?: string; at: number; ghost?: boolean}> = ({y, c, name, tag, at, ghost}) => {
  const p = ez(useT(), at, 0.18, POP);
  return p <= 0 ? null : (
    <g transform={`translate(${(1 - p) * 400} 0)`}>
      <rect x={170} y={y - 74} width={720} height={148} rx={28} fill={ghost ? 'none' : '#efe8da'} stroke={ghost ? SK.red : SK.ink} strokeWidth={ghost ? 9 : 8} strokeDasharray={ghost ? '26 18' : undefined} />
      {ghost ? null : <Av x={250} y={y} c={c} />}
      <Txt x={ghost ? 530 : 326} y={y + 22} size={62} anchor={ghost ? 'middle' : 'start'} color={ghost ? SK.red : SK.ink}>{name}</Txt>
      {tag ? <Txt x={862} y={y + 16} size={40} anchor="end" color={SK.green}>{tag}</Txt> : null}
    </g>
  );
};
export const Stamp: React.FC<{x: number; y: number; at: number; text: string; c?: string; size?: number; rot?: number}> = ({x, y, at, text, c = SK.red, size = 130, rot = -8}) => {
  const t = useT();
  if (t < at) return null;
  const k = 1 + (1 - ez(t, at, 0.14)) * 1.3;
  const w = text.length * size * 0.67 + 70;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <rect x={-w / 2} y={-size * 0.72} width={w} height={size * 1.4} rx={20} fill="#fff" stroke={c} strokeWidth={16} />
      <Txt x={0} y={size * 0.34} size={size} anchor="middle" color={c}>{text}</Txt>
    </g>
  );
};

/* 1: three coworkers, phones buzzing. Same framing as the last shot, so the video loops. */
export const S1: React.FC = () => {
  const t = useT();
  const bz = Math.sin(t * 60) * 5;
  const who = [
    {x: 215, c: P.boss, f: 1 as const, k: 1.0, m: 'flat' as const},
    {x: 870, c: P.fin, f: -1 as const, k: 1.0, m: 'flat' as const},
    {x: 560, c: P.mate, f: 1 as const, k: 1.16, m: 'smile' as const},
  ];
  return (
    <Shot bg={BG.amber} from={1}>
      {who.map((w, i) => {
        const r = {x: 130, y: 60 + Math.sin(t * 22 + i * 2) * 14};
        const h = handAt(w.x, FY, w.k, w.f, r);
        return (
          <g key={i}>
            <Person x={w.x} y={FY} k={w.k} shirt={w.c} facing={w.f} front={r} mood={w.m} look={0.6} seed={i + 1} />
            <Small p={{x: h.x + bz, y: h.y - 30}} rot={w.f * 8} k={w.k} />
          </g>
        );
      })}
      <Ding x={230} y={560} at={-0.2} text="ping" />
      <Ding x={850} y={590} at={0.18} text="ping" />
    </Shot>
  );
};
/* 2: the member list fills up */
export const S2: React.FC = () => (
  <Shot bg={BG.navy} slide={[0, 900]} push={0.12}>
    <Big y={330}>
      <Row y={490} c={P.boss} name="BOSS" tag="in" at={0} />
      <Row y={660} c={P.mate} name="TEAMMATE" tag="in" at={0.12} />
      <Row y={830} c={P.fin} name="FINANCE" tag="in" at={0.24} />
    </Big>
  </Shot>
);
/* 3: your face, huge */
export const S3: React.FC = () => (
  <Shot bg={BG.red} from={1.5} shake={[0.22]} oy={900} push={0.16}>
    <Person x={500} y={3060} k={2.55} shirt={P.you} mood="shock" look={0.1} brow={1} seed={2} />
    <Stamp x={540} y={540} at={0.2} text="NOT IN" />
  </Shot>
);
/* 4: work flies from the boss to your teammate */
export const S4: React.FC = () => {
  const t = useT();
  const cards = ['LAUNCH', 'BUDGET', 'HIRING'];
  return (
    <Shot bg={BG.green} slide={[-700, 0]}>
      <Person x={210} y={FY} k={1.1} shirt={P.boss} front={{x: 180, y: -60 + Math.sin(t * 20) * 40}} mood="flat" look={0.8} />
      <Person x={890} y={FY} k={1.1} shirt={'#8fd19b'} facing={-1} front={{x: 150, y: 190}} back={{x: 110, y: 230}} mood="smile" look={0.6} seed={4} />
      {cards.map((c, i) => {
        const p = Math.max(0, Math.min(1, (t - i * 0.2) / 0.34));
        if (t < i * 0.2) return null;
        const x = 350 + p * 300;
        const y = 800 + p * 250 - Math.sin(p * Math.PI) * 330 - p * i * 104;
        return (
          <g key={c} transform={`translate(${x} ${y}) rotate(${(1 - p) * -70 + (i - 1) * 4})`}>
            <rect x={-165} y={-54} width={330} height={104} rx={18} fill="#ffc745" stroke={SK.ink} strokeWidth={10} />
            <Txt x={0} y={20} size={60} anchor="middle">{c}</Txt>
          </g>
        );
      })}
    </Shot>
  );
};
/* 5: you, with an empty list */
export const S5: React.FC = () => {
  const t = useT();
  const d = ez(t, 0.25, 0.25, POP);
  return (
    <Shot bg={BG.cream} rays="#b08a3a" from={1.25} push={0.1}>
      <Person x={300} y={FY} k={1.2} shirt={P.you} front={{x: 190, y: 120}} back={{x: -170, y: 110}} mood="worried" look={0.9} brow={0.5} />
      <g transform={`rotate(4 760 760)`}>
        <rect x={574} y={504} width={420} height={560} rx={24} fill="#000" opacity={0.2} />
        <rect x={556} y={484} width={420} height={560} rx={24} fill="#fff" stroke={SK.ink} strokeWidth={12} />
        <rect x={690} y={446} width={150} height={66} rx={14} fill={SK.amber} stroke={SK.ink} strokeWidth={10} />
        <Txt x={766} y={600} size={62} anchor="middle">YOUR WORK</Txt>
        {[690, 780].map((y) => <path key={y} d={`M610,${y} H${920}`} stroke="#cfc6b3" strokeWidth={12} strokeLinecap="round" strokeDasharray="26 24" />)}
        <g transform={`translate(766 925) scale(${d})`}><Txt x={0} y={40} size={170} anchor="middle" color={SK.red}>0</Txt></g>
      </g>
    </Shot>
  );
};
/* 6: don't get mad */
export const S6: React.FC = () => {
  const t = useT();
  const x1 = ez(t, 0.3, 0.1);
  const x2 = ez(t, 0.38, 0.1);
  return (
    <Shot bg={BG.ink} rays="#ff6a4d" from={1.3} shake={[0, 0.3]}>
      <Person x={530} y={2230} k={1.85} shirt={P.you} mood="mad" front={{x: 120, y: 30}} back={{x: -120, y: 30}} look={0.1} />
      {[-1, 1].map((d) => [0, 1, 2].map((i) => {
        const q = (t * 3 + i * 0.33) % 1;
        return <circle key={`${d}${i}`} cx={530 + d * (190 + q * 190)} cy={620 - q * 120} r={26 + q * 40} fill="#fff" opacity={0.9 * (1 - q)} />;
      }))}
      <path d="M250,420 L830,1130" stroke={BG.red} strokeWidth={54} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - x1} opacity={x1 ? 1 : 0} />
      <path d="M830,420 L250,1130" stroke={BG.red} strokeWidth={54} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - x2} opacity={x2 ? 1 : 0} />
    </Shot>
  );
};
/* 7: send this */
export const S7: React.FC = () => {
  const t = useT();
  const up = ez(t, 0.06, 0.22, POP);
  const r = {x: 190, y: 120 - up * 330};
  const h = handAt(430, FY + 80, 1.3, 1, r);
  return (
    <Shot bg={BG.amber} slide={[700, 0]}>
      <Person x={430} y={FY + 80} k={1.3} shirt={P.you} front={r} mood="smug" look={0.5} />
      <Small p={{x: h.x + 10, y: h.y - 60}} rot={10} k={2.1} />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = -2.2 + i * 0.42;
        const q = ez(t, 0.22, 0.2);
        return <path key={i} d={`M${h.x + Math.cos(a) * (190 + q * 40)},${h.y - 90 + Math.sin(a) * (190 + q * 40)} l${Math.cos(a) * 70 * q},${Math.sin(a) * 70 * q}`} stroke={SK.ink} strokeWidth={16} strokeLinecap="round" opacity={q} />;
      })}
    </Shot>
  );
};
export const Msg: React.FC<{y: number; lines: string[]; at: number; mine?: boolean; cps?: number; size?: number}> = ({y, lines, at, mine = true, cps = 46, size = 68}) => {
  const t = useT();
  if (t < at) return null;
  const k = ez(t, at, 0.15, POP);
  let left = Math.floor((t - at) * cps) + 6;
  const h = lines.length * size * 1.22 + 64;
  return (
    <g transform={`translate(${mine ? 890 : 170} ${y}) scale(${k})`}>
      <g transform={`translate(${mine ? -720 : 0} 0)`}>
        <rect width={720} height={h} rx={44} fill={mine ? '#ffc745' : '#e7dfcf'} stroke={SK.ink} strokeWidth={10} />
        {lines.map((l, i) => {
          const s = l.slice(0, Math.max(0, left));
          left -= l.length;
          return <Txt key={i} x={40} y={32 + size * (0.95 + i * 1.22)} size={size}>{s}</Txt>;
        })}
      </g>
    </g>
  );
};
/* 8 and 9: the message, then the ask in close-up */
export const S8: React.FC = () => (
  <Shot bg={BG.navy} slide={[0, 700]} push={0.06}>
    <Big title="BOSS" y={130}>
      <Msg y={440} at={0.02} cps={38} lines={['Hey, I think', "I'm missing from", 'the planning chat.']} />
    </Big>
  </Shot>
);
export const S9: React.FC = () => (
  <Shot bg={BG.navy} from={1.35} ox={540} oy={760} push={0.2}>
    <g transform="translate(540 760) scale(1.12) translate(-540 -760)">
      <Big title="BOSS" y={60}>
        <Msg y={420} at={-1} lines={["I'm missing from", 'the planning chat.']} />
        <Msg y={700} at={0} cps={60} size={76} lines={['Can you add me?']} />
      </Big>
    </g>
  </Shot>
);
/* 10: you're in */
export const S10: React.FC = () => (
  <Shot bg={BG.green} from={1.3} shake={[0.02]}>
    <Person x={540} y={FY + 110} k={1.3} shirt={P.you} front={{x: 190, y: -200}} back={{x: -190, y: -200}} mood="smile" look={0.1} />
    <Stamp x={540} y={420} at={0} text="ADDED" c={SK.green} size={140} rot={-5} />
  </Shot>
);
/* 11: this week */
export const S11: React.FC = () => {
  const t = useT();
  const fl = ez(t, 0.14, 0.16);
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
  const on = Math.min(4, Math.floor(Math.max(0, t - 0.16) / 0.1));
  return (
    <Shot bg={BG.cream} rays="#b08a3a" slide={[-800, 0]}>
      <rect x={126} y={416} width={860} height={700} rx={40} fill="#000" opacity={0.2} />
      <rect x={104} y={392} width={860} height={700} rx={40} fill="#fff" stroke={SK.ink} strokeWidth={14} />
      <path d="M111,432 a33,33 0 0 1 33,-33 h780 a33,33 0 0 1 33,33 v150 h-846 Z" fill={SK.red} />
      <Txt x={534} y={520} size={100} anchor="middle" color="#fff">JANUARY</Txt>
      {days.map((d, i) => (
        <g key={d} transform={`translate(${206 + i * 164} 780) scale(${i <= on && fl ? 1.08 : 1})`}>
          <rect x={-70} y={-110} width={140} height={220} rx={24} fill={i <= on && t > 0.14 ? SK.amber : '#efe8da'} stroke={SK.ink} strokeWidth={10} />
          <Txt x={0} y={17} size={47} anchor="middle">{d}</Txt>
        </g>
      ))}
    </Shot>
  );
};
/* 12: you post it, they look up */
export const S12: React.FC = () => {
  const t = useT();
  const sl = ez(t, 0.28, 0.12);
  const wow = t > 0.42;
  return (
    <Shot bg={BG.amber} shake={[0.38]} slide={[700, 0]}>
      <Person x={130} y={FY + 40} k={0.85} shirt={P.boss} mood={wow ? 'shock' : 'flat'} look={0.9} />
      <Person x={900} y={FY + 40} k={0.78} shirt={P.fin} facing={-1} mood={wow ? 'shock' : 'flat'} look={0.9} seed={5} />
      <Person x={360} y={FY + 60} k={1.15} shirt={P.you} front={{x: 215, y: -190 + sl * 60}} mood="smug" look={0.7} />
      <g transform={`translate(770 ${560 + (1 - sl) * -260}) rotate(${6 - sl * 3}) scale(${1.3 - sl * 0.3})`}>
        <rect x={-190} y={-210} width={380} height={440} rx={18} fill="#fff" stroke={SK.ink} strokeWidth={12} />
        <rect x={-190} y={-210} width={380} height={100} rx={18} fill={SK.green} stroke={SK.ink} strokeWidth={12} />
        <Txt x={0} y={-138} size={58} anchor="middle" color="#fff">THE PLAN</Txt>
        {[-50, 40, 130].map((y) => <g key={y}><rect x={-150} y={y - 28} width={50} height={50} rx={8} fill="#fff" stroke={SK.ink} strokeWidth={8} /><path d={`M-70,${y} H140`} stroke={SK.ink} strokeWidth={14} strokeLinecap="round" /></g>)}
      </g>
    </Shot>
  );
};
const TASKS = [
  {n: 'Client report', c: P.you, w: 'YOU'},
  {n: 'Budget sheet', c: P.fin, w: 'FIN'},
  {n: 'Team deck', c: P.mate, w: 'TEAM'},
];
export const List: React.FC<{names?: boolean; rowsAt: number[]; nameAt?: number[]}> = ({names, rowsAt, nameAt = []}) => {
  const t = useT();
  return (
    <g>
      <rect x={90} y={366} width={930} height={860} rx={40} fill="#000" opacity={0.25} />
      <rect x={66} y={340} width={930} height={860} rx={40} fill="#fff" stroke={SK.ink} strokeWidth={14} />
      <path d="M73,380 a33,33 0 0 1 33,-33 h850 a33,33 0 0 1 33,33 v130 h-916 Z" fill={SK.red} />
      <Txt x={120} y={462} size={76} color="#fff">JANUARY: OUR SIDE</Txt>
      {TASKS.map((k, i) => {
        const p = ez(t, rowsAt[i], 0.16, POP);
        const q = names ? ez(t, nameAt[i], 0.14, POP) : 0;
        return p <= 0 ? null : (
          <g key={k.n} transform={`translate(0 ${640 + i * 190}) scale(1 ${p})`}>
            <rect x={120} y={-40} width={80} height={80} rx={14} fill="#fff" stroke={SK.ink} strokeWidth={10} />
            <Txt x={236} y={26} size={76}>{k.n}</Txt>
            {q > 0 ? <g transform={`translate(890 0) scale(${q})`}><Av x={0} y={0} c={k.c} r={68} /></g> : null}
          </g>
        );
      })}
    </g>
  );
};
export const S13: React.FC = () => <Shot bg={BG.navy} slide={[0, 800]}><List rowsAt={[0.12, 0.42, 0.72]} /></Shot>;
export const S14: React.FC = () => (
  <Shot bg={BG.green} from={1.3} ox={640} oy={830} push={0.08}>
    <List names rowsAt={[-1, -1, -1]} nameAt={[0.05, 0.3, 0.55]} />
  </Shot>
);
/* 15: you walk off with your box, and everyone notices */
export const S15: React.FC = () => {
  const t = useT();
  const x = 640 + t * 330;
  const r = {x: 120, y: 130};
  return (
    <Shot bg={BG.cream} rays="#b08a3a" slide={[-700, 0]}>
      <Person x={130} y={FY} k={0.98} shirt={P.boss} mood="shock" look={0.9} front={{x: 170, y: -60}} />
      <Person x={350} y={FY} k={0.98} shirt={P.mate} mood="shock" look={0.9} seed={3} />
      <Person x={x} y={FY} k={1.15} shirt={P.you} walk={t * 13} front={r} back={{x: 90, y: 150}} mood="smile" look={0.6} />
      <g transform={`translate(${x + 190} ${FY - 690 + Math.sin(t * 13) * 10})`}>
        <rect x={-110} y={-80} width={230} height={160} rx={10} fill="#c98f4e" stroke={SK.ink} strokeWidth={12} />
        <path d="M-60,-80 v-70 M0,-80 v-110 M60,-80 v-50" stroke={SK.green} strokeWidth={22} strokeLinecap="round" />
      </g>
      <Ding x={270} y={500} at={0.16} text="WAIT!" c="#ffe9ad" />
    </Shot>
  );
};
export const S16: React.FC = () => {
  const t = useT();
  return (
    <Shot bg={BG.navy} from={1.4} shake={[0.05]} push={0.14}>
      <Person x={500} y={2420} k={2.0} shirt={'#5b86c4'} mood="shock" look={-0.1} brow={1} front={{x: 130, y: -130 + Math.sin(t * 30) * 12}} back={{x: -150, y: -130 + Math.cos(t * 30) * 12}} />
      <Ding x={540} y={350} at={0.02} text="WHO HAS THE LIST?" />
    </Shot>
  );
};
/* 17: the question */
export const S17: React.FC = () => {
  const t = useT();
  const on = Math.floor(t * 4) % 2 === 0;
  return (
    <Shot bg={BG.green} slide={[0, -700]}>
      <g><rect x={250} y={520} width={580} height={72} rx={36} fill={SK.ink} /><Txt x={540} y={570} size={40} anchor="middle" color="#ffc745">Full playbook: link in bio</Txt></g>
      <Person x={540} y={FY + 190} k={1.24} shirt={P.you} front={{x: 150, y: -190 + Math.sin(t * 16) * 26}} mood="flat" look={0.1} brow={0.8} />
      <g transform={`translate(0 ${(1 - ez(t, 0.1, 0.2, POP)) * -300})`}>
        <rect x={110} y={340} width={860} height={150} rx={75} fill="#fff" stroke={SK.ink} strokeWidth={12} />
        <Av x={196} y={415} c={P.you} />
        <Txt x={270} y={436} size={58} color="#8a8379">{'Tell me below'.slice(0, Math.floor(Math.max(0, t - 0.15) * 40))}</Txt>
        {on ? <rect x={270} y={382} width={7} height={66} fill={SK.ink} /> : null}
      </g>
    </Shot>
  );
};
/* 18: check your phone. Ends on amber, the colour of the first shot, so the loop is hard to see. */
export const S18: React.FC = () => {
  const t = useT();
  const load = t < 0.34;
  const blink = Math.floor(t * 7) % 2 === 0;
  return (
    <Shot bg={BG.amber} slide={[0, 900]} push={0.1} oy={1160}>
      <Big y={330}>
        {load ? <circle cx={530} cy={640} r={60} fill="none" stroke={SK.navy} strokeWidth={18} strokeDasharray="240 200" transform={`rotate(${t * 900} 530 640)`} /> : null}
        <Row y={490} c={P.boss} name="BOSS" tag="in" at={0.34} />
        <Row y={660} c={P.mate} name="TEAMMATE" tag="in" at={0.46} />
        {t < 1 || blink ? <Row y={830} c={P.you} name="YOU ???" at={0.78} ghost /> : null}
      </Big>
    </Shot>
  );
};

export const CUTS: {at: number; el: React.ReactNode}[] = [
  {at: 0, el: <S1 />},
  {at: 0.7, el: <S2 />},
  {at: 1.4, el: <S3 />},
  {at: 2.27, el: <S4 />},
  {at: 3.2, el: <S5 />},
  {at: 4.27, el: <S6 />},
  {at: 4.93, el: <S7 />},
  {at: 5.77, el: <S8 />},
  {at: 7.27, el: <S9 />},
  {at: 7.93, el: <S10 />},
  {at: 8.33, el: <S11 />},
  {at: 9.13, el: <S12 />},
  {at: 10.43, el: <S13 />},
  {at: 11.63, el: <S14 />},
  {at: 12.83, el: <S15 />},
  {at: 13.6, el: <S16 />},
  {at: 14.27, el: <S17 />},
  {at: 15.53, el: <S18 />},
];

const SFX: [number, string, number][] = [
  [0.02, 'ping', 0.22], [0.42, 'ping', 0.2], [0.7, 'pop', 0.25], [0.84, 'pop', 0.25], [0.96, 'pop', 0.25], [1.42, 'hit', 0.4], [1.62, 'hit', 0.45],
  [2.27, 'whoosh', 0.25], [2.47, 'snip', 0.2], [2.67, 'snip', 0.2], [3.2, 'whoosh', 0.22], [3.48, 'pop', 0.3], [4.27, 'hit', 0.4], [4.57, 'snip', 0.3], [4.93, 'whoosh', 0.28],
  [5.77, 'blip', 0.2], [7.27, 'blip', 0.22], [7.7, 'send', 0.3], [7.93, 'lock', 0.35], [8.33, 'whoosh', 0.25], [8.5, 'click', 0.3], [8.6, 'click', 0.3], [8.7, 'click', 0.3], [8.8, 'click', 0.3],
  [9.13, 'whoosh', 0.22], [9.5, 'hit', 0.45], [10.43, 'whoosh', 0.22], [10.55, 'pop', 0.25], [10.85, 'pop', 0.25], [11.15, 'pop', 0.25], [11.68, 'lock', 0.28], [11.93, 'lock', 0.28], [12.18, 'lock', 0.28],
  [12.83, 'whoosh', 0.25], [13.0, 'ring', 0.15], [13.62, 'hit', 0.4], [14.27, 'whoosh', 0.25], [15.53, 'whoosh', 0.25], [15.87, 'pop', 0.25], [15.99, 'pop', 0.25], [16.31, 'hit', 0.4],
];

export const Fast56: React.FC = () => (
  <AbsoluteFill style={{background: SK.ink}}>
    <Audio src={staticFile('voice/fast56.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_fast56.wav')} volume={0.2} />
    <Cuts cuts={CUTS} end={FAST56_DURATION} />
    <Sticker lines={['New planning chat.', 'Everyone but YOU']} hl="YOU" until={1.4} />
    <BigCaps lines={LINES} />
    <div style={{position: 'absolute', top: 96, left: 0, right: 0, textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 32, letterSpacing: 8, color: '#fff', textShadow: '0 0 10px rgba(0,0,0,0.75), 0 2px 3px #000'}}>OFFICE MAFIA</div>
    {SFX.map(([at, name, v], i) => <Sfx key={i} at={at} name={name} volume={v} />)}
  </AbsoluteFill>
);
