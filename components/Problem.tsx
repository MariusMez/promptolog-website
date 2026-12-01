import { Reveal } from "./Reveal";
import { rich } from "@/lib/rich";
import type { Dict } from "@/lib/i18n";

export function Problem({ t }: { t: Dict }) {
  const p = t.problem;
  return (
    <section className="section" id="probleme">
      <div className="wrap split">
        <Reveal className="split-text">
          <p className="kicker">{p.kicker}</p>
          <h2>{rich(p.title)}</h2>
          <p>{p.text}</p>
          <ul className="pains">
            {p.pains.map((x) => (
              <li key={x}>{rich(x)}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="mess" delay={120}>
          <div dir="ltr">
          <div className="mess-tabs" aria-hidden="true">
            {p.tabs.map((tab, i) => (
              <span key={tab} className={i === 2 ? "on" : ""}>
                {tab}
                {i % 2 === 0 && <i>●</i>}
              </span>
            ))}
          </div>
          <pre className="mess-body" aria-label={p.messAria}>
            {p.mess}
          </pre>
          <div className="mess-stamp">{p.stamp}</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
