/* eslint-disable react/prop-types */
import { Athens, Loom, Runtime, VectorDB, Kubby } from './ProjectScenes';
import './project-illustration.css';

const scenes = { athens: Athens, loom: Loom, runtime: Runtime, vectordb: VectorDB, kubby: Kubby };

export default function ProjectIllustration({ drawing, leaving }) {
  const Scene = scenes[drawing?.scene];
  if (!Scene) return null;

  return (
    <svg
      className="project-illustration"
      data-leaving={leaving}
      data-still={drawing.still}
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
