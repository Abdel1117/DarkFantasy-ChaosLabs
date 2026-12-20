import type { Messages } from "./en";

/** French puts a space before : ; ? and !, and it must never break onto a new line. */
const NB = "\u00a0";
const inner = (plural: string) => (plural.startsWith("T-") ? plural : plural.toLowerCase());
const items = (n: number) => `${n}${NB}${n < 2 ? "article" : "articles"}`;

/** Tous les textes de l’interface en français. Les textes des produits sont dans src/lib/catalog.ts. */
export const fr: Messages = {
  meta: {
    title: `Blue Vitriol${NB}: vêtements et objets dark fantasy et science folle`,
    description:
      "T-shirts, sweats, coques de téléphone et tapis de bureau imprimés avec de vraies gravures de monstres et de science douteuse.",
    shareAlt: "T-shirts, sweats, coques de téléphone et tapis de bureau posés sur du papier bleu",
  },
  common: {
    skip: "Aller au contenu",
    language: "Langue",
    shopAll: "Voir toute la boutique",
  },
  nav: { label: "Produits par type", all: "Tout" },
  footer: {
    credit:
      "Gravures originales de la Wellcome Collection et du Cleveland Museum of Art, dans le domaine public.",
    products: "Produits",
    collections: "Collections",
    everything: "Toute la boutique",
    legal: "Informations légales",
    privacy: "Politique de confidentialité",
    notice: "Mentions légales",
    cookies: "Gérer les cookies",
  },
  home: {
    title: "Portez l’expérience qui a mal tourné.",
    intro:
      "T-shirts, sweats, coques de téléphone et tapis de bureau, imprimés avec de vraies gravures de monstres et de science douteuse.",
    heroAlt:
      "Un T-shirt noir avec un médecin de la peste, un sweat blanc os couvert de démons, une coque de téléphone avec un squelette et un tapis de bureau montrant une ancienne expérience électrique, posés sur du papier bleu",
    collections: "Deux collections",
    fantasyAlt: "Gros plan d’un T-shirt noir avec le chevalier de Dürer, la Mort et le Diable",
    fantasyLink: "Voir la dark fantasy",
    scienceAlt: "Gros plan d’un sweat noir avec un squelette, la main posée sur un crâne",
    scienceLink: "Voir la science folle",
  },
  picker: {
    title: "Choisissez un cauchemar. Choisissez où l’imprimer.",
    legend: "Gravure",
  },
  plates: {
    title: "Nous n’avons rien inventé.",
    text: "Chaque motif vient d’une vraie gravure ou eau-forte, réalisée entre les années 1470 et 1804. Certaines devaient faire peur. Les autres se voulaient scientifiques.",
    earlier: "Gravures plus anciennes",
    later: "Gravures plus récentes",
    label: "Gravures originales",
    alt: (depicts) => `Gravure montrant ${depicts}`,
  },
  shop: {
    title: "Toute la boutique",
    description: "Six gravures, chacune sur un T-shirt, un sweat, une coque de téléphone et un tapis de bureau.",
    everything: "Toute la boutique",
    heading: ({ design = "", world = "", object = "" }) =>
      object ? `${object} ${design || world.toLowerCase()}`.trim() : design || world,
    count: items,
    clear: "effacer le filtre",
    filter: "Filtrer par gravure",
  },
  product: {
    loading: "Chargement du produit",
    missing: "Introuvable",
    photos: "Photos du produit",
    otherThings: (name) => `${name} sur d’autres objets`,
    somethingElse: "Ou sur un autre objet",
    original: "L’originale",
    originalAlt: (depicts) => `La gravure originale, montrant ${depicts}`,
    more: (plural) => `D’autres ${inner(plural)}`,
    choosePhone: "Choisissez votre téléphone",
    add: "Ajouter au panier",
    added: "Ajouté au panier",
  },
  bag: {
    name: "Panier",
    open: (n) => (n === 0 ? "Ouvrir le panier, vide" : `Ouvrir le panier, ${items(n)}`),
    title: "Votre panier",
    close: "Fermer le panier",
    empty: "Rien ici pour l’instant.",
    emptyHint: (n) => `Il y a ${n} articles au choix. L’un d’eux a un bec.`,
    subtotal: "Sous-total",
    checkout: "Passer la commande",
    remove: "Retirer",
    removed: (title) => `Retiré${NB}: ${title}`,
    undo: "Annuler",
    fewer: (title) => `Un de moins${NB}: ${title}`,
    more: (title) => `Un de plus${NB}: ${title}`,
    quantity: (n) => `Quantité${NB}: ${n}`,
    status: (n) => `${items(n)} dans votre panier`,
  },
  checkout: {
    title: "Commande",
    empty: "Votre panier est vide, il n’y a donc rien à payer.",
    line: (object, option, n) => `${object}, ${option}, quantité${NB}: ${n}`,
    closedTitle: "Nous n’acceptons pas encore les paiements",
    closedText:
      "La boutique n’est pas encore ouverte aux commandes. Votre panier est enregistré sur cet appareil et sera toujours là à l’ouverture.",
    edit: "Modifier votre panier",
  },
  notFound: {
    title: "Page introuvable",
    heading: "Cette page n’a pas survécu au test.",
    text: "L’adresse est fausse, ou ce qu’elle montrait a disparu.",
    alt: "Un squelette, le menton dans la main, imprimé sur un sweat noir",
  },
  consent: {
    title: "Cookies",
    text: "Le site a seulement besoin d’enregistrer votre panier et votre langue dans votre navigateur. La mesure d’audience est facultative et reste désactivée sans votre accord.",
    current: {
      accepted: `Votre réponse actuelle${NB}: accepté.`,
      refused: `Votre réponse actuelle${NB}: refusé.`,
    },
    details: "Lire les détails",
    refuse: "Refuser",
    accept: "Accepter",
  },
  legal: { updated: "Dernière mise à jour le", missing: "À compléter" },
};
