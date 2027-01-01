import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {Sfx} from './components';
import {SANS} from './theme';
import {BG, BigCaps, Cuts, POP, Shot, Sticker, ez, useT} from './fast/kit';
import {Person, SK, Txt, handAt} from './fast/stick';
import {Av, Big, Ding, FY, Msg, P, S17, Small, Stamp} from './Fast56';
import {One, Two, X} from './Fast56Long';
import data from './fast/day55.json';

/* Day 55, "The New Hire", fast style, about one minute: 7 steps. Loop: the last shot is a knock on the
   closed door, the first one is the new hire standing in the open door. */
const L = data.lines;
export const FAST55_DURATION = data.duration;
const at = (i: number, k = 0) => Math.max(0, L[i].start + (L[i].end - L[i].start) * k - 0.05);
type R = React.FC;
const NEW = '#8a5bb0';
const OTHER = '#c9762f';
const NEWL = '#b98bdc';
const BOSSL = '#5b86c4';
const INK = {stroke: SK.ink, strokeLinecap: 'round', strokeLinejoin: 'round'} as const;

/* ---------- props ---------- */
/** NEW sticker on the new hire's chest */
const Badge: React.FC<{x: number; y?: number; k: number}> = ({x, y = FY, k}) => (
  <g transform={`translate(${x} ${y - 630 * k}) rotate(-7) scale(${k})`}>
    <rect x={-52} y={-32} width={104} height={62} rx={12} fill="#fff" stroke={SK.ink} strokeWidth={8} />
    <Txt x={0} y={14} size={40} anchor="middle" color={SK.red}>NEW</Txt>
  </g>
);
/** The one-page guide */
const Page: React.FC<{x: number; y: number; k?: number; rot?: number; title?: boolean}> = ({x, y, k = 1, rot = 0, title = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-150} y={-195} width={312} height={402} rx={18} fill="#000" opacity={0.2} />
    <rect x={-160} y={-205} width={312} height={402} rx={18} fill="#fff" stroke={SK.ink} strokeWidth={12} />
    <path d="M-154,-181 a18,18 0 0 1 18,-18 h264 a18,18 0 0 1 18,18 v72 h-300 Z" fill={SK.green} />
    {title ? <Txt x={-4} y={-138} size={44} anchor="middle" color="#fff">HOW TO</Txt> : null}
    {[-60, 0, 60, 120].map((v, i) => <path key={v} d={`M-120,${v} H${[110, 60, 96, 30][i]}`} stroke={i === 0 ? SK.ink : '#cfc6b3'} strokeWidth={16} strokeLinecap="round" />)}
  </g>
);
const DoorFrame: React.FC<{open?: boolean; shake?: number}> = ({open, shake = 0}) => (
  <g>
    <rect x={270} y={500} width={540} height={1300} fill="#fff3c4" stroke={SK.ink} strokeWidth={18} />
    {open ? (
      <>
        <rect x={304} y={534} width={472} height={1266} fill="#3a5f96" stroke={SK.ink} strokeWidth={12} />
        <path d="M776,534 L960,600 V1800 H776 Z" fill="#8a5a34" stroke={SK.ink} strokeWidth={12} strokeLinejoin="round" />
        <circle cx={925} cy={1180} r={20} fill="#ffc745" stroke={SK.ink} strokeWidth={8} />
      </>
    ) : (
      <g transform={`translate(${shake} 0)`}>
        <rect x={304} y={534} width={472} height={1266} fill="#8a5a34" stroke={SK.ink} strokeWidth={12} />
        <rect x={370} y={680} width={340} height={124} rx={14} fill="#fff" stroke={SK.ink} strokeWidth={10} />
        <Txt x={540} y={764} size={64} anchor="middle">TEAM</Txt>
        <circle cx={720} cy={1180} r={26} fill="#ffc745" stroke={SK.ink} strokeWidth={9} />
      </g>
    )}
  </g>
);
const Cal: React.FC<{day: string; c?: string; n: string}> = ({day, c = SK.red, n}) => (
  <g>
    <rect x={194} y={414} width={720} height={740} rx={44} fill="#000" opacity={0.22} />
    <rect x={170} y={386} width={720} height={740} rx={44} fill="#fff" stroke={SK.ink} strokeWidth={16} />
    <path d="M178,430 a36,36 0 0 1 36,-36 h632 a36,36 0 0 1 36,36 v160 h-704 Z" fill={c} />
    <Txt x={530} y={528} size={104} anchor="middle" color="#fff">{day}</Txt>
    {[300, 760].map((x) => <rect key={x} x={x - 18} y={346} width={36} height={90} rx={18} fill={SK.ink} />)}
    <Txt x={530} y={1000} size={420} anchor="middle">{n}</Txt>
  </g>
);

