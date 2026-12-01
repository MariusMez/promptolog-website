import { Reveal } from "./Reveal";
import { AppleIcon } from "./Hero";
import { LogoMark } from "./Logo";
import { site } from "@/lib/site";

const KEYS: [string, string][] = [
  ["⌘N", "Nouveau prompt"],
  ["⌘J", "Aller au brouillon"],
  ["⌘↵", "Ranger le brouillon dans l'Inbox"],
  ["Ctrl Alt N", "Capturer depuis n'importe quelle app"],
  ["⌘⇧C", "Copier et marquer comme utilisé"],
  ["⌘K", "Rechercher partout"],
  ["⌘,", "Réglages"],
  ["⌘Z", "Tout s'annule"],
];

export function Shortcuts() {
  return (
    <section className="section" id="clavier">
      <div className="wrap">
        <Reveal className="head-center">
          <p className="kicker">Au clavier</p>
          <h2>
            Les mains ne quittent <em>jamais</em> le clavier.
          </h2>
        </Reveal>
        <div className="keys-grid">
          {KEYS.map(([k, l], i) => (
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

const FAQ: [string, string][] = [
  [
    "Faut-il créer un compte ?",
    "Non. Promptolog s'installe et s'utilise sans compte, sans inscription et sans connexion à Internet.",
  ],
  [
    "Mes prompts sont-ils envoyés quelque part ?",
    "Non. Ils restent dans un dossier de votre ordinateur, ~/Promptolog par défaut. Le seul échange réseau possible est avec Ollama, sur votre propre machine, si vous l'avez installé.",
  ],
  [
    "Comment synchroniser entre plusieurs ordinateurs ?",
    "Placez le dossier des prompts dans iCloud Drive ou Dropbox, ou faites-en un dépôt Git. Promptolog relit le dossier à chaque fois que sa fenêtre reprend le focus.",
  ],
  [
    "Ollama est-il obligatoire ?",
    "Non. Tout fonctionne sans, y compris le regroupement automatique à l'import, qui se fait par mots-clés. Ollama ajoute seulement des suggestions : regrouper avec un modèle, lister ce qui manque à un prompt, proposer une réécriture.",
  ],
  [
    "Sur quels systèmes tourne Promptolog ?",
    "macOS, Windows et Linux. L'app est construite avec Tauri : elle est légère et démarre vite.",
  ],
  [
    "L'interface est-elle en français ?",
    "L'interface est en anglais pour le moment. Vos prompts, eux, peuvent être écrits dans la langue de votre choix, et la recherche comme la détection des doublons comprennent le français et l'anglais.",
  ],
  [
    "Que se passe-t-il si je supprime un prompt par erreur ?",
    "Il part dans le dossier _trash/ et une annulation est proposée. L'app n'efface jamais un prompt qui contient du texte.",
  ],
  [
    "Et le Markdown ?",
    "Promptolog travaille en texte brut, c'est ce que l'on colle dans une IA. Les fichiers .md déposés dans un dossier de projet apparaissent quand même comme des prompts.",
  ],
];

export function Faq() {
  return (
    <section className="section" id="faq">
      <div className="wrap faq-wrap">
        <Reveal className="faq-head">
          <p className="kicker">Questions fréquentes</p>
          <h2>
            Bon à savoir <em>avant d&apos;installer</em>.
          </h2>
        </Reveal>
        <div className="faq">
          {FAQ.map(([q, a]) => (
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

export function Download() {
  return (
    <section className="download" id="telecharger">
      <div className="download-glow" aria-hidden="true" />
      <Reveal className="wrap download-inner">
        <LogoMark size={72} />
        <h2>
          Votre prochain prompt commence <em>ici</em>.
        </h2>
        <p className="sub">Sans compte, sans connexion. Version {site.version}.</p>
        <div className="cta-row center">
          <a className="btn btn-primary btn-lg" href={site.downloads.mac}>
            <AppleIcon /> Télécharger pour macOS
          </a>
        </div>
        <p className="platforms">
          Aussi disponible pour <a href={site.downloads.windows}>Windows</a> et <a href={site.downloads.linux}>Linux</a>
        </p>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span className="footer-brand">
          <LogoMark size={22} /> Promptolog
        </span>
        <span className="muted">Écrit hors ligne, avec soin. © {new Date().getFullYear()}</span>
        <nav aria-label="Pied de page">
          <a href="#fonctionnalites">Fonctionnalités</a>
          <a href="#hors-ligne">Hors ligne</a>
          <a href="#faq">FAQ</a>
          <a href="#telecharger">Télécharger</a>
        </nav>
      </div>
    </footer>
  );
}
