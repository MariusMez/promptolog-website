"use client";

import { Fragment, useEffect, useState, type ReactNode } from "react";
import { site } from "@/lib/site";
import { fill } from "@/lib/rich";

type Os = "mac" | "windows" | "linux";

const OS_NAMES: Record<Os, string> = { mac: "macOS", windows: "Windows", linux: "Linux" };
const ORDER: Os[] = ["mac", "windows", "linux"];

/** The visitor's desktop system, or null when it is not one Promptolog runs on (a phone, a tablet). */
function detectOs(): Os | null {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string; mobile?: boolean } };
  if (nav.userAgentData?.mobile) return null;
  const ua = `${nav.userAgentData?.platform ?? ""} ${navigator.userAgent}`;
  if (/android|iphone|ipad|ipod|mobile/i.test(ua)) return null;
  // An iPad asking for the desktop site says "Macintosh", but has a touch screen.
  if (/mac/i.test(ua)) return navigator.maxTouchPoints > 1 ? null : "mac";
  if (/win/i.test(ua)) return "windows";
  if (/linux|x11|cros/i.test(ua)) return "linux";
  return null;
}

/**
 * The system the download is offered for. The page is static, so it is first rendered for macOS,
 * then switched to the visitor's system once in the browser; phones and unknown systems keep macOS.
 */
function useOs(): Os {
  const [os, setOs] = useState<Os>("mac");
  useEffect(() => {
    const found = detectOs();
    if (found) setOs(found);
  }, []);
  return os;
}

function others(os: Os): [Os, Os] {
  const rest = ORDER.filter((o) => o !== os);
  return [rest[0], rest[1]];
}

/** Fills "{first}" and "{second}" with the two systems not offered by the button, as links or as names. */
function OtherSystems({ template, os, links }: { template: string; os: Os; links: boolean }) {
  const [first, second] = others(os);
  const parts = template.split(/(\{first\}|\{second\})/);
  return (
    <>
      {parts.map((part, i) => {
        const o = part === "{first}" ? first : part === "{second}" ? second : null;
        if (!o) return <Fragment key={i}>{part}</Fragment>;
        return links ? (
          <a key={i} href={site.downloads[o]}>
            {OS_NAMES[o]}
          </a>
        ) : (
          <Fragment key={i}>{OS_NAMES[o]}</Fragment>
        );
      })}
    </>
  );
}

/** The main download button, then the line naming the other systems. `children` follow the button in its row. */
export function DownloadCta({
  cta,
  others: othersTemplate,
  rowClass,
  buttonClass,
  othersClass,
  othersLinks,
  children,
}: {
  cta: string;
  others: string;
  rowClass: string;
  buttonClass: string;
  othersClass: string;
  othersLinks: boolean;
  children?: ReactNode;
}) {
  const os = useOs();
  return (
    <>
      <div className={rowClass}>
        <a className={buttonClass} href={site.downloads[os]}>
          <OsIcon os={os} /> {fill(cta, { os: OS_NAMES[os] })}
        </a>
        {children}
      </div>
      <p className={othersClass}>
        <OtherSystems template={othersTemplate} os={os} links={othersLinks} />
      </p>
    </>
  );
}

export function OsIcon({ os }: { os: Os }) {
  if (os === "windows")
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <path d="M2 4.3 10 3.2v7.6H2zM11 3.1 22 1.5v9.3H11zM2 12h8v7.7l-8-1.1zM11 12h11v9.4l-11-1.6z" />
      </svg>
    );
  if (os === "linux")
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v12M7 10l5 5 5-5M5 20h14" />
      </svg>
    );
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1zM13.9 4.9c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z" />
    </svg>
  );
}
