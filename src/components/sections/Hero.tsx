"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  MotionValue,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

const words = ["Adithya", "Shashikumaar", "Gurikar"];

// How much the letter directly under the cursor grows (0.25 = +25%). Keep it subtle.
const MAX_ZOOM = 0.25;

type Tone = "gold" | "red";

// Metallic gradients, sliced per letter so each word reads as ONE continuous shiny surface.
const GRADIENT: Record<Tone, string> = {
  gold: "linear-gradient(120deg, #b8841f 0%, #f6dc84 22%, #e0b13c 42%, #a8761a 62%, #f3d36f 82%, #c99a2e 100%)",
  red: "linear-gradient(120deg, #8f0f16 0%, #ff5a5f 24%, #e11d2a 44%, #a3121c 64%, #f0464e 84%, #b3141f 100%)",
};
const FALLBACK: Record<Tone, string> = { gold: "#e0b13c", red: "#e11d2a" };

function Letter({
  char,
  tone,
  size,
  delay,
  mx,
  my,
  radius,
}: {
  char: string;
  tone: Tone;
  size: number | null;
  delay: number;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  radius: MotionValue<number>;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  // Where this letter sits inside its word, so the gradient lines up across letters.
  const [slice, setSlice] = useState<{ w: number; x: number } | null>(null);
  useEffect(() => {
    const el = ref.current;
    const last = el?.parentElement?.lastElementChild as HTMLElement | null | undefined;
    if (!el || !last) return;
    setSlice({ w: last.offsetLeft + last.offsetWidth, x: el.offsetLeft });
  }, [size]);

  // Distance from the cursor to this letter's centre. offsetLeft/Top are layout values,
  // so they aren't affected by the scale transform (no feedback wobble).
  const distance = useTransform([mx, my], ([x, y]: number[]) => {
    const el = ref.current;
    if (!el) return 99999;
    return Math.hypot(x - (el.offsetLeft + el.offsetWidth / 2), y - (el.offsetTop + el.offsetHeight / 2));
  });

  // Smooth bell curve (like the macOS dock): biggest at the cursor, easing to 1 at the radius.
  const target = useTransform([distance, radius], ([d, r]: number[]) => {
    const t = Math.min(1, d / r);
    return 1 + MAX_ZOOM * 0.5 * (1 + Math.cos(Math.PI * t));
  });
  const scale = useSpring(target, { stiffness: 260, damping: 24, mass: 0.4 });

  return (
    <motion.span
      ref={ref}
      initial={{ y: "110%" }}
      animate={{ y: 0 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      style={
        slice
          ? {
              scale,
              originY: 1,
              backgroundImage: GRADIENT[tone],
              backgroundSize: `${slice.w}px 100%`,
              backgroundPosition: `${-slice.x}px 0`,
              backgroundRepeat: "no-repeat",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }
          : { scale, originY: 1, color: FALLBACK[tone] }
      }
      className="inline-block transform-gpu will-change-transform"
    >
      {char}
    </motion.span>
  );
}

function Word({
  text,
  tone,
  size,
  base,
  settled,
  ...rest
}: {
  text: string;
  tone: Tone;
  size: number | null;
  base: number;
  settled: boolean;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  radius: MotionValue<number>;
}) {
  return (
    // overflow is hidden only during the entrance reveal; after that letters may grow past the box
    <span className={`flex ${settled ? "overflow-visible" : "overflow-hidden"}`}>
      {text.split("").map((c, i) => (
        <Letter key={i} char={c} tone={tone} size={size} delay={0.1 + base + i * 0.04} {...rest} />
      ))}
    </span>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();

  // Soft orange glow that follows the mouse
  const gx = useSpring(useMotionValue(50), { stiffness: 80, damping: 20 });
  const gy = useSpring(useMotionValue(40), { stiffness: 80, damping: 20 });
  const bg = useMotionTemplate`radial-gradient(600px circle at ${gx}% ${gy}%, rgba(225,29,42,0.24), transparent 60%), radial-gradient(240px circle at ${gx}% ${gy}%, rgba(224,177,60,0.13), transparent 70%)`;

  // Cursor position relative to the name block, plus the dock-effect radius
  const mx = useMotionValue(-99999);
  const my = useMotionValue(-99999);
  const radius = useMotionValue(200);

  // Scale the name so the longest word spans the full container width (3 lines, as big as fits).
  const wrapRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const [size, setSize] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const fit = () => {
      const wrap = wrapRef.current;
      const name = nameRef.current;
      if (!wrap || !name) return;
      const prev = name.style.fontSize; // restore afterwards so React's inline size isn't wiped
      name.style.fontSize = "100px";
      const natural = name.getBoundingClientRect().width;
      name.style.fontSize = prev;
      if (natural > 0) {
        const px = Math.floor((wrap.clientWidth / natural) * 100 * 0.995);
        setSize(px);
        radius.set(reduce ? 0 : px * 1.15);
      }
      setReady(true);
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    if (wrapRef.current) ro.observe(wrapRef.current);
    const t = setTimeout(() => setSettled(true), 2200);
    return () => {
      ro.disconnect();
      clearTimeout(t);
    };
  }, [radius, reduce]);

  return (
    <section data-nav="dark" id="home"
      className="relative z-10 min-h-screen black-shine text-paper flex flex-col justify-end px-6 md:px-12 pb-10 pt-28 overflow-hidden"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        gx.set(((e.clientX - r.left) / r.width) * 100);
        gy.set(((e.clientY - r.top) / r.height) * 100);
        const n = nameRef.current?.getBoundingClientRect();
        if (n) {
          mx.set(e.clientX - n.left);
          my.set(e.clientY - n.top);
        }
      }}
      onMouseLeave={() => {
        mx.set(-99999);
        my.set(-99999);
      }}
    >
      <motion.div style={{ background: bg }} className="absolute inset-0 pointer-events-none" />

      <div ref={wrapRef} className="relative max-w-[1400px] w-full mx-auto">
        <h1
          ref={nameRef}
          aria-label="Adithya Shashikumaar Gurikar"
          style={{ fontSize: size ?? "12vw", visibility: ready ? "visible" : "hidden" }}
          className="relative font-display uppercase leading-[0.9] tracking-tight w-max flex flex-col"
        >
          <Word text={words[0]} tone="gold" size={size} base={0} settled={settled} mx={mx} my={my} radius={radius} />
          <Word text={words[1]} tone="gold" size={size} base={0.2} settled={settled} mx={mx} my={my} radius={radius} />
          <Word text={words[2]} tone="red" size={size} base={0.45} settled={settled} mx={mx} my={my} radius={radius} />
        </h1>

        <div className="mt-10 pt-4 border-t rule-rcb grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs uppercase tracking-widest">
          <p className="text-paper/70 normal-case tracking-normal text-base font-sans max-w-sm">
            Master of Computer Science student at UIUC. Data engineer building GenAI products and ETL pipelines.
          </p>
          <p className="text-paper/70 normal-case tracking-normal text-base font-sans max-w-sm">
            From LLM chatbots to fault-tolerant distributed file systems. Python, cloud and applied ML.
          </p>
          <span className="md:text-right self-end flex md:justify-end items-center gap-2">
            Scroll <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.4 }}>↓</motion.span>
          </span>
        </div>
      </div>
    </section>
  );
}
