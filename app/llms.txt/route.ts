import { site, base, releaseUrl, versionLabel } from "@/lib/site";
import { LOCALES, LOCALE_NAMES, getDict } from "@/lib/i18n";
import { plain, featureList } from "@/lib/seo";

export const dynamic = "force-static";

// /llms.txt (https://llmstxt.org): what Promptolog is, in plain Markdown, for AI assistants and LLM search.
// Built from the English texts, so it follows the site.
export function GET() {
  const t = getDict("en");
  const url = (p: string) => `${site.url}${base}${p}`;
  const body = `# ${site.name}

> ${plain(t.meta.description)}

${plain(t.hero.lede)}

Key facts:
- Desktop app for macOS, Windows and Linux. Latest version: ${versionLabel} (${releaseUrl}).
- Free and open source, under the GPL v3 licence. Code: ${site.repo}
- Works 100% offline: no account, no server. Two optional network calls: a local Ollama server, and GitHub once a day to look for a new version (can be turned off in Settings).
- Each prompt is a plain .txt file, in one folder per project, under ~/Promptolog.
- The app's interface is in English; prompts can be written in any language.

## Features

${featureList(t).map((f) => `- ${f}`).join("\n")}

## FAQ

${t.faq.items.map(([q, a]) => `### ${plain(q)}\n\n${plain(a)}`).join("\n\n")}

## Download

- [macOS (universal .dmg)](${site.downloads.mac})
- [Windows (.exe installer)](${site.downloads.windows})
- [Linux (AppImage)](${site.downloads.linux})
- [Linux (.deb, Debian and Ubuntu)](${site.downloads.deb})
- [Linux (.rpm, Fedora and openSUSE)](${site.downloads.rpm})
- [All releases](${site.repo}/releases)

## Website

${LOCALES.map((l) => `- [${LOCALE_NAMES[l]}](${url(`/${l}/`)})`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
