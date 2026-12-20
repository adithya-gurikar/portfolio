"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const links = [
  { label: "Home", id: "home", mobile: false },
  { label: "About", id: "about", mobile: false },
  { label: "Skills", id: "skills", mobile: false },
  { label: "Experience", id: "experience", mobile: false },
  { label: "Projects", id: "projects", mobile: true },
  { label: "Contact", id: "contact", mobile: true },
];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [theme, setTheme] = useState<"dark" | "light" | "gold">("dark");
  const [scrolled, setScrolled] = useState(false);

  // Highlight the section currently crossing the middle of the viewport
  useEffect(() => {
    const ids = ["home", "about", "skills", "education", "experience", "publications", "projects", "contact"];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  // Pick nav colours from whichever section sits under the bar.
  // IntersectionObserver on a 1px strip at the bar's centre: no per-frame layout reads.
  useEffect(() => {
    let obs: IntersectionObserver | null = null;
    const build = () => {
      obs?.disconnect();
      obs = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) setTheme(((e.target as HTMLElement).dataset.nav as "dark" | "light" | "gold") ?? "dark");
          }),
        { rootMargin: `-36px 0px -${Math.max(window.innerHeight - 37, 0)}px 0px` }
      );
      document.querySelectorAll<HTMLElement>("[data-nav]").forEach((el) => obs!.observe(el));
    };
    build();
    window.addEventListener("resize", build);

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        setScrolled(window.scrollY > 40);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      obs?.disconnect();
      window.removeEventListener("resize", build);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollTo = (target: string | number) => {
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
    } else if (typeof target === "string") {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: target, behavior: "smooth" });
    }
  };

  const tone = {
    dark: { bar: "bg-ink/95 text-paper", btn: "hover:bg-paper hover:text-ink" },
    light: { bar: "bg-paper/95 text-ink", btn: "hover:bg-ink hover:text-paper" },
    gold: { bar: "bg-gold/95 text-ink", btn: "hover:bg-ink hover:text-paper" },
  }[theme];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 w-full z-50 transition-[background-color,color] duration-500 ${
        scrolled ? `${tone.bar}` : `bg-transparent ${theme === "dark" ? "text-paper" : "text-ink"}`
      }`}
      style={{ fontFamily: "var(--font-nav)" }}
    >
      <div className="flex items-center justify-between px-6 md:px-12 py-5 text-[13px] font-bold uppercase tracking-[0.12em]">
        <button onClick={() => scrollTo(0)} className="text-lg font-extrabold tracking-tight" data-cursor="Top">
          A.G<span className="text-accent">●</span>
        </button>
        <nav className="flex items-center gap-1 md:gap-1.5 font-mono text-[12px] font-medium tracking-[0.1em]">
          {links.map((l, i) => {
            const on = active === l.id;
            return (
              <button
                key={l.id}
                onClick={() => scrollTo(l.id === "home" ? 0 : `#${l.id}`)}
                className={`group relative px-3 py-1.5 rounded-full transition-colors duration-300 ${
                  l.mobile ? "" : "hidden md:block"
                } ${on ? "text-paper" : "hover:text-accent"}`}
              >
                {/* red pill that slides to whichever section is active */}
                {on && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative flex items-baseline gap-1.5">
                  <span className={`hidden lg:inline text-[9px] ${on ? "text-paper/70" : "opacity-50"}`}>
                    {String(i).padStart(2, "0")}
                  </span>
                  {l.label}
                </span>
              </button>
            );
          })}
          <a
            href="/resume.pdf"
            target="_blank"
            className={`ml-2 md:ml-3 rounded-full border-2 border-current px-3.5 py-1.5 transition-colors duration-300 ${tone.btn}`}
          >
            Resume ↗
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
