import { base } from "@/lib/site";
import { LOCALES, LOCALE_NAMES, DEFAULT_LOCALE } from "@/lib/i18n";

// "/" has no content of its own: it sends the visitor to the language of their browser,
// English when that language is not offered, French when JavaScript is off.
const pick = `(function(){var s=${JSON.stringify(LOCALES)};var l=(navigator.languages||[navigator.language||""]);for(var i=0;i<l.length;i++){var c=String(l[i]).slice(0,2).toLowerCase();if(s.indexOf(c)>-1){location.replace(${JSON.stringify(base)}+"/"+c+"/");return}}location.replace(${JSON.stringify(base)}+"/en/")})();`;

export default function RootRedirect() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: pick }} />
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=${base}/${DEFAULT_LOCALE}/`} />
      </noscript>
      <nav style={{ padding: 32, display: "flex", gap: 16, flexWrap: "wrap" }} aria-label="Language">
        {LOCALES.map((l) => (
          <a key={l} href={`${base}/${l}/`} hrefLang={l} lang={l} style={{ color: "#ab9dff" }}>
            {LOCALE_NAMES[l]}
          </a>
        ))}
      </nav>
    </>
  );
}
