"use client";

import { useEffect, useState } from "react";

/*
 * Animated replica of the real Promptolog window (labels as in the app, which is in English).
 * A prompt is typed, the "Already written?" hint appears, Copy marks it as used, and the next one starts.
 */

type Demo = { title: string; body: string; similar: string; tag?: { label: string; color: string } };

const DEMOS: Demo[] = [
  {
    title: "Section tarifs : comparer trois offres",
    body:
      "Tu es designer produit. Propose une section tarifs pour une app de bureau, avec trois offres comparées en tableau.\n\nContraintes :\n- ton direct, en français\n- contraste AA minimum\n- six lignes maximum par offre",
    similar: "Tableau comparatif des offres",
    tag: { label: "idée", color: "var(--t-yellow)" },
  },
  {
    title: "Corrige le total TTC de la facture",
    body:
      "Sur la page /invoices/1842, le total TTC n'est pas recalculé quand je change le taux de TVA d'une ligne.\n\nCorrige le calcul et ajoute un test qui couvre le changement de taux.",
    similar: "Bug d'arrondi sur la TVA",
    tag: { label: "bug", color: "var(--t-red)" },
  },
];

type Phase = "typing" | "wait" | "copy" | "next";

export function AppWindow() {
  const [demo, setDemo] = useState(0);
  const [chars, setChars] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const [reduced, setReduced] = useState(false);

  const d = DEMOS[demo];
  const full = `${d.title}\n\n${d.body}`;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      setChars(full.length);
      setPhase("wait");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (reduced) return;
    let t: ReturnType<typeof setTimeout> | undefined;
    if (phase === "typing") {
      if (chars < full.length) {
        const ch = full[chars];
        const delay = ch === "\n" ? 180 : ch === " " ? 34 : 16 + Math.random() * 26;
        t = setTimeout(() => setChars((c) => c + 1), delay);
      } else {
        t = setTimeout(() => setPhase("wait"), 200);
      }
    } else if (phase === "wait") {
      t = setTimeout(() => setPhase("copy"), 1500);
    } else if (phase === "copy") {
      t = setTimeout(() => setPhase("next"), 2600);
    } else if (phase === "next") {
      t = setTimeout(() => {
        setDemo((x) => (x + 1) % DEMOS.length);
        setChars(0);
        setPhase("typing");
      }, 500);
    }
    return () => clearTimeout(t);
  }, [chars, phase, full, reduced]);

  const typed = full.slice(0, chars);
  const nl = typed.indexOf("\n");
  const title = nl === -1 ? typed : typed.slice(0, nl);
  const rest = nl === -1 ? "" : typed.slice(nl);
  const showHint = chars > d.title.length + 60 || phase !== "typing";
  const used = phase === "copy" || phase === "next";
  const words = typed.trim() ? typed.trim().split(/\s+/).length : 0;

  return (
    <div className={`app ${phase === "next" ? "app-swap" : ""}`} role="img" aria-label="Aperçu animé de l'application Promptolog : un prompt est écrit, puis copié">
      <div className="app-bar">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="app-bar-title">Promptolog</span>
      </div>
      <div className="app-body">
        <aside className="app-side">
          <div className="side-brand">Promptolog</div>
          <div className="side-item">
            <span className="chev">›</span>All prompts<span className="side-count">{used ? 6 : 7}</span>
          </div>
          <div className="side-item">
            <span className="chev">›</span>Inbox<span className="side-count">2</span>
          </div>
          <div className="side-label">Projects</div>
          <div className="side-item is-active">
            <span className="chev">›</span>Site vitrine<span className="side-count">{used ? 2 : 3}</span>
          </div>
          <div className="side-item">
            <span className="chev">›</span>Facturo<span className="side-count">2</span>
          </div>
          <div className="side-item">
            <span className="chev" />
            Serveurs<span className="side-count">1</span>
          </div>
          <div className="side-item quiet">
            <span className="chev" />
            New project
          </div>
          <div className="side-bottom">
            <div className="side-item quiet">
              <span className="chev" />
              Activity
            </div>
            <div className="side-item quiet">
              <span className="chev" />
              Import prompts
            </div>
            <div className="side-item quiet">
              <span className="chev" />
              Settings
            </div>
          </div>
        </aside>

        <section className="app-list">
          <div className="list-top">
            <span className="list-search">Search all prompts ⌘K</span>
            <span className="list-new">New prompt</span>
          </div>
          <div className="list-title">Site vitrine</div>
          <div className="list-group">Reusable (1)</div>
          <Row kind="reusable" title="Relis ce texte et corrige les fautes, sans toucher au ton" meta="Nov 16" />
          <div className="list-group">To use ({used ? 2 : 3})</div>
          {!used && <Row kind="todo" title={title || "New prompt"} meta="Now" active tag={d.tag} />}
          <Row kind="todo" title="Hero : trois variantes d'accroche" meta="Today 14:02" tag={{ label: "idée", color: "var(--t-yellow)" }} />
          <Row kind="todo" title="Audit SEO de la page d'accueil" meta="Yesterday" />
          <div className="list-group">Used</div>
          {used && <Row kind="used" title={title} meta="Just now" active fresh tag={d.tag} />}
          <Row kind="used" title="Composant FAQ accessible" meta="Mon" />
          <div className="scratch">
            <div className="scratch-label">
              Scratchpad <span>⌘J</span>
            </div>
            <div className="scratch-box">idée : prompt pour les captures d&apos;écran…</div>
          </div>
        </section>

        <section className="app-editor">
          <div className="editor-head">
            <span className="ed-label">Project</span>
            <span className="ed-select">Site vitrine</span>
            <span className="ed-date">Written today</span>
            <span className="ed-spacer" />
            <span className="ed-btn">Reusable</span>
            <span className={`ed-copy ${phase === "copy" ? "is-pressed" : ""}`}>{used ? "Copied" : "Copy"}</span>
          </div>
          <div className="editor-tags">
            <span className="ed-label">Tags</span>
            {[
              ["bug", "var(--t-red)"],
              ["idée", "var(--t-yellow)"],
              ["doc", "var(--t-blue)"],
            ].map(([l, c]) => (
              <span key={l} className={`ed-tag ${d.tag?.label === l && chars > 20 ? "is-on" : ""}`} style={{ "--tag": c } as React.CSSProperties}>
                {l}
              </span>
            ))}
          </div>
          <div className="editor-text">
            {title}
            {nl === -1 && <span className="caret" />}
            {rest}
            {nl !== -1 && <span className="caret" />}
          </div>
          <div className={`editor-hint ${showHint ? "is-on" : ""}`}>
            Already written? <u>{d.similar}</u>
          </div>
          <div className="editor-foot">
            {words} words, {typed.length} characters
          </div>
          <div className={`toast ${phase === "copy" ? "is-on" : ""}`}>
            Copied and marked as used <b>Undo</b>
          </div>
        </section>
      </div>
    </div>
  );
}

function Row({
  kind,
  title,
  meta,
  active,
  fresh,
  tag,
}: {
  kind: "reusable" | "todo" | "used";
  title: string;
  meta: string;
  active?: boolean;
  fresh?: boolean;
  tag?: { label: string; color: string };
}) {
  return (
    <div className={`row row-${kind} ${active ? "is-active" : ""} ${fresh ? "is-fresh" : ""}`}>
      <span className="row-mark" aria-hidden="true">
        {kind === "reusable" ? "↻" : kind === "used" ? "✓" : ""}
      </span>
      <span className="row-main">
        <span className="row-title">{title}</span>
        <span className="row-meta">
          <b>Site vitrine</b> {meta}
          {tag && (
            <span className="chip" style={{ "--tag": tag.color } as React.CSSProperties}>
              {tag.label}
            </span>
          )}
        </span>
      </span>
    </div>
  );
}
