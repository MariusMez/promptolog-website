import type { Metadata } from "next";
import { site, base } from "@/lib/site";
import { LOCALES } from "@/lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Promptolog",
  alternates: {
    languages: Object.fromEntries(LOCALES.map((l) => [l, `${base}/${l}/`])),
  },
};

export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body style={{ background: "#0a0f17", color: "#e8ecf3", fontFamily: "system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
