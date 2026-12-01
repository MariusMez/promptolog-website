import { Reveal } from "./Reveal";

const TABS = ["sans titre 7", "prompts-vrac.txt", "sans titre 12", "idées api ??", "sans titre 3", "copie de copie.txt"];

export function Problem() {
  return (
    <section className="section" id="probleme">
      <div className="wrap split">
        <Reveal className="split-text">
          <p className="kicker">Le problème</p>
          <h2>
            Douze onglets, cent prompts, <em>aucun ordre</em>.
          </h2>
          <p>
            Vous préparez vos prompts à l&apos;avance dans un éditeur de texte. Un onglet devient trop long, vous en
            ouvrez un autre. Trois semaines plus tard, impossible de retrouver la bonne formulation, ni de savoir si
            vous l&apos;aviez déjà écrite.
          </p>
          <ul className="pains">
            <li>
              <b>Perdus</b> dans des onglets jamais enregistrés
            </li>
            <li>
              <b>Mélangés</b> : un projet client à côté d&apos;une idée de week-end
            </li>
            <li>
              <b>Réécrits</b> parce qu&apos;on ne sait plus s&apos;ils existent déjà
            </li>
            <li>
              <b>Introuvables</b> dès qu&apos;on change de machine
            </li>
          </ul>
        </Reveal>
        <Reveal className="mess" delay={120}>
          <div className="mess-tabs" aria-hidden="true">
            {TABS.map((t, i) => (
              <span key={t} className={i === 2 ? "on" : ""}>
                {t}
                {i % 2 === 0 && <i>●</i>}
              </span>
            ))}
          </div>
          <pre className="mess-body" aria-label="Exemple d'onglet d'éditeur en désordre">
{`refais le hero de la landing en 3 variantes,
ton plus direct, pas de jargon

---- ancien, marche pas ----
Tu es un expert SEO. Analyse la page d'accueil
et donne 10 recommandations…

écris une issue github pour cette demande avec
le contexte et les critères d'acceptation

(déjà fait ça la semaine dernière ? à vérifier)

Corrige le total TTC sur /invoices quand on
change le taux de TVA. ajoute un test.

TODO retrouver le prompt pour les captures
d'écran, il était super`}
          </pre>
          <div className="mess-stamp">Non enregistré</div>
        </Reveal>
      </div>
    </section>
  );
}
