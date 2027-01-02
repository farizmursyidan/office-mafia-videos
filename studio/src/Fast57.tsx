import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {Sfx} from './components';
import {SANS} from './theme';
import {BG, BigCaps, Cuts, POP, Shot, Sticker, ez, useT} from './fast/kit';
import {Loop, Person, SK, Txt, handAt} from './fast/stick';
import {Av, Big, Ding, FY, Msg, P, Row, S17, Small, Stamp} from './Fast56';
import {One, Two, X} from './Fast56Long';
import data from './fast/day57.json';

/* Day 57, "The Slow Reply", fast style: 7 steps, a new shot about every 1.2 s.
   Cut times hang on the caption lines (at(line, fraction)). */
const L = data.lines;
export const FAST57_DURATION = data.duration;
const at = (i: number, k = 0) => Math.max(0, L[i].start + (L[i].end - L[i].start) * k - 0.05);
type R = React.FC;
const BOSS = '#5b86c4';

/** grey lines standing in for a long paragraph */
const Para: React.FC<{x: number; y: number; n: number; w?: number; gap?: number}> = ({x, y, n, w = 600, gap = 50}) => (
  <g>{Array.from({length: n}, (_, i) => <path key={i} d={`M${x},${y + i * gap} H${x + w * (i % 3 === 2 ? 0.7 : 1)}`} stroke="#b9b09d" strokeWidth={18} strokeLinecap="round" />)}</g>
);

