// Réglages du site : modifiez ici les liens de téléchargement, la version et l'adresse.
// Les textes sont dans lib/i18n/ (un fichier par langue, fr.ts fait référence).

// Sous-chemin du site : vide sur promptolog.app et en local ;
// "/promptolog-website" seulement si le site est servi depuis mariusmez.github.io.
export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const repo = "https://github.com/MariusMez/promptolog";
const latest = `${repo}/releases/latest/download`;

export const site = {
  name: "Promptolog",
  version: "0.1",
  // Adresse publique, sans le sous-chemin : il est ajouté par `base`.
  url: "https://promptolog.app",
  // Dépôt public de l'app : le code, les versions et les installateurs.
  repo,
  // Les installateurs de la dernière version. Leurs noms ne changent pas d'une version à l'autre :
  // ils sont fixés par .github/workflows/release.yml, dans le dépôt de l'app.
  downloads: {
    mac: `${latest}/Promptolog_macos_universal.dmg`,
    windows: `${latest}/Promptolog_windows_x64_setup.exe`,
    linux: `${latest}/Promptolog_linux_x64.AppImage`,
  },
};
