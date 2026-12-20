"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Editorial cursor: a sharp dot that tracks the pointer, a trailing ring that lags behind
 * and grows on interactive elements, and a gold ripple on click.
 * Any element can set data-cursor="Label" to show a label inside the ring.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -100, y: -100 });
  const dot = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const lastTarget = useRef<HTMLElement | null>(null);
  const rippleId = useRef(0);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      setVisible(true);
      const t = e.target as HTMLElement | null;
      if (t === lastTarget.current) return; // same element: skip DOM queries + state work
      lastTarget.current = t;
      const labelEl = t?.closest<HTMLElement>("[data-cursor]");
      setLabel(labelEl?.dataset.cursor ?? "");
      setHovered(Boolean(t?.closest("a, button, input, textarea, [role='button'], [data-cursor]")));
    };
    const down = (e: MouseEvent) => {
      setClicked(true);
      const id = ++rippleId.current;
      setRipples((r) => [...r.slice(-3), { id, x: e.clientX, y: e.clientY }]);
    };
    const up = () => setClicked(false);
    const leave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseleave", leave);

    let raf: number;
    const tick = () => {
      // dot sticks close to the pointer, ring trails behind it
      dot.current.x += (mouse.current.x - dot.current.x) * 0.55;
      dot.current.y += (mouse.current.y - dot.current.y) * 0.55;
      ring.current.x += (mouse.current.x - ring.current.x) * 0.16;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.16;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dot.current.x}px, ${dot.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  const ringSize = label ? 88 : hovered ? 60 : clicked ? 26 : 38;
  const show = visible ? "opacity-100" : "opacity-0";

  return (
    <>
      {/* trailing ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 z-[9998] pointer-events-none rounded-full flex items-center justify-center will-change-transform ${show} ${
          label
            ? "bg-accent"
            : hovered
            ? "bg-accent/15 ring-2 ring-gold"
            : "ring-[1.5px] ring-accent"
        }`}
        style={{
          width: ringSize,
          height: ringSize,
          transition:
            "width .3s cubic-bezier(.2,.8,.2,1), height .3s cubic-bezier(.2,.8,.2,1), opacity .2s, background-color .25s, box-shadow .25s",
        }}
      >
        {label && (
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-paper">{label}</span>
        )}
      </div>

      {/* leading dot (hidden while a label is showing) */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 z-[9999] pointer-events-none rounded-full bg-accent will-change-transform ${
          visible && !label ? "opacity-100" : "opacity-0"
        }`}
        style={{
          width: hovered ? 6 : 8,
          height: hovered ? 6 : 8,
          transition: "width .2s, height .2s, opacity .2s",
        }}
      />

      {/* click ripples */}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="cursor-ripple"
          style={{ left: r.x, top: r.y }}
          onAnimationEnd={() => setRipples((list) => list.filter((x) => x.id !== r.id))}
        />
      ))}
    </>
  );
}
