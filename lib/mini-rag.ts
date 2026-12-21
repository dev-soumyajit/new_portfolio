/**
 * A tiny, dependency-free retrieval pipeline that runs in the browser:
 * tokenize -> BM25 search over knowledge chunks -> extractive answer.
 * No network calls and no LLM: answers are sentences quoted from the chunks.
 */

export interface Chunk {
  id: string;
  source: string;
  href?: string;
  /** Extra searchable words (e.g. an FAQ question) that are never quoted. */
  keywords?: string;
  text: string;
}

export interface RankedChunk extends Chunk {
  score: number;
  /** Score relative to the best match, 0..1, for display. */
  relative: number;
}

export interface RagResult {
  tokens: string[];
  searched: number;
  ranked: RankedChunk[];
  answer: string | null;
  answerSource: RankedChunk | null;
}

const STOP_WORDS = new Set(
  `a an and are as at be been but by can could did do does for from had has have he
  her him his how i if in into is it its me my of on or our she so than that the
  their them then there these they this to was we were what when where which who
  whom why will with would you your about any some tell show give know soumyajit
  khan he's does what's which much many`
    .split(/\s+/)
    .filter(Boolean)
);

/** Light query expansion so natural questions hit the right chunks. */
const SYNONYMS: Record<string, string[]> = {
  hire: ["freelance", "available", "contact", "project"],
  available: ["freelance", "remote", "work"],
  availability: ["freelance", "remote", "work"],
  cost: ["contact", "project"],
  price: ["contact", "project"],
  rate: ["contact", "project"],
  email: ["contact", "email"],
  reach: ["contact", "email"],
  located: ["kolkata", "based", "india"],
  location: ["kolkata", "based", "india"],
  live: ["kolkata", "based"],
  based: ["kolkata", "india"],
  ai: ["ai", "llm", "rag", "langchain"],
  llm: ["llm", "langchain", "openai"],
  database: ["mongodb", "sql", "vector", "database"],
  db: ["mongodb", "sql", "vector", "database"],
  frontend: ["react", "next", "tailwind", "frontend"],
  backend: ["node", "fastapi", "express", "backend", "api"],
  devops: ["docker", "aws", "ci", "cd", "devops", "github", "action"],
  job: ["experience", "work", "role"],
  work: ["experience", "project"],
  company: ["experience", "azmth"],
  stack: ["skill", "tech"],
  tech: ["skill", "tech"],
};

function stem(word: string) {
  if (word.length > 5 && word.endsWith("ing")) return word.slice(0, -3);
  if (word.length > 6 && word.endsWith("ed")) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/\.js\b/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w))
    .map(stem);
}

const SYNONYM_MAP = new Map(
  Object.entries(SYNONYMS).map(([k, v]) => [stem(k), v.map(stem)])
);

interface Doc {
  chunk: Chunk;
  tf: Map<string, number>;
  length: number;
}

export class MiniRag {
  private docs: Doc[];
  private df = new Map<string, number>();
  private avgLength: number;

  constructor(chunks: Chunk[]) {
    this.docs = chunks.map((chunk) => {
      const tokens = tokenize(`${chunk.source} ${chunk.keywords ?? ""} ${chunk.text}`);
      const tf = new Map<string, number>();
      tokens.forEach((t) => tf.set(t, (tf.get(t) ?? 0) + 1));
      tf.forEach((_, t) => this.df.set(t, (this.df.get(t) ?? 0) + 1));
      return { chunk, tf, length: tokens.length };
    });
    this.avgLength =
      this.docs.reduce((sum, d) => sum + d.length, 0) / Math.max(1, this.docs.length);
  }

  get size() {
    return this.docs.length;
  }

  private bm25(queryTokens: string[], doc: Doc) {
    const k1 = 1.2;
    const b = 0.75;
    const n = this.docs.length;
    let score = 0;
    for (const [token, weight] of weighted(queryTokens)) {
      const f = doc.tf.get(token);
      if (!f) continue;
      const df = this.df.get(token) ?? 0;
      const idf = Math.log(1 + (n - df + 0.5) / (df + 0.5));
      score +=
        weight * idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * doc.length) / this.avgLength)));
    }
    return score;
  }

  query(question: string, topK = 3): RagResult {
    const tokens = tokenize(question);
    const expanded = [
      ...tokens,
      ...tokens.flatMap((t) => (SYNONYM_MAP.get(t) ?? []).map((s) => `~${s}`)),
    ];

    const scored = this.docs
      .map((doc) => ({ doc, score: this.bm25(expanded, doc) }))
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);

    const best = scored[0]?.score ?? 0;
    const ranked: RankedChunk[] = scored.map(({ doc, score }) => ({
      ...doc.chunk,
      score,
      relative: best ? score / best : 0,
    }));

    const answerSource = best >= 1.2 ? ranked[0] : null;
    const answer = answerSource ? extractAnswer(answerSource.text, expanded) : null;

    return { tokens, searched: this.docs.length, ranked, answer, answerSource };
  }
}

/** Original tokens count fully; synonym expansions ("~x") count half. */
function weighted(tokens: string[]) {
  const weights = new Map<string, number>();
  for (const t of tokens) {
    const isSynonym = t.startsWith("~");
    const key = isSynonym ? t.slice(1) : t;
    weights.set(key, Math.max(weights.get(key) ?? 0, isSynonym ? 0.5 : 1));
  }
  return weights;
}

/** Pick the one or two sentences of a chunk that best match the query. */
function extractAnswer(text: string, queryTokens: string[]) {
  const wanted = new Set(queryTokens.map((t) => t.replace(/^~/, "")));
  // Split only where a sentence end is followed by a capital letter, so
  // "devsoumyajit.in" or "Next.js" don't break a sentence in two.
  const sentences = text.split(/(?<=[.!?])\s+(?=[A-Z])/).map((s) => s.trim());
  if (sentences.length <= 2) return sentences.join(" ");

  const scored = sentences.map((s, i) => ({
    s,
    i,
    score: tokenize(s).filter((t) => wanted.has(t)).length,
  }));
  const top = scored
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, 2)
    .sort((a, b) => a.i - b.i);
  return top.map((t) => t.s).join(" ");
}
