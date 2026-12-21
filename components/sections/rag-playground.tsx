"use client";

import { useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, CornerDownLeft, Sparkles } from "lucide-react";
import { MiniRag, type RagResult } from "@/lib/mini-rag";
import { knowledgeBase, samplePrompts } from "@/data/knowledge-base";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const STEPS = ["Query", "Tokenize", "Search", "Rank", "Answer"];

const FALLBACK =
  "I couldn't find that in my knowledge base. Try asking about projects, skills, experience or availability.";

export function RagPlayground() {
  const rag = useMemo(() => new MiniRag(knowledgeBase), []);
  const [question, setQuestion] = useState("");
  const [asked, setAsked] = useState<string | null>(null);
  const [result, setResult] = useState<RagResult | null>(null);
  const [runId, setRunId] = useState(0);
  const [running, setRunning] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const answerRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  const ask = (q: string) => {
    const text = q.trim();
    if (!text || running) return;
    setQuestion(text);
    setAsked(text);
    setResult(rag.query(text));
    setRunId((n) => n + 1);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(question);
  };

  // Play the pipeline step by step each time a question is asked.
  useGSAP(
    () => {
      if (!result || !rootRef.current) return;
      const q = gsap.utils.selector(rootRef);
      const steps = q("[data-step]");
      const answerText = result.answer ?? FALLBACK;
      const counter = { n: 0 };

      const setActive = (i: number) => () =>
        steps.forEach((el, j) => {
          el.dataset.state = j < i ? "done" : j === i ? "active" : "idle";
        });

      const tl = gsap.timeline({
        onStart: () => setRunning(true),
        onComplete: () => {
          setActive(STEPS.length)();
          setRunning(false);
        },
      });

      tl.set(q("[data-reveal]"), { autoAlpha: 0, y: 8 })
        .set(q("[data-bar]"), { scaleX: 0 })
        .set(answerRef.current, { text: "" })
        .call(setActive(0))
        .to(q("[data-reveal='query']"), { autoAlpha: 1, y: 0, duration: 0.3 })
        .call(setActive(1), [], "+=0.15")
        .to(q("[data-reveal='token']"), {
          autoAlpha: 1,
          y: 0,
          duration: 0.25,
          stagger: 0.06,
        })
        .call(setActive(2), [], "+=0.15")
        .to(q("[data-reveal='search']"), { autoAlpha: 1, y: 0, duration: 0.25 })
        .to(counter, {
          n: result.searched,
          duration: 0.7,
          ease: "power1.inOut",
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = String(Math.round(counter.n));
            }
          },
        })
        .call(setActive(3))
        .to(q("[data-reveal='chunk']"), {
          autoAlpha: 1,
          y: 0,
          duration: 0.35,
          stagger: 0.12,
        })
        .to(
          q("[data-bar]"),
          { scaleX: 1, duration: 0.6, stagger: 0.12, ease: "power3.out" },
          "<"
        )
        .call(setActive(4), [], "+=0.1")
        .to(q("[data-reveal='answer']"), { autoAlpha: 1, y: 0, duration: 0.3 })
        .to(answerRef.current, {
          text: answerText,
          duration: Math.min(2.4, answerText.length * 0.012),
          ease: "none",
        })
        .to(q("[data-reveal='source']"), { autoAlpha: 1, y: 0, duration: 0.3 });

      if (prefersReducedMotion()) tl.progress(1);
    },
    { dependencies: [runId], scope: rootRef }
  );

  return (
    <div
      ref={rootRef}
      className="relative mt-10 overflow-hidden rounded-2xl border border-white/[0.06] bg-[oklch(0.14_0.006_60/70%)] p-5 sm:mt-16 sm:rounded-3xl sm:p-8"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-amber-500/[0.06] blur-3xl" />

      <div className="relative flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-primary/80">
            <Sparkles className="h-3.5 w-3.5" /> Try it: RAG Playground
          </p>
          <h3 className="mt-2 text-xl font-bold sm:text-2xl">Ask my portfolio a question</h3>
          <p className="mt-1 max-w-xl text-sm text-muted-foreground">
            A tiny retrieval pipeline running entirely in your browser: it
            tokenizes your question, ranks {rag.size} knowledge chunks with BM25
            and quotes the best match. No API calls and no LLM, just retrieval.
          </p>
        </div>
      </div>

      {/* Input */}
      <form onSubmit={onSubmit} className="relative mt-6 flex gap-2">
        <label htmlFor="rag-question" className="sr-only">
          Your question
        </label>
        <input
          id="rag-question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="e.g. Which AI tools does he use?"
          maxLength={160}
          className="min-w-0 flex-1 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/40 focus:border-primary/40 sm:text-sm"
        />
        <button
          type="submit"
          disabled={running || !question.trim()}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-amber-600/90 to-amber-500/90 px-5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          Run <CornerDownLeft className="h-3.5 w-3.5" />
        </button>
      </form>
      <div className="mt-3 flex flex-wrap gap-2">
        {samplePrompts.map((p) => (
          <button
            key={p}
            type="button"
            disabled={running}
            onClick={() => ask(p)}
            className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground disabled:opacity-40"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Pipeline steps */}
      <ol className="mt-8 grid grid-cols-5 gap-1 sm:gap-2" aria-label="Pipeline steps">
        {STEPS.map((step, i) => (
          <li
            key={step}
            data-step
            data-state="idle"
            className="group relative flex flex-col items-center gap-2 text-center"
          >
            {i > 0 && (
              <span className="absolute right-1/2 top-3.5 -z-0 h-px w-full bg-white/[0.08] group-data-[state=active]:bg-primary/60 group-data-[state=done]:bg-primary/60" />
            )}
            <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.1] bg-[oklch(0.15_0.006_60)] font-mono text-[11px] text-muted-foreground transition-all duration-300 group-data-[state=active]:scale-110 group-data-[state=active]:border-primary group-data-[state=active]:text-primary group-data-[state=active]:shadow-[0_0_16px_rgba(220,170,80,0.45)] group-data-[state=done]:border-primary/50 group-data-[state=done]:bg-[oklch(0.22_0.04_70)] group-data-[state=done]:text-primary">
              {i + 1}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60 transition-colors group-data-[state=active]:text-primary sm:text-xs">
              {step}
            </span>
          </li>
        ))}
      </ol>

      {/* Output */}
      {result && asked ? (
        <div key={runId} className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="space-y-4">
            <div data-reveal="query" className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground/50">Question</p>
              <p className="mt-1 text-sm">{asked}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {result.tokens.length ? (
                  result.tokens.map((t, i) => (
                    <span
                      key={i}
                      data-reveal="token"
                      className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-[11px] text-primary/90"
                    >
                      {t}
                    </span>
                  ))
                ) : (
                  <span data-reveal="token" className="text-xs text-muted-foreground/60">
                    (only stop words, nothing to search)
                  </span>
                )}
              </div>
              <p data-reveal="search" className="mt-3 font-mono text-[11px] text-muted-foreground/60">
                searched <span ref={counterRef}>0</span>/{result.searched} chunks ·
                top {result.ranked.length} kept
              </p>
            </div>

            <div className="space-y-2">
              {result.ranked.map((c) => (
                <div
                  key={c.id}
                  data-reveal="chunk"
                  className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"
                >
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="truncate font-medium text-foreground/80">{c.source}</span>
                    <span className="shrink-0 font-mono text-muted-foreground/60">
                      {c.score.toFixed(2)}
                    </span>
                  </div>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[0.05]">
                    <div
                      data-bar
                      className="h-full origin-left rounded-full bg-gradient-to-r from-amber-600 to-amber-400"
                      style={{ width: `${Math.max(8, c.relative * 100)}%` }}
                    />
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs text-muted-foreground/70">{c.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            data-reveal="answer"
            className="flex flex-col rounded-xl border border-primary/20 bg-primary/[0.04] p-4 sm:p-5"
          >
            <p className="text-[10px] uppercase tracking-wider text-primary/70">Answer (extractive)</p>
            <p className="mt-2 min-h-[4.5rem] text-sm leading-relaxed text-foreground/90 sm:text-base">
              <span ref={answerRef} />
              <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-primary/70" />
            </p>
            {result.answerSource?.href && (
              <Link
                data-reveal="source"
                href={result.answerSource.href}
                className="mt-auto inline-flex items-center gap-1.5 self-start pt-4 text-xs text-primary/90 hover:text-primary"
              >
                Source: {result.answerSource.source}
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            )}
          </div>
        </div>
      ) : (
        <p className="mt-6 rounded-xl border border-dashed border-white/[0.08] p-6 text-center text-sm text-muted-foreground/60">
          Pick a sample question or type your own to watch the pipeline run.
        </p>
      )}
    </div>
  );
}
