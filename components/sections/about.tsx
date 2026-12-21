"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Briefcase, Rocket, Download } from "lucide-react";
import { personalInfo, stats } from "@/data/portfolio-data";
import { SectionReveal } from "@/components/ui/section-reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { BeamDivider } from "@/components/ui/beam-divider";
import { TiltCard } from "@/components/ui/tilt-card";
import { ScrubText } from "@/components/ui/scrub-text";

const highlights = [
  {
    icon: Code2,
    title: "Full Stack",
    description: "End-to-end development from pixel-perfect UIs to scalable backend architectures.",
    gradient: "from-amber-400/15 to-amber-500/15",
  },
  {
    icon: Cpu,
    title: "AI Engineering",
    description: "Production LLM systems, RAG pipelines, and intelligent automation workflows.",
    gradient: "from-yellow-400/15 to-amber-400/15",
  },
  {
    icon: Briefcase,
    title: "DevOps",
    description: "Docker, CI/CD pipelines, AWS deployments, and infrastructure automation.",
    gradient: "from-orange-400/15 to-amber-500/15",
  },
  {
    icon: Rocket,
    title: "Product Builder",
    description: "Shipping real products that users love — from idea to production deployment.",
    gradient: "from-orange-400/15 to-yellow-400/15",
  },
];

function parseStatValue(value: string): { number: number; suffix: string } {
  const match = value.match(/^(\d+)(.*)$/);
  return match ? { number: parseInt(match[1], 10), suffix: match[2] } : { number: 0, suffix: value };
}

export function About() {
  return (
    <section id="about" className="relative py-20 px-4 sm:py-32 sm:px-6">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-amber-600/[0.04] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <SectionReveal>
          <div className="mb-4 text-center">
            <motion.span
              initial={{ width: 0 }}
              whileInView={{ width: "3rem" }}
              viewport={{ once: true }}
              className="mx-auto mb-6 block h-px bg-gradient-to-r from-primary/80 to-yellow-500/80"
            />
            <span className="text-sm font-medium uppercase tracking-[0.25em] text-primary/80">
              About Me
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Not Your Average{" "}
              <span className="gradient-text">Developer</span>
            </h2>
          </div>
        </SectionReveal>

        <BeamDivider />

        {/* Bento Grid */}
        <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 md:grid-cols-6">
          {/* Main bio — large card spanning 4 cols, 2 rows */}
          <SectionReveal className="sm:col-span-2 md:col-span-4 md:row-span-2">
            <SpotlightCard className="h-full p-6 sm:p-8 md:p-10">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-3 py-1 text-xs font-medium text-primary">
                    <span className="h-1 w-1 rounded-full bg-primary" />
                    Who I Am
                  </div>
                  <ScrubText
                    text={personalInfo.about}
                    className="text-lg leading-relaxed text-foreground/90 md:text-xl"
                  />
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={personalInfo.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-5 py-2 text-sm text-muted-foreground transition-all hover:border-primary/30 hover:text-foreground"
                  >
                    <Download className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
                    Resume
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </SectionReveal>

          {/* 3D Code Terminal Card */}
          <SectionReveal delay={0.15} className="sm:col-span-2 md:col-span-2 md:row-span-2">
            <TiltCard>
              <SpotlightCard className="h-full overflow-hidden">
                <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
                  <div className="flex gap-1.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                    <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
                    <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
                  </div>
                  <span className="ml-2 text-[10px] font-mono text-muted-foreground/40">about.ts</span>
                </div>
                <div className="p-4 font-mono text-xs leading-relaxed space-y-1.5">
                  <div><span className="text-primary/60">const</span> <span className="text-amber-400/80">developer</span> <span className="text-primary/50">=</span> <span className="text-muted-foreground/40">&#123;</span></div>
                  <div className="pl-4"><span className="text-emerald-400/70">name</span><span className="text-muted-foreground/40">:</span> <span className="text-amber-300/70">&quot;Soumyajit Khan&quot;</span><span className="text-muted-foreground/40">,</span></div>
                  <div className="pl-4"><span className="text-emerald-400/70">role</span><span className="text-muted-foreground/40">:</span> <span className="text-amber-300/70">&quot;Full Stack + AI&quot;</span><span className="text-muted-foreground/40">,</span></div>
                  <div className="pl-4"><span className="text-emerald-400/70">location</span><span className="text-muted-foreground/40">:</span> <span className="text-amber-300/70">&quot;Kolkata, India&quot;</span><span className="text-muted-foreground/40">,</span></div>
                  <div className="pl-4"><span className="text-emerald-400/70">passion</span><span className="text-muted-foreground/40">:</span> <span className="text-amber-300/70">&quot;Building Products&quot;</span><span className="text-muted-foreground/40">,</span></div>
                  <div className="pl-4"><span className="text-emerald-400/70">status</span><span className="text-muted-foreground/40">:</span> <span className="text-green-400/70">&quot;Available&quot;</span></div>
                  <div><span className="text-muted-foreground/40">&#125;;</span></div>
                </div>
                {/* Stats row inside the terminal */}
                <div className="border-t border-white/[0.06] px-4 py-4">
                  <div className="grid grid-cols-2 gap-3">
                    {stats.map(({ label, value }, i) => {
                      const { number, suffix } = parseStatValue(value);
                      return (
                        <div key={label} className="text-center">
                          <p className="text-lg font-bold gradient-text sm:text-xl">
                            <AnimatedCounter target={number} suffix={suffix} />
                          </p>
                          <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground/50">
                            {label}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </SpotlightCard>
            </TiltCard>
          </SectionReveal>

          {/* Highlight cards — bottom row with 3D tilt */}
          {highlights.map((h, i) => (
            <SectionReveal
              key={h.title}
              delay={0.2 + i * 0.08}
              className="sm:col-span-1 md:col-span-3"
            >
              <TiltCard>
                <SpotlightCard className="group h-full p-6">
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${h.gradient} transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/10`}
                    >
                      <h.icon className="h-5 w-5 text-foreground/80" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{h.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                        {h.description}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </TiltCard>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
