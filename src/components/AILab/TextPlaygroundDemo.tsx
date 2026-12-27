import { useMemo, useState } from 'react';
import { Info } from 'lucide-react';

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'if', 'in', 'on', 'at', 'to', 'for', 'of',
  'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'it', 'this',
  'that', 'these', 'those', 'as', 'from', 'into', 'about', 'can', 'will', 'how',
]);

const POSITIVE_WORDS = new Set([
  'good', 'great', 'fast', 'innovative', 'accurate', 'helpful', 'breakthrough', 'amazing',
  'clear', 'efficient', 'reliable', 'promising', 'safe', 'smart', 'extraordinary', 'progress',
  'improve', 'improved', 'creative', 'accessible', 'powerful', 'verified', 'transparent',
]);

const NEGATIVE_WORDS = new Set([
  'bad', 'slow', 'risk', 'risks', 'bias', 'biased', 'error', 'errors', 'hallucination',
  'hallucinations', 'dangerous', 'expensive', 'hard', 'difficult', 'failed', 'broken',
  'weak', 'harmful', 'opaque', 'concern', 'concerns', 'limited', 'uncertain',
]);

function countSyllables(word: string): number {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) return 0;
  if (clean.length <= 3) return 1;
  const groups = clean.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').match(/[aeiouy]{1,2}/g);
  return Math.max(1, groups ? groups.length : 1);
}

const DEFAULT_TEXT =
  'In 2025, Transformer models and agentic workflows continue to accelerate scientific discovery. Researchers at Stanford Medicine and Google DeepMind emphasize that accurate benchmarks, transparent evaluation, and reliable safety checks help reduce hallucination risks while making AI tools accessible for students and engineers.';

