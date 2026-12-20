"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { skills, ticker } from "@/data";
import { SectionHead } from "@/components/ui";

export default function Skills() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const group = skills[active];
  return (
    <section data-nav="dark" id="skills" className="relative z-20 black-shine text-paper">
      <div className="px-6 md:px-12 pt-20 md:pt-24 pb-20 md:pb-24 max-w-[1400px] mx-auto">
        <SectionHead num="02" label="Skills" lines={["Tools of", "the trade"]} border="rule-rcb" />

        <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 md:gap-14 items-start">
          {/* Left: group names in giant type. Outlined until picked, solid gold when active. */}
          <ul className="border-t border-paper/20">
            {skills.map((g, gi) => {
              const on = gi === active;
              return (
                <li key={g.group} className="border-b border-paper/20">
                  <button
                    onMouseEnter={() => setActive(gi)}
                    onFocus={() => setActive(gi)}
                    onClick={() => setActive(gi)}
                    aria-pressed={on}
                    className="group flex w-full items-center gap-4 py-3 md:py-4 text-left"
                  >
                    <span className={`font-mono text-[11px] transition-colors duration-300 ${on ? "text-accent" : "text-paper/40"}`}>
                      {String(gi + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-display uppercase leading-none tracking-tight whitespace-nowrap text-[7.5vw] md:text-[clamp(1.6rem,3.1vw,2.8rem)] transition-[color,transform,-webkit-text-stroke-color] duration-500 ease-out transform-gpu ${
                        on
                          ? "text-gold translate-x-2 md:translate-x-3 [-webkit-text-stroke:1px_#e0b13c]"
                          : "text-transparent [-webkit-text-stroke:1px_rgba(241,239,232,0.4)] group-hover:[-webkit-text-stroke-color:rgba(241,239,232,0.9)]"
                      }`}
                    >
                      {g.group}
                    </span>
                    <span className={`ml-auto text-2xl text-accent transition-[opacity,transform] duration-500 ${on ? "opacity-100" : "opacity-0 -translate-x-3"}`}>
                      →
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right: the picked group's skills */}
          <div className="relative overflow-hidden border border-paper/20 bg-white/[0.03] p-6 md:p-10 min-h-[16rem] md:min-h-[24rem]">
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-8 right-3 font-display leading-none text-[9rem] md:text-[15rem] text-transparent [-webkit-text-stroke:1.5px_rgba(241,239,232,0.1)]"
            >
              {String(active + 1).padStart(2, "0")}
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={group.group}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                <div className="flex items-baseline justify-between font-mono text-[11px] uppercase tracking-widest text-gold mb-7">
                  <span>{group.group}</span>
                  <span>{String(group.items.length).padStart(2, "0")} tools</span>
                </div>
                <ul className="flex flex-wrap gap-3">
                  {group.items.map((s, i) => (
                    <motion.li
                      key={s}
                      initial={reduce ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      className="border border-paper/40 px-4 md:px-5 py-2 md:py-2.5 text-lg md:text-2xl font-medium transition-[background-color,color,border-color] duration-300 chip-gold"
                    >
                      {s}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="marquee gold-shine text-ink py-4 whitespace-nowrap">
        <div className="marquee-track inline-block font-display uppercase text-2xl">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
            <span key={i} className="mx-6">
              {t} <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
