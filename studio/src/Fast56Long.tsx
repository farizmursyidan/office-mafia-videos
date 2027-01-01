import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {Sfx} from './components';
import {SANS} from './theme';
import {BG, BigCaps, Cuts, POP, Shot, Sticker, ez, useT} from './fast/kit';
import {Person, SK, Txt, handAt} from './fast/stick';
import {Av, Big, Ding, FY, List, Msg, P, Row, S1, S10, S11, S12, S13, S14, S17, S18, S2, S3, S4, S5, S6, S7, S8, S9, Small, Stamp} from './Fast56';
import data from './fast/day56.json';

/* Day 56, "The Planning Chat", fast style, about one minute: 7 steps, a new shot about every 1.2 s.
   Cut times hang on the caption lines (at(line, fraction)), so a new voice take only needs a new json. */
const L = data.lines;
export const LONG56_DURATION = data.duration;
const at = (i: number, k = 0) => Math.max(0, L[i].start + (L[i].end - L[i].start) * k - 0.05);
type R = React.FC;

export const X: React.FC<{a?: number}> = ({a = 0.3}) => {
  const t = useT();
  const p = ez(t, a, 0.1);
  const q = ez(t, a + 0.08, 0.1);
  const o = {stroke: BG.red, strokeWidth: 54, strokeLinecap: 'round', pathLength: 1, strokeDasharray: '1 1'} as const;
  return <g><path d="M250,450 L830,1130" {...o} strokeDashoffset={1 - p} opacity={p ? 1 : 0} /><path d="M830,450 L250,1130" {...o} strokeDashoffset={1 - q} opacity={q ? 1 : 0} /></g>;
};
/** One big character with a bubble */
export const One: React.FC<{bg: string; who: string; mood: any; say?: string; say2?: string; at2?: number; up?: boolean; k?: number; c?: string; slide?: [number, number]; rays?: string; kids?: React.ReactNode}> = ({bg, who, mood, say, say2, at2 = 0.5, up, k = 1.35, c, slide, rays, kids}) => {
  const t = useT();
  const w = Math.sin(t * 24) * 16;
  return (
    <Shot bg={bg} rays={rays} slide={slide} shake={[0.04]}>
      <Person x={530} y={FY + (k - 1) * 620} k={k} shirt={who} mood={mood} look={0.2} brow={mood === 'shock' ? 1 : 0} front={up ? {x: 190, y: -40 + w} : {x: 130, y: 210 + w * 0.4}} back={up ? {x: -190, y: -40 - w} : {x: -130, y: 210}} seed={2} />
      {say ? <Ding x={540} y={390} at={0.04} text={say} c={c} /> : null}
      {say2 ? <Ding x={800} y={530} at={at2} text={say2} c="#ffe9ad" /> : null}
      {kids}
    </Shot>
  );
};
const NoPurpose: R = () => <One bg={BG.navy} who={'#5b86c4'} mood="worried" up say="Oh. Sorry!" slide={[700, 0]} />;
const Names: R = () => (
  <Shot bg={BG.amber} slide={[0, 800]} push={0.1}>
    <Big title="ADD PEOPLE" y={330}>
      <Row y={490} c={P.boss} name="BOSS" at={0.05} />
      <Row y={660} c={P.mate} name="TEAMMATE" at={0.35} />
      <Row y={830} c={P.fin} name="FINANCE" at={0.65} />
    </Big>
  </Shot>
);
const Nah: R = () => <One bg={BG.red} who={P.boss} mood="flat" say="Anyone else?" say2="Nah." at2={0.45} k={1.6} />;
const Look: R = () => {
  const t = useT();
  const h = handAt(470, FY + 90, 1.35, 1, {x: 60, y: -110});
  return (
    <Shot bg={BG.cream} rays="#b08a3a" from={1.35}>
      <Person x={470} y={FY + 90} k={1.35} shirt={P.you} front={{x: 60, y: -110}} mood="smug" look={0.4} />
      <g transform={`rotate(${Math.sin(t * 9) * 5} ${h.x} ${h.y})`}>
        <path d={`M${h.x},${h.y + 40} V${h.y - 40}`} stroke={SK.ink} strokeWidth={34} strokeLinecap="round" />
        <circle cx={h.x - 4} cy={h.y - 140} r={104} fill="#cfe4ff" opacity={0.55} />
        <circle cx={h.x - 4} cy={h.y - 140} r={104} fill="none" stroke={SK.ink} strokeWidth={22} />
      </g>
      <Stamp x={560} y={1150} at={0.4} text="CHECK" c={SK.green} size={120} />
    </Shot>
  );
};
const Board: React.FC<{bg: string; title: string; rows: [string, string][]; c?: string; gap?: number}> = ({bg, title, rows, c = SK.red, gap = 0.3}) => {
  const t = useT();
  return (
    <Shot bg={bg} slide={[-800, 0]}>
      <rect x={96} y={384} width={920} height={790} rx={40} fill="#000" opacity={0.22} />
      <rect x={72} y={358} width={920} height={790} rx={40} fill="#fff" stroke={SK.ink} strokeWidth={14} />
      <path d="M79,398 a33,33 0 0 1 33,-33 h840 a33,33 0 0 1 33,33 v124 h-906 Z" fill={c} />
      <Txt x={532} y={476} size={80} anchor="middle" color="#fff">{title}</Txt>
      {rows.map(([n, who], i) => {
        const p = ez(t, 0.1 + i * gap, 0.16, POP);
        return p <= 0 ? null : (
          <g key={n} transform={`translate(0 ${640 + i * 185}) scale(1 ${p})`}>
            <Txt x={130} y={26} size={74}>{n}</Txt>
            <path d="M590,0 h110 m-34,-30 l34,30 l-34,30" stroke={SK.ink} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <Av x={850} y={0} c={who} r={66} />
          </g>
        );
      })}
    </Shot>
  );
};
const WhoGot: R = () => <Board bg={BG.navy} title="THIS WEEK" rows={[['Launch', P.mate], ['Budget', P.fin], ['Hiring', P.mate]]} gap={0.22} />;
const Heard: R = () => <One bg={BG.red} who={P.you} mood="shock" say="Wait. What launch?" k={1.7} />;
const Twice: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.ink} rays="#ffc745" from={1.3} shake={[0.05, 0.5]}>
      {['LAUNCH', 'BUDGET'].map((c, i) => {
        const p = ez(t, i * 0.4, 0.16, POP);
        return p <= 0 ? null : (
          <g key={c} transform={`translate(${390 + i * 260} ${640 + i * 190}) rotate(${i ? 7 : -9}) scale(${p})`}>
            <rect x={-240} y={-90} width={480} height={180} rx={26} fill="#ffc745" stroke="#fff" strokeWidth={12} />
            <Txt x={0} y={34} size={96} anchor="middle">{c}</Txt>
          </g>
        );
      })}
      <Stamp x={540} y={1080} at={0.5} text="TWICE" size={150} />
    </Shot>
  );
};
const Door: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.green} slide={[700, 0]}>
      <rect x={470} y={520} width={480} height={1180} fill="#fff3c4" stroke={SK.ink} strokeWidth={16} />
      <rect x={500} y={550} width={420} height={1132} fill="#8a5a34" stroke={SK.ink} strokeWidth={12} />
      <rect x={550} y={680} width={320} height={120} rx={14} fill="#fff" stroke={SK.ink} strokeWidth={10} />
      <Txt x={710} y={758} size={54} anchor="middle">PLANNING</Txt>
      <circle cx={550} cy={1160} r={26} fill="#ffc745" stroke={SK.ink} strokeWidth={9} />
      <Person x={240} y={FY} k={1.08} shirt={P.you} front={{x: 190, y: 90 + Math.sin(t * 34) * 24}} mood="worried" look={0.9} />
      <Ding x={720} y={400} at={0.1} text="ha ha!" />
    </Shot>
  );
};
const Why: R = () => (
  <Shot bg={BG.navy} slide={[0, 800]} shake={[0.55]}>
    <Big title="BOSS" y={130}><Msg y={470} at={0} cps={60} size={84} lines={["Why wasn't", 'I added?']} /></Big>
    <X a={0.5} />
  </Shot>
);
const Excuse: R = () => <One bg={BG.red} rays="#000" who={'#5b86c4'} mood="mad" say="Excuse me?" k={1.7} />;
const Dodge: R = () => (
  <Shot bg={BG.navy} slide={[0, 800]}>
    <Big title="BOSS" y={150}>
      <Msg y={440} at={-1} size={70} lines={['Can you add me?']} />
      <Msg y={640} at={0.12} cps={60} size={70} mine={false} lines={["Hmm. I'll get", 'back to you...']} />
    </Big>
  </Shot>
);
const Reason: R = () => <One bg={BG.amber} who={P.you} mood="smug" up kids={<Stamp x={540} y={440} at={0.05} text="A REASON" c={SK.green} size={120} />} />;
const Asked: R = () => (
  <Shot bg={BG.cream} rays="#b08a3a" from={1.25}>
    <Person x={540} y={FY + 110} k={1.2} shirt={P.you} mood="worried" look={0.2} front={{x: 150, y: -60}} back={{x: -150, y: -60}} />
    <Ding x={250} y={500} at={0.02} text="Budget?" />
    <Ding x={800} y={560} at={0.3} text="Budget??" c="#ffe9ad" />
    <Ding x={520} y={385} at={0.6} text="The budget?!" />
  </Shot>
);
const Context: R = () => (
  <Shot bg={BG.navy} slide={[0, 700]} push={0.1}>
    <Big title="BOSS" y={130}>
      <Msg y={440} at={-1} size={58} lines={['People keep asking', 'me about the budget,']} />
      <Msg y={690} at={0.02} cps={60} size={68} lines={["and I don't have", 'the context.']} />
    </Big>
  </Shot>
);
const Pile: R = () => {
  const t = useT();
  const n = Math.min(7, Math.floor(t / 0.13) + 1);
  return (
    <Shot bg={BG.red} slide={[-700, 0]} shake={[0.4, 0.8]}>
      <Person x={360} y={FY + 40} k={1.2} shirt={'#5b86c4'} mood="sad" look={0.7} brow={1} front={{x: 170, y: 120}} back={{x: -140, y: -130}} />
      {Array.from({length: n}, (_, i) => (
        <g key={i} transform={`translate(${780 + (i % 2 ? 16 : -14)} ${1230 - i * 92}) rotate(${i % 2 ? 3 : -3})`}>
          <rect x={-190} y={-42} width={380} height={84} rx={12} fill="#fff" stroke={SK.ink} strokeWidth={10} />
          <Txt x={0} y={18} size={48} anchor="middle">{['ask', 'reply', 'explain', 'forward', 'repeat', 'ask again', 'sigh'][i]}</Txt>
        </g>
      ))}
    </Shot>
  );
};
const Sit: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.ink} rays="#6f7bd6" from={1.25} shake={[0.5]}>
      <Person x={520} y={FY + 90} k={1.35} shirt={P.you} mood="flat" look={0} lean={-14} />
      {[0, 1, 2].map((i) => <Txt key={i} x={700 + i * 70} y={640 - i * 90 - ((t * 60) % 40)} size={80 + i * 26} color="#fff">z</Txt>)}
      <X a={0.38} />
    </Shot>
  );
};
const Scroll: R = () => {
  const t = useT();
  const M: [string, string, number][] = [['Launch is March?', P.mate, 560], ['Yes. March.', P.boss, 420], ['Who owns budget?', P.fin, 580], ['Finance does.', P.boss, 470], ['I can help', P.mate, 400], ['Hiring in Q2', P.boss, 440], ['ok!', P.fin, 210], ['Deck by Friday', P.boss, 500], ['On it', P.mate, 260], ['Two new roles', P.boss, 480], ['nice', P.fin, 240], ['Keep it quiet', P.boss, 460]];
  return (
    <Shot bg={BG.green} slide={[0, 800]}>
      <Big title="2027 PLANNING" y={200}>
        <clipPath id="scr"><rect x={134} y={374} width={792} height={1500} /></clipPath>
        <g clipPath="url(#scr)">
          <g transform={`translate(0 ${-1250 + Math.min(t * 760, 1250)})`}>
            {M.map(([m, c, w], i) => (
              <g key={i} transform={`translate(0 ${470 + i * 175})`}>
                <Av x={214} y={0} c={c} r={44} />
                <rect x={284} y={-58} width={w + 40} height={116} rx={34} fill="#efe8da" stroke={SK.ink} strokeWidth={8} />
                <Txt x={318} y={20} size={58}>{m}</Txt>
              </g>
            ))}
          </g>
        </g>
      </Big>
    </Shot>
  );
};
const Decides: R = () => <One bg={BG.navy} who={'#5b86c4'} mood="flat" up say="We launch in March." k={1.6} />;
const Reacts: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.amber} slide={[700, 0]}>
      {[[200, P.fin, 1], [880, P.mate, -1], [540, '#c9762f', 1]].map(([x, c, f], i) => (
        <Person key={i} x={x as number} y={FY + (i === 2 ? 50 : 0)} k={i === 2 ? 1.1 : 1} shirt={c as string} facing={f as 1 | -1} mood="smile" front={{x: 130, y: -120 + Math.sin(t * 24 + i) * 22}} seed={i} />
      ))}
      <Ding x={210} y={520} at={0.02} text="+1" />
      <Ding x={860} y={520} at={0.14} text="Sure!" />
      <Ding x={540} y={400} at={0.26} text="Great!" c="#ffe9ad" />
    </Shot>
  );
};
const Opens: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.amber} slide={[-700, 0]} push={0.1}>
      {[[200, P.boss, 1], [880, P.fin, -1], [545, P.mate, 1]].map(([x, c, f], i) => {
        const r = {x: 120, y: 20 + Math.sin(t * 20 + i * 2) * 10};
        const k = i === 2 ? 1.1 : 1;
        const y = FY + (i === 2 ? 50 : 0);
        const h = handAt(x as number, y, k, f as 1 | -1, r);
        return <g key={i}><Person x={x as number} y={y} k={k} shirt={c as string} facing={f as 1 | -1} front={r} mood="flat" look={0.7} seed={i} /><Small p={{x: h.x, y: h.y - 30}} rot={(f as number) * 8} k={k} /></g>;
      })}
      <Ding x={370} y={500} at={0.05} text="Where's the list?" />
      <Ding x={700} y={385} at={0.55} text="Here!" c="#ffe9ad" />
    </Shot>
  );
};
const YourList: R = () => <Shot bg={BG.green} from={1.4} push={0.1}><List names rowsAt={[-1, -1, -1]} nameAt={[-1, -1, -1]} /><Stamp x={600} y={1215} at={0.12} text="YOURS" c={SK.green} size={130} /></Shot>;
const Hall: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.cream} rays="#b08a3a" slide={[700, 0]}>
      <rect x={-300} y={FY - 10} width={1700} height={500} fill="#d9cba9" />
      {[-100, 340, 780, 1220].map((x) => <rect key={x} x={x - t * 190} y={560} width={250} height={1120} fill="#c9a877" stroke={SK.ink} strokeWidth={12} />)}
      <Person x={300} y={FY + 20} k={1.1} shirt={P.boss} walk={t * 11} mood="flat" look={0.8} front={{x: 120, y: 40}} />
      <Person x={720} y={FY + 20} k={1.1} shirt={P.mate} walk={t * 11 + 1.5} mood="smile" look={-0.4} />
      <Ding x={330} y={460} at={0.08} text="So, Friday?" />
      <Ding x={760} y={580} at={0.75} text="Deal." c="#ffe9ad" />
    </Shot>
  );
};
const Write: R = () => <One bg={BG.green} who={P.you} mood="smug" up k={1.45} kids={<Stamp x={540} y={420} at={0.04} text="WRITE IT" c={SK.navy} size={120} rot={-5} />} />;
const Agreed: R = () => (
  <Shot bg={BG.navy} slide={[0, 700]} push={0.07}>
    <Big y={130}>
      <Msg y={440} at={0} cps={40} size={70} lines={["Just so we don't", "lose it, here's what", 'we agreed: Friday.']} />
      <Msg y={800} at={1.25} size={70} mine={false} lines={['Perfect, thanks!']} />
    </Big>
  </Shot>
);
const Crown: R = () => {
  const t = useT();
  const d = (1 - ez(t, 0.3, 0.16)) * -420;
  return (
    <Shot bg={BG.amber} from={1.3} shake={[0.46]} push={0.1}>
      <Person x={530} y={2230} k={1.85} shirt={P.you} mood="smug" look={0.1} front={{x: 120, y: 190}} back={{x: -120, y: 190}} />
      <g transform={`translate(530 ${510 + d})`}><path d="M-150,80 L-176,-80 L-80,-10 L0,-116 L80,-10 L176,-80 L150,80 Z" fill="#ffd95e" stroke={SK.ink} strokeWidth={16} strokeLinejoin="round" /></g>
      <Stamp x={540} y={1170} at={0.8} text="LAST WORD" c={SK.green} size={110} rot={-4} />
    </Shot>
  );
};
const Seen: R = () => (
  <Shot bg={BG.red} slide={[0, 800]}>
    <Big title="BOSS" y={150}>
      <Msg y={440} at={-1} size={70} lines={['Can you add me?']} />
      <Txt x={880} y={636} size={42} anchor="end" color="#8a8379">Seen</Txt>
      <Msg y={690} at={0.25} size={70} lines={['Hey, any luck?']} />
      {useT() > 0.6 ? <Txt x={880} y={886} size={42} anchor="end" color="#8a8379">Seen</Txt> : null}
    </Big>
  </Shot>
);
const Stop: R = () => {
  const r = {x: 120, y: -10};
  const h = handAt(470, FY + 90, 1.35, 1, r);
  return <Shot bg={BG.ink} rays="#ff6a4d" from={1.3} shake={[0.2]}><Person x={470} y={FY + 90} k={1.35} shirt={P.you} mood="worried" look={0.5} front={r} /><Small p={{x: h.x, y: h.y - 40}} rot={8} k={1.7} /><X a={0.16} /></Shot>;
};
export const Two: React.FC<{bg: string; say: string; bossSays?: string; slide?: [number, number]; z?: number}> = ({bg, say, bossSays, slide, z}) => (
  <Shot bg={bg} slide={slide} from={z ?? 1.16} rays="#fff">
    <Person x={230} y={FY} k={1.12} shirt={P.you} front={{x: 180, y: 40}} mood="flat" look={0.8} />
    <Person x={850} y={FY} k={1.12} shirt={'#5b86c4'} facing={-1} mood={bossSays ? 'shock' : 'flat'} look={0.8} seed={4} />
    <Ding x={400} y={470} at={0.06} text={say} />
    {bossSays ? <Ding x={820} y={590} at={0.4} text={bossSays} c="#ffe9ad" /> : null}
  </Shot>
);
const Person1: R = () => <Two bg={BG.green} say="Got a minute?" slide={[-700, 0]} />;
const Part: R = () => (
  <Shot bg={BG.amber} from={1.3} push={0.12}>
    <Person x={520} y={2330} k={1.8} shirt={P.you} mood="flat" look={0.2} brow={0.6} front={{x: 140, y: 60}} />
    <Ding x={540} y={400} at={-1} text="Am I part of planning" />
    <Ding x={540} y={510} at={0.35} text="this year?" c="#ffe9ad" />
  </Shot>
);
const Uh: R = () => <One bg={BG.navy} who={'#5b86c4'} mood="shock" say="Uh..." k={1.8} />;
const Jan: R = () => (
  <Shot bg={BG.green} slide={[-800, 0]}>
    <rect x={204} y={424} width={700} height={700} rx={40} fill="#000" opacity={0.2} />
    <rect x={180} y={396} width={700} height={700} rx={40} fill="#fff" stroke={SK.ink} strokeWidth={14} />
    <path d="M187,436 a33,33 0 0 1 33,-33 h620 a33,33 0 0 1 33,33 v140 h-686 Z" fill={SK.red} />
    <Txt x={530} y={524} size={100} anchor="middle" color="#fff">JANUARY</Txt>
    <path d="M360,830 l120,130 l230,-290" fill="none" stroke={SK.green} strokeWidth={60} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ez(useT(), 0.18, 0.2)} />
  </Shot>
);
const Review: R = () => (
  <Shot bg={BG.cream} rays="#b08a3a" from={1.3} shake={[0.35]}>
    <Person x={250} y={FY} k={1.1} shirt={P.you} mood="sad" look={0.9} brow={0.6} />
    <g transform="rotate(4 720 760)">
      <rect x={490} y={420} width={480} height={650} rx={22} fill="#fff" stroke={SK.ink} strokeWidth={13} />
      <Txt x={730} y={524} size={72} anchor="middle">REVIEW</Txt>
      {[610, 690].map((y) => <path key={y} d={`M550,${y} H910`} stroke="#cfc6b3" strokeWidth={16} strokeLinecap="round" />)}
    </g>
    <Stamp x={725} y={880} at={0.3} text="LATE" size={130} />
  </Shot>
);

