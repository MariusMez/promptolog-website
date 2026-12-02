import { Fragment, type ReactNode } from "react";
import { releaseUrl, versionLabel } from "./site";

const TAG = /<(em|b|kbd|mark|code|u)>(.*?)<\/\1>/g;

/** Renders a dictionary string holding simple, non-nested inline tags. */
export function rich(text: string): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of text.matchAll(TAG)) {
    if (m.index! > last) out.push(text.slice(last, m.index));
    const [, tag, inner] = m;
    const Tag = tag as "em";
    out.push(<Tag key={k++}>{inner}</Tag>);
    last = m.index! + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out.map((n, i) => <Fragment key={`f${i}`}>{n}</Fragment>);
}

/** Replaces {name} placeholders. */
export function fill(text: string, values: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (_, k) => values[k] ?? `{${k}}`);
}

const RELEASE = /<release>(.*?)<\/release>/;

/** Renders a string where <release>…{version}…</release> becomes a link to the release page on GitHub. */
export function withRelease(text: string): ReactNode {
  const m = text.match(RELEASE);
  const filled = (t: string) => fill(t, { version: versionLabel });
  if (!m) return filled(text);
  const at = m.index!;
  return (
    <>
      {filled(text.slice(0, at))}
      <a className="release-link" href={releaseUrl} target="_blank" rel="noopener">
        {filled(m[1])}
      </a>
      {filled(text.slice(at + m[0].length))}
    </>
  );
}
