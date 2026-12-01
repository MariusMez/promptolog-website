import { Reveal } from "./Reveal";

const STEPS = [
  {
    n: "01",
    title: "Écrivez",
    kbd: "⌘N",
    text: "Un prompt vide s'ouvre, vous tapez. La première ligne devient le titre, tout est enregistré au fil de la frappe. Rien à remplir.",
  },
  {
    n: "02",
    title: "Rangez",
    kbd: "Projet ▾",
    text: "Un dossier par projet, plus une Inbox pour ce qui n'est pas encore classé. Les prompts à utiliser en haut, l'historique en dessous.",
  },
  {
    n: "03",
    title: "Copiez",
    kbd: "⌘⇧C",
    text: "Le texte part dans le presse-papiers et le prompt est marqué comme utilisé. Il reste dans le projet comme historique, avec une annulation.",
  },
  {
    n: "04",
    title: "Retrouvez",
    kbd: "⌘K",
    text: "Une recherche dans tous les projets à la fois, sans se soucier des accents ni des majuscules. Les mots trouvés sont surlignés.",
  },
];

export function Steps() {
  return (
    <section className="section" id="comment">
      <div className="wrap">
        <Reveal className="head-center">
          <p className="kicker">La solution</p>
          <h2>
            Aussi rapide qu&apos;un nouvel onglet. <em>Mais rangé.</em>
          </h2>
          <p className="sub">Quatre gestes, tous au clavier. Le reste, Promptolog s&apos;en occupe.</p>
        </Reveal>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.n} className="step" delay={i * 90}>
              <span className="step-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <kbd className="step-kbd">{s.kbd}</kbd>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
