"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";

const SHOTS = [
  { id: "sombre", label: "Éditeur", src: "/screens/editeur-sombre.webp", alt: "Promptolog en thème sombre : projets, liste des prompts à utiliser, éditeur" },
  { id: "clair", label: "Thème clair", src: "/screens/editeur-clair.webp", alt: "Promptolog en thème clair, un prompt sélectionné avec ses tags" },
  { id: "activite", label: "Activité", src: "/screens/activite.webp", alt: "La page Activité : calendrier des prompts écrits, heures, jours et sessions de travail" },
  { id: "import", label: "Import", src: "/screens/import-regroupement.webp", alt: "Revue d'un import avec les projets suggérés" },
  { id: "cyber", label: "Thème Cyberpunk", src: "/screens/theme-cyberpunk.webp", alt: "Le thème Cyberpunk : jaune sur noir, coins coupés" },
];

export function Tour() {
  const [i, setI] = useState(0);
  return (
    <section className="section tour" id="visite">
      <div className="wrap">
        <Reveal className="head-center">
          <p className="kicker">Visite guidée</p>
          <h2>
            L&apos;application, <em>telle quelle</em>.
          </h2>
          <p className="sub">De vraies captures, avec la bibliothèque de démonstration. Trois thèmes, dont un qui ne passe pas inaperçu.</p>
        </Reveal>
        <div className="tour-tabs" role="tablist" aria-label="Captures d'écran">
          {SHOTS.map((s, k) => (
            <button key={s.id} role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}>
              {s.label}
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
                alt={s.alt}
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
