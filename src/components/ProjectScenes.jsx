/* eslint-disable react/prop-types */
import athensMark from '../assets/athens-mark.svg';
import { PixelCat, Trace } from './IllustrationDetails';

function Slab({ width, rise, depth, accent = false }) {
  const left = `M-${width} 0l${width} ${rise}v${depth}l-${width} -${rise}Z`;
  return (
    <>
      <path d={left} fill="var(--edge)" />
      <path d={left} fill="url(#hatching)" stroke="none" />
      <path d={`M0 ${rise}l${width} -${rise}v${depth}l-${width} ${rise}Z`} fill="var(--edge)" />
      <path
        d={`M-${width} 0L0 -${rise} ${width} 0 0 ${rise}Z`}
        fill="var(--canvas)"
        stroke={accent ? 'var(--accent)' : undefined}
        strokeWidth={accent ? 2 : undefined}
      />
    </>
  );
}

export function Loom() {
  return (
    <>
      <Trace d="M15 124H213" stroke="var(--pencil)" />
      {[-1, 0, 1].map((i) => (
        <g key={i} transform={`translate(${61 + i * 24} ${27 + i * 10})`}>
          <g className="animator-sheet" style={{ '--start': `${-i * 24}px`, animationDelay: `${(i + 1) * 95}ms` }}>
            <Trace d="M0 92V0H104V92Z" fill="var(--canvas)" delay={(i + 1) * 95} duration={590} />
            <g stroke="var(--pencil)">
              <path d="M7 12V7h5M92 7h5v5M7 80v5h5M92 85h5v-5" />
              <circle cx="52" cy="7" r="1.6" />
            </g>
          </g>
        </g>
      ))}
      <Trace d="M105 109H165" stroke="var(--pencil)" delay={400} duration={450} />
      <g transform="translate(137 95)">
        <g className="cat-hop">
          <g className="cat-pose">
            <PixelCat />
          </g>
        </g>
      </g>
    </>
  );
}

const flight = 'M-134 -33C-108 -94 -26 -84 0 0';

export function Runtime() {
  return (
    <>
      {[4, 2, 1].map((count, worker) => (
        <g key={worker} transform={`translate(${47 + worker * 67} ${worker === 1 ? 118 : 100})`}>
          <Trace d="M-28 20l28 11 28 -11" stroke="var(--pencil)" duration={380} />
          {Array.from({ length: count }, (_, i) => (
            <g key={i} transform={`translate(0 ${-11 * i})`}>
              <g className="task" style={{ '--lift': `${11 * i}px`, animationDelay: `${worker * 40 + i * 35}ms` }}>
                <Slab width={28} rise={11} depth={8} />
              </g>
            </g>
          ))}
        </g>
      ))}
      <g transform="translate(181 89)">
        <Trace d={flight} stroke="var(--pencil)" delay={510} duration={780} />
        <g className="task" style={{ '--lift': '44px', animationDelay: '140ms' }}>
          <g className="stolen-task" style={{ offsetPath: `path("${flight}")` }}>
            <Slab width={28} rise={11} depth={8} accent />
            <path d="M-7 0l7 -3 7 3 -7 3Z" fill="var(--accent)" stroke="none" />
          </g>
        </g>
      </g>
    </>
  );
}

const sources = [
  'M8 42H24C48 42 45 80 72 80L114 87',
  'M8 74H24C48 74 47 87 72 87H114',
  'M8 106H24C48 106 47 94 72 94L114 87',
];

