import { Fragment, type ReactNode } from "react";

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
