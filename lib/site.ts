// Réglages du site : modifiez ici les liens de téléchargement, la version et l'adresse.
// Les textes sont dans lib/i18n/ (un fichier par langue, fr.ts fait référence).

// Sous-chemin du site : vide sur promptolog.app et en local ;
// "/promptolog-website" seulement si le site est servi depuis mariusmez.github.io.
export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const repo = "https://github.com/MariusMez/promptolog";
const latest = `${repo}/releases/latest/download`;

export const site = {
  name: "Promptolog",
  // Dernière version publiée de l'app, telle que dans son tag GitHub sans le « v » :
  // c'est elle qui donne le numéro affiché et le lien vers la page de la release.
  version: "0.1.0",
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
    deb: `${latest}/Promptolog_linux_x64.deb`,
    rpm: `${latest}/Promptolog_linux_x64.rpm`,
  },
};

/** The version as shown on the page: "0.1.0" reads "0.1". */
export const versionLabel = site.version.replace(/(\.0)+$/, "");

/** The GitHub page of the release the site points at. */
export const releaseUrl = `${repo}/releases/tag/v${site.version}`;