/* 1: your teammate asks, the boss answers at once. The last shot repeats this frame, so the video loops. */
const Fastest: R = () => {
  const t = useT();
  const bz = Math.sin(t * 60) * 5;
  const r = {x: 150, y: 40 + Math.sin(t * 20) * 12};
  const h = handAt(250, FY, 1.12, 1, r);
  return (
    <Shot bg={BG.amber} from={1}>
      <Person x={250} y={FY} k={1.12} shirt={P.mate} front={r} mood="smile" look={0.6} seed={1} />
      <Small p={{x: h.x + bz, y: h.y - 30}} rot={8} k={1.12} />
      <Person x={840} y={FY} k={1.12} shirt={BOSS} facing={-1} front={{x: 140, y: 60}} mood="smile" look={0.7} seed={3} />
      <Ding x={290} y={560} at={-0.2} text="Can I ship it?" />
      <Ding x={800} y={590} at={0.3} text="Yes! Go." c="#ffe9ad" />
    </Shot>
  );
};
const Minutes: R = () => (
  <Shot bg={BG.navy} slide={[0, 900]} push={0.1}>
    <Big title="BOSS" y={330}>
      <Msg y={470} at={-1} size={64} lines={['Can I ship it?']} />
      <Msg y={630} at={0.12} mine={false} size={64} lines={['Yes! Go.']} />
    </Big>
    <Stamp x={560} y={1215} at={0.4} text="5 MIN" c={SK.green} size={110} />
  </Shot>
);
const Tuesday: R = () => (
  <Shot bg={BG.cream} slide={[0, 800]} push={0.08}>
    <Big title="BOSS" y={130}>
      <Msg y={440} at={-1} size={58} lines={['Quick question about', 'the Acme quote. I', 'was thinking we...']} />
      <Txt x={880} y={775} size={42} anchor="end" color="#8a8379">Seen Tue</Txt>
    </Big>
    <Stamp x={540} y={1100} at={0.3} text="TUESDAY" size={120} />
  </Shot>
);
const Hello: R = () => <One bg={BG.navy} who={P.you} mood="sad" say="Hello?" k={1.7} />;
const Sits: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.cream} rays="#b08a3a" from={1.25} push={0.1}>
      <Person x={290} y={FY} k={1.15} shirt={P.you} front={{x: 190, y: 120}} mood="flat" look={0.9} />
      <g transform="rotate(4 760 760)">
        <rect x={574} y={504} width={400} height={540} rx={24} fill="#000" opacity={0.2} />
        <rect x={556} y={484} width={400} height={540} rx={24} fill="#fff" stroke={SK.ink} strokeWidth={12} />
        <Txt x={756} y={590} size={52} anchor="middle">ACME QUOTE</Txt>
        <circle cx={756} cy={820} r={120} fill="#fff" stroke={SK.ink} strokeWidth={12} />
        <path d={`M756,820 L${756 + Math.sin(t * 12) * 90},${820 - Math.cos(t * 12) * 90}`} stroke={SK.red} strokeWidth={14} strokeLinecap="round" />
        <path d={`M756,820 L${756 + Math.sin(t * 1.5) * 60},${820 - Math.cos(t * 1.5) * 60}`} stroke={SK.ink} strokeWidth={16} strokeLinecap="round" />
      </g>
      <Stamp x={730} y={1130} at={0.35} text="STUCK" size={110} />
    </Shot>
  );
};
const Moves: R = () => {
  const t = useT();
  const cards = ['DEMO', 'BUDGET', 'DEAL'];
  return (
    <Shot bg={BG.amber} slide={[-700, 0]}>
      <Person x={210} y={FY} k={1.1} shirt={BOSS} front={{x: 180, y: -60 + Math.sin(t * 20) * 40}} mood="smile" look={0.8} />
      <Person x={890} y={FY} k={1.1} shirt={P.mate} facing={-1} front={{x: 150, y: 190}} back={{x: 110, y: 230}} mood="smile" look={0.6} seed={4} />
      {cards.map((c, i) => {
        if (t < i * 0.18) return null;
        const p = Math.max(0, Math.min(1, (t - i * 0.18) / 0.32));
        const x = 350 + p * 300;
        const y = 800 + p * 250 - Math.sin(p * Math.PI) * 330 - p * i * 104;
        return (
          <g key={c} transform={`translate(${x} ${y}) rotate(${(1 - p) * -70 + (i - 1) * 4})`}>
            <rect x={-150} y={-54} width={300} height={104} rx={18} fill="#8fd19b" stroke={SK.ink} strokeWidth={10} />
            <Txt x={0} y={20} size={60} anchor="middle">{c}</Txt>
          </g>
        );
      })}
    </Shot>
  );
};
const Likes: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.red} slide={[700, 0]} shake={[0.5]}>
      <Person x={230} y={FY} k={1.1} shirt={BOSS} front={{x: 170, y: 40}} mood="smile" look={0.8} />
      <Person x={860} y={FY} k={1.1} shirt={P.mate} facing={-1} mood="smug" look={0.8} seed={2} />
      {[0, 1, 2].map((i) => {
        const q = (t * 1.6 + i * 0.33) % 1;
        const x = 380 + q * 300;
        const y = 640 - Math.sin(q * Math.PI) * 140;
        return <path key={i} transform={`translate(${x} ${y}) scale(${0.8 + q * 0.5})`} d="M0,30 C-70,-20 -40,-70 0,-34 C40,-70 70,-20 0,30 Z" fill="#fff" stroke={SK.ink} strokeWidth={8} />;
      })}
      <X a={0.45} />
    </Shot>
  );
};
const Inbox: R = () => {
  const t = useT();
  const ok = ez(t, 0.45, 0.18, POP);
  return (
    <Shot bg={BG.cream} slide={[0, 800]}>
      <Big title="BOSS INBOX" y={130}>
        <rect x={170} y={450} width={720} height={330} rx={36} fill="#efe8da" stroke={SK.ink} strokeWidth={9} />
        <Para x={220} y={520} n={5} w={600} />
        <rect x={170} y={830} width={720} height={130} rx={36} fill="#efe8da" stroke={SK.ink} strokeWidth={9} />
        <Txt x={210} y={915} size={62}>Yes or no?</Txt>
        <g transform={`translate(800 895) scale(${ok})`}><circle r={52} fill={SK.green} stroke={SK.ink} strokeWidth={8} /><path d="M-24,2 l16,18 l32,-36" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g>
        {t > 0.6 ? <Txt x={860} y={760} size={44} anchor="end" color={SK.red}>later...</Txt> : null}
      </Big>
    </Shot>
  );
};
const EasyYes: R = () => <One bg={BG.green} who={BOSS} mood="smile" up say="Easy. Yes." k={1.6} />;
/* step 1: scroll up */
const ScrollUp: R = () => {
  const t = useT();
  const M: [string, boolean][] = [['Hi! Long story', true], ['Thanks!', false], ['One more thing', true], ['ok', false], ['About Acme...', true], ['Also, Friday', true], ['Sure', false], ['Quick question', true]];
  return (
    <Shot bg={BG.navy} slide={[0, 800]}>
      <Big title="BOSS" y={200}>
        <clipPath id="su57"><rect x={134} y={374} width={792} height={1500} /></clipPath>
        <g clipPath="url(#su57)">
          <g transform={`translate(0 ${Math.min(t * 900, 1100)})`}>
            {M.map(([m, mine], i) => (
              <g key={i} transform={`translate(0 ${-600 + i * 170})`}>
                <rect x={mine ? 380 : 180} y={-56} width={500} height={112} rx={34} fill={mine ? '#ffc745' : '#e7dfcf'} stroke={SK.ink} strokeWidth={8} />
                <Txt x={mine ? 414 : 214} y={20} size={56}>{m}</Txt>
              </g>
            ))}
          </g>
        </g>
      </Big>
    </Shot>
  );
};
const Three: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.amber} from={1.3} push={0.08}>
      {[0, 1, 2].map((i) => {
        const p = ez(t, 0.05 + i * 0.22, 0.16, POP);
        return p <= 0 ? null : (
          <g key={i} transform={`translate(${170 + i * 18} ${420 + i * 260}) rotate(${i % 2 ? 2 : -2}) scale(1 ${p})`}>
            <rect x={0} y={0} width={720} height={210} rx={36} fill="#fff" stroke={SK.ink} strokeWidth={10} />
            <circle cx={70} cy={105} r={46} fill={SK.ink} />
            <Txt x={70} y={128} size={64} anchor="middle" color="#ffc745">{String(i + 1)}</Txt>
            <Para x={150} y={70} n={3} w={500} gap={36} />
          </g>
        );
      })}
    </Shot>
  );
};
const WhereAsk: R = () => {
  const t = useT();
  const h = handAt(470, FY + 90, 1.35, 1, {x: 60, y: -110});
  return (
    <Shot bg={BG.cream} rays="#b08a3a" from={1.35}>
      <Person x={470} y={FY + 90} k={1.35} shirt={P.you} front={{x: 60, y: -110}} mood="worried" look={0.4} />
      <g transform={`rotate(${Math.sin(t * 9) * 5} ${h.x} ${h.y})`}>
        <path d={`M${h.x},${h.y + 40} V${h.y - 40}`} stroke={SK.ink} strokeWidth={34} strokeLinecap="round" />
        <circle cx={h.x - 4} cy={h.y - 140} r={104} fill="#cfe4ff" opacity={0.55} />
        <circle cx={h.x - 4} cy={h.y - 140} r={104} fill="none" stroke={SK.ink} strokeWidth={22} />
      </g>
      <Ding x={260} y={410} at={0.1} text="The ask?" />
    </Shot>
  );
};
const Bottom: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.navy} slide={[0, 800]} push={0.06}>
      <Big title="BOSS" y={130}>
        <rect x={170} y={440} width={720} height={640} rx={40} fill="#ffc745" stroke={SK.ink} strokeWidth={10} />
        <Para x={220} y={510} n={8} w={620} gap={56} />
        <rect x={210} y={960} width={620} height={90} rx={16} fill="#fff" />
        <Txt x={230} y={1022} size={54}>...by Friday?</Txt>
        <Loop cx={420} cy={1005} rx={260} ry={80} p={ez(t, 0.3, 0.3)} w={14} />
      </Big>
    </Shot>
  );
};
const Tldr: R = () => {
  const t = useT();
  const r = {x: 120, y: -10};
  const h = handAt(470, FY + 90, 1.35, 1, r);
  return (
    <Shot bg={BG.ink} rays="#6f7bd6" from={1.25} shake={[0.45]}>
      <Person x={470} y={FY + 90} k={1.35} shirt={BOSS} front={r} mood="flat" look={0.5} />
      <Small p={{x: h.x, y: h.y - 40}} rot={8} k={1.7} />
      {[0, 1, 2].map((i) => <Txt key={i} x={660 + i * 70} y={620 - i * 90 - ((t * 60) % 40)} size={80 + i * 26} color="#fff">z</Txt>)}
      <Ding x={300} y={440} at={0.15} text="Too long." c="#ffe9ad" />
    </Shot>
  );
};
/* step 2: question first */
const Flip: R = () => {
  const t = useT();
  const f = ez(t, 0.12, 0.3);
  const sx = Math.abs(Math.cos(f * Math.PI));
  const after = f > 0.5;
  return (
    <Shot bg={BG.amber} from={1.3} shake={[0.42]}>
      <g transform={`translate(540 800) scale(${sx} 1) translate(-540 -800)`}>
        <rect x={190} y={420} width={700} height={760} rx={40} fill="#fff" stroke={SK.ink} strokeWidth={14} />
        {after ? (
          <>
            <rect x={240} y={470} width={600} height={180} rx={24} fill={SK.green} />
            <Txt x={540} y={600} size={140} anchor="middle" color="#fff">?</Txt>
            <Para x={260} y={760} n={6} w={560} gap={62} />
          </>
        ) : (
          <>
            <Para x={260} y={520} n={7} w={560} gap={62} />
            <Txt x={540} y={1130} size={120} anchor="middle" color={SK.red}>?</Txt>
          </>
        )}
      </g>
    </Shot>
  );
};
const AskFirst: R = () => <One bg={BG.green} who={P.you} mood="smug" up k={1.45} kids={<Stamp x={540} y={440} at={0.05} text="ASK FIRST" c={SK.navy} size={110} rot={-5} />} />;
const Acme: R = () => (
  <Shot bg={BG.navy} slide={[0, 700]} push={0.06}>
    <Big title="BOSS" y={130}>
      <Msg y={440} at={0.02} cps={46} size={60} lines={['Can I send the Acme', 'quote on Friday?']} />
    </Big>
  </Shot>
);
const Enough: R = () => (
  <Shot bg={BG.cream} from={1.3} ox={540} oy={760} push={0.12}>
    <Big title="BOSS" y={130}>
      <Msg y={440} at={-1} size={60} lines={['Can I send the Acme', 'quote on Friday?', 'A yes is enough.']} />
      <Msg y={760} at={0.45} mine={false} size={70} lines={['Yes.']} />
    </Big>
  </Shot>
);
/* step 3: give a default */
const Hourglass: R = () => {
  const t = useT();
  const s = Math.min(1, t / 0.5);
  return (
    <Shot bg={BG.ink} rays="#ffc745" from={1.3}>
      <g transform={`translate(540 800) rotate(${Math.sin(t * 8) * 6})`}>
        <path d="M-200,-300 H200 L20,0 L200,300 H-200 L-20,0 Z" fill="#fff" stroke="#fff" strokeWidth={10} strokeLinejoin="round" />
        <path d={`M${-170 * (1 - s)},${-280 + 250 * s} H${170 * (1 - s)} L0,-10 Z`} fill="#ffc745" />
        <path d={`M-170,280 H170 L${170 * (1 - s * 0.8)},${280 - 200 * s} H${-170 * (1 - s * 0.8)} Z`} fill="#ffc745" />
        <rect x={-240} y={-340} width={480} height={50} rx={14} fill={SK.amber} stroke={SK.ink} strokeWidth={8} />
        <rect x={-240} y={290} width={480} height={50} rx={14} fill={SK.amber} stroke={SK.ink} strokeWidth={8} />
      </g>
      <Txt x={540} y={1250} size={70} anchor="middle" color="#fff">{'Seen'.slice(0, Math.floor(t * 10))}</Txt>
    </Shot>
  );
};
const Default: R = () => <One bg={BG.amber} who={P.you} mood="smug" up k={1.45} kids={<Stamp x={540} y={440} at={0.05} text="DEFAULT" c={SK.green} size={120} />} />;
const Thursday: R = () => (
  <Shot bg={BG.navy} slide={[0, 700]} push={0.05}>
    <Big title="BOSS" y={130}>
      <Msg y={440} at={0.02} cps={40} size={58} lines={["If I don't hear back", "by Thursday, I'll go", 'with the lower price.']} />
    </Big>
  </Shot>
);
const Cal: React.FC<{bg: string; title: string; c?: string; stamp?: string}> = ({bg, title, c = SK.red, stamp}) => (
  <Shot bg={bg} slide={[-800, 0]}>
    <rect x={204} y={424} width={700} height={700} rx={40} fill="#000" opacity={0.2} />
    <rect x={180} y={396} width={700} height={700} rx={40} fill="#fff" stroke={SK.ink} strokeWidth={14} />
    <path d="M187,436 a33,33 0 0 1 33,-33 h620 a33,33 0 0 1 33,33 v140 h-686 Z" fill={c} />
    <Txt x={530} y={524} size={92} anchor="middle" color="#fff">{title}</Txt>
    <path d="M360,830 l120,130 l230,-290" fill="none" stroke={SK.green} strokeWidth={60} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ez(useT(), 0.18, 0.2)} />
    {stamp ? <Stamp x={560} y={1160} at={0.45} text={stamp} c={SK.navy} size={90} /> : null}
  </Shot>
);
const ThuCal: R = () => <Cal bg={BG.green} title="THURSDAY" stamp="LOWER PRICE" />;
const Quiet: R = () => (
  <Shot bg={BG.cream} rays="#b08a3a" from={1.3} push={0.1}>
    <Person x={530} y={2230} k={1.85} shirt={BOSS} mood="flat" look={0.1} front={{x: 120, y: 190}} back={{x: -120, y: 190}} />
    <Ding x={860} y={430} at={0.02} text="..." />
    <Stamp x={540} y={1170} at={0.4} text="SILENCE = YES" c={SK.green} size={88} rot={-4} />
  </Shot>
);
/* step 4: copy their timing */
const Binos: R = () => {
  const t = useT();
  const r = {x: 100, y: -100};
  const hd = {x: 760, y: FY + 40 - 1.2 * 856};
  return (
    <Shot bg={BG.amber} slide={[700, 0]}>
      <Person x={250} y={FY} k={1.05} shirt={P.mate} front={{x: 140, y: 40 + Math.sin(t * 20) * 10}} mood="smile" look={0.6} />
      <Person x={760} y={FY + 40} k={1.2} shirt={P.you} facing={-1} front={r} back={{x: 30, y: -100}} mood="smug" look={0.2} seed={3} />
      <g transform={`translate(${hd.x - 90} ${hd.y - 10})`}>
        <circle cx={-52} cy={0} r={50} fill={SK.ink} stroke="#fff" strokeWidth={8} />
        <circle cx={52} cy={0} r={50} fill={SK.ink} stroke="#fff" strokeWidth={8} />
        <rect x={-20} y={-20} width={40} height={40} fill={SK.ink} />
      </g>
      <Ding x={300} y={470} at={0.3} text="ping" />
    </Shot>
  );
};
const Habits: R = () => {
  const t = useT();
  const rows = ['8 AM', 'TEAM CHAT', 'ONE LINE'];
  return (
    <Shot bg={BG.red} slide={[-800, 0]}>
      <rect x={96} y={384} width={900} height={760} rx={40} fill="#000" opacity={0.22} />
      <rect x={72} y={358} width={900} height={760} rx={40} fill="#fff" stroke={SK.ink} strokeWidth={14} />
      <path d="M79,398 a33,33 0 0 1 33,-33 h820 a33,33 0 0 1 33,33 v124 h-886 Z" fill={SK.green} />
      <Txt x={522} y={476} size={76} anchor="middle" color="#fff">THEY SEND</Txt>
      {rows.map((n, i) => {
        const p = ez(t, 0.1 + i * 0.25, 0.16, POP);
        return p <= 0 ? null : (
          <g key={n} transform={`translate(0 ${650 + i * 170}) scale(1 ${p})`}>
            <circle cx={170} cy={0} r={44} fill={SK.green} stroke={SK.ink} strokeWidth={8} />
            <path d="M150,2 l14,16 l28,-32" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
            <Txt x={250} y={26} size={74}>{n}</Txt>
          </g>
        );
      })}
    </Shot>
  );
};
const Clock: R = () => {
  const t = useT();
  const a = Math.min(1, t / 0.4);
  const hr = (-60 + a * 300) * (Math.PI / 180);
  return (
    <Shot bg={BG.cream} rays="#b08a3a" from={1.3} push={0.1}>
      <circle cx={540} cy={820} r={330} fill="#fff" stroke={SK.ink} strokeWidth={20} />
      {Array.from({length: 12}, (_, i) => {
        const b = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={540 + Math.sin(b) * 280} cy={820 - Math.cos(b) * 280} r={14} fill={SK.ink} />;
      })}
      <path d={`M540,820 L${540 + Math.sin(hr) * 170},${820 - Math.cos(hr) * 170}`} stroke={SK.ink} strokeWidth={30} strokeLinecap="round" />
      <path d={`M540,820 L540,${820 - 240}`} stroke={SK.red} strokeWidth={20} strokeLinecap="round" transform={`rotate(${a * 720} 540 820)`} />
      <Stamp x={540} y={1200} at={0.42} text="8 AM" c={SK.navy} size={110} />
    </Shot>
  );
};
const TeamChat: R = () => (
  <Shot bg={BG.green} slide={[0, 800]} push={0.08}>
    <Big title="TEAM CHAT" y={130}>
      <Msg y={460} at={0.05} mine={false} size={60} lines={['Morning! Yes, go', 'ahead with Friday.']} />
      <Txt x={880} y={735} size={40} anchor="end" color="#8a8379">8:02 AM</Txt>
    </Big>
  </Shot>
);
const Window: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.navy} from={1.25} push={0.08}>
      <rect x={180} y={420} width={720} height={800} fill="#cfe4ff" stroke="#fff" strokeWidth={20} />
      <circle cx={760} cy={560} r={70} fill="#ffc745" />
      <Person x={520} y={FY} k={1.15} shirt={P.you} mood="smug" look={0.1} front={{x: 150, y: -150 + Math.sin(t * 18) * 30}} />
      <path d="M540,420 V1220 M180,820 H900" stroke="#fff" strokeWidth={18} />
      <rect x={150} y={1200} width={780} height={50} rx={10} fill="#fff" />
    </Shot>
  );
};
/* step 5: write it back */
const GotReply: R = () => {
  const t = useT();
  const r = {x: 160, y: -60 + Math.sin(t * 30) * 8};
  const h = handAt(420, FY + 60, 1.25, 1, r);
  return (
    <Shot bg={BG.amber} slide={[700, 0]} shake={[0.1]}>
      <Person x={420} y={FY + 60} k={1.25} shirt={P.you} front={r} back={{x: -170, y: -170}} mood="smile" look={0.5} />
      <Small p={{x: h.x + Math.sin(t * 60) * 5, y: h.y - 50}} rot={10} k={1.9} />
      <Ding x={720} y={400} at={0.12} text="Yes, Friday." c="#ffe9ad" />
    </Shot>
  );
};
const OneLine: R = () => <One bg={BG.green} who={P.you} mood="smug" up k={1.45} kids={<Stamp x={540} y={440} at={0.05} text="ONE LINE" c={SK.navy} size={120} rot={-5} />} />;
const Great: R = () => (
  <Shot bg={BG.navy} slide={[0, 700]} push={0.06}>
    <Big title="BOSS" y={130}>
      <Msg y={440} at={-1} mine={false} size={60} lines={['Yes, Friday.']} />
      <Msg y={640} at={0.05} cps={46} size={60} lines={['Great, sending Friday', 'at the lower price.']} />
    </Big>
  </Shot>
);
const NameOn: R = () => (
  <Shot bg={BG.cream} rays="#b08a3a" from={1.3} shake={[0.4]}>
    <g transform="rotate(-3 540 800)">
      <rect x={220} y={420} width={640} height={780} rx={24} fill="#fff" stroke={SK.ink} strokeWidth={13} />
      <Txt x={540} y={530} size={72} anchor="middle">DECISION</Txt>
      <Para x={290} y={620} n={4} w={500} gap={60} />
      <Av x={330} y={1010} c={P.you} r={56} />
      <Txt x={410} y={1030} size={60}>YOU</Txt>
    </g>
    <Stamp x={620} y={1170} at={0.35} text="YOURS" c={SK.green} size={110} />
  </Shot>
);
/* step 6: ask what works */
const OneOnOne: R = () => <Two bg={BG.amber} say="Got a sec?" slide={[-700, 0]} />;
const OneCal: R = () => <Cal bg={BG.green} title="1 ON 1" c={SK.navy} />;
const FastestWay: R = () => (
  <Shot bg={BG.cream} rays="#b08a3a" from={1.3} push={0.12}>
    <Person x={520} y={2330} k={1.8} shirt={P.you} mood="smile" look={0.2} front={{x: 140, y: 60}} />
    <Ding x={540} y={390} at={-1} text="What's the fastest way" />
    <Ding x={540} y={520} at={0.4} text="to get a yes from you?" c="#ffe9ad" />
  </Shot>
);
const TellYou: R = () => <One bg={BG.navy} who={BOSS} mood="smile" up say="Team chat, 8 AM!" k={1.6} />;
/* step 7: ask the harder question */
const OnlyYou: R = () => {
  const t = useT();
  const blink = Math.floor(t * 7) % 2 === 0;
  return (
    <Shot bg={BG.amber} slide={[0, 900]} push={0.08}>
      <Big title="REPLIES" y={200}>
        <Row y={520} c={P.mate} name="TEAMMATE" tag="yes" at={0} />
        <Row y={690} c={P.fin} name="FINANCE" tag="yes" at={0.12} />
        {t < 0.6 || blink ? <Row y={860} c={P.you} name="YOU ..." at={0.3} ghost /> : null}
      </Big>
    </Shot>
  );
};
const HardOne: R = () => <One bg={BG.ink} rays="#ff6a4d" who={P.you} mood="worried" k={1.5} kids={<Stamp x={540} y={440} at={0.08} text="THE HARD ONE" c={SK.red} size={90} />} />;
const Change: R = () => (
  <Shot bg={BG.cream} rays="#b08a3a" from={1.3} push={0.12}>
    <Person x={520} y={2330} k={1.8} shirt={P.you} mood="flat" look={0.2} brow={0.6} front={{x: 140, y: 60}} />
    <Ding x={540} y={390} at={-1} text="Anything about my work" />
    <Ding x={540} y={520} at={0.3} text="you'd like me to change?" c="#ffe9ad" />
  </Shot>
);
const Hmm: R = () => <One bg={BG.navy} who={BOSS} mood="worried" say="Hmm. Good question." k={1.7} />;
const Review: R = () => (
  <Shot bg={BG.cream} rays="#b08a3a" slide={[700, 0]} shake={[0.35]}>
    <Person x={250} y={FY} k={1.1} shirt={P.you} mood="smile" look={0.9} />
    <g transform="rotate(4 720 760)">
      <rect x={490} y={420} width={480} height={650} rx={22} fill="#fff" stroke={SK.ink} strokeWidth={13} />
      <Txt x={730} y={524} size={72} anchor="middle">REVIEW</Txt>
      {[610, 690, 770].map((y) => <path key={y} d={`M550,${y} H910`} stroke="#cfc6b3" strokeWidth={16} strokeLinecap="round" />)}
    </g>
    <Stamp x={725} y={900} at={0.3} text="EARLY" c={SK.green} size={120} />
  </Shot>
);
/* the question, then your phone: seen, no reply. Ends on the first shot's frame (amber, teammate and boss). */
const LastMsg: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.cream} slide={[0, 800]} push={0.08}>
      <Big title="BOSS" y={130}>
        <Msg y={440} at={-1} size={60} lines={['Can I send the Acme', 'quote on Friday?']} />
        {t > 0.25 ? <Txt x={880} y={710} size={44} anchor="end" color="#8a8379">Seen</Txt> : null}
        {t > 0.5 ? <g>{[0, 1, 2].map((i) => <circle key={i} cx={240 + i * 46} cy={800} r={16} fill="#8a8379" opacity={Math.floor(t * 6 + i) % 3 === 0 ? 1 : 0.35} />)}</g> : null}
      </Big>
    </Shot>
  );
};

