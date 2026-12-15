/* eslint-disable react/prop-types */
import './illustration-details.css';

// Normalize stroke lengths so short details and long contours can share a timing.
export function Trace({ delay = 0, duration = 500, ...props }) {
  return (
    <path
      {...props}
      pathLength="1"
      strokeDasharray="1"
      className="trace"
      style={{ animationDelay: `${delay}ms`, animationDuration: `${duration}ms` }}
    />
  );
}

export function PixelCat() {
  return (
    <g fill="currentColor" stroke="none">
      <path d="M-18 -2h-8v-4h-4v-8h-4v-8h-5v12h4v8h4v5h13Z" />
      <path d="M-19 -8h8v-5h10v-14h4v4h4v4h12v-4h4v-4h4v20h-4v5h-6v10h-37v-4h-4v-9h4Z" />
      <path className="back-paw" d="M-18 4v9h8v-4h6V4Z" />
      <path className="front-paw" d="M8 4v9h10v-4h-4V4Z" />
      <path d="M7 -15h3v5H7zM20 -15h3v5h-3z" fill="var(--canvas)" />
      <g fill="var(--accent)">
        <path d="M-2 -6h22v4H-2Z" />
        <path className="scarf" d="M0 -2h-7v-4h-6v-4h-9v-4h12v4h6v4h4Z" />
      </g>
    </g>
  );
}