const CUTS: [number, R, string?][] = [
  [0, S1], [at(0, 0.52), S2], [at(1), S3], [at(2), S4], [at(2, 0.55), S5],
  [at(3), NoPurpose], [at(4), Names], [at(4, 0.6), Nah],
  [at(5), Look], [at(7), WhoGot], [at(7, 0.5), Heard], [at(8), Twice], [at(9), Door],
  [at(10), S6], [at(10, 0.62), Why, 'keep'], [at(12), Excuse],
  [at(13), S7], [at(14), S8], [at(16), S9],
  [at(17), Dodge], [at(18), Reason], [at(19), Asked], [at(19, 0.55), Context], [at(20), Pile],
  [at(21), S10], [at(22), Sit], [at(23), Scroll], [at(24), Decides], [at(24, 0.5), Reacts],
  [at(25), S11], [at(25, 0.42), S12], [at(26), S13], [at(26, 0.62), S14], [at(27), Opens], [at(27, 0.68), YourList],
  [at(28), Hall], [at(29), Write], [at(30), Agreed], [at(32), Crown],
  [at(33), Seen], [at(34), Stop], [at(35), Person1], [at(36), Part], [at(36, 0.72), Uh], [at(37), Jan], [at(37, 0.6), Review],
  [at(38), S17], [at(39), S18],
];
const STEPS: [number, number, string][] = [
  [5, 10, 'CHECK'], [13, 17, 'ASK'], [17, 21, 'GIVE A REASON'], [23, 25, 'READ'], [25, 28, 'POST'], [28, 33, 'WRITE IT DOWN'], [33, 38, 'ASK IN PERSON'],
];
/** Step counter at the top: tells viewers how much is left, so they stay for the rest */
const Steps: R = () => {
  const t = useT();
  const i = STEPS.findIndex(([a, b]) => t >= at(a) && t < at(b));
  if (i < 0) return null;
  const k = ez(t, at(STEPS[i][0]), 0.2, POP);
  return (
    <div style={{position: 'absolute', top: 166, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, background: SK.ink, borderRadius: 999, padding: '12px 34px 12px 14px', scale: String(k), border: '6px solid #fff'}}>
        <span style={{background: '#ffc745', color: SK.ink, borderRadius: 999, padding: '4px 20px', fontFamily: SANS, fontWeight: 900, fontSize: 42}}>{i + 1}/7</span>
        <span style={{color: '#fff', fontFamily: SANS, fontWeight: 900, fontSize: 42, letterSpacing: -0.5}}>{STEPS[i][2]}</span>
      </div>
    </div>
  );
};
const HITS = [at(1, 0.3), at(8, 0.55), at(11, 0.45), at(12), at(22, 0.5), at(32, 0.4), at(34, 0.3), at(36, 0.72), at(37, 0.75)];

