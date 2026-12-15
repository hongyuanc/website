import { useEffect, useState } from 'react';

export default function useProjectIllustration(listRef) {
  const [drawing, setDrawing] = useState(null);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    const rows = Array.from(list.children);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let active;
    let timer;

    function place() {
      if (!active) return;
      setDrawing({
        scene: active.dataset.illustration,
        center: active.offsetTop + active.offsetHeight / 2,
      });
    }

    function cancel() {
      clearTimeout(timer);
      setLeaving(false);
    }

    function select(row) {
      cancel();
      if (active === row) return;
      active = row;
      place();
    }

    function hover(event) {
      if (event.pointerType !== 'mouse') return;
      cancel();
      const row = event.currentTarget;
      if (event.type === 'pointerleave' || row === active) return;

      // Skip rows crossed during a quick pointer sweep.
      timer = setTimeout(() => {
        if (!active || reducedMotion.matches) {
          select(row);
          return;
        }
        setLeaving(true);
        timer = setTimeout(() => select(row), 80);
      }, 90);
    }

    function focus(event) {
      select(event.currentTarget);
    }

    const entry = new IntersectionObserver(([item]) => {
      if (item.intersectionRatio < 0.5) return;
      entry.disconnect();
      if (!active) select(item.target);
    }, { threshold: 0.5 });
    entry.observe(list.querySelector('[data-illustration="loom"]'));

    // Wrapping or a font change in an earlier row can move the active row.
    const resize = new ResizeObserver(place);
    resize.observe(list.parentElement);
    for (const row of rows) {
      resize.observe(row);
      row.addEventListener('pointerenter', hover);
      row.addEventListener('pointerleave', hover);
      row.addEventListener('focusin', focus);
      if (row.contains(document.activeElement)) select(row);
    }

    return () => {
      clearTimeout(timer);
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
