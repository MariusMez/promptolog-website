const TOOLS = ["Claude", "ChatGPT", "Claude Code", "Codex", "Gemini", "Mistral", "Cursor", "Ollama", "Copilot", "Perplexity"];

export function Marquee() {
  return (
    <div className="marquee" aria-label="Pour vos prompts destinés à toutes les IA : Claude, ChatGPT, Gemini, Mistral et les autres">
      <p>Des prompts prêts à coller dans</p>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((k) => (
          <div className="marquee-row" key={k}>
            {TOOLS.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
