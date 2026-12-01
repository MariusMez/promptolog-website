import { AppWindow } from "./AppWindow";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap hero-copy">
        <p className="eyebrow">
          <span className="pulse" /> App de bureau · 100 % hors ligne · version {site.version}
        </p>
        <h1>
          Vos meilleurs prompts méritent mieux qu&apos;un onglet <em>sans titre</em>.
        </h1>
        <p className="lede">
          Promptolog est l&apos;endroit où vous écrivez vos prompts à l&apos;avance, les rangez par projet et les
          retrouvez en une seconde. Au bureau, dans le train ou à 10&nbsp;000&nbsp;mètres sans Wi-Fi.
        </p>
        <div className="cta-row">
          <a className="btn btn-primary" href={site.downloads.mac}>
            <AppleIcon /> Télécharger pour macOS
          </a>
          <a className="btn btn-ghost" href="#comment">
            Voir comment ça marche
          </a>
        </div>
        <p className="fine">Aussi pour Windows et Linux · Sans compte · Vos prompts restent des fichiers texte</p>
      </div>
      <div className="wrap-wide hero-stage">
        <div className="float float-a" aria-hidden="true">
          <kbd>⌘⇧C</kbd> Copié, marqué comme utilisé
        </div>
        <div className="float float-b" aria-hidden="true">
          <span className="plane">✈</span> Mode avion : tout fonctionne
        </div>
        <AppWindow />
      </div>
    </section>
  );
}

export function AppleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1zM13.9 4.9c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z" />
    </svg>
  );
}
