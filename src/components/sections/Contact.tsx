"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** Wrapper that pulls its child toward the cursor. */
function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}

const phones = [
  { region: "US", value: "+1 (217) 621-0538", href: "tel:+12176210538" },
  { region: "IN", value: "+91 63661 20580", href: "tel:+916366120580" },
];

function LinkedInIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function GitHubIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 .3a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.02 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3z" />
    </svg>
  );
}

const socials = [
  { label: "LinkedIn", value: "View profile ↗", href: "https://www.linkedin.com/in/adithya-shashikumaar-gurikar", Icon: LinkedInIcon },
  { label: "GitHub", value: "adithya-gurikar ↗", href: "https://github.com/adithya-gurikar", Icon: GitHubIcon },
];

export default function Contact() {
  return (
    <section data-nav="dark" id="contact" className="relative z-20 black-shine text-paper px-6 md:px-12 pt-24 pb-10 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-center justify-between font-display text-[10px] md:text-[11px] uppercase tracking-[0.14em] border-b border-paper/30 pb-3 mb-12">
          <span>[ 07 ] Contact</span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" /> Open to Summer 2027 internships and full-time roles
          </span>
        </div>

        <h2 className="font-display uppercase leading-[0.85] tracking-tighter text-[14vw] md:text-[12vw]">
          Let&apos;s<br />connect<span className="text-accent">.</span>
        </h2>

        <div className="mt-12 mb-16">
          <Magnetic>
            <a
              href="mailto:adithyagurikar10@gmail.com"
              data-cursor="Email"
              className="inline-block red-shine text-paper font-bold text-lg md:text-2xl px-8 py-5 rounded-full break-all"
            >
              adithyagurikar10@gmail.com →
            </a>
          </Magnetic>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-paper/30">
          {/* one tab for both phone numbers */}
          <div className="p-6 md:border-r border-paper/30 border-b md:border-b-0">
            <div className="font-mono text-xs uppercase tracking-widest text-gold mb-2">Phone</div>
            <div className="flex flex-col gap-1">
              {phones.map((p) => (
                <a
                  key={p.region}
                  href={p.href}
                  className="flex items-baseline gap-3 text-lg md:text-xl font-medium transition-colors duration-300 hover:text-gold"
                >
                  <span className="font-mono text-xs text-paper/50 w-5">{p.region}</span>
                  {p.value}
                </a>
              ))}
            </div>
          </div>

          {socials.map(({ label, value, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-5 p-6 md:border-r border-paper/30 last:border-r-0 border-b md:border-b-0 hover:bg-paper hover:text-ink transition-colors duration-300"
            >
              <Icon className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:scale-110" />
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-gold mb-2">{label}</div>
                <div className="text-lg md:text-xl font-medium break-all">{value}</div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-16 flex justify-between font-mono text-xs uppercase tracking-widest text-paper/50">
          <span>© {new Date().getFullYear()} Adithya Shashikumaar Gurikar</span>
        </div>
      </div>
    </section>
  );
}
