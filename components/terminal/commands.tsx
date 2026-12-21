import type { ReactNode } from "react";
import {
  personalInfo,
  skillCategories,
  experiences,
} from "@/data/portfolio-data";
import { caseStudies } from "@/data/case-studies";

export interface TerminalContext {
  close: () => void;
  clear: () => void;
  goto: (sectionId: string) => boolean;
  navigate: (path: string) => void;
  openUrl: (url: string) => void;
  copy: (text: string) => Promise<boolean>;
  history: string[];
  /** Run another command as if the visitor typed it. */
  run: (input: string) => void;
}

export type CommandResult = ReactNode | Promise<ReactNode>;

interface Command {
  description: string;
  usage?: string;
  hidden?: boolean;
  run: (args: string[], ctx: TerminalContext) => CommandResult;
}

export const SECTIONS = [
  "about",
  "skills",
  "experience",
  "projects",
  "freelance",
  "ai",
  "faq",
  "contact",
] as const;

/* ---------- small presentational helpers ---------- */

function Accent({ children }: { children: ReactNode }) {
  return <span className="text-amber-300">{children}</span>;
}

function Muted({ children }: { children: ReactNode }) {
  return <span className="text-white/40">{children}</span>;
}

/** A command name the visitor can click instead of typing. */
export function Cmd({
  children,
  run,
}: {
  children: string;
  run: (input: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => run(children)}
      className="rounded px-1 text-emerald-300 underline decoration-emerald-300/30 underline-offset-2 transition-colors hover:bg-emerald-300/10 hover:decoration-emerald-300"
    >
      {children}
    </button>
  );
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-sky-300 underline decoration-sky-300/30 underline-offset-2 hover:decoration-sky-300"
    >
      {children}
    </a>
  );
}

const socials = Object.entries(personalInfo.social).filter(([, url]) =>
  url.startsWith("http")
);

/* ---------- commands ---------- */

