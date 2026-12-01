"use client";

import { useEffect, useState } from "react";
import type { Dict } from "@/lib/i18n";

/*
 * Animated replica of the real Promptolog window (labels as in the app, which is in English).
 * A prompt is typed, the "Already written?" hint appears, Copy marks it as used, and the next one starts.
 */

type Phase = "typing" | "wait" | "copy" | "next";

export function AppWindow({ demo: t }: { demo: Dict["demo"] }) {
  const DEMOS = t.prompts.map((p) => ({
    ...p,
    tag:
      p.tag === "bug"
        ? { label: "bug", color: "var(--t-red)" }
        : { label: t.tagIdea, color: "var(--t-yellow)" },
  }));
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
    <div dir="ltr" className={`app ${phase === "next" ? "app-swap" : ""}`} role="img" aria-label={t.label}>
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
            <span className="chev">›</span>{t.project}<span className="side-count">{used ? 2 : 3}</span>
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
          <div className="list-title">{t.project}</div>
          <div className="list-group">Reusable (1)</div>
          <Row project={t.project} kind="reusable" title={t.reusable} meta="Nov 16" />
          <div className="list-group">To use ({used ? 2 : 3})</div>
          {!used && <Row project={t.project} kind="todo" title={title || "New prompt"} meta="Now" active tag={d.tag} />}
          <Row project={t.project} kind="todo" title={t.todo1} meta="Today 14:02" tag={{ label: t.tagIdea, color: "var(--t-yellow)" }} />
          <Row project={t.project} kind="todo" title={t.todo2} meta="Yesterday" />
          <div className="list-group">Used</div>
          {used && <Row project={t.project} kind="used" title={title} meta="Just now" active fresh tag={d.tag} />}
          <Row project={t.project} kind="used" title={t.used1} meta="Mon" />
          <div className="scratch">
            <div className="scratch-label">
              Scratchpad <span>⌘J</span>
            </div>
            <div className="scratch-box" dir="auto">{t.scratch}</div>
          </div>
        </section>

        <section className="app-editor">
          <div className="editor-head">
            <span className="ed-label">Project</span>
            <span className="ed-select">{t.project}</span>
            <span className="ed-date">Written today</span>
            <span className="ed-spacer" />
            <span className="ed-btn">Reusable</span>
            <span className={`ed-copy ${phase === "copy" ? "is-pressed" : ""}`}>{used ? "Copied" : "Copy"}</span>
          </div>
          <div className="editor-tags">
            <span className="ed-label">Tags</span>
            {[
              ["bug", "var(--t-red)"],
              [t.tagIdea, "var(--t-yellow)"],
              ["doc", "var(--t-blue)"],
            ].map(([l, c]) => (
              <span key={l} className={`ed-tag ${d.tag?.label === l && chars > 20 ? "is-on" : ""}`} style={{ "--tag": c } as React.CSSProperties}>
                {l}
              </span>
            ))}
          </div>
          <div className="editor-text" dir="auto">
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
  project,
}: {
  project: string;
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
        <span className="row-title" dir="auto">{title}</span>
        <span className="row-meta">
          <b>{project}</b> {meta}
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
