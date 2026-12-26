import { Reveal } from "./Reveal";
import { rich } from "@/lib/rich";
import { base } from "@/lib/site";
import type { Dict } from "@/lib/i18n";

const TAG_COLORS = ["var(--t-red)", "var(--t-yellow)", "var(--t-blue)", "var(--t-green)", "var(--t-pink)", "var(--t-teal)", "var(--t-purple)", "var(--t-orange)"];

export function Features({ t }: { t: Dict }) {
  const f = t.features;
  return (
    <section className="section" id="fonctionnalites">
      <div className="wrap">
        <Reveal className="head-center">
          <p className="kicker">{f.kicker}</p>
          <h2>{rich(f.title)}</h2>
          <p className="sub">{f.sub}</p>
        </Reveal>

        <div className="bento">
          <Reveal className="card card-wide card-capture">
            <div className="card-copy">
              <span className="tag-k">{f.capture.k}</span>
              <h3>{f.capture.title}</h3>
              <p>{rich(f.capture.text)}</p>
            </div>
            <div className="viz-capture" aria-hidden="true">
              <div dir="ltr" className="keys">
                <span>Ctrl</span>
                <span>Alt</span>
                <span className="k-main">N</span>
              </div>
              <div className="capture-box">
                <div className="capture-label">Scratchpad</div>
                <div className="capture-text">
                  {f.capture.sample}<span className="caret" />
                </div>
                <div className="capture-foot">
                  <span>⌘↵ saves it to the Inbox</span>
                  <span className="mini-btn">Save to Inbox</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="card" delay={80}>
            <span className="tag-k">{f.search.k}</span>
            <h3>{f.search.title}</h3>
            <p>{f.search.text}</p>
            <div className="viz-search" aria-hidden="true">
              <div className="s-field">
                ⌕ <span>{f.search.query}</span>
              </div>
              {f.search.rows.map((r) => (
                <div key={r} className="s-row">
                  {rich(r)}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="card" delay={160}>
            <span className="tag-k">{f.similar.k}</span>
            <h3>{f.similar.title}</h3>
            <p>{f.similar.text}</p>
            <div className="viz-similar" aria-hidden="true">
              <div className="sim-text">{rich(f.similar.sample)}</div>
              <div className="sim-hint">
                <span className="sim-dot" /> Already written? <u>{f.similar.found}</u>
              </div>
            </div>
          </Reveal>

          <Reveal className="card" delay={0}>
            <span className="tag-k">{f.reusable.k}</span>
            <h3>{f.reusable.title}</h3>
            <p>{f.reusable.text}</p>
            <div className="viz-menubar" aria-hidden="true">
              <div className="mb-bar">
                <span className="mb-icon">&gt;_</span>
              </div>
              <div className="mb-menu">
                <div className="mb-h">Reusable</div>
                <div className="mb-i">{f.reusable.items[0]}</div>
                <div className="mb-i is-hover">{f.reusable.items[1]}</div>
                <div className="mb-h">To use</div>
                <div className="mb-i">{f.reusable.items[2]}</div>
                <div className="mb-sep" />
                <div className="mb-i">New prompt…</div>
              </div>
            </div>
          </Reveal>

          <Reveal className="card" delay={0}>
            <span className="tag-k">{f.tags.k}</span>
            <h3>{f.tags.title}</h3>
            <p>{f.tags.text}</p>
            <div className="viz-tags" aria-hidden="true">
              {f.tags.list.map((l, i) => [l, TAG_COLORS[i % TAG_COLORS.length]]).map(([l, c]) => (
                <span key={l} className="chip big" style={{ "--tag": c } as React.CSSProperties}>
                  {l}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal className="card" delay={80}>
            <span className="tag-k">{f.ollama.k}</span>
            <h3>{f.ollama.title}</h3>
            <p>{f.ollama.text}</p>
            <div className="viz-ollama" aria-hidden="true">
              <div className="ol-h">What is missing?</div>
              <ol>
                {f.ollama.questions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
              <div className="ol-actions">
                <span className="mini-btn primary">Add to my prompt</span>
                <span className="mini-btn">Dismiss</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="card" delay={160}>
            <span className="tag-k">{f.sources.k}</span>
            <h3>{f.sources.title}</h3>
            <p>{f.sources.text}</p>
            <div dir="ltr" className="viz-sources" aria-hidden="true">
              {[
                ["Claude Code", "~/.claude/history.jsonl", true],
                ["Claude desktop", "~/.claude/projects", true],
                ["Codex", "~/.codex/sessions", true],
                ["Gemini CLI", "~/.gemini/tmp", false],
              ].map(([n, p, on]) => (
                <div key={n as string} className="src-row">
                  <span className={`toggle ${on ? "on" : ""}`} />
                  <b>{n}</b>
                  <code>{p}</code>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="card card-wide card-import">
            <div className="card-copy">
              <span className="tag-k">{f.import.k}</span>
              <h3>{f.import.title}</h3>
              <p>{f.import.text}</p>
              <p className="note">{f.import.note}</p>
            </div>
            <figure className="shot shot-tilt">
              <img src={`${base}/screens/import-regroupement.webp`} alt={f.import.alt} loading="lazy" width={1280} height={800} />
            </figure>
          </Reveal>

          <Reveal className="card card-wide2">
            <span className="tag-k">{f.activity.k}</span>
            <h3>{f.activity.title}</h3>
            <p>{f.activity.text}</p>
            <Heatmap />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Heatmap() {
  // Deterministic pseudo-random pattern, denser towards the recent weeks.
  const cells = Array.from({ length: 7 * 52 }, (_, i) => {
    const week = Math.floor(i / 7);
    const x = Math.sin(i * 12.9898) * 43758.5453;
    const r = x - Math.floor(x);
    const bias = week / 52;
    const v = r * (0.5 + bias);
    return v > 0.95 ? 4 : v > 0.8 ? 3 : v > 0.62 ? 2 : v > 0.45 ? 1 : 0;
  });
  return (
    <div dir="ltr" className="heat" aria-hidden="true">
      {cells.map((v, i) => (
        <span key={i} className={`h${v}`} />
      ))}
    </div>
  );
}
