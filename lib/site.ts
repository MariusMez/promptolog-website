// Réglages du site : modifiez ici les liens de téléchargement, la version et l'adresse.
// Les textes sont dans lib/i18n/ (un fichier par langue, fr.ts fait référence).

// Sous-chemin du site : "/promptolog-website" sur GitHub Pages (fixé par le workflow),
// vide en local et sur un nom de domaine à soi.
export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const site = {
  name: "Promptolog",
  version: "0.1",
  // Adresse publique, sans le sous-chemin : il est ajouté par `base`.
  url: "https://mariusmez.github.io",
  downloads: {
    mac: "#telecharger",
    windows: "#telecharger",
    linux: "#telecharger",
  },
};