const CUTS: [number, R][] = [
  [0, Fastest], [at(0, 0.55), Minutes], [at(1), Tuesday], [at(1, 0.62), Hello],
  [at(2), Sits], [at(3), Moves], [at(4), Likes], [at(5), Inbox], [at(5, 0.6), EasyYes],
  [at(6), ScrollUp], [at(7), Three], [at(8), WhereAsk], [at(9), Bottom], [at(10), Tldr],
  [at(11), Flip], [at(12), AskFirst], [at(13), Acme], [at(14), Enough],
  [at(15), Hourglass], [at(16), Default], [at(17), Thursday], [at(17, 0.62), ThuCal], [at(18), Quiet],
  [at(19), Binos], [at(20), Habits], [at(21), Clock], [at(21, 0.55), TeamChat], [at(22), Window],
  [at(23), GotReply], [at(24), OneLine], [at(25), Great], [at(26), NameOn],
  [at(27), OneOnOne], [at(27, 0.55), OneCal], [at(28), FastestWay], [at(29), TellYou],
  [at(30), OnlyYou], [at(31), HardOne], [at(32), Change], [at(32, 0.6), Hmm], [at(33), Review],
  [at(34), S17], [at(35), LastMsg], [at(36), Fastest],
];
const STEPS: [number, number, string][] = [
  [6, 11, 'SCROLL UP'], [11, 15, 'QUESTION FIRST'], [15, 19, 'GIVE A DEFAULT'], [19, 23, 'COPY THEIR TIMING'], [23, 27, 'WRITE IT BACK'], [27, 30, 'ASK WHAT WORKS'], [30, 34, 'ASK THE HARD ONE'],
];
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
const HITS = [at(1, 0.35), at(2, 0.4), at(4, 0.6), at(11, 0.3), at(18, 0.5), at(21, 0.4), at(26, 0.4), at(31, 0.2), at(33, 0.4)];

