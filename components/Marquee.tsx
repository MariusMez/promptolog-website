import type { Dict } from "@/lib/i18n";

const TOOLS = ["Claude", "ChatGPT", "Claude Code", "Codex", "Gemini", "Mistral", "Cursor", "Ollama", "Copilot", "Perplexity"];

export function Marquee({ t }: { t: Dict }) {
  return (
    <div className="marquee" aria-label={t.marquee.aria}>
      <p>{t.marquee.label}</p>
      <div dir="ltr" className="marquee-track" aria-hidden="true">
        {[0, 1].map((k) => (
          <div className="marquee-row" key={k}>
            {TOOLS.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
