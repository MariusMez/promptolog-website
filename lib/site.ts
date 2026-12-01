// Réglages du site : modifiez ici les liens de téléchargement, la version et l'adresse.
// Les textes sont dans lib/i18n/ (un fichier par langue, fr.ts fait référence).

// Sous-chemin du site : vide sur promptolog.app et en local ;
// "/promptolog-website" seulement si le site est servi depuis mariusmez.github.io.
export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const site = {
  name: "Promptolog",
  version: "0.1",
  // Adresse publique, sans le sous-chemin : il est ajouté par `base`.
  url: "https://promptolog.app",
  downloads: {
    mac: "#telecharger",
    windows: "#telecharger",
    linux: "#telecharger",
  },
};
