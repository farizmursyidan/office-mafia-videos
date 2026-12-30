import React from 'react';
import {Easing, interpolate} from 'remotion';
import {Sfx} from '../components';
import {CL, OUT, useT} from './kit';
import {Shell} from './shell';
import {FLOOR, Hand, Person, SK, Txt, handAt, useT2} from './stick';

/* 1. Hook. Frame 0: your teammate (green) waves a big CONFERENCE ticket with a green tick over their head,
   you (red) hold your own training request and watch. "Your request?" a grey WITH FINANCE stamp lands on
   your paper, then the paper drops into the FINANCE tray on top of a pile, and you go sad. */
export const POP = Easing.bezier(0.3, 1.4, 0.5, 1);
const K = 0.62;
const YX = 210;
const GX = 800;

/* the big ticket held overhead with both hands */
export const Ticket: React.FC<{cx: number; top: number; stamp?: number}> = ({cx, top, stamp = 1}) => (
  <g>
    <rect x={cx - 150 + 12} y={top + 14} width={300} height={130} rx={12} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
    <path
      d={`M${cx - 150},${top} H${cx + 150} V${top + 46} a19,19 0 0 0 0,38 V${top + 130} H${cx - 150} V${top + 84} a19,19 0 0 0 0,-38 Z`}
      fill={SK.amber}
      stroke={SK.ink}
      strokeWidth={9}
      strokeLinejoin="round"
    />
    <path d={`M${cx + 70},${top + 14} V${top + 116}`} stroke={SK.ink} strokeWidth={5} strokeDasharray="10 9" />
    <Txt x={cx - 40} y={top + 56} size={25} anchor="middle">
      CONFERENCE
    </Txt>
    <Txt x={cx - 42} y={top + 98} size={34} anchor="middle">
      MARCH
    </Txt>
    <g opacity={stamp} transform={`rotate(-9 ${cx + 108} ${top + 66})`}>
      <circle cx={cx + 110} cy={top + 66} r={30} fill="none" stroke={SK.green} strokeWidth={7} />
      <path d={`M${cx + 96},${top + 66} l10,12 l20,-24`} fill="none" stroke={SK.green} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </g>
);

