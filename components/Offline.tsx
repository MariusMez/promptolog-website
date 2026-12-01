import { Reveal } from "./Reveal";
import { rich } from "@/lib/rich";
import type { Dict } from "@/lib/i18n";

export function Offline({ t }: { t: Dict }) {
  const o = t.offline;
  const pass = o.pass;
  const f = o.files;
  return (
    <section className="section offline" id="hors-ligne">
      <div className="wrap split">
        <Reveal className="split-text">
          <p className="kicker">{o.kicker}</p>
          <h2>{rich(o.title)}</h2>
          <p>{o.text}</p>
          <ul className="checks">
            {o.checks.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="pass-wrap" delay={120}>
          <div dir="ltr" className="pass" role="img" aria-label={pass.aria}>
            <div className="pass-main">
              <div className="pass-top">
                <span className="pass-brand">Promptolog Air</span>
                <span className="pass-class">{pass.mode}</span>
              </div>
              <div className="pass-route">
                <div>
                  <b>CDG</b>
                  <span>{pass.from}</span>
                </div>
                <div className="pass-line" aria-hidden="true">
                  <span>✈</span>
                </div>
                <div>
                  <b>SFO</b>
                  <span>{pass.to}</span>
                </div>
              </div>
              <div className="pass-grid">
                <div>
                  <span>{pass.flight}</span>
                  <b>PL 011</b>
                </div>
                <div>
                  <span>{pass.duration}</span>
                  <b>{pass.durationValue}</b>
                </div>
                <div>
                  <span>{pass.wifi}</span>
                  <b>{pass.wifiValue}</b>
                </div>
                <div>
                  <span>{pass.written}</span>
                  <b className="hl">23</b>
                </div>
              </div>
            </div>
            <div className="pass-stub" aria-hidden="true">
              <span>{pass.seat}</span>
              <b>14A</b>
              <div className="barcode" />
            </div>
          </div>
        </Reveal>
      </div>

      <div className="wrap split split-rev">
        <Reveal className="split-text">
          <p className="kicker">{f.kicker}</p>
          <h2>{rich(f.title)}</h2>
          <p>{rich(f.text)}</p>
          <p className="muted">{rich(f.trash)}</p>
          <div className="sync">
            <span>iCloud Drive</span>
            <span>Dropbox</span>
            <span>Git</span>
            <span>Time Machine</span>
          </div>
        </Reveal>
        <Reveal className="tree" delay={120}>
          <div dir="ltr" className="tree-bar" aria-hidden="true">
            <span className="dots">
              <i />
              <i />
              <i />
            </span>
            <span>~/Promptolog</span>
          </div>
          <pre dir="ltr" aria-label={f.treeAria}>
            <span className="d">~/Promptolog/</span>
            {"\n"}├── <span className="d">Inbox/</span>
            {"\n"}├── <span className="d">{f.tree.project1}/</span>
            {"\n"}│   ├── <span className="f">{f.tree.file1}</span>
            {"\n"}│   ├── <span className="f">{f.tree.file2}</span>
            {"\n"}│   └── <span className="m">_promptolog.json</span>
            {"\n"}├── <span className="d">{f.tree.project2}/</span>
            {"\n"}│   └── <span className="f">{f.tree.file3}</span>
            {"\n"}├── <span className="m">_tags.json</span>
            {"\n"}└── <span className="m">_trash/</span>
          </pre>
          <div className="tree-note">{rich(f.note)}</div>
        </Reveal>
      </div>
    </section>
  );
}
