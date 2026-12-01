import { Reveal } from "./Reveal";

export function Offline() {
  return (
    <section className="section offline" id="hors-ligne">
      <div className="wrap split">
        <Reveal className="split-text">
          <p className="kicker">Hors ligne, pour de vrai</p>
          <h2>
            Écrivez au-dessus des nuages. <em>Collez à l&apos;atterrissage.</em>
          </h2>
          <p>
            Promptolog n&apos;a pas besoin d&apos;Internet. Pas de compte, pas de serveur, pas de synchronisation
            imposée. Le seul appel réseau possible va vers votre propre Ollama, sur votre propre machine, et seulement si
            vous le voulez.
          </p>
          <ul className="checks">
            <li>Aucun compte à créer, aucune donnée envoyée</li>
            <li>Polices et ressources embarquées : rien n&apos;est chargé en ligne</li>
            <li>Accès aux fichiers limité à votre dossier personnel</li>
          </ul>
        </Reveal>
        <Reveal className="pass-wrap" delay={120}>
          <div className="pass" aria-label="Carte d'embarquement illustrative : 23 prompts écrits pendant un vol Paris – San Francisco sans Wi-Fi">
            <div className="pass-main">
              <div className="pass-top">
                <span className="pass-brand">Promptolog Air</span>
                <span className="pass-class">Mode avion</span>
              </div>
              <div className="pass-route">
                <div>
                  <b>CDG</b>
                  <span>Paris</span>
                </div>
                <div className="pass-line" aria-hidden="true">
                  <span>✈</span>
                </div>
                <div>
                  <b>SFO</b>
                  <span>San Francisco</span>
                </div>
              </div>
              <div className="pass-grid">
                <div>
                  <span>Vol</span>
                  <b>PL 011</b>
                </div>
                <div>
                  <span>Durée</span>
                  <b>11 h 05</b>
                </div>
                <div>
                  <span>Wi-Fi</span>
                  <b>Aucun</b>
                </div>
                <div>
                  <span>Prompts écrits</span>
                  <b className="hl">23</b>
                </div>
              </div>
            </div>
            <div className="pass-stub" aria-hidden="true">
              <span>Siège</span>
              <b>14A</b>
              <div className="barcode" />
            </div>
          </div>
        </Reveal>
      </div>

      <div className="wrap split split-rev">
        <Reveal className="split-text">
          <p className="kicker">Vos fichiers, vos règles</p>
          <h2>
            Un prompt, <em>un fichier texte</em>.
          </h2>
          <p>
            Chaque prompt est un simple fichier <code>.txt</code>, rangé dans un dossier par projet. Pas de format
            propriétaire, pas de base de données : ouvrez-les avec n&apos;importe quel éditeur, versionnez-les avec Git,
            synchronisez-les avec iCloud Drive ou Dropbox.
          </p>
          <p className="muted">
            Supprimer, c&apos;est déplacer dans <code>_trash/</code>. L&apos;app n&apos;efface jamais un prompt qui contient
            du texte.
          </p>
          <div className="sync">
            <span>iCloud Drive</span>
            <span>Dropbox</span>
            <span>Git</span>
            <span>Time Machine</span>
          </div>
        </Reveal>
        <Reveal className="tree" delay={120}>
          <div className="tree-bar" aria-hidden="true">
            <span className="dots">
              <i />
              <i />
              <i />
            </span>
            <span>~/Promptolog</span>
          </div>
          <pre aria-label="Arborescence du dossier Promptolog">
            <span className="d">~/Promptolog/</span>
            {"\n"}├── <span className="d">Inbox/</span>
            {"\n"}├── <span className="d">Facturo/</span>
            {"\n"}│   ├── <span className="f">2026-11-30 1655 Corrige le total TTC.txt</span>
            {"\n"}│   ├── <span className="f">2026-11-30 1236 Export CSV des factures.txt</span>
            {"\n"}│   └── <span className="m">_promptolog.json</span>
            {"\n"}├── <span className="d">Site vitrine/</span>
            {"\n"}│   └── <span className="f">2026-12-01 0914 Section tarifs.txt</span>
            {"\n"}├── <span className="m">_tags.json</span>
            {"\n"}└── <span className="m">_trash/</span>
          </pre>
          <div className="tree-note">
            Le fichier contient le prompt, <b>et rien d&apos;autre</b> : exactement ce que vous collerez.
          </div>
        </Reveal>
      </div>
    </section>
  );
}