/* your request: a sheet with a title and lines */
export const Request: React.FC<{x: number; y: number; w?: number; h?: number; rot?: number}> = ({x, y, w = 190, h = 230, rot = 0}) => (
  <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
    <rect x={x + 10} y={y + 12} width={w} height={h} rx={8} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
    <rect x={x} y={y} width={w} height={h} rx={8} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
    <Txt x={x + w / 2} y={y + 44} size={27} anchor="middle">
      TRAINING
    </Txt>
    <Txt x={x + w / 2} y={y + 76} size={27} anchor="middle">
      REQUEST
    </Txt>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${x + 26},${y + 112 + i * 34} H${x + w - 26 - (i === 2 ? 50 : 0)}`} stroke={SK.shade} strokeWidth={8} strokeLinecap="round" />
    ))}
  </g>
);

const Tray: React.FC<{x: number; n: number}> = ({x, n}) => (
  <g>
    <rect x={x + 18} y={1010} width={230} height={170} fill="#000" opacity={0.3} filter="url(#sk-shadow)" />
    <rect x={x} y={996} width={230} height={184} rx={6} fill="#cfc8b6" stroke={SK.ink} strokeWidth={9} />
    {Array.from({length: n}, (_, i) => (
      <rect key={i} x={x + 30 + (i % 2 ? 6 : -4)} y={980 - i * 14} width={170} height={14} rx={3} fill={SK.white} stroke={SK.ink} strokeWidth={5} />
    ))}
    <path d={`M${x + 10},${996} L${x + 24},${940} H${x + 206} L${x + 220},${996}`} fill="none" stroke={SK.ink} strokeWidth={8} strokeLinejoin="round" />
    <rect x={x + 40} y={1040} width={150} height={50} rx={6} fill={SK.white} stroke={SK.ink} strokeWidth={6} />
    <Txt x={x + 115} y={1077} size={30} anchor="middle">
      FINANCE
    </Txt>
    <circle cx={x + 115} cy={1134} r={9} fill={SK.ink} />
  </g>
);

export const Hook: React.FC = () => {
  const {t} = useT();
  const {t2} = useT2();
  // green waves the ticket overhead from frame 0
  const bob = Math.sin(t2 * 7) * 16;
  const gF = {x: 46, y: -236 + bob};
  const gB = {x: -46, y: -236 + bob};
  const gh = handAt(GX, FLOOR - 10, K, -1, gF);
  const ghB = handAt(GX, FLOOR - 10, K, -1, gB);
  // you hold your request in front, then it drops into the tray
  const drop = interpolate(t2, [5.4, 6.1], [0, 1], {...CL, easing: Easing.in(Easing.quad)});
  const armDown = interpolate(t2, [5.4, 5.8], [0, 1], CL);
  const yF = {x: interpolate(armDown, [0, 1], [150, 74]), y: interpolate(armDown, [0, 1], [40, 270])};
  const yh = handAt(YX, FLOOR - 10, K, 1, yF);
  const px = interpolate(drop, [0, 1], [292, 420]);
  const py = interpolate(drop, [0, 1], [580, 790]) - Math.sin(drop * Math.PI) * 90;
  const stamp = interpolate(t, [4.25, 4.5], [0, 1], {...CL, easing: POP});
  const stampS = interpolate(stamp, [0, 1], [1.8, 1]);
  const youMood = t2 < 4.2 ? 'flat' : t2 < 5.6 ? 'worried' : 'sad';
  const ping = interpolate(t, [0.1, 0.5], [0, 1], {...CL, easing: OUT});
  const inTray = drop >= 1;
  return (
    <>
      <Shell
        hook={{lines: ['Their trip: approved.', 'YOURS: "with finance"'], hl: 'YOURS', until: 6.95}}
        shots={[
          {t: 0, x: 560, y: 820, z: 1.04},
          {t: 3.6, x: 460, y: 820, z: 1.06},
          {t: 5.0, x: 500, y: 830, z: 1.04},
          {t: 7.3, x: 520, y: 830, z: 1.06},
        ]}
        caps={[
          {text: "Your teammate's going to the big conference in March.", start: 0.05, end: 2.6, key: 'conference March.', se: 2.21},
          {text: "The company's paying.", start: 2.66, end: 4.1, key: 'paying.', se: 3.48},
          {text: 'Your request? Still "with finance."', start: 4.16, end: 7.3, key: 'finance."', se: 6.85},
        ]}
      >
        <Tray x={400} n={inTray ? 6 : 5} />
        {/* green teammate with the ticket */}
        <Person x={GX} shirt={SK.green} facing={-1} front={gF} back={gB} mood="smile" seed={3} />
        <Ticket cx={(gh.x + ghB.x) / 2} top={gh.y - 130} stamp={ping} />
        <Hand p={gh} />
        <Hand p={ghB} />
        {/* you with the request */}
        <Person x={YX} shirt={SK.red} facing={1} front={yF} mood={youMood} look={0.7} brow={t2 > 4.2 ? 0.5 : 0} seed={1} />
        {!inTray ? (
          <g>
            <Request x={px} y={py} w={214} rot={drop * 70} />
            {stamp > 0 ? (
              <g opacity={1 - drop} transform={`translate(${px + 107} ${py + 160}) rotate(${-7 + drop * 70}) scale(${stampS})`}>
                <rect x={-98} y={-30} width={196} height={60} rx={8} fill="rgba(245,243,236,0.95)" stroke="#6b665c" strokeWidth={6} />
                <Txt x={0} y={9} size={22} anchor="middle" color="#55524a">
                  WITH FINANCE
                </Txt>
              </g>
            ) : null}
          </g>
        ) : null}
        {drop < 0.05 ? <Hand p={yh} /> : null}
      </Shell>
      <Sfx at={0.1} name="ping" volume={0.18} />
      <Sfx at={2.7} name="ring" volume={0.14} />
      <Sfx at={4.25} name="hit" volume={0.22} />
      <Sfx at={5.45} name="whoosh" volume={0.15} />
      <Sfx at={6.1} name="snip" volume={0.16} />
    </>
  );
};
