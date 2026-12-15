/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';
import { Trace } from './IllustrationDetails';
import './project-computer.css';

function Computer() {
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
      <g transform="translate(29 28) skewY(7)">
        <path className="prompt" d="M0 0L3.5 3L0 6" stroke="var(--canvas)" strokeWidth="1.8" />
        <path className="cursor" d="M6 6H11" stroke="var(--accent)" strokeWidth="2" strokeLinecap="butt" />
      </g>
    </svg>
  );
}

export default function ProjectComputer({ reducedMotion }) {
  const button = useRef(null);
  const [boot, setBoot] = useState(0);

  useEffect(() => {
    if (boot || reducedMotion) return;
    const entry = new IntersectionObserver(([item]) => {
      if (item.intersectionRatio < 0.6) return;
      entry.disconnect();
      setBoot(1);
    }, { threshold: 0.6 });
    entry.observe(button.current);
    return () => entry.disconnect();
  }, [boot, reducedMotion]);

  return (
    <button
      ref={button}
      type="button"
      className="project-computer"
      aria-label="Replay computer startup"
      aria-hidden={reducedMotion}
      disabled={reducedMotion}
      onClick={() => setBoot(value => value + 1)}
    >
      {(boot > 0 || reducedMotion) && <Computer key={boot} />}
    </button>
  );
}