export const LONG56_CUTS = CUTS.map((c) => c[0]);
export const Fast56Long: React.FC = () => (
  <AbsoluteFill style={{background: SK.ink}}>
    <Audio src={staticFile('voice/day56.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day56fast.wav')} volume={0.17} />
    <Cuts cuts={CUTS.map(([t, C]) => ({at: t, el: <C />}))} end={LONG56_DURATION} />
    <Sticker lines={['New planning chat.', 'Everyone but YOU']} hl="YOU" until={at(1)} />
    <BigCaps lines={L} />
    <Steps />
    <div style={{position: 'absolute', top: 96, left: 0, right: 0, textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 32, letterSpacing: 8, color: '#fff', textShadow: '0 0 10px rgba(0,0,0,0.75), 0 2px 3px #000'}}>OFFICE MAFIA</div>
    {CUTS.map(([t], i) => <Sfx key={i} at={t} name={i % 3 === 1 ? 'pop' : 'whoosh'} volume={i % 3 === 1 ? 0.24 : 0.17} />)}
    {HITS.map((t, i) => <Sfx key={`h${i}`} at={t} name="hit" volume={0.34} />)}
    {STEPS.map(([a], i) => <Sfx key={`s${i}`} at={at(a) + 0.03} name="ping" volume={0.15} />)}
  </AbsoluteFill>
);
