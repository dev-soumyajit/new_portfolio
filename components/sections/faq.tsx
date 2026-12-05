"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs } from "@/data/seo";
import { SectionReveal } from "@/components/ui/section-reveal";
import { BeamDivider } from "@/components/ui/beam-divider";

export function Faq() {
  return (
    <section id="faq" className="relative py-20 px-4 sm:py-32 sm:px-6">
      <div className="relative mx-auto max-w-3xl">
        <SectionReveal>
          <div className="mb-4 text-center">
            <motion.span
              initial={{ width: 0 }}
              whileInView={{ width: "3rem" }}
              viewport={{ once: true }}
              className="mx-auto mb-6 block h-px bg-gradient-to-r from-primary/80 to-yellow-500/80"
            />
            <span className="text-sm font-medium uppercase tracking-[0.25em] text-primary/80">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Hiring a Developer in{" "}
              <span className="gradient-text">Kolkata?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Full stack development, AI engineering and freelance projects for
              clients in Kolkata, across India and worldwide.
            </p>
          </div>
        </SectionReveal>

        <BeamDivider />

        <div className="mt-8 space-y-3 sm:mt-12">
          {faqs.map((faq, i) => (
            <SectionReveal key={faq.question} delay={i * 0.05}>
              <details className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] px-5 py-4 backdrop-blur-sm transition-colors open:border-primary/20 open:bg-white/[0.03] sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base font-medium text-foreground/90 sm:text-lg">
                    {faq.question}
                  </h3>
                  <Plus className="h-4 w-4 shrink-0 text-primary/70 transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {faq.answer}
                </p>
              </details>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
