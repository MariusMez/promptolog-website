import { AppWindow } from "./AppWindow";
import { DownloadCta } from "./DownloadCta";
import { rich, withRelease } from "@/lib/rich";
import type { Dict } from "@/lib/i18n";

export function Hero({ t }: { t: Dict }) {
  const h = t.hero;
  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap hero-copy">
        <p className="eyebrow">
          <span className="pulse" /> <span>{withRelease(h.eyebrow)}</span>
        </p>
        <h1>{rich(h.title)}</h1>
        <p className="lede">{h.lede}</p>
        <DownloadCta cta={h.cta} others={h.fine} rowClass="cta-row" buttonClass="btn btn-primary" othersClass="fine" othersLinks={false}>
          <a className="btn btn-ghost" href="#comment">
            {h.ctaHow}
          </a>
        </DownloadCta>
      </div>
      <div className="wrap-wide hero-stage">
        <div className="float float-a" aria-hidden="true">
          <kbd>⌘⇧C</kbd> {h.floatCopy}
        </div>
        <div className="float float-b" aria-hidden="true">
          <span className="plane">✈</span> {h.floatPlane}
        </div>
        <AppWindow demo={t.demo} />
      </div>
    </section>
  );
}