export const commands: Record<string, Command> = {
  help: {
    description: "List all commands",
    run: (_args, ctx) => (
      <div className="space-y-1">
        <div>Available commands:</div>
        <div className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-0.5 pl-2">
          {Object.entries(commands)
            .filter(([, c]) => !c.hidden)
            .map(([name, c]) => (
              <div key={name} className="contents">
                <span>
                  <Cmd run={ctx.run}>{name}</Cmd>
                  {c.usage && <Muted> {c.usage}</Muted>}
                </span>
                <Muted>{c.description}</Muted>
              </div>
            ))}
        </div>
        <div className="pt-1">
          <Muted>Tip: Tab autocompletes, ↑/↓ browse history, Esc closes.</Muted>
        </div>
      </div>
    ),
  },

  about: {
    description: "Who am I?",
    run: () => (
      <div className="space-y-1">
        <div>
          <Accent>{personalInfo.name}</Accent>: {personalInfo.role}
        </div>
        <div className="text-white/70">{personalInfo.about}</div>
        <div>
          <Muted>📍 {personalInfo.location} · open to remote work worldwide</Muted>
        </div>
      </div>
    ),
  },

  whoami: {
    description: "Who are you?",
    hidden: true,
    run: () => (
      <span>
        visitor: a curious human (or a very polite crawler). Either way, welcome!
      </span>
    ),
  },

  skills: {
    description: "Show my tech stack",
    usage: "[category]",
    run: (args) => {
      const filter = args.join(" ").toLowerCase();
      const cats = filter
        ? skillCategories.filter((c) => c.title.toLowerCase().includes(filter))
        : skillCategories;
      if (cats.length === 0) {
        return (
          <span className="text-red-300">
            No category &quot;{filter}&quot;. Try:{" "}
            {skillCategories.map((c) => c.title.toLowerCase()).join(", ")}
          </span>
        );
      }
      return (
        <div className="space-y-0.5">
          {cats.map((c) => (
            <div key={c.title}>
              <Accent>{c.title.padEnd(15, " ")}</Accent>
              <span className="text-white/70">
                {c.skills.map((s) => s.name).join(" · ")}
              </span>
            </div>
          ))}
        </div>
      );
    },
  },

  projects: {
    description: "List projects & case studies",
    run: (_args, ctx) => (
      <div className="space-y-1.5">
        {caseStudies.map((c) => (
          <div key={c.slug}>
            <Accent>{c.title}</Accent>{" "}
            <Muted>
              ({c.kind === "freelance" ? "freelance" : c.subtitle.toLowerCase()})
            </Muted>
            <div className="pl-2 text-white/60">
              {c.tech.slice(0, 4).join(", ")} ·{" "}
              <Cmd run={ctx.run}>{`open ${c.slug}`}</Cmd>
            </div>
          </div>
        ))}
      </div>
    ),
  },

  open: {
    description: "Open a project case study",
    usage: "<project>",
    run: (args, ctx) => {
      const slug = args[0]?.toLowerCase();
      const study = caseStudies.find(
        (c) => c.slug === slug || c.title.toLowerCase().startsWith(slug ?? "")
      );
      if (!slug || !study) {
        return (
          <span className="text-red-300">
            Usage: open &lt;project&gt;. Projects:{" "}
            {caseStudies.map((c) => c.slug).join(", ")}
          </span>
        );
      }
      setTimeout(() => ctx.navigate(`/projects/${study.slug}`), 500);
      return <span>Opening {study.title} case study…</span>;
    },
  },

  experience: {
    description: "Where I've worked",
    run: () => (
      <div className="space-y-1">
        {experiences.map((e) => (
          <div key={e.company}>
            <Accent>{e.role}</Accent>
            <div className="pl-2 text-white/70">
              {e.company} · {e.period}
            </div>
            {e.highlights.slice(0, 3).map((h) => (
              <div key={h} className="pl-2 text-white/50">
                - {h}
              </div>
            ))}
          </div>
        ))}
      </div>
    ),
  },

  contact: {
    description: "How to reach me",
    run: (_args, ctx) => (
      <div className="space-y-0.5">
        <div>
          email{"    "}
          <Ext href={`mailto:${personalInfo.email}`}>{personalInfo.email}</Ext>{" "}
          <Muted>(</Muted>
          <Cmd run={ctx.run}>copy-email</Cmd>
          <Muted>)</Muted>
        </div>
        {socials.map(([name, url]) => (
          <div key={name}>
            {name.padEnd(9, " ")}
            <Ext href={url}>{url.replace(/^https?:\/\/(www\.)?/, "")}</Ext>
          </div>
        ))}
        <div className="pt-1">
          <Muted>or jump to the form: </Muted>
          <Cmd run={ctx.run}>goto contact</Cmd>
        </div>
      </div>
    ),
  },

  "copy-email": {
    description: "Copy my email address",
    hidden: true,
    run: async (_args, ctx) =>
      (await ctx.copy(personalInfo.email)) ? (
        <span className="text-emerald-300">✓ Copied {personalInfo.email}</span>
      ) : (
        <span>Copy failed. Here it is: {personalInfo.email}</span>
      ),
  },

  resume: {
    description: "Open my resume",
    run: (_args, ctx) => {
      ctx.openUrl(personalInfo.resumeUrl);
      return <span>Opening resume in a new tab…</span>;
    },
  },

  social: {
    description: "My profiles",
    run: () => (
      <div>
        {socials.map(([name, url]) => (
          <div key={name}>
            {name.padEnd(9, " ")}
            <Ext href={url}>{url}</Ext>
          </div>
        ))}
      </div>
    ),
  },

  goto: {
    description: "Scroll to a section",
    usage: "<section>",
    run: (args, ctx) => {
      const id = args[0]?.toLowerCase().replace(/^#/, "");
      if (!id || !(SECTIONS as readonly string[]).includes(id)) {
        return (
          <span className="text-red-300">
            Usage: goto &lt;section&gt;. Sections: {SECTIONS.join(", ")}
          </span>
        );
      }
      ctx.close();
      setTimeout(() => ctx.goto(id), 250);
      return <span>Scrolling to #{id}…</span>;
    },
  },

  ls: {
    description: "List sections",
    run: (_args, ctx) => (
      <div className="flex flex-wrap gap-x-4">
        {SECTIONS.map((s) => (
          <Cmd key={s} run={ctx.run}>{`goto ${s}`}</Cmd>
        ))}
      </div>
    ),
  },

  cd: {
    description: "Alias for goto",
    hidden: true,
    run: (args, ctx) => commands.goto.run(args, ctx),
  },

  history: {
    description: "Commands you've run",
    hidden: true,
    run: (_args, ctx) =>
      ctx.history.length ? (
        <div>
          {ctx.history.map((h, i) => (
            <div key={i}>
              <Muted>{String(i + 1).padStart(3, " ")}</Muted> {h}
            </div>
          ))}
        </div>
      ) : (
        <Muted>No history yet.</Muted>
      ),
  },

  date: {
    description: "Current date & time in Kolkata",
    hidden: true,
    run: () =>
      new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "full",
        timeStyle: "short",
      }) + " IST",
  },

  echo: {
    description: "Print text",
    hidden: true,
    run: (args) => args.join(" "),
  },

  pwd: {
    description: "Print working directory",
    hidden: true,
    run: () => "/home/visitor/devsoumyajit.in",
  },

  sudo: {
    description: "Try it 😉",
    usage: "hire-me",
    run: (args, ctx) => {
      if (args.join(" ") === "hire-me") {
        ctx.close();
        setTimeout(() => ctx.goto("contact"), 900);
        return (
          <div>
            <div className="text-emerald-300">[sudo] access granted ✓</div>
            <div>Great choice. Taking you to the contact form…</div>
          </div>
        );
      }
      if (args.join(" ").startsWith("rm")) {
        return <span className="text-red-300">Nice try. This portfolio is staying online. 😄</span>;
      }
      return (
        <span>
          visitor is not in the sudoers file. Try <Cmd run={ctx.run}>sudo hire-me</Cmd>
        </span>
      );
    },
  },

  clear: {
    description: "Clear the screen",
    run: (_args, ctx) => {
      ctx.clear();
      return null;
    },
  },

  exit: {
    description: "Close the terminal",
    run: (_args, ctx) => {
      ctx.close();
      return null;
    },
  },
};

export const commandNames = Object.keys(commands);

export const suggestions = ["help", "about", "projects", "skills", "contact", "sudo hire-me"];
