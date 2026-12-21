"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, MapPin, Terminal, SquareTerminal } from "lucide-react";
import { gsap, useGSAP, MOTION_OK, hasFinePointer } from "@/lib/gsap";
import { openTerminal } from "@/lib/terminal-events";
import { personalInfo } from "@/data/portfolio-data";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { FloatingIcons } from "@/components/ui/floating-icons";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/ui/social-icons";

const line = {
  hidden: { opacity: 0 },
  visible: (i: number) => ({
    opacity: 1,
    transition: { delay: i * 0.15, duration: 0.8 },
  }),
};

const nameChars = "Soumyajit Khan".split("");

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const chars = gsap.utils.toArray<HTMLElement>("[data-char]");
      const mask = nameRef.current?.querySelector<HTMLElement>("[data-name-mask]");
      // The mask clips letters during the intro; lift it afterwards so the
      // magnify effect can grow letters past the line box.
      const unmask = () => mask && gsap.set(mask, { overflow: "visible" });
      const mm = gsap.matchMedia();

      // Reduced motion: just show the name.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        // y must be reset too: GSAP reads the SSR inline translateY(110%) as y px.
        gsap.set(chars, { y: 0, yPercent: 0, rotateX: 0 });
        unmask();
      });

      mm.add(MOTION_OK, () => {
        // 1. Intro: letters flip up one by one.
        gsap.fromTo(
          chars,
          { y: 0, yPercent: 110, rotateX: -80 },
          {
            yPercent: 0,
            rotateX: 0,
            duration: 0.8,
            ease: "expo.out",
            stagger: 0.035,
            delay: 0.5,
            onComplete: unmask,
          }
        );

        // 2. Hero content drifts up and fades as you scroll away.
        gsap.to("[data-hero-content]", {
          yPercent: -12,
          autoAlpha: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        if (!hasFinePointer()) return;

        // 3. Dock-style magnify: letters lift and grow near the cursor.
        const name = nameRef.current!;
        const movers = chars.map((el) => ({
          el,
          y: gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" }),
          // quickTo needs individual properties, not the "scale" shorthand.
          scaleX: gsap.quickTo(el, "scaleX", { duration: 0.4, ease: "power3.out" }),
          scaleY: gsap.quickTo(el, "scaleY", { duration: 0.4, ease: "power3.out" }),
        }));
        const setScale = (m: (typeof movers)[number], v: number) => {
          m.scaleX(v);
          m.scaleY(v);
        };

        // 4. Background layers follow the mouse at different depths.
        const layers = gsap.utils.toArray<HTMLElement>("[data-depth]").map((el) => ({
          depth: Number(el.dataset.depth),
          x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power2.out" }),
          y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power2.out" }),
        }));

        const onMove = (e: PointerEvent) => {
          const rect = name.getBoundingClientRect();
          const radius = Math.max(140, rect.height * 1.6);
          for (const m of movers) {
            const cx = rect.left + m.el.offsetLeft + m.el.offsetWidth / 2;
            const cy = rect.top + rect.height / 2;
            const dist = Math.hypot(e.clientX - cx, (e.clientY - cy) * 1.4);
            const t = Math.max(0, 1 - dist / radius);
            const ease = t * t * (3 - 2 * t);
            m.y(-ease * rect.height * 0.18);
            setScale(m, 1 + ease * 0.28);
          }
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          for (const l of layers) {
            l.x(nx * l.depth);
            l.y(ny * l.depth);
          }
        };
        const onLeave = () =>
          movers.forEach((m) => {
            m.y(0);
            setScale(m, 1);
          });

        const section = sectionRef.current!;
        section.addEventListener("pointermove", onMove);
        section.addEventListener("pointerleave", onLeave);
        return () => {
          section.removeEventListener("pointermove", onMove);
          section.removeEventListener("pointerleave", onLeave);
        };
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-24 sm:px-6 sm:pt-28"
    >
      <FloatingIcons />

      {/* Aurora blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div data-depth="60" className="absolute -inset-16">
        <div
          className="absolute left-[15%] top-[10%] h-[250px] w-[300px] rounded-full blur-[100px] sm:h-[500px] sm:w-[700px] sm:blur-[140px]"
          style={{
            background: "linear-gradient(135deg, rgba(200,165,80,0.15), rgba(190,155,90,0.08))",
            animation: "aurora-1 8s ease-in-out infinite",
          }}
        />
        <div
          className="absolute right-[10%] top-[30%] h-[200px] w-[250px] rounded-full blur-[80px] sm:h-[400px] sm:w-[500px] sm:blur-[120px]"
          style={{
            background: "linear-gradient(135deg, rgba(180,130,100,0.1), rgba(200,165,80,0.08))",
            animation: "aurora-2 10s ease-in-out infinite",
          }}
        />
        <div
          className="absolute left-[40%] bottom-[10%] h-[180px] w-[220px] rounded-full blur-[80px] sm:h-[350px] sm:w-[450px] sm:blur-[100px]"
          style={{
            background: "linear-gradient(135deg, rgba(190,155,90,0.1), rgba(200,165,80,0.06))",
            animation: "aurora-3 12s ease-in-out infinite",
          }}
        />
        </div>
      </div>

      {/* Grid overlay */}
      <div
        data-depth="-18"
        className="grid-bg absolute -inset-8 opacity-40"
        aria-hidden="true"
      />

      {/* Radial fade edges */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 50%, transparent 30%, oklch(0.13 0.004 60) 100%)",
        }}
        aria-hidden="true"
      />

      <div data-hero-content className="relative z-10 mx-auto max-w-5xl">
        {/* Name — character reveal */}
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-muted-foreground/70"
          >
            <Terminal className="mr-2 inline-block h-3.5 w-3.5" />
            Hello World, I&apos;m
          </motion.p>

          <h1
            ref={nameRef}
            className="whitespace-nowrap py-[0.12em] [perspective:600px] text-[2rem] font-bold leading-[1.1] tracking-tight min-[375px]:text-[2.5rem] sm:text-6xl md:text-8xl lg:text-9xl">
            <span data-name-mask className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              {nameChars.map((char, i) => (
                <span
                  key={i}
                  data-char
                  className="inline-block origin-bottom gradient-text will-change-transform"
                  style={{ transform: "translateY(110%)" }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </span>
          </h1>

          {/* Role typing line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-6 flex items-center justify-center gap-3"
          >
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary/40" />
            <span className="sr-only">
              Full Stack Developer, AI Engineer, MERN Stack Developer and Backend
              Architect based in Kolkata, India.
            </span>
            <TypingAnimation
              words={[
                "Full Stack Developer",
                "AI Engineer",
                "MERN Stack Developer",
                "Backend Architect",
              ]}
              className="text-lg font-medium text-foreground/70 sm:text-xl md:text-2xl"
            />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary/40" />
          </motion.div>
        </div>

        {/* Tagline */}
        <motion.p
          custom={3}
          variants={line}
          initial="hidden"
          animate="visible"
          className="mx-auto mt-8 max-w-xl text-center text-base text-muted-foreground/80 sm:text-lg"
        >
          {personalInfo.tagline}
        </motion.p>

        <motion.div
          custom={4}
          variants={line}
          initial="hidden"
          animate="visible"
          className="mt-3 flex items-center justify-center gap-2 text-sm text-muted-foreground/60"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <h2 className="font-normal">
            Full Stack Developer &amp; AI Engineer in {personalInfo.location}
          </h2>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.7 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <MagneticButton>
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-8 py-3.5 text-sm font-medium transition-all"
            >
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-600/90 via-amber-500/90 to-orange-500/90" />
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-500/90 via-yellow-500/80 to-amber-500/90 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute inset-px rounded-full bg-[oklch(0.13_0.004_60)] opacity-0 transition-opacity group-hover:opacity-0" />
              <span className="relative text-white">View My Work</span>
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-8 py-3.5 text-sm font-medium text-foreground/80 backdrop-blur-sm transition-all hover:border-white/[0.15] hover:bg-white/[0.05]"
            >
              Let&apos;s Talk
              <span className="inline-block transition-transform group-hover:translate-x-0.5">
                &rarr;
              </span>
            </a>
          </MagneticButton>
        </motion.div>

        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="mt-12 flex items-center justify-center gap-2"
        >
          {[
            { icon: GithubIcon, href: personalInfo.social.github, label: "GitHub" },
            { icon: LinkedinIcon, href: personalInfo.social.linkedin, label: "LinkedIn" },
            { icon: TwitterIcon, href: personalInfo.social.twitter, label: "Twitter" },
          ].map(({ icon: Icon, href, label }) => (
            <MagneticButton key={label} strength={0.2}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="group inline-flex items-center justify-center rounded-full border border-white/[0.06] bg-white/[0.02] p-3 text-muted-foreground/60 backdrop-blur-sm transition-all hover:border-primary/30 hover:text-foreground hover:shadow-[0_0_20px_rgba(200,165,80,0.07)]"
              >
                <Icon className="h-4 w-4 transition-transform group-hover:scale-110" />
              </a>
            </MagneticButton>
          ))}
          <span className="mx-2 h-6 w-px bg-white/[0.08]" aria-hidden="true" />
          <MagneticButton strength={0.2}>
            <button
              type="button"
              onClick={() => openTerminal("help")}
              className="group inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.04] py-2.5 pl-3 pr-3.5 font-mono text-xs text-muted-foreground transition-all hover:border-primary/40 hover:text-primary"
            >
              <SquareTerminal className="h-4 w-4 text-primary/80" />
              <span>terminal</span>
              <kbd className="hidden rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[10px] text-muted-foreground/60 sm:inline">
                Ctrl K
              </kbd>
            </button>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 [@media(max-height:860px)]:hidden"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground/40">
            Scroll
          </span>
          <ArrowDown className="h-4 w-4 text-muted-foreground/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
