import { Reveal } from "./Reveal";
import { rich } from "@/lib/rich";
import type { Dict } from "@/lib/i18n";

export function Steps({ t }: { t: Dict }) {
  const s = t.steps;
  return (
    <section className="section" id="comment">
      <div className="wrap">
        <Reveal className="head-center">
          <p className="kicker">{s.kicker}</p>
          <h2>{rich(s.title)}</h2>
          <p className="sub">{s.sub}</p>
        </Reveal>
        <ol className="steps">
          {s.items.map((it, i) => (
            <Reveal as="li" key={it.title} className="step" delay={i * 90}>
              <span className="step-n">0{i + 1}</span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
              <kbd className="step-kbd">{it.kbd}</kbd>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
