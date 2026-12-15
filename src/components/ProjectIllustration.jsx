/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import { Athens, Loom, Runtime, VectorDB, Kubby } from './ProjectScenes';
import ProjectComputer from './ProjectComputer';
import useProjectIllustration from './useProjectIllustration';
import './project-illustration.css';

const scenes = { athens: Athens, loom: Loom, runtime: Runtime, vectordb: VectorDB, kubby: Kubby };

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const sync = () => setMatches(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, [query]);
  return matches;
}

export default function ProjectIllustration({ listRef }) {
  const showScenes = useMediaQuery('(min-width: 1080px) and (any-hover: hover)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  return showScenes
    ? <ProjectScenes listRef={listRef} />
    : <ProjectComputer reducedMotion={reducedMotion} />;
}

function ProjectScenes({ listRef }) {
  const { drawing, leaving } = useProjectIllustration(listRef);
  const Scene = scenes[drawing?.scene];
  if (!Scene) return null;

  return (
    <svg
      className="project-illustration"
      data-leaving={leaving}
      viewBox="0 0 228 152"
      aria-hidden="true"
      focusable="false"
      style={{ '--row-center': `${drawing.center}px` }}
    >
      <defs>
        <pattern id="hatching" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 4L4 0" stroke="var(--pencil)" strokeWidth=".75" />
        </pattern>
      </defs>
      <Scene />
    </svg>
  );
}
