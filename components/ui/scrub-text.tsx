"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

interface ScrubTextProps {
  text: string;
  className?: string;
}

/**
 * Paragraph whose words light up one by one as it scrolls through the
 * viewport. The full text is always in the HTML, so it stays readable for
 * search engines and for visitors who prefer reduced motion.
 */
export function ScrubText({ text, className = "" }: ScrubTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-word]",
          { opacity: 0.15 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.08,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 85%",
              end: "bottom 50%",
              scrub: 0.6,
            },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i} data-word>
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