export const FAST57_CUTS = CUTS.map((c) => c[0]);
export const Fast57: React.FC = () => (
  <AbsoluteFill style={{background: SK.ink}}>
    <Audio src={staticFile('voice/day57.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day57fast.wav')} volume={0.17} />
    <Cuts cuts={CUTS.map(([t, C]) => ({at: t, el: <C />}))} end={FAST57_DURATION} />
    <Sticker lines={['Boss answers them.', 'YOU get Seen']} hl="YOU" until={at(1)} />
    <BigCaps lines={L} />
    <Steps />
    <div style={{position: 'absolute', top: 96, left: 0, right: 0, textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 32, letterSpacing: 8, color: '#fff', textShadow: '0 0 10px rgba(0,0,0,0.75), 0 2px 3px #000'}}>OFFICE MAFIA</div>
    {CUTS.map(([t], i) => <Sfx key={i} at={t} name={i % 3 === 1 ? 'pop' : 'whoosh'} volume={i % 3 === 1 ? 0.24 : 0.17} />)}
    {HITS.map((t, i) => <Sfx key={`h${i}`} at={t} name="hit" volume={0.34} />)}
    {STEPS.map(([a], i) => <Sfx key={`s${i}`} at={at(a) + 0.03} name="ping" volume={0.15} />)}
  </AbsoluteFill>
);
