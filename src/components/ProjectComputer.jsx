/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';
import { Trace } from './IllustrationDetails';
import './project-computer.css';

// Rotate the four upright edges around the vertical axis, then tilt the view.
// The orange dot stays on the same corner as it passes behind the front face.
function Wireframe({ turn, reducedMotion }) {
  const position = useRef(0);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!turn) {
      position.current = 0;
      return;
    }
    if (reducedMotion) {
      position.current = turn;
      setPhase(turn);
      return;
    }

    // A second tap can pick up partway through a turn.
    const from = position.current;
    const start = performance.now();
    const duration = from === 0 ? 1100 : 760;
    let frame;
    function rotate(now) {
      const t = Math.min(1, Math.max(0, now - start) / duration);
      position.current = from + (turn - from) * t * t * (3 - 2 * t);
      setPhase(position.current);
      if (t < 1) frame = requestAnimationFrame(rotate);
    }
    frame = requestAnimationFrame(rotate);
    return () => cancelAnimationFrame(frame);
  }, [turn, reducedMotion]);

  const rad = Math.PI / 180;
  const lift = Math.min(phase, 1);
  const yaw = (phase * 90 - 135 + lift * 38) * rad;
  const pitch = lift * (30 + 5 * Math.cos(phase * Math.PI)) * rad;
  const halfHeight = Math.SQRT1_2 * 8 * Math.cos(pitch);
  const corners = [0, 1, 2, 3].map(i => {
    const angle = yaw + i * Math.PI / 2;
    const x = 8 * Math.sin(angle);
    const depth = 8 * Math.cos(angle);
    const y = depth * Math.sin(pitch);
    return { top: [x, y - halfHeight], bottom: [x, y + halfHeight], depth };
  });
  const far = corners.reduce((a, b) => a.depth < b.depth ? a : b);
  const i = corners.indexOf(far);
  const left = corners[(i + 1) % 4];
  const near = corners[(i + 2) % 4];
  const right = corners[(i + 3) % 4];

  return (
    <g className="wireframe" transform="translate(39.5 34) skewY(7)" stroke="var(--canvas)" strokeWidth="1.25">
      <path opacity=".32" d={`M${left.bottom}L${far.bottom}L${right.bottom}M${far.bottom}L${far.top}`} />
      <path d={`M${far.top}L${left.top}L${near.top}L${right.top}Z
                M${left.top}L${left.bottom}L${near.bottom}L${right.bottom}L${right.top}
                M${near.top}L${near.bottom}`} />
      <circle cx={corners[0].top[0]} cy={corners[0].top[1]} r="1.7" fill="#ef8449" stroke="none" />
    </g>
  );
}

function Computer({ turn, reducedMotion }) {
  return (
    <svg viewBox="0 0 96 90" aria-hidden="true" focusable="false">
      <Trace d="M16 14Q16 10.5 19 11L60 16.6Q63.5 17 63 21L62.7 62Q62.6 66 59 65.5L19 60Q15.8 59.7 16 56Z" duration={720} />
      <Trace d="M17 11.5L29 4Q31 2.5 34.5 3L75 8.4Q77.5 8.8 76 10L62 17.4" delay={115} duration={420} />
      <Trace d="M76 10Q78 10 78 13L77.6 54Q77.6 57 75.5 58L61.7 65" delay={345} duration={390} />
      <Trace d="M18.5 60V63L60 68.5L63 67V64.5M60 65.5V68" delay={575} duration={300} />
      <Trace d="M21.5 23Q21.7 17 27 18Q40 19 53 21.6Q57.5 22.4 57.6 27Q58.4 36 57.5 45Q57 51 52 50.2Q39 49 26 46.5Q22 46 21.6 41.5Q21 32 21.5 23Z" delay={380} duration={510} />

      <g className="case-details">
        <path d="M64 18L77 10.6L76.8 55Q76.8 56.5 75 57.5L63.6 64Z" fill="var(--edge)" stroke="none" />
        <path d="M65.8 16.7V62.5M63.6 61L77 53" stroke="var(--pencil)" strokeWidth="1" />
        <path d="M40 7.5L59 10M39.5 9L55 11M52 58.4L55.5 59" stroke="var(--muted)" strokeWidth="1" />
        <path d="M68 45V54M70.7 43.5V52.5M73.4 42V51M76 40.5V49.5" strokeWidth="1.15" />
        <path d="M39 54.6L56 56.9" strokeWidth="2" />
        <circle cx="24" cy="53" r="1.6" fill="var(--accent)" stroke="none" />
      </g>

      <Trace d="M16 58C4 60 3 66 12 69M78 51.5C94 53 95 62 83 64Q78 65 77 70" delay={535} duration={520} />
      <Trace d="M4 75L14 67Q15 66.4 17 66.7L65 72Q68 72.5 66 74L56 83L4 76Q2.5 76 4 75ZM3.3 76V78.5Q3.5 79.7 5 79.7L55 86Q56 86.3 57 85.5L66.6 77V73M55.5 83V86" delay={450} duration={610} />
      <Trace d="M69 78L75 71Q76 69 79 70L84 71Q87 72 85 74L79 80Q78 81 76 80.5L70 79Q68 79 69 78ZM68.6 78.5Q68 81 71 81.6L77 83Q79 83.3 80.5 81.4L85 76Q86 75 85.6 73M73 74L83 76" delay={755} duration={410} />
      <g className="keys" strokeLinecap="butt">
        <path d="M15 69.3L60 74.6M12 71.5L57 77M10 73.8L18 74.8M48 78.3L55 79.2" strokeDasharray="2.2 1.9" />
        <path d="M21 75L43 77.8" />
      </g>

      <path className="glass" d="M24 24Q24.2 20 28 20.6Q40 21.8 51.5 24Q55 24.5 55 28Q56 36 55 44Q54.8 47.8 51 47Q39 46.5 28 44Q24.5 43.5 24 40Q23.4 32 24 24Z" fill="currentColor" stroke="none" />
      <g className="terminal" transform="translate(29 28) skewY(7)">
        <path className="prompt" d="M0 0L3.5 3L0 6" stroke="var(--canvas)" strokeWidth="1.8" />
        <path className="cursor" d="M6 6H11" stroke="var(--accent)" strokeWidth="2" strokeLinecap="butt" />
      </g>
      <Wireframe turn={turn} reducedMotion={reducedMotion} />
    </svg>
  );
}

export default function ProjectComputer({ reducedMotion }) {
  const button = useRef(null);
  const [boot, setBoot] = useState('waiting');
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setBoot('ready');
      return;
    }
    if (boot !== 'waiting') return;
    const entry = new IntersectionObserver(([item]) => {
      if (item.intersectionRatio < 0.6) return;
      entry.disconnect();
      setBoot('starting');
    }, { threshold: 0.6 });
    entry.observe(button.current);
    return () => entry.disconnect();
  }, [boot, reducedMotion]);

  useEffect(() => {
    if (!turn) return;
    const timer = setTimeout(() => setTurn(0), 4200);
    return () => clearTimeout(timer);
  }, [turn]);

  function turnCube() {
    setBoot('ready');
    setTurn(value => value + 1);
  }

  return (
    <button
      ref={button}
      type="button"
      className="project-computer"
      data-boot={boot}
      data-cube={turn > 0}
      aria-label={turn ? 'Rotate wireframe cube' : 'Show wireframe cube on computer'}
      onClick={turnCube}
    >
      {boot !== 'waiting' && <Computer turn={turn} reducedMotion={reducedMotion} />}
    </button>
  );
}