/* ---------- hook ---------- */
const Arrive: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.amber} from={1}>
      <DoorFrame open />
      <Person x={530} y={FY + 30} k={1.12} shirt={NEWL} mood="smile" look={0.1} front={{x: 120, y: -170 + Math.sin(t * 20) * 34}} back={{x: -120, y: 190}} seed={3} />
      <Badge x={530} y={FY + 30} k={1.12} />
      <Ding x={720} y={560} at={-0.2} text="Hi!" />
    </Shot>
  );
};
const Monday: R = () => <Shot bg={BG.navy} from={1.5} shake={[0.08]} push={0.12}><g transform="translate(80 190) scale(.86)"><Cal day="MONDAY" n="4" /></g><Stamp x={560} y={1170} at={0.22} text="DAY ONE" size={104} /></Shot>;
const Pick: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.red} slide={[-700, 0]}>
      <Person x={250} y={FY} k={1.15} shirt={BOSSL} front={{x: 250, y: -20 + Math.sin(t * 18) * 8}} mood="smile" look={0.9} />
      <Person x={850} y={FY} k={1.1} shirt={'#8fd19b'} facing={-1} mood="shock" look={0.6} seed={4} front={{x: 90, y: 30}} />
      <Ding x={420} y={450} at={0.04} text="You train them!" />
      <Ding x={850} y={600} at={0.5} text="Me?" c="#ffe9ad" />
    </Shot>
  );
};
const Trainer: R = () => {
  const t = useT();
  const sw = Math.sin(t * 9) * 5;
  return (
    <Shot bg={BG.cream} rays="#b08a3a" from={1.3} shake={[0.14]}>
      <Person x={530} y={FY + 330} k={1.5} shirt={P.mate} mood="smug" look={0.2} front={{x: 170, y: -130}} back={{x: -130, y: 200}} />
      <g transform={`translate(520 980) rotate(${sw})`}>
        <path d="M-56,-90 L0,20 L56,-90" fill="none" stroke={SK.red} strokeWidth={22} />
        <rect x={-210} y={10} width={420} height={150} rx={22} fill="#ffc745" stroke={SK.ink} strokeWidth={12} />
        <Txt x={0} y={112} size={82} anchor="middle">TRAINER</Txt>
      </g>
    </Shot>
  );
};
const Longer: R = () => (
  <Shot bg={BG.ink} rays="#ff6a4d" from={1.5} shake={[0.28]} oy={900} push={0.16}>
    <Person x={500} y={3060} k={2.55} shirt={P.you} mood="shock" look={0.1} brow={1} seed={2} />
    <Stamp x={540} y={530} at={0.26} text="HERE LONGER" size={112} />
  </Shot>
);
/* ---------- the rule ---------- */
const Tryout: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.navy} slide={[0, 800]}>
      <Person x={240} y={FY} k={1.15} shirt={BOSSL} front={{x: 200, y: 10 + Math.sin(t * 22) * 16}} mood="flat" look={0.8} brow={0.6} />
      <g transform="rotate(4 720 760)">
        <rect x={470} y={420} width={520} height={690} rx={26} fill="#fff" stroke={SK.ink} strokeWidth={14} />
        <rect x={640} y={380} width={180} height={76} rx={16} fill={SK.amber} stroke={SK.ink} strokeWidth={11} />
        <Txt x={730} y={552} size={68} anchor="middle">WHO CAN</Txt>
        <Txt x={730} y={630} size={68} anchor="middle">LEAD?</Txt>
        {[P.mate, OTHER, P.you].map((c, i) => (
          <g key={c} transform={`translate(0 ${740 + i * 124})`}>
            <Av x={570} y={0} c={c} r={46} />
            {i === 0 ? <path d="M680,0 l44,46 l104,-110" fill="none" stroke={SK.green} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ez(t, 0.45, 0.2)} /> : <path d="M670,0 h210" stroke="#cfc6b3" strokeWidth={14} strokeLinecap="round" strokeDasharray="24 24" />}
          </g>
        ))}
      </g>
    </Shot>
  );
};
const Org: React.FC<{bg: string; top: string; name: string; crown?: boolean}> = ({bg, top, name, crown}) => {
  const t = useT();
  const d = (1 - ez(t, 0.35, 0.18)) * -420;
  return (
    <Shot bg={bg} from={1.28} shake={[0.5]} push={0.1}>
      <path d="M540,820 V920 M220,1010 V920 H860 V1010 M540,920 V1010" fill="none" {...INK} strokeWidth={18} />
      <g transform={`translate(0 ${d})`}>
        <rect x={250} y={550} width={580} height={270} rx={40} fill="#ffc745" stroke={SK.ink} strokeWidth={16} />
        <Av x={370} y={688} c={top} r={84} />
        <Txt x={644} y={668} size={66} anchor="middle">TEAM</Txt>
        <Txt x={644} y={744} size={66} anchor="middle">{name}</Txt>
        {crown ? <path transform="translate(370 560) scale(.62)" d="M-150,80 L-176,-80 L-80,-10 L0,-116 L80,-10 L176,-80 L150,80 Z" fill="#ffd95e" stroke={SK.ink} strokeWidth={22} strokeLinejoin="round" /> : null}
      </g>
      {[220, 540, 860].map((x, i) => <g key={x}><rect x={x - 110} y={1010} width={220} height={200} rx={34} fill="#fff" stroke={SK.ink} strokeWidth={14} /><Av x={x} y={1110} c={[OTHER, crown ? P.mate : P.you, NEW][i]} r={62} /></g>)}
    </Shot>
  );
};
const OrgThem: R = () => <Org bg={BG.amber} top={P.mate} name="LEAD?" />;
/* ---------- 1: ask why ---------- */
const Sulk: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.cream} rays="#6f7bd6" from={1.2}>
      <Person x={530} y={FY + 200} k={1.3} shirt={P.you} mood="sad" look={-0.2} lean={-10} front={{x: -60, y: 120}} back={{x: 70, y: 130}} />
      <g transform={`translate(${530 + Math.sin(t * 5) * 14} 545)`}>
        {[-200, -110, -20, 70, 160].map((x, i) => <path key={x} d={`M${x},${80 + ((t * 620 + i * 90) % 260)} l-14,52`} stroke="#3f73c4" strokeWidth={16} strokeLinecap="round" />)}
        <path d="M-230,80 a90,90 0 0 1 20,-176 a130,130 0 0 1 236,-46 a110,110 0 0 1 194,80 a76,76 0 0 1 4,142 Z" fill="#8d93a3" stroke={SK.ink} strokeWidth={14} strokeLinejoin="round" />
      </g>
    </Shot>
  );
};
const WhyBig: R = () => <One bg={BG.green} who={P.you} mood="smug" up k={1.45} kids={<Stamp x={540} y={440} at={0.03} text="WHY? " c={SK.navy} size={140} rot={-5} />} />;
const AskPick: R = () => <Two bg={BG.amber} say="How'd you pick?" slide={[700, 0]} />;
const Hmm: R = () => <One bg={BG.navy} who={BOSSL} mood="worried" up say="Uh... well..." k={1.7} />;
const RightThere: R = () => {
  const t = useT();
  const far = ez(t, 0.35, 0.2, POP);
  return (
    <Shot bg={BG.green} slide={[-700, 0]}>
      <Person x={220} y={FY} k={1.15} shirt={P.boss} front={{x: 210, y: 60 + Math.sin(t * 20) * 10}} mood="flat" look={0.9} />
      <Person x={560} y={FY} k={1.1} shirt={'#a9e0b4'} mood="smile" look={-0.4} seed={4} />
      <Ding x={400} y={470} at={0.02} text="You'll do." />
      <g transform={`translate(${900 + (1 - far) * 300} 0)`}>
        <Person x={0} y={1040} k={0.42} shirt={P.you} facing={-1} mood="worried" look={0.6} front={{x: 120, y: -190 + Math.sin(t * 24) * 30}} />
        <Txt x={0} y={580} size={64} anchor="middle" color="#fff">hello?</Txt>
      </g>
    </Shot>
  );
};
/* ---------- 2: take a piece ---------- */
const NotPersonal: R = () => <One bg={BG.cream} rays="#b08a3a" who={P.you} mood="smile" k={1.4} kids={<Stamp x={530} y={440} at={0.02} text="NOT PERSONAL" c={SK.green} size={92} rot={-4} />} />;
const Pie: R = () => {
  const t = useT();
  const o = ez(t, 0.22, 0.24, POP) * 92;
  const a = (d: number, r = 340) => [Math.cos((d * Math.PI) / 180) * r, Math.sin((d * Math.PI) / 180) * r];
  const [x1, y1] = a(-80);
  const [x2, y2] = a(20);
  return (
    <Shot bg={BG.navy} from={1.35} push={0.1}>
      <g transform="translate(500 800)">
        <path d={`M0,0 L${x2},${y2} A340,340 0 1 1 ${x1},${y1} Z`} fill={SK.green} {...INK} strokeWidth={18} />
        <Txt x={-120} y={70} size={74} anchor="middle" color="#fff">TRAINING</Txt>
        <g transform={`translate(${o * 0.87} ${-o * 0.5})`}>
          <path d={`M0,0 L${x1},${y1} A340,340 0 0 1 ${x2},${y2} Z`} fill={SK.red} {...INK} strokeWidth={18} />
          <Txt x={170} y={-100} size={62} anchor="middle" color="#fff">CLIENTS</Txt>
        </g>
      </g>
    </Shot>
  );
};
const MsgPart: R = () => <Shot bg={BG.amber} slide={[0, 700]} push={0.08}><Big title="BOSS" y={150}><Msg y={470} at={0} cps={46} size={78} lines={['Can I take the', 'client part?']} /></Big></Shot>;
const Juggle: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.green} from={1.25}>
      <Person x={530} y={FY + 80} k={1.25} shirt={P.you} mood="smug" look={0.1} front={{x: 180, y: -20 + Math.sin(t * 26) * 30}} back={{x: -180, y: -20 - Math.sin(t * 26) * 30}} />
      {['ACME', 'NORTH', 'BLUE CO'].map((n, i) => {
        const q = t * 3.2 + (i * Math.PI * 2) / 3;
        return (
          <g key={n} transform={`translate(${530 + Math.cos(q) * 330} ${560 + Math.sin(q) * 150}) rotate(${Math.sin(q) * 10})`}>
            <rect x={-150} y={-62} width={300} height={124} rx={20} fill="#fff" stroke={SK.ink} strokeWidth={11} />
            <Txt x={0} y={22} size={60} anchor="middle">{n}</Txt>
          </g>
        );
      })}
    </Shot>
  );
};
const Sure: R = () => <One bg={BG.navy} who={BOSSL} mood="smile" up say="Sure, take it." k={1.6} slide={[700, 0]} />;
const Phew: R = () => {
  const t = useT();
  const go = ez(t, 0.3, 0.3);
  return (
    <Shot bg={BG.cream} rays="#b08a3a" slide={[-700, 0]}>
      <Person x={310} y={FY + 40} k={1.2} shirt={P.mate} mood="smile" look={0.6} front={{x: 110, y: -120}} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(${770 + (i % 2 ? 14 : -12) + (i > 2 ? go * 620 : 0)} ${1180 - i * 104 - (i > 2 ? go * 190 : 0)}) rotate(${(i % 2 ? 3 : -3) + (i > 2 ? go * 30 : 0)})`}>
          <rect x={-170} y={-46} width={340} height={92} rx={14} fill={i > 2 ? '#ffc745' : '#fff'} stroke={SK.ink} strokeWidth={11} />
          <Txt x={0} y={18} size={50} anchor="middle">{['tools', 'team', 'office', 'calls', 'accounts', 'clients'][i]}</Txt>
        </g>
      ))}
      <Ding x={320} y={480} at={0.42} text="Phew!" />
    </Shot>
  );
};
/* ---------- 3: lunch ---------- */
const Covered: R = () => <Shot bg={BG.ink} rays="#5b86c4" from={1.3} shake={[0.12]}><Big title="BOSS" y={150}><Msg y={440} at={-1} size={62} lines={['Can I take the', 'client part?']} /><Msg y={700} at={0.06} cps={70} size={78} mine={false} lines={["No, it's", 'covered.']} /></Big></Shot>;
const Lunch: R = () => {
  const t = useT();
  const b = Math.sin(t * 20) * 12;
  return (
    <Shot bg={BG.green} slide={[0, 800]} push={0.1}>
      <Person x={230} y={FY - 40} k={1.05} shirt={P.you} mood="smile" look={0.8} front={{x: 130, y: 20 + b}} />
      <Person x={850} y={FY - 40} k={1.05} shirt={NEWL} facing={-1} mood="smile" look={0.8} front={{x: 130, y: 20 - b}} seed={5} />
      <Badge x={850} y={FY - 40} k={1.05} />
      <path d="M100,1240 H980" stroke={SK.ink} strokeWidth={60} strokeLinecap="round" />
      <path d="M100,1240 H980" stroke="#f5f3ec" strokeWidth={38} strokeLinecap="round" />
      <g transform="translate(540 1130)">
        <path d="M-150,50 Q-150,-90 0,-90 Q150,-90 150,50 Z" fill="#e8a24a" {...INK} strokeWidth={14} />
        <path d="M-165,54 q40,36 82,0 t82,0 t82,0 t82,0" fill="none" stroke={SK.green} strokeWidth={26} strokeLinecap="round" />
        {[-70, 0, 66].map((x, i) => <ellipse key={x} cx={x} cy={-34 - (i === 1 ? 16 : 0)} rx={11} ry={7} fill="#fff" />)}
      </g>
      <Ding x={250} y={520} at={0.1} text="My treat." />
      <Ding x={820} y={520} at={0.5} text="Wow!" c="#ffe9ad" />
    </Shot>
  );
};
const Nobody: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.navy} slide={[-800, 0]}>
      <rect x={120} y={388} width={860} height={800} rx={40} fill="#000" opacity={0.22} />
      <rect x={96} y={360} width={860} height={800} rx={40} fill="#fff" stroke={SK.ink} strokeWidth={14} />
      <path d="M103,400 a33,33 0 0 1 33,-33 h780 a33,33 0 0 1 33,33 v116 h-846 Z" fill={SK.red} />
      <Txt x={526} y={470} size={78} anchor="middle" color="#fff">DAY ONE PLAN</Txt>
      {['Laptop', 'Badge', 'Lunch'].map((n, i) => (
        <g key={n} transform={`translate(0 ${640 + i * 180})`}>
          <rect x={160} y={-50} width={100} height={100} rx={18} fill="#fff" stroke={SK.ink} strokeWidth={12} />
          {i < 2 ? <path d="M184,-4 l26,30 l66,-86" fill="none" stroke={SK.green} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ez(t, 0.1 + i * 0.22, 0.15)} /> : null}
          <Txt x={310} y={30} size={90} color={i === 2 ? SK.red : SK.ink}>{n}</Txt>
        </g>
      ))}
      <Stamp x={790} y={1000} at={0.62} text="???" size={100} />
    </Shot>
  );
};
const Remember: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.amber} from={1.35} push={0.14}>
      <Person x={530} y={2230} k={1.85} shirt={NEW} mood="smile" look={0.1} front={{x: 120, y: 190}} back={{x: -120, y: 190}} />
      {[[250, 560, 0], [840, 500, 0.15], [800, 900, 0.3], [230, 900, 0.4]].map(([x, y, a], i) => (
        <path key={i} transform={`translate(${x} ${y - t * 50}) rotate(${i % 2 ? 12 : -12}) scale(${ez(t, a, 0.18, POP) * 1.5})`} d="M0,46 C-80,-10 -44,-62 0,-26 C44,-62 80,-10 0,46 Z" fill={SK.red} {...INK} strokeWidth={9} />
      ))}
    </Shot>
  );
};
/* ---------- 4: answer in public ---------- */
const Wed: R = () => <Shot bg={BG.cream} rays="#b08a3a" slide={[800, 0]} push={0.12}><Cal day="WEDNESDAY" n="6" c={SK.navy} /></Shot>;
const Fifty: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.red} from={1.25} shake={[0.1, 0.5]}>
      <Person x={530} y={FY + 90} k={1.25} shirt={NEWL} mood="worried" look={0.1} brow={1} front={{x: 180, y: -70}} back={{x: -180, y: -70}} />
      <Badge x={530} y={FY + 90} k={1.25} />
      {Array.from({length: 12}, (_, i) => {
        const a = ez(t, i * 0.06, 0.16, POP);
        const q = (i / 12) * Math.PI * 2;
        return <Txt key={i} x={530 + Math.cos(q) * (330 + (i % 3) * 50)} y={760 + Math.sin(q) * 330 + Math.sin(t * 12 + i) * 16} size={(110 + (i % 3) * 50) * a} anchor="middle" color={i % 2 ? '#ffc745' : '#fff'}>?</Txt>;
      })}
    </Shot>
  );
};
const Chat: R = () => (
  <Shot bg={BG.navy} slide={[0, 800]} push={0.08}>
    <Big title="TEAM CHAT" y={150}>
      <Msg y={430} at={-1} size={62} mine={false} lines={['Where do I find', 'the template?']} />
      <Msg y={690} at={0.2} cps={60} size={66} lines={["Here! It's in the", 'shared folder.']} />
    </Big>
  </Shot>
);
const AllSee: R = () => {
  const t = useT();
  const ph = {x: 120, y: 10};
  return (
    <Shot bg={BG.amber} from={1.2}>
      {([[210, OTHER, 1, 1.02], [870, NEW, -1, 1.02], [545, P.mate, 1, 1.16]] as [number, string, 1 | -1, number][]).map(([x, c, f, k], i) => {
        const h = handAt(x, FY, k, f, ph);
        return <g key={i}><Person x={x} y={FY} k={k} shirt={c} facing={f} front={ph} mood="smile" look={0.6} seed={i} /><Small p={{x: h.x, y: h.y - 30 + Math.sin(t * 30 + i) * 4}} rot={f * 8} k={k} /></g>;
      })}
      <Ding x={220} y={530} at={0.05} text="Useful" />
      <Ding x={850} y={530} at={0.22} text="Thanks!" />
      <Ding x={540} y={400} at={0.4} text="Saved it" c="#ffe9ad" />
    </Shot>
  );
};
const BossSees: R = () => {
  const r = {x: 130, y: 20};
  const h = handAt(470, FY + 370, 1.6, 1, r);
  return <Shot bg={BG.green} from={1.4} push={0.14}><Person x={470} y={FY + 370} k={1.6} shirt={P.boss} mood="smug" brow={0.8} look={0.5} front={r} /><Small p={{x: h.x, y: h.y - 46}} rot={8} k={1.9} /><Ding x={540} y={400} at={0.12} text="Oh, nice." /></Shot>;
};
/* ---------- 5: write the guide ---------- */
const Again: R = () => (
  <Shot bg={BG.red} slide={[-700, 0]} shake={[0.5]}>
    <Person x={540} y={FY + 90} k={1.25} shirt={NEWL} mood="worried" look={0.1} />
    <Badge x={540} y={FY + 90} k={1.25} />
    <Ding x={430} y={376} at={0} text="Where's the form?" />
    <Ding x={640} y={536} at={0.42} text="Where's the form?" c="#ffe9ad" />
  </Shot>
);
const Pencil: R = () => {
  const t = useT();
  const w = Math.sin(t * 34) * 30;
  return (
    <Shot bg={BG.amber} from={1.3}>
      <Person x={330} y={FY + 60} k={1.25} shirt={P.you} mood="smug" look={0.8} front={{x: 210, y: 20 + w * 0.5}} />
      <g transform={`translate(${690 + w} ${860 + w * 0.5}) rotate(38)`}>
        <rect x={-46} y={-330} width={92} height={400} fill="#ffe07a" {...INK} strokeWidth={14} />
        <rect x={-46} y={-390} width={92} height={74} rx={16} fill="#e88a8a" {...INK} strokeWidth={14} />
        <path d="M-46,70 L0,170 L46,70 Z" fill="#f5dcb4" {...INK} strokeWidth={14} />
        <path d="M-15,138 L0,170 L15,138 Z" fill={SK.ink} />
      </g>
    </Shot>
  );
};
const OnePage: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.navy} from={1.25} push={0.1}>
      <rect x={194} y={376} width={700} height={850} rx={30} fill="#000" opacity={0.22} />
      <rect x={170} y={350} width={700} height={850} rx={30} fill="#fff" stroke={SK.ink} strokeWidth={16} />
      <path d="M178,380 a22,22 0 0 1 22,-22 h640 a22,22 0 0 1 22,22 v176 h-684 Z" fill={SK.green} />
      <Txt x={520} y={446} size={74} anchor="middle" color="#fff">HOW THINGS</Txt>
      <Txt x={520} y={524} size={74} anchor="middle" color="#fff">WORK HERE</Txt>
      {['Where files live', 'Who signs what', 'How to book time', 'Who to call'].map((s, i) => {
        const p = ez(t, 0.2 + i * 0.26, 0.16, POP);
        return p <= 0 ? null : <g key={s} transform={`translate(0 ${660 + i * 140}) scale(1 ${p})`}><circle cx={244} cy={-4} r={34} fill={SK.amber} stroke={SK.ink} strokeWidth={9} /><Txt x={244} y={14} size={46} anchor="middle">{String(i + 1)}</Txt><Txt x={304} y={18} size={58}>{s}</Txt></g>;
      })}
    </Shot>
  );
};
const SendUp: R = () => {
  const t = useT();
  const p = ez(t, 0.05, 0.5);
  const x = 300 + p * 460;
  const y = 1120 - p * 560;
  return (
    <Shot bg={BG.green} slide={[0, 600]}>
      <Person x={220} y={FY + 60} k={1.15} shirt={P.you} mood="smile" look={0.7} front={{x: 170, y: -150}} />
      <path d={`M320,1100 Q520,1060 ${x - 70},${y + 70}`} fill="none" stroke="#fff" strokeWidth={14} strokeDasharray="6 40" strokeLinecap="round" />
      <g transform={`translate(${x} ${y}) rotate(-24) scale(1.5)`}>
        <path d="M-150,0 L150,-70 L10,100 L-20,34 Z" fill="#fff" {...INK} strokeWidth={10} />
        <path d="M150,-70 L-20,34 L-34,110 L18,66" fill="#d9d3c3" {...INK} strokeWidth={10} />
      </g>
      <Stamp x={800} y={1130} at={0.34} text="TO: BOSS" c={SK.navy} size={72} rot={4} />
    </Shot>
  );
};
const Made: R = () => <Shot bg={BG.ink} rays="#ffc745" slide={[0, 700]} push={0.08}><Big title="BOSS" y={150}><Msg y={440} at={0} cps={52} size={72} lines={['I made this for', 'the new hire.']} /></Big></Shot>;
const Keep: R = () => (
  <Shot bg={BG.navy} from={1.3} push={0.14}>
    <Big title="BOSS" y={110}>
      <Msg y={440} at={0} cps={60} size={74} lines={['Want to keep it', 'for the next one?']} />
      <Msg y={740} at={0.62} size={90} mine={false} lines={['YES.']} />
    </Big>
  </Shot>
);
const Line: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.amber} slide={[700, 0]}>
      {['#8a5bb0', '#3f9aa8', '#c9762f', '#d06a9a'].map((c, i) => {
        const x = 1010 - i * 250 - t * 60 + 30;
        const r = {x: 90, y: 40};
        const h = handAt(x, FY, 1, -1, r);
        return <g key={c}><Person x={x} y={FY} k={1} facing={-1} shirt={c} walk={t * 10 + i} mood="smile" look={0.5} front={r} back={{x: -60, y: 200}} seed={i} /><Page x={h.x - 10} y={h.y + 40} k={0.46} title={false} rot={-4} /></g>;
      })}
      <Ding x={540} y={440} at={0.15} text="Just read the page!" />
    </Shot>
  );
};
const Yours: R = () => <Shot bg={BG.green} from={1.4} push={0.12}><Page x={535} y={760} k={1.75} rot={-3} /><Stamp x={560} y={1110} at={0.14} text="BY: YOU" c={SK.red} size={130} /></Shot>;
/* ---------- 6: claim the next one ---------- */
const Claim: R = () => {
  const t = useT();
  const f = ez(t, 0.75, 0.2, POP);
  return (
    <Shot bg={BG.cream} rays="#b08a3a" slide={[-700, 0]} shake={[0.85]}>
     <g transform="translate(-120 0)">
      <g {...INK} strokeWidth={16}>
        <path d="M300,620 q0,-60 60,-60 h200 q60,0 60,60 v340 h-320 Z" fill="#6f8fc4" />
        <rect x={260} y={940} width={400} height={90} rx={36} fill="#6f8fc4" />
        <path d="M460,1030 V1180 M460,1180 L300,1240 M460,1180 L620,1240" fill="none" strokeWidth={22} />
      </g>
      <rect x={262} y={670} width={396} height={170} rx={20} fill="#fff" stroke={SK.ink} strokeWidth={12} transform="rotate(-4 460 755)" />
      <Txt x={460} y={742} size={62} anchor="middle">NEXT</Txt>
      <Txt x={460} y={808} size={62} anchor="middle">NEW HIRE</Txt>
      {f > 0 ? (
        <g transform={`translate(0 ${(1 - f) * -500})`}>
          <path d="M790,1230 V480" stroke={SK.ink} strokeWidth={26} strokeLinecap="round" />
          <path d={`M800,490 q70,${-30 + Math.sin(t * 16) * 18} 130,0 t110,0 v190 q-50,${26 - Math.sin(t * 16) * 18} -110,0 t-130,0 Z`} transform="translate(0 0) scale(1)" fill={SK.red} {...INK} strokeWidth={14} />
          <Txt x={912} y={612} size={74} anchor="middle" color="#fff">MINE</Txt>
        </g>
      ) : null}
     </g>
    </Shot>
  );
};
const LikeTo: R = () => (
  <Shot bg={BG.green} slide={[700, 0]}>
    <Person x={230} y={FY} k={1.12} shirt={P.you} front={{x: 180, y: 20}} mood="smile" look={0.8} />
    <Person x={850} y={FY} k={1.12} shirt={P.boss} facing={-1} mood="flat" look={0.8} seed={4} />
    <Ding x={400} y={400} at={0} text="Next time we hire," />
    <Ding x={450} y={530} at={0.7} text="I'll train them?" c="#ffe9ad" />
  </Shot>
);
const Mind: R = () => <One bg={BG.amber} who={P.you} mood="worried" up say="Pretty please?" k={1.7} />;
const Brain: R = () => {
  const t = useT();
  const k = 1 + Math.sin(t * 7) * 0.04;
  return (
    <Shot bg={BG.navy} slide={[0, 700]}>
      <Person x={300} y={FY + 130} k={1.3} shirt={BOSSL} mood="smile" look={0.8} brow={0.7} />
      <g transform={`translate(690 640) scale(${0.84 * k * ez(t, 0.05, 0.25, POP)})`}>
        <path d="M-210,150 a130,130 0 0 1 -30,-240 a170,170 0 0 1 300,-110 a150,150 0 0 1 230,160 a120,120 0 0 1 -40,210 Z" fill="#fff" {...INK} strokeWidth={14} />
        <Page x={0} y={-20} k={0.72} rot={-5} />
      </g>
      {[[500, 830, 32], [452, 890, 20]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#fff" stroke={SK.ink} strokeWidth={10} />)}
      <Stamp x={690} y={1000} at={0.8} text="FRESH" c={SK.green} size={100} rot={5} />
    </Shot>
  );
};
/* ---------- 7: say it at your review ---------- */
const OneMore: R = () => <One bg={BG.cream} rays="#b08a3a" who={P.you} mood="smile" k={1.6} up say="Wait, one more." />;
const Review: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.green} slide={[0, 700]}>
      <Person x={230} y={FY - 20} k={1.1} shirt={P.boss} mood="flat" look={0.8} front={{x: 130, y: 60}} />
      <Person x={850} y={FY - 20} k={1.1} shirt={P.you} facing={-1} mood="worried" look={0.8} front={{x: 120, y: 90 + Math.sin(t * 26) * 10}} seed={4} />
      <rect x={130} y={1180} width={820} height={60} rx={20} fill="#f5f3ec" stroke={SK.ink} strokeWidth={14} />
      <g transform="translate(540 1080) rotate(-3)"><rect x={-130} y={-84} width={260} height={168} rx={14} fill="#fff" stroke={SK.ink} strokeWidth={12} /><Txt x={0} y={16} size={54} anchor="middle">REVIEW</Txt></g>
      <Ding x={400} y={470} at={0.1} text="So, your year?" />
    </Shot>
  );
};
const Helped: R = () => (
  <Shot bg={BG.ink} rays="#ff6a4d" from={1.3} shake={[0.3]}>
    <rect x={124} y={574} width={832} height={430} rx={60} fill="#fff" stroke={SK.ink} strokeWidth={18} />
    <Txt x={540} y={766} size={124} anchor="middle">“I helped</Txt>
    <Txt x={540} y={904} size={124} anchor="middle">out.”</Txt>
    <X a={0.24} />
  </Shot>
);
const Got: R = () => (
  <Shot bg={BG.amber} from={1.3} push={0.1}>
    <Person x={530} y={FY + 330} k={1.5} shirt={P.you} mood="smug" look={0.1} front={{x: 170, y: -60}} back={{x: -130, y: 200}} />
    <Ding x={540} y={390} at={0.3} text="I got the new hire" />
    <Ding x={600} y={510} at={0.75} text="ready." c="#ffe9ad" />
  </Shot>
);
const Call: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.ink} rays={NEWL} slide={[700, 0]}>
      <Person x={330} y={FY + 90} k={1.25} shirt={NEWL} mood="smile" look={0.7} front={{x: 160, y: 130 + Math.sin(t * 30) * 8}} />
      <path d="M222,742 A112,112 0 0 1 446,742" fill="none" stroke="#ffc745" strokeWidth={22} />
      <rect x={200} y={722} width={48} height={84} rx={20} fill="#ffc745" stroke={SK.ink} strokeWidth={9} />
      <rect x={560} y={560} width={390} height={300} rx={26} fill="#fff" stroke={SK.ink} strokeWidth={14} />
      <rect x={586} y={586} width={338} height={248} rx={12} fill="#a9c8ef" />
      <Av x={755} y={724} c="#3f9aa8" r={84} />
      <path d="M540,880 H970" stroke="#f5f3ec" strokeWidth={34} strokeLinecap="round" />
      <Ding x={420} y={440} at={0.05} text="Hi, good morning!" />
      <Stamp x={745} y={1010} at={0.45} text="CLIENT CALL" c={SK.green} size={54} rot={-4} />
    </Shot>
  );
};
const OrgYou: R = () => <Org bg={BG.navy} top={P.you} name="LEAD" crown />;
/* ---------- loop ---------- */
const Ready: R = () => {
  const t = useT();
  return (
    <Shot bg={BG.cream} rays="#b08a3a" from={1.3}>
      <Person x={530} y={FY + 110} k={1.3} shirt={P.you} mood="smile" look={0.1} front={{x: 112, y: 140}} back={{x: -112, y: 140}} />
      <Page x={530} y={985 + Math.sin(t * 12) * 8} k={0.84} rot={-3} />
      <Ding x={540} y={440} at={0.15} text="Ready." />
    </Shot>
  );
};
const Knock: R = () => {
  const t = useT();
  const on = (t % 0.34) < 0.12;
  return (
    <Shot bg={BG.amber} from={1.12} push={0}>
      <DoorFrame shake={on ? Math.sin(t * 90) * 9 : 0} />
      <Ding x={300} y={430} at={0.05} text="knock" />
      <Ding x={760} y={470} at={0.38} text="knock" />
      <Ding x={540} y={350} at={0.72} text="KNOCK" c="#ffe9ad" />
    </Shot>
  );
};

const CUTS: [number, R][] = [
  [0, Arrive], [at(0, 0.5), Monday], [at(1), Pick], [at(1, 0.55), Trainer], [at(2), Longer],
  [at(3), Tryout], [at(3, 0.58), OrgThem],
  [at(4), Sulk], [at(4, 0.58), WhyBig], [at(5), AskPick], [at(7), Hmm], [at(8), RightThere],
  [at(9), NotPersonal], [at(10), Pie], [at(11), MsgPart], [at(12), Juggle], [at(13), Sure], [at(14), Phew],
  [at(15), Covered], [at(16), Lunch], [at(18), Nobody], [at(19), Remember],
  [at(20), Wed], [at(20, 0.5), Fifty], [at(21), Chat], [at(22), AllSee], [at(23), BossSees],
  [at(24), Again], [at(25), Pencil], [at(26), OnePage], [at(28), SendUp], [at(29), Made], [at(30), Keep], [at(31), Line], [at(31, 0.6), Yours],
  [at(32), Claim], [at(33), LikeTo], [at(34), Mind], [at(35), Brain],
  [at(36), OneMore], [at(37), Review], [at(38), Helped], [at(39), Got], [at(40, 0.5), Call], [at(41), OrgYou],
  [at(42), S17], [at(43), Ready], [at(44), Knock],
];
const STEPS: [number, number, string][] = [
  [4, 9, 'ASK WHY'], [9, 15, 'TAKE A PIECE'], [15, 20, 'GO TO LUNCH'], [20, 24, 'ANSWER IN PUBLIC'], [24, 32, 'WRITE THE PAGE'], [32, 36, 'CLAIM THE NEXT ONE'], [36, 42, 'SAY IT RIGHT'],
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
const HITS = [at(2, 0.3), at(3, 0.72), at(4, 0.6), at(9), at(15, 0.1), at(18, 0.5), at(24, 0.55), at(31, 0.66), at(32, 0.5), at(38, 0.45), at(41, 0.3)];

export const FAST55_CUTS = CUTS.map((c) => c[0]);
export const Fast55: React.FC = () => (
  <AbsoluteFill style={{background: SK.ink}}>
    <Audio src={staticFile('voice/fast55.wav')} volume={1} />
    <Audio src={staticFile('sfx/music_day55fast.wav')} volume={0.17} />
    <Cuts cuts={CUTS.map(([t, C]) => ({at: t, el: <C />}))} end={FAST55_DURATION} />
    <Sticker lines={['Who trains the', 'new hire? Not YOU']} hl="YOU" until={at(1)} />
    <BigCaps lines={L} />
    <Steps />
    <div style={{position: 'absolute', top: 96, left: 0, right: 0, textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 32, letterSpacing: 8, color: '#fff', textShadow: '0 0 10px rgba(0,0,0,0.75), 0 2px 3px #000'}}>OFFICE MAFIA</div>
    {CUTS.map(([t], i) => <Sfx key={i} at={t} name={i % 3 === 1 ? 'pop' : 'whoosh'} volume={i % 3 === 1 ? 0.24 : 0.17} />)}
    {HITS.map((t, i) => <Sfx key={`h${i}`} at={t} name="hit" volume={0.34} />)}
    {STEPS.map(([a], i) => <Sfx key={`s${i}`} at={at(a) + 0.03} name="ping" volume={0.15} />)}
  </AbsoluteFill>
);
