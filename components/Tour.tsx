"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";
import { base } from "@/lib/site";
import { rich } from "@/lib/rich";
import type { Dict } from "@/lib/i18n";

const SHOTS = [
  { id: "dark", src: `${base}/screens/editeur-sombre.webp` },
  { id: "light", src: `${base}/screens/editeur-clair.webp` },
  { id: "activity", src: `${base}/screens/activite.webp` },
  { id: "import", src: `${base}/screens/import-regroupement.webp` },
  { id: "cyber", src: `${base}/screens/theme-cyberpunk.webp` },
] as const;

export function Tour({ t }: { t: Dict }) {
  const [i, setI] = useState(0);
  const tt = t.tour;
  return (
    <section className="section tour" id="visite">
      <div className="wrap">
        <Reveal className="head-center">
          <p className="kicker">{tt.kicker}</p>
          <h2>{rich(tt.title)}</h2>
          <p className="sub">{tt.sub}</p>
        </Reveal>
        <div className="tour-tabs" role="tablist" aria-label={tt.aria}>
          {SHOTS.map((s, k) => (
            <button key={s.id} role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}>
              {tt.shots[s.id].label}
            </button>
          ))}
        </div>
        <div className="tour-frame">
          <div className="tour-bar" aria-hidden="true">
            <span className="dots">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="tour-stack">
            {SHOTS.map((s, k) => (
              <img
                key={s.id}
                src={s.src}
                alt={tt.shots[s.id].alt}
                width={1280}
                height={800}
                loading={k === 0 ? "eager" : "lazy"}
                className={k === i ? "on" : ""}
                aria-hidden={k !== i}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
