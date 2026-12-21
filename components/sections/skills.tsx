"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MousePointerClick } from "lucide-react";
import { skillCategories } from "@/data/portfolio-data";
import { usageFor } from "@/data/skill-usage";
import { SectionReveal } from "@/components/ui/section-reveal";
import { Marquee } from "@/components/ui/marquee";
import { BeamDivider } from "@/components/ui/beam-divider";
import { gsap, Flip, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const allSkills = skillCategories.flatMap((c) =>
  c.skills.map((s) => ({ ...s, category: c.title, color: c.color }))
);
const row1 = allSkills.slice(0, Math.ceil(allSkills.length / 2));
const row2 = allSkills.slice(Math.ceil(allSkills.length / 2));

const tabs = ["All", ...skillCategories.map((c) => c.title)];

function SkillPill({
  name,
  icon: Icon,
  color,
}: {
  name: string;
  icon: React.ElementType;
  color: string;
}) {
  return (
    <div className="group relative flex items-center gap-2.5 rounded-full border border-white/[0.06] bg-white/[0.02] px-5 py-2.5 backdrop-blur-sm transition-all hover:border-white/[0.15] hover:bg-white/[0.05]">
      <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${color} opacity-0 transition-opacity group-hover:opacity-[0.06]`} />
      <Icon className="h-3.5 w-3.5 text-muted-foreground/60 transition-colors group-hover:text-foreground/80" />
      <span className="relative text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
        {name}
      </span>
    </div>
  );
}

const kindLabel = {
  project: "Project",
  freelance: "Freelance",
  job: "Work",
  site: "Live",
} as const;

export function Skills() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState<string | null>(null);

  const gridRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);

  const selectedSkill = allSkills.find((s) => s.name === selected) ?? null;
  const usage = useMemo(() => (selected ? usageFor(selected) : []), [selected]);

  const chooseTab = (tab: string) => {
    if (tab === active) return;
    flipState.current = Flip.getState(
      gridRef.current!.querySelectorAll("[data-skill]")
    );
    setActive(tab);
    if (selectedSkill && tab !== "All" && selectedSkill.category !== tab) {
      setSelected(null);
    }
  };

  // Slide the active-tab highlight under the chosen tab.
  useGSAP(
    () => {
      const btn = tabsRef.current?.querySelector<HTMLElement>(
        `[data-tab="${CSS.escape(active)}"]`
      );
      if (!btn || !indicatorRef.current) return;
      gsap.to(indicatorRef.current, {
        x: btn.offsetLeft,
        width: btn.offsetWidth,
        duration: prefersReducedMotion() ? 0 : 0.45,
        ease: "power3.out",
      });
    },
    { dependencies: [active], scope: tabsRef }
  );

  // Animate tiles from their old layout to the new one (GSAP Flip).
  useGSAP(
    () => {
      const state = flipState.current;
      if (!state) return;
      flipState.current = null;
      if (prefersReducedMotion()) return;
      Flip.from(state, {
        duration: 0.6,
        ease: "power3.inOut",
        absolute: true,
        stagger: 0.015,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { autoAlpha: 0, scale: 0.6 },
            { autoAlpha: 1, scale: 1, duration: 0.45, delay: 0.15, stagger: 0.02 }
          ),
        onLeave: (els) =>
          gsap.to(els, { autoAlpha: 0, scale: 0.6, duration: 0.3 }),
      });
    },
    { dependencies: [active], scope: gridRef }
  );

  // Fade the "where I used it" panel in whenever the selection changes.
  useGSAP(
    () => {
      if (!detailRef.current || prefersReducedMotion()) return;
      gsap.fromTo(
        detailRef.current.querySelectorAll("[data-detail]"),
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.05, ease: "power2.out" }
      );
    },
    { dependencies: [selected], scope: detailRef }
  );

  return (
    <section id="skills" className="relative py-20 px-4 sm:py-32 sm:px-6">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-0 top-1/3 h-[500px] w-[500px] rounded-full bg-amber-600/[0.03] blur-[120px]" />
        <div className="absolute right-1/4 bottom-0 h-[300px] w-[300px] rounded-full bg-orange-600/[0.03] blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <SectionReveal>
          <div className="mb-4 text-center">
            <motion.span
              initial={{ width: 0 }}
              whileInView={{ width: "3rem" }}
              viewport={{ once: true }}
              className="mx-auto mb-6 block h-px bg-gradient-to-r from-yellow-500/80 to-primary/80"
            />
            <span className="text-sm font-medium uppercase tracking-[0.25em] text-primary/80">
              Tech Stack
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Tools I{" "}
              <span className="gradient-text-cyan">Work With</span>
            </h2>
          </div>
        </SectionReveal>

        {/* Infinite Marquee */}
        <SectionReveal delay={0.2}>
          <div className="mt-12 space-y-4">
            <Marquee speed="slow">
              {row1.map((s) => (
                <SkillPill key={s.name} name={s.name} icon={s.icon} color={s.color} />
              ))}
            </Marquee>
            <Marquee speed="slow" reverse>
              {row2.map((s) => (
                <SkillPill key={s.name} name={s.name} icon={s.icon} color={s.color} />
              ))}
            </Marquee>
          </div>
        </SectionReveal>

        <BeamDivider />

        {/* Interactive explorer */}
        <SectionReveal delay={0.1}>
          <div className="mt-10">
            <p className="mb-4 flex items-center justify-center gap-2 text-center text-sm text-muted-foreground/70">
              <MousePointerClick className="h-4 w-4 text-primary/70" />
              Filter by category, then tap a skill to see where I&apos;ve used it.
            </p>

            {/* Category tabs */}
            <div className="flex justify-center">
              <div
                ref={tabsRef}
                role="toolbar"
                aria-label="Filter skills by category"
                className="relative flex max-w-full gap-1 overflow-x-auto rounded-full border border-white/[0.06] bg-white/[0.02] p-1 [scrollbar-width:none]"
              >
                <span
                  ref={indicatorRef}
                  aria-hidden="true"
                  className="absolute left-0 top-1 bottom-1 w-0 rounded-full bg-gradient-to-r from-amber-600/80 to-amber-500/80 shadow-lg shadow-amber-600/20"
                />
                {tabs.map((tab) => {
                  const count =
                    tab === "All"
                      ? allSkills.length
                      : allSkills.filter((s) => s.category === tab).length;
                  const isActive = tab === active;
                  return (
                    <button
                      key={tab}
                      type="button"
                      data-tab={tab}
                      aria-pressed={isActive}
                      onClick={() => chooseTab(tab)}
                      className={`relative z-10 shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                        isActive ? "text-white" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {tab}
                      <span className={`ml-1.5 text-xs ${isActive ? "text-white/70" : "text-muted-foreground/50"}`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Skill tiles */}
            <div
              ref={gridRef}
              className="relative mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
            >
              {allSkills.map((skill) => {
                const visible = active === "All" || skill.category === active;
                const isSelected = selected === skill.name;
                const Icon = skill.icon;
                return (
                  <button
                    key={`${skill.category}-${skill.name}`}
                    type="button"
                    data-skill
                    data-flip-id={`${skill.category}-${skill.name}`}
                    onClick={() => setSelected(isSelected ? null : skill.name)}
                    aria-pressed={isSelected}
                    className={`group relative flex flex-col items-start gap-3 overflow-hidden rounded-2xl border p-4 text-left transition-colors ${
                      visible ? "" : "hidden"
                    } ${
                      isSelected
                        ? "border-primary/50 bg-primary/[0.08]"
                        : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.14] hover:bg-white/[0.04]"
                    }`}
                  >
                    <span
                      className={`absolute -right-6 -top-6 h-16 w-16 rounded-full bg-gradient-to-br ${skill.color} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30 ${
                        isSelected ? "opacity-40" : ""
                      }`}
                    />
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${skill.color} transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
                    >
                      <Icon className="h-4 w-4 text-white" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-foreground/90">
                        {skill.name}
                      </span>
                      <span className="block text-[11px] text-muted-foreground/60">
                        {skill.category}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Where I've used it */}
            <div
              ref={detailRef}
              aria-live="polite"
              className="mt-6 min-h-[92px] rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 sm:p-6"
            >
              {selectedSkill ? (
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div data-detail className="sm:w-56 sm:shrink-0">
                    <p className="text-xs uppercase tracking-[0.2em] text-primary/70">
                      {selectedSkill.category}
                    </p>
                    <p className="mt-1 text-xl font-bold">{selectedSkill.name}</p>
                  </div>
                  {usage.length ? (
                    <div className="flex flex-wrap gap-2">
                      {usage.map((u) => (
                        <Link
                          key={u.label}
                          data-detail
                          href={u.href}
                          className="group/link inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-sm text-foreground/80 transition-all hover:border-primary/40 hover:text-foreground"
                        >
                          <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-primary/80">
                            {kindLabel[u.kind]}
                          </span>
                          {u.label}
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:opacity-100" />
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p data-detail className="text-sm text-muted-foreground">
                      Part of my everyday toolkit. Ask me about it in the{" "}
                      <a href="#contact" className="text-primary underline-offset-2 hover:underline">
                        contact form
                      </a>
                      .
                    </p>
                  )}
                </div>
              ) : (
                <p data-detail className="flex h-full items-center justify-center text-center text-sm text-muted-foreground/60">
                  Select any skill above to see the projects and work where I&apos;ve used it.
                </p>
              )}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