export function Athens() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(114 ${102 - i * 8})`}>
          <g className="course-page" style={{ '--lift': `${8 * i}px`, animationDelay: `${i * 70}ms` }}>
            <Slab width={63} rise={22} depth={4} />
          </g>
        </g>
      ))}
      {['translate(0)', 'translate(228 0) scale(-1 1)'].map((side) => (
        <g key={side} transform={side}>
          {sources.map((path, i) => (
            <Trace
              key={path}
              d={path}
              stroke={i === 1 ? 'var(--accent)' : 'currentColor'}
              strokeWidth={i === 1 ? 2 : 1.15}
              delay={160 + i * 100}
              duration={720}
            />
          ))}
        </g>
      ))}
      <clipPath id="page-edge">
        <rect x="80" y="8" width="68" height="74" />
      </clipPath>
      <g clipPath="url(#page-edge)">
        <image className="athens-mark" href={athensMark} x="86" y="10" width="56" height="53" />
      </g>
    </>
  );
}

const points = [
  [16, 81], [45, 36], [63, 100], [91, 63], [109, 122], [124, 24], [148, 89],
  [172, 50], [191, 111], [210, 65], [65, 17], [94, 91], [152, 128],
];
const edges = [
  [0, 1], [0, 2], [1, 2], [1, 3], [1, 10], [2, 3], [2, 4], [2, 11], [3, 5],
  [3, 6], [3, 10], [3, 11], [4, 11], [4, 12], [5, 7], [5, 10], [6, 7],
  [6, 8], [6, 11], [6, 12], [7, 9], [8, 9], [8, 12], [11, 12], [5, 6],
];
const route = [0, 2, 3, 6, 7];
const query = 'M' + route.map((i) => points[i]).join('L');
const match = route.at(-1);

export function VectorDB() {
  return (
    <>
      <g stroke="var(--pencil)">
        {edges.map(([i, j], n) => (
          <Trace key={`${i}-${j}`} d={`M${points[i]}L${points[j]}`} delay={n * 12} duration={420} />
        ))}
      </g>
      <Trace d={query} stroke="var(--accent)" strokeWidth="2" delay={480} duration={800} />
      {points.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle className="vertex" r="4" fill="var(--canvas)" style={{ animationDelay: `${x * 1.5}ms` }} />
        </g>
      ))}
      <circle className="query" r="4.5" fill="var(--accent)" stroke="none" style={{ offsetPath: `path("${query}")` }} />
      <g transform={`translate(${points[match]})`} stroke="var(--accent)" strokeWidth="2">
        <Trace d="M0 -11a11 11 0 1 1 0 22a11 11 0 1 1 0 -22" delay={1250} duration={365} />
      </g>
    </>
  );
}

const wire = 'M9 60H36Q48 60 48 72V87L75 98H114';

export function Kubby() {
  return (
    <>
      <g className="circuit-board">
        <g stroke="var(--pencil)">
          <path d="M148 97L180 84V44H218" />
          <circle cx="218" cy="44" r="2.4" />
          <path d={wire} />
        </g>
        <g transform="translate(114 102)">
          <Slab width={64} rise={26} depth={7} />
          {[-1, 1].map((side) => (
            <g key={side} transform={`scale(${side} 1)`}>
              {[12, 22, 32, 42, 52].map((x) => (
                <path key={x} d={`M${x} ${33 - x * 26 / 64}l7 3v6`} stroke="var(--muted)" />
              ))}
              <circle cx="49" cy="0" r="2" stroke="var(--muted)" />
              <path stroke="var(--pencil)" d="M8 22l12 -5v-4l15 -6" />
            </g>
          ))}
        </g>
      </g>
      <Trace d={wire} stroke="var(--accent)" strokeWidth="2" delay={700} duration={585} />
      <g transform="translate(114 91)">
        <g className="chip">
          <Slab width={40} rise={16} depth={9} />
          <g transform="translate(0 -11)">
            <Slab width={26} rise={10} depth={9} />
            <circle className="indicator" r="4.5" fill="var(--accent)" stroke="none" />
          </g>
        </g>
      </g>
      <g stroke="var(--accent)" strokeWidth="2">
        {[-1, 0, 1].map((i) => (
          <Trace key={i} d={`M${114 + i * 12} 54l${i * 9} -14`} delay={1270 + 50 * i} duration={275} />
        ))}
      </g>
    </>
  );
}
