import { Logo } from "./Logo";
import { base, site } from "@/lib/site";
import { LOCALES, LOCALE_NAMES, HTML_LANG, type Dict, type Locale } from "@/lib/i18n";

export function Nav({ t, lang }: { t: Dict; lang: Locale }) {
  return (
    <header className="nav">
      <div className="nav-inner">
        <Logo label={t.nav.home} />
        <nav className="nav-links" aria-label="Sections">
          <a href="#probleme">{t.nav.problem}</a>
          <a href="#fonctionnalites">{t.nav.features}</a>
          <a href="#hors-ligne">{t.nav.offline}</a>
          <a href="#faq">{t.nav.faq}</a>
          <a href={site.repo}>GitHub</a>
        </nav>
        <details className="lang">
          <summary aria-label={`${t.nav.language} : ${LOCALE_NAMES[lang]}`}>
            <GlobeIcon /> {lang.toUpperCase()}
          </summary>
          <ul>
            {LOCALES.map((l) => (
              <li key={l}>
                <a href={`${base}/${l}/`} hrefLang={HTML_LANG[l] ?? l} lang={HTML_LANG[l] ?? l} aria-current={l === lang ? "page" : undefined}>
                  <span>{l.toUpperCase()}</span> {LOCALE_NAMES[l]}
                </a>
              </li>
            ))}
          </ul>
        </details>
        <a href="#telecharger" className="btn btn-small">
          {t.nav.download}
        </a>
      </div>
    </header>
  );
}

function GlobeIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
    </svg>
  );
}