export function TextPlaygroundDemo() {
  const [text, setText] = useState(DEFAULT_TEXT);

  const analysis = useMemo(() => {
    const trimmed = text.trim();
    const tokens = trimmed.match(/[A-Za-z0-9]+(?:'[A-Za-z]+)?|[.,!?;:()]/g) ?? [];
    const words = trimmed.match(/[A-Za-z0-9]+(?:'[A-Za-z]+)?/g) ?? [];
    const sentences = trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0);

    const freq = new Map<string, number>();
    let posHits = 0;
    let negHits = 0;
    let syllables = 0;

    for (const w of words) {
      const lower = w.toLowerCase();
      syllables += countSyllables(w);
      if (POSITIVE_WORDS.has(lower)) posHits++;
      if (NEGATIVE_WORDS.has(lower)) negHits++;
      if (lower.length > 2 && !STOP_WORDS.has(lower) && !/^\d+$/.test(lower)) {
        freq.set(lower, (freq.get(lower) || 0) + 1);
      }
    }

    const topKeywords = [...freq.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);

    const sentCount = Math.max(1, sentences.length);
    const wordCount = Math.max(1, words.length);
    const fleschEase = Math.round(
      206.835 - 1.015 * (wordCount / sentCount) - 84.6 * (syllables / wordCount)
    );
    const sentimentScore = posHits - negHits;
    const sentimentLabel =
      sentimentScore > 0 ? 'Positive' : sentimentScore < 0 ? 'Cautious / Negative' : 'Neutral';

    // Simple heuristic entity matches
    const years = trimmed.match(/\b(19|20)\d{2}\b/g) ?? [];
    const urls = trimmed.match(/https?:\/\/\S+/g) ?? [];
    const emails = trimmed.match(/[\w.+-]+@[\w-]+\.[\w.-]+/g) ?? [];
    const properPhrases = Array.from(
      new Set(
        (trimmed.match(/\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)+\b/g) ?? []).slice(0, 8)
      )
    );

    return {
      tokens,
      wordCount: words.length,
      sentenceCount: sentences.length,
      charCount: text.length,
      fleschEase: Math.max(0, Math.min(100, fleschEase)),
      posHits,
      negHits,
      sentimentLabel,
      topKeywords,
      years: Array.from(new Set(years)),
      urls,
      emails,
      properPhrases,
    };
  }, [text]);

  const tokenColors = [
    'bg-cyan-glow/15 text-cyan-glow border-cyan-glow/30',
    'bg-electric-blue/15 text-cyan-soft border-electric-blue/30',
    'bg-electric-violet/15 text-purple-300 border-electric-violet/30',
    'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  ];

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-white/10">
        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-electric-violet/20 text-purple-300 border border-electric-violet/35">
          Deterministic Client-Side NLP Pipeline • Not an LLM
        </span>
        <h2 className="font-heading text-2xl font-bold text-white mt-2">
          AI Text Playground
        </h2>
        <p className="text-sm text-hologram/65 mt-1">
          Inspect how classical NLP pipelines tokenize text, measure readability, count lexicon polarity, and extract candidate entities right in your browser.
        </p>
      </div>

      <div className="p-3.5 rounded-xl bg-cyan-glow/5 border border-cyan-glow/20 flex items-start gap-2.5 text-xs text-hologram/75">
        <Info className="w-4 h-4 text-cyan-glow shrink-0 mt-0.5" />
        <span>
          <strong>Transparency Note:</strong> Results below are generated by real deterministic algorithms (regex tokenization, Flesch readability formula, lexicon counts)—never disguised as a generative LLM. To connect a live LLM safely, configure a server-side proxy via <code className="text-cyan-glow">VITE_AI_API_PROXY_URL</code>.
        </span>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        placeholder="Paste or type any paragraph to inspect..."
        aria-label="Text input for NLP analysis"
        className="w-full p-4 rounded-2xl bg-obsidian/90 border border-white/15 focus:border-cyan-glow focus:outline-none text-sm text-white leading-relaxed resize-y"
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-obsidian/80 border border-white/10">
          <span className="text-[10px] font-mono uppercase text-hologram/45">Tokens</span>
          <div className="font-heading text-2xl font-bold text-white mt-1">{analysis.tokens.length}</div>
        </div>
        <div className="p-4 rounded-xl bg-obsidian/80 border border-white/10">
          <span className="text-[10px] font-mono uppercase text-hologram/45">Words / Sentences</span>
          <div className="font-heading text-2xl font-bold text-cyan-glow mt-1">
            {analysis.wordCount} <span className="text-sm text-hologram/45">/ {analysis.sentenceCount}</span>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-obsidian/80 border border-white/10">
          <span className="text-[10px] font-mono uppercase text-hologram/45">Readability (0–100)</span>
          <div className="font-heading text-2xl font-bold text-electric-violet mt-1">{analysis.fleschEase}</div>
        </div>
        <div className="p-4 rounded-xl bg-obsidian/80 border border-white/10">
          <span className="text-[10px] font-mono uppercase text-hologram/45">Lexicon Tone</span>
          <div className="font-display text-lg font-bold text-white mt-1.5">{analysis.sentimentLabel}</div>
          <div className="text-[10px] font-mono text-hologram/45">
            +{analysis.posHits} / -{analysis.negHits} hits
          </div>
        </div>
      </div>

      {/* Token visualization */}
      <div className="p-5 rounded-2xl bg-obsidian/85 border border-white/10">
        <h3 className="font-display text-sm font-semibold text-white mb-3">
          Token Stream Visualization ({analysis.tokens.slice(0, 60).length} shown)
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {analysis.tokens.slice(0, 60).map((tok, i) => (
            <span
              key={i}
              className={`px-2 py-0.5 rounded-md text-xs font-mono border ${tokenColors[i % tokenColors.length]}`}
            >
              {tok}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="p-5 rounded-2xl bg-obsidian/85 border border-white/10">
          <h3 className="font-display text-sm font-semibold text-white mb-3">
            Top Non-Stopword Keywords
          </h3>
          {analysis.topKeywords.length === 0 ? (
            <p className="text-xs text-hologram/50">Enter more text to extract keyword frequencies.</p>
          ) : (
            <div className="space-y-2">
              {analysis.topKeywords.map(([word, count]) => (
                <div key={word} className="flex items-center justify-between text-xs font-mono">
                  <span className="text-hologram/85">{word}</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-glow/15 text-cyan-glow">
                    {count}×
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-5 rounded-2xl bg-obsidian/85 border border-white/10 space-y-3">
          <h3 className="font-display text-sm font-semibold text-white">
            Candidate Entities (Heuristic Regex)
          </h3>
          <div className="text-xs font-mono space-y-2">
            <div>
              <span className="text-hologram/45">Capitalized Phrases: </span>
              <span className="text-cyan-glow">
                {analysis.properPhrases.length ? analysis.properPhrases.join(', ') : 'None detected'}
              </span>
            </div>
            <div>
              <span className="text-hologram/45">Years: </span>
              <span className="text-white">
                {analysis.years.length ? analysis.years.join(', ') : 'None detected'}
              </span>
            </div>
            <div>
              <span className="text-hologram/45">URLs / Emails: </span>
              <span className="text-purple-300">
                {[...analysis.urls, ...analysis.emails].length
                  ? [...analysis.urls, ...analysis.emails].join(', ')
                  : 'None detected'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
