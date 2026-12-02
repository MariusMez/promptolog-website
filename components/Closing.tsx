import { Reveal } from "./Reveal";
import { DownloadCta } from "./DownloadCta";
import { LogoMark } from "./Logo";
import { site } from "@/lib/site";
import { rich, withRelease } from "@/lib/rich";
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
  const [sourceBefore, sourceAfter = ""] = d.source.split("{github}");
  return (
    <section className="download" id="telecharger">
      <div className="download-glow" aria-hidden="true" />
      <Reveal className="wrap download-inner">
        <LogoMark size={72} />
        <h2>{rich(d.title)}</h2>
        <p className="sub">{withRelease(d.sub)}</p>
        <DownloadCta cta={d.cta} others={d.others} rowClass="cta-row center" buttonClass="btn btn-primary btn-lg" othersClass="platforms" othersLinks />
        <p className="platforms packages">
          <bdi>{d.linuxPackages}</bdi>{" "}
          <span dir="ltr">
            <a href={site.downloads.linux}>AppImage</a> · <a href={site.downloads.deb}>.deb</a> (Debian, Ubuntu) ·{" "}
            <a href={site.downloads.rpm}>.rpm</a> (Fedora, openSUSE)
          </span>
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
