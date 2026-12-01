import { Reveal } from "./Reveal";

export function Features() {
  return (
    <section className="section" id="fonctionnalites">
      <div className="wrap">
        <Reveal className="head-center">
          <p className="kicker">Fonctionnalités</p>
          <h2>
            Tout ce qu&apos;il faut. <em>Rien de plus.</em>
          </h2>
          <p className="sub">
            Pas de base de données, pas de champs à remplir, pas de statuts à gérer. Juste ce qui vous fait gagner du
            temps entre l&apos;idée et le moment de la coller.
          </p>
        </Reveal>

        <div className="bento">
          <Reveal className="card card-wide card-capture">
            <div className="card-copy">
              <span className="tag-k">Capture</span>
              <h3>Une idée ? Notée en deux secondes, depuis n&apos;importe quelle app.</h3>
              <p>
                Le brouillon est toujours là, sous la liste. Depuis n&apos;importe quelle application,{" "}
                <kbd>Ctrl</kbd> <kbd>Alt</kbd> <kbd>N</kbd> fait apparaître Promptolog, curseur prêt.{" "}
                <kbd>⌘↵</kbd> range la note dans l&apos;Inbox sans quitter ce que vous lisiez. On classe plus tard.
              </p>
            </div>
            <div className="viz-capture" aria-hidden="true">
              <div className="keys">
                <span>Ctrl</span>
                <span>Alt</span>
                <span className="k-main">N</span>
              </div>
              <div className="capture-box">
                <div className="capture-label">Scratchpad</div>
                <div className="capture-text">
                  prompt : résumer chaque matin les tickets ouverts la veille<span className="caret" />
                </div>
                <div className="capture-foot">
                  <span>⌘↵ saves it to the Inbox</span>
                  <span className="mini-btn">Save to Inbox</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="card" delay={80}>
            <span className="tag-k">Recherche</span>
            <h3>Tous vos projets, une seule recherche.</h3>
            <p>Accents, majuscules, mots partiels : peu importe. Les tags et noms de projets comptent aussi.</p>
            <div className="viz-search" aria-hidden="true">
              <div className="s-field">
                ⌕ <span>factur tva</span>
              </div>
              <div className="s-row">
                Corrige le total TTC de la <mark>factur</mark>e quand le taux de <mark>TVA</mark> change
              </div>
              <div className="s-row">
                Export CSV des <mark>factur</mark>es par client, montants hors <mark>TVA</mark>
              </div>
            </div>
          </Reveal>

          <Reveal className="card" delay={160}>
            <span className="tag-k">Déjà écrit ?</span>
            <h3>Fini les doublons.</h3>
            <p>Pendant que vous écrivez, Promptolog signale les anciens prompts qui partagent l&apos;essentiel de vos mots-clés.</p>
            <div className="viz-similar" aria-hidden="true">
              <div className="sim-text">
                J&apos;aimerais un <mark>export CSV</mark> des <mark>factures</mark> filtrées par <mark>client</mark>…
              </div>
              <div className="sim-hint">
                <span className="sim-dot" /> Already written? <u>Il faudrait un export CSV des factures…</u>
              </div>
            </div>
          </Reveal>

          <Reveal className="card" delay={0}>
            <span className="tag-k">Réutilisables</span>
            <h3>Vos prompts fétiches, dans la barre des menus.</h3>
            <p>
              Marquez un prompt « Reusable » : il reste en tête de son projet et se copie depuis l&apos;icône de la
              barre des menus, sans ouvrir la fenêtre.
            </p>
            <div className="viz-menubar" aria-hidden="true">
              <div className="mb-bar">
                <span className="mb-icon">&gt;_</span>
              </div>
              <div className="mb-menu">
                <div className="mb-h">Reusable</div>
                <div className="mb-i">Écris une issue GitHub pour cette demande…</div>
                <div className="mb-i is-hover">Relis ce texte et corrige les fautes…</div>
                <div className="mb-h">To use</div>
                <div className="mb-i">Section tarifs : comparer trois offres</div>
                <div className="mb-sep" />
                <div className="mb-i">New prompt…</div>
              </div>
            </div>
          </Reveal>

          <Reveal className="card" delay={0}>
            <span className="tag-k">Tags</span>
            <h3>Des couleurs qui traversent les projets.</h3>
            <p>« bug », « idée », « doc »… Un clic pour poser un tag, un clic dans la barre latérale pour filtrer.</p>
            <div className="viz-tags" aria-hidden="true">
              {[
                ["bug", "var(--t-red)"],
                ["idée", "var(--t-yellow)"],
                ["doc", "var(--t-blue)"],
                ["client", "var(--t-green)"],
                ["perso", "var(--t-pink)"],
                ["infra", "var(--t-teal)"],
                ["veille", "var(--t-purple)"],
                ["urgent", "var(--t-orange)"],
              ].map(([l, c]) => (
                <span key={l} className="chip big" style={{ "--tag": c } as React.CSSProperties}>
                  {l}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal className="card" delay={80}>
            <span className="tag-k">Ollama, en local</span>
            <h3>Un regard critique, sans rien envoyer.</h3>
            <p>
              Avec un serveur Ollama sur votre machine, « What is missing? » liste ce qu&apos;une IA devrait deviner, et
              « Improve » propose une réécriture. Rien ne change sans votre accord.
            </p>
            <div className="viz-ollama" aria-hidden="true">
              <div className="ol-h">What is missing?</div>
              <ol>
                <li>Quel format de sortie attends-tu : tableau ou liste ?</li>
                <li>Pour quel public sont écrites ces offres ?</li>
                <li>Faut-il afficher des prix réels ou fictifs ?</li>
              </ol>
              <div className="ol-actions">
                <span className="mini-btn primary">Add to my prompt</span>
                <span className="mini-btn">Dismiss</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="card" delay={160}>
            <span className="tag-k">Vos outils IA</span>
            <h3>Récupérez ce que vous avez tapé ailleurs.</h3>
            <p>
              Promptolog peut lire l&apos;historique local de Claude Code, Codex et Gemini CLI et en importer vos prompts,
              rien d&apos;autre : ni réponses, ni sorties d&apos;outils.
            </p>
            <div className="viz-sources" aria-hidden="true">
              {[
                ["Claude Code", "~/.claude/history.jsonl", true],
                ["Codex", "~/.codex/sessions", true],
                ["Gemini CLI", "~/.gemini/tmp", false],
              ].map(([n, p, on]) => (
                <div key={n as string} className="src-row">
                  <span className={`toggle ${on ? "on" : ""}`} />
                  <b>{n}</b>
                  <code>{p}</code>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="card card-wide card-import">
            <div className="card-copy">
              <span className="tag-k">Import</span>
              <h3>Collez vos vieux onglets. Promptolog fait le tri.</h3>
              <p>
                Collez le contenu d&apos;un ou plusieurs onglets : le texte est découpé en prompts, puis regroupé en
                projets suggérés, d&apos;après les mots-clés et les adresses web qu&apos;ils partagent. Hors ligne,
                instantané. Vous renommez, déplacez, fusionnez, puis vous importez.
              </p>
              <p className="note">
                Bonus : une formulation qui revient trois fois ou plus est repérée et proposée comme prompt réutilisable.
              </p>
            </div>
            <figure className="shot shot-tilt">
              <img src="/screens/import-regroupement.webp" alt="Revue d'un import : sept prompts collés, regroupés en trois projets suggérés" loading="lazy" width={1280} height={800} />
            </figure>
          </Reveal>

          <Reveal className="card card-wide2">
            <span className="tag-k">Activité</span>
            <h3>Voyez comment vous travaillez.</h3>
            <p>Prompts écrits par jour, heures et jours préférés, sessions de travail : une page entière, calculée sur votre machine.</p>
            <Heatmap />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Heatmap() {
  // Deterministic pseudo-random pattern, denser towards the recent weeks.
  const cells = Array.from({ length: 7 * 52 }, (_, i) => {
    const week = Math.floor(i / 7);
    const x = Math.sin(i * 12.9898) * 43758.5453;
    const r = x - Math.floor(x);
    const bias = week / 52;
    const v = r * (0.5 + bias);
    return v > 0.95 ? 4 : v > 0.8 ? 3 : v > 0.62 ? 2 : v > 0.45 ? 1 : 0;
  });
  return (
    <div className="heat" aria-hidden="true">
      {cells.map((v, i) => (
        <span key={i} className={`h${v}`} />
      ))}
    </div>
  );
}
