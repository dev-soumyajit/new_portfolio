"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { SquareTerminal, X } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion, scrollToSection } from "@/lib/gsap";
import { TERMINAL_OPEN_EVENT } from "@/lib/terminal-events";
import {
  commands,
  commandNames,
  suggestions,
  SECTIONS,
  type TerminalContext,
} from "./commands";
import { caseStudies } from "@/data/case-studies";

interface Line {
  id: number;
  kind: "input" | "output" | "error";
  content: ReactNode;
}

const PROMPT = "visitor@soumyajit:~$";

function Prompt() {
  return (
    <span className="mr-2 shrink-0 select-none">
      <span className="text-emerald-400">visitor@soumyajit</span>
      <span className="text-white/40">:</span>
      <span className="text-sky-400">~</span>
      <span className="text-white/40">$</span>
    </span>
  );
}

function isTypingTarget(el: EventTarget | null) {
  if (!(el instanceof HTMLElement)) return false;
  return (
    el.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)
  );
}

const noopSubscribe = () => () => {};
const getIsMac = () => /Mac|iPhone|iPad/.test(navigator.userAgent);
const getIsMacServer = () => false;

export function Terminal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const isMac = useSyncExternalStore(noopSubscribe, getIsMac, getIsMacServer);
  const [hintVisible, setHintVisible] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const nextId = useRef(0);
  const history = useRef<string[]>([]);
  const historyIndex = useRef(-1);
  const animated = useRef(new Set<number>());
  const welcomed = useRef(false);
  const lastFocus = useRef<HTMLElement | null>(null);
  const openRef = useRef(false);

  const push = useCallback((kind: Line["kind"], content: ReactNode) => {
    setLines((l) => [...l, { id: nextId.current++, kind, content }]);
  }, []);

  /* ---------- open / close animation ---------- */

  useGSAP(
    () => {
      tl.current = gsap
        .timeline({ paused: true })
        .fromTo(
          rootRef.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.2, ease: "none" }
        )
        .fromTo(
          panelRef.current,
          { y: 40, scale: 0.94, rotateX: 8, transformPerspective: 900 },
          { y: 0, scale: 1, rotateX: 0, duration: 0.45, ease: "power3.out" },
          0
        );
      if (prefersReducedMotion()) tl.current.timeScale(10);
    },
    { scope: rootRef }
  );

  const close = useCallback(() => setOpen(false), []);

  const show = useCallback(() => {
    if (!welcomed.current) {
      welcomed.current = true;
      push(
        "output",
        <div className="space-y-1">
          <div className="font-bold text-amber-300">
            soumyajit.sh <span className="font-normal text-white/40">v1.0</span>
          </div>
          <div className="text-white/70">
            Welcome! This is an interactive terminal for my portfolio.
          </div>
          <div className="text-white/50">
            Type <span className="text-emerald-300">help</span> or tap a command
            below to get started.
          </div>
        </div>
      );
    }
    setHintVisible(false);
    setOpen(true);
  }, [push]);

  const toggle = useCallback(() => {
    if (openRef.current) close();
    else show();
  }, [close, show]);

  useEffect(() => {
    openRef.current = open;
    const t = tl.current;
    if (!t) return;
    if (open) {
      lastFocus.current = document.activeElement as HTMLElement | null;
      t.timeScale(prefersReducedMotion() ? 10 : 1).play();
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
    } else {
      t.timeScale(prefersReducedMotion() ? 10 : 1.6).reverse();
      document.body.style.overflow = "";
      lastFocus.current?.focus?.({ preventScroll: true });
    }
  }, [open]);

  /* ---------- run commands ---------- */

  const runRef = useRef<(raw: string) => void>(() => {});

  const clear = () => {
    setLines([]);
    animated.current.clear();
  };

  const makeCtx = (): TerminalContext => ({
    close,
    clear,
    goto: (id) => scrollToSection(id),
    navigate: (path) => {
      setOpen(false);
      router.push(path);
    },
    openUrl: (url) => {
      window.open(url, "_blank", "noopener,noreferrer");
    },
    copy: async (text) => {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        return false;
      }
    },
    history: [...history.current],
    run: (raw) => runRef.current(raw),
  });

  const run = async (raw: string) => {
    const value = raw.trim();
    push("input", value);
    setInput("");
    historyIndex.current = -1;
    if (!value) return;

    history.current.push(value);
    const [name, ...args] = value.split(/\s+/);
    const cmd = commands[name.toLowerCase()];
    if (!cmd) {
      push(
        "error",
        <span>
          command not found: {name}. Type{" "}
          <button
            type="button"
            className="text-emerald-300 underline underline-offset-2"
            onClick={() => runRef.current("help")}
          >
            help
          </button>{" "}
          for the list.
        </span>
      );
      return;
    }
    try {
      const result = await cmd.run(args, makeCtx());
      if (result !== null && result !== undefined) push("output", result);
    } catch {
      push("error", "Something went wrong running that command.");
    }
  };
  useLayoutEffect(() => {
    runRef.current = run;
  });

  /* ---------- open triggers: button, Ctrl/⌘+K, backtick, events ---------- */

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle();
      } else if (e.key === "`" && !isTypingTarget(e.target)) {
        e.preventDefault();
        show();
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpen = (e: Event) => {
      const command = (e as CustomEvent<{ command?: string }>).detail?.command;
      show();
      if (command) setTimeout(() => runRef.current(command), 350);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(TERMINAL_OPEN_EVENT, onOpen);

    // Show a one-time hint next to the trigger after a few seconds.
    const hintTimer = setTimeout(() => setHintVisible(true), 6000);
    const hideTimer = setTimeout(() => setHintVisible(false), 14000);

    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(TERMINAL_OPEN_EVENT, onOpen);
      clearTimeout(hintTimer);
      clearTimeout(hideTimer);
    };
  }, [show, toggle]);

  /* ---------- animate new lines + keep scrolled to bottom ---------- */

  useLayoutEffect(() => {
    const out = outputRef.current;
    if (!out) return;
    const fresh = Array.from(out.querySelectorAll<HTMLElement>("[data-line]")).filter(
      (el) => !animated.current.has(Number(el.dataset.line))
    );
    fresh.forEach((el) => animated.current.add(Number(el.dataset.line)));
    if (fresh.length && !prefersReducedMotion()) {
      gsap.from(fresh, {
        autoAlpha: 0,
        y: 6,
        duration: 0.3,
        stagger: 0.04,
        ease: "power2.out",
      });
    }
    out.scrollTop = out.scrollHeight;
  }, [lines]);

  /* ---------- input handling: history + autocomplete ---------- */

  const onInputKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      run(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const h = history.current;
      if (!h.length) return;
      historyIndex.current =
        historyIndex.current === -1 ? h.length - 1 : Math.max(0, historyIndex.current - 1);
      setInput(h[historyIndex.current]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const h = history.current;
      if (historyIndex.current === -1) return;
      historyIndex.current += 1;
      if (historyIndex.current >= h.length) {
        historyIndex.current = -1;
        setInput("");
      } else {
        setInput(h[historyIndex.current]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const parts = input.split(/\s+/);
      let pool: string[];
      let prefix: string;
      if (parts.length <= 1) {
        pool = commandNames.filter((n) => !commands[n].hidden || n === parts[0]);
        prefix = "";
      } else if (["open"].includes(parts[0])) {
        pool = caseStudies.map((c) => c.slug);
        prefix = `${parts[0]} `;
      } else if (["goto", "cd"].includes(parts[0])) {
        pool = [...SECTIONS];
        prefix = `${parts[0]} `;
      } else {
        return;
      }
      const word = parts[parts.length - 1].toLowerCase();
      const matches = pool.filter((p) => p.startsWith(word));
      if (matches.length === 1) {
        setInput(prefix + matches[0] + (parts.length <= 1 ? " " : ""));
      } else if (matches.length > 1) {
        push("input", input);
        push("output", <span className="text-white/60">{matches.join("   ")}</span>);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      clear();
    }
  };

  return (
    <>
      {/* Floating trigger */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3 sm:bottom-6 sm:right-6">
        <div
          className={`hidden rounded-full border border-white/[0.08] bg-[oklch(0.16_0.006_60/90%)] px-3 py-1.5 text-xs text-muted-foreground shadow-xl backdrop-blur-md transition-all duration-500 sm:block ${
            hintVisible ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-2 opacity-0"
          }`}
          aria-hidden={!hintVisible}
        >
          Try the terminal{" "}
          <kbd className="ml-1 rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px]">
            {isMac ? "⌘" : "Ctrl"} K
          </kbd>
        </div>
        <button
          ref={triggerRef}
          type="button"
          onClick={toggle}
          aria-label="Open interactive terminal"
          aria-expanded={open}
          className="group relative flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-[oklch(0.16_0.006_60/90%)] text-primary shadow-xl shadow-black/30 backdrop-blur-md transition-all hover:scale-105 hover:border-primary/50 hover:shadow-primary/10"
        >
          <span className="absolute inset-0 animate-ping rounded-2xl border border-primary/20 [animation-duration:3s]" />
          <SquareTerminal className="h-5 w-5 transition-transform group-hover:-rotate-6" />
        </button>
      </div>

      {/* Terminal window */}
      <div
        ref={rootRef}
        className="invisible fixed inset-0 z-[60] flex items-end justify-center p-3 opacity-0 sm:items-center sm:p-6"
        inert={!open}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={close}
          aria-hidden="true"
        />
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Interactive portfolio terminal"
          className="relative flex h-[75vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[oklch(0.12_0.006_60/96%)] font-mono shadow-2xl shadow-black/50 sm:h-[480px]"
          onClick={() => {
            if (!window.getSelection()?.toString()) {
              inputRef.current?.focus({ preventScroll: true });
            }
          }}
        >
          {/* Title bar */}
          <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={close}
                aria-label="Close terminal"
                className="group flex h-3 w-3 items-center justify-center rounded-full bg-red-500/80"
              >
                <X className="h-2 w-2 text-black/70 opacity-0 group-hover:opacity-100" />
              </button>
              <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
              <span className="h-3 w-3 rounded-full bg-green-500/70" />
            </div>
            <span className="ml-2 flex-1 truncate text-center text-xs text-white/40">
              {PROMPT.replace("$", "")} soumyajit.sh
            </span>
            <span className="hidden text-[10px] text-white/30 sm:inline">esc to close</span>
          </div>

          {/* Output */}
          <div
            ref={outputRef}
            className="flex-1 space-y-2 overflow-y-auto px-4 py-3 text-[13px] leading-relaxed text-white/85"
            aria-live="polite"
          >
            {lines.map((line) => (
              <div key={line.id} data-line={line.id} className="break-words">
                {line.kind === "input" ? (
                  <div className="flex">
                    <Prompt />
                    <span>{line.content}</span>
                  </div>
                ) : line.kind === "error" ? (
                  <div className="text-red-300">{line.content}</div>
                ) : (
                  line.content
                )}
              </div>
            ))}
          </div>

          {/* Quick commands (handy on touch screens) */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-white/[0.04] px-4 py-2 [scrollbar-width:none]">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => run(s)}
                className="shrink-0 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/60 transition-colors hover:border-emerald-300/40 hover:text-emerald-300"
              >
                {s}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            className="flex items-center border-t border-white/[0.06] px-4 py-3 text-[13px]"
            onSubmit={(e) => e.preventDefault()}
          >
            <Prompt />
            <label htmlFor="terminal-input" className="sr-only">
              Terminal command
            </label>
            <input
              ref={inputRef}
              id="terminal-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onInputKey}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              className="min-w-0 flex-1 bg-transparent text-base text-white caret-amber-300 outline-none placeholder:text-white/20 sm:text-[13px]"
              placeholder="type a command…"
            />
          </form>
        </div>
      </div>
    </>
  );
}
