import { useEffect, useState } from 'react';

// The list can be almost as tall as the viewport. Spread the scenes over
// the actual scroll distance while the heading is still in view.
function readingRow(section, rows) {
  const height = document.documentElement.clientHeight;
  const top = section.getBoundingClientRect().top;
  if (top > height - 24) return null;

  const heading = top + window.scrollY;
  const start = Math.max(0, heading - height / 2);
  // Keep the entire drawing visible when the last scene starts.
  const end = Math.min(document.documentElement.scrollHeight - height, heading - 48);
  const progress = end > start ? (window.scrollY - start) / (end - start) : 0;
  const index = Math.floor(progress * rows.length);
  return rows[Math.max(0, Math.min(index, rows.length - 1))];
}

export default function useProjectIllustration(listRef) {
  const [drawing, setDrawing] = useState(null);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    const section = list.parentElement;
    const rows = Array.from(list.children);
    const wide = window.matchMedia('(min-width: 1080px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const played = new Set();
    let active;
    let still;
    let pending;
    let timer;
    let frame;

    function place() {
      if (!active) return;
      setDrawing({
        scene: active.dataset.illustration,
        center: active.offsetTop + active.offsetHeight / 2,
        still,
      });
    }

    function cancel() {
      clearTimeout(timer);
      pending = null;
      setLeaving(false);
    }

    function select(row) {
      cancel();
      if (active === row) return;
      active = row;
      still = !wide.matches && played.has(row);
      if (!wide.matches) played.add(row);
      place();
    }

    // Skip rows crossed during a quick swipe or pointer sweep.
    function linger(row) {
      if (row === pending || (row === active && !pending)) return;
      cancel();
      if (row === active) return;
      pending = row;
      timer = setTimeout(() => {
        if (!active || reducedMotion.matches) {
          select(row);
          return;
        }
        setLeaving(true);
        timer = setTimeout(() => select(row), 80);
      }, 90);
    }

    function hover(event) {
      if (event.pointerType !== 'mouse') return;
      if (event.type === 'pointerenter') linger(event.currentTarget);
      else if (pending === event.currentTarget) cancel();
    }

    function focus(event) {
      select(event.currentTarget);
    }

    function followScroll() {
      frame = null;
      if (wide.matches || list.querySelector(':focus-visible')) return;
      const row = readingRow(section, rows);
      if (!row) return;
      if (active) linger(row);
      else select(row);
    }

    function scheduleScroll() {
      if (!frame) frame = requestAnimationFrame(followScroll);
    }

    const entry = new IntersectionObserver(([item]) => {
      if (!wide.matches || item.intersectionRatio < 0.5) return;
      entry.disconnect();
      if (!active) select(item.target);
    }, { threshold: 0.5 });

    function layout() {
      cancel();
      entry.disconnect();
      if (wide.matches) {
        window.removeEventListener('scroll', scheduleScroll);
        window.removeEventListener('resize', scheduleScroll);
        entry.observe(list.querySelector('[data-illustration="loom"]'));
      } else {
        window.addEventListener('scroll', scheduleScroll, { passive: true });
        window.addEventListener('resize', scheduleScroll);
        scheduleScroll();
      }
    }

    // Wrapping or a font change in an earlier row can move the active row.
    const resize = new ResizeObserver(place);
    resize.observe(section);
    for (const row of rows) {
      resize.observe(row);
      row.addEventListener('pointerenter', hover);
      row.addEventListener('pointerleave', hover);
      row.addEventListener('focusin', focus);
    }
    layout();
    wide.addEventListener('change', layout);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      wide.removeEventListener('change', layout);
      window.removeEventListener('scroll', scheduleScroll);
      window.removeEventListener('resize', scheduleScroll);
      entry.disconnect();
      resize.disconnect();
      for (const row of rows) {
        row.removeEventListener('pointerenter', hover);
        row.removeEventListener('pointerleave', hover);
        row.removeEventListener('focusin', focus);
      }
    };
  }, [listRef]);

  return { drawing, leaving };
}
