import { Reveal } from "./Reveal";
import { AppleIcon } from "./Hero";
import { LogoMark } from "./Logo";
import { site } from "@/lib/site";
import { rich, fill } from "@/lib/rich";
import type { Dict } from "@/lib/i18n";

export function Shortcuts({ t }: { t: Dict }) {
  return (
    <section className="section" id="clavier">
      <div className="wrap">
        <Reveal className="head-center">
          <p className="kicker">{t.keys.kicker}</p>
          <h2>{rich(t.keys.title)}</h2>
        </Reveal>
        <div className="keys-grid">
          {t.keys.items.map(([k, l], i) => (
            <Reveal key={k} className="key-card" delay={i * 40}>
              <kbd>{k}</kbd>
              <span>{l}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({ t }: { t: Dict }) {
  return (
    <section className="section" id="faq">
      <div className="wrap faq-wrap">
        <Reveal className="faq-head">
          <p className="kicker">{t.faq.kicker}</p>
          <h2>{rich(t.faq.title)}</h2>
        </Reveal>
        <div className="faq">
          {t.faq.items.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Download({ t }: { t: Dict }) {
  const d = t.download;
  const [before, after = ""] = d.others.split("{windows}");
  const [middle, end = ""] = after.split("{linux}");
  const [sourceBefore, sourceAfter = ""] = d.source.split("{github}");
  return (
    <section className="download" id="telecharger">
      <div className="download-glow" aria-hidden="true" />
      <Reveal className="wrap download-inner">
        <LogoMark size={72} />
        <h2>{rich(d.title)}</h2>
        <p className="sub">{fill(d.sub, { version: site.version })}</p>
        <div className="cta-row center">
          <a className="btn btn-primary btn-lg" href={site.downloads.mac}>
            <AppleIcon /> {d.mac}
          </a>
        </div>
        <p className="platforms">
          {before}
          <a href={site.downloads.windows}>Windows</a>
          {middle}
          <a href={site.downloads.linux}>Linux</a>
          {end}
        </p>
        <p className="platforms source">
          {sourceBefore}
          <a href={site.repo}>{d.sourceLink}</a>
          {sourceAfter}
        </p>
      </Reveal>
    </section>
  );
}

export function Footer({ t }: { t: Dict }) {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span className="footer-brand">
          <LogoMark size={22} /> Promptolog
        </span>
        <span className="muted">
          {t.footer.tagline} <span className="heart" aria-hidden="true">{"\u2665\uFE0E"}</span> · © {new Date().getFullYear()}
        </span>
        <nav aria-label={t.footer.aria}>
          <a href="#fonctionnalites">{t.nav.features}</a>
          <a href="#hors-ligne">{t.nav.offline}</a>
          <a href="#faq">{t.nav.faq}</a>
          <a href="#telecharger">{t.nav.download}</a>
          <a href={site.repo}>GitHub</a>
        </nav>
      </div>
    </footer>
  );
}
