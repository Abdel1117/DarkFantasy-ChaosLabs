/** Lower case for the middle of a sentence, except "T-shirt". */
const inner = (plural: string) => (plural.startsWith("T-") ? plural : plural.toLowerCase());
const items = (n: number) => `${n} ${n === 1 ? "item" : "items"}`;

/** Every text of the interface in English. Product texts are in src/lib/catalog.ts. */
export const en = {
  meta: {
    title: "Blue Vitriol: dark fantasy and crazy science merch",
    description:
      "T-shirts, sweatshirts, phone cases and desk mats printed with real engravings of monsters and terrible science.",
    shareAlt: "T-shirts, sweatshirts, phone cases and desk mats laid out on blue paper",
  },
  common: {
    skip: "Skip to content",
    language: "Language",
    shopAll: "Shop everything",
  },
  nav: { label: "Shop by product", all: "All" },
  footer: {
    credit:
      "Original engravings courtesy of the Wellcome Collection and the Cleveland Museum of Art, and in the public domain.",
    products: "Products",
    collections: "Collections",
    everything: "Everything",
    legal: "Legal",
    privacy: "Privacy policy",
    notice: "Legal notice",
    cookies: "Cookie settings",
  },
  home: {
    title: "Wear the experiment that went wrong.",
    intro:
      "T-shirts, sweatshirts, phone cases and desk mats, printed with real engravings of monsters and terrible science.",
    heroAlt:
      "A black T-shirt with a plague doctor, a bone-white sweatshirt covered in demons, a skeleton phone case and a desk mat showing an early electrical experiment, laid out on blue paper",
    collections: "Two collections",
    fantasyAlt: "Close view of a black T-shirt printed with Dürer’s knight, Death and the Devil",
    fantasyLink: "Shop dark fantasy",
    scienceAlt: "Close view of a black sweatshirt printed with a skeleton resting its hand on a skull",
    scienceLink: "Shop crazy science",
  },
  picker: {
    title: "Pick a nightmare. Pick what it goes on.",
    legend: "Engraving",
  },
  plates: {
    title: "We did not make any of this up.",
    text: "Every print started as a real engraving or etching, made between the 1470s and 1804. Some were meant to scare people. The others were meant to be science.",
    earlier: "Earlier engravings",
    later: "Later engravings",
    label: "Original engravings",
    alt: (depicts: string) => `Engraving of ${depicts}`,
  },
  shop: {
    title: "Shop everything",
    description: "Six engravings, each on a T-shirt, a sweatshirt, a phone case and a desk mat.",
    everything: "Everything",
    /** The page heading for a filtered view, for example "Long Commute phone cases". */
    heading: ({ design = "", world = "", object = "" }) => {
      const which = design || world;
      return which && object ? `${which} ${inner(object)}` : which || object;
    },
    count: (n: number) => `${n} ${n === 1 ? "thing" : "things"}`,
    clear: "clear filter",
    filter: "Filter by engraving",
  },
  product: {
    loading: "Loading product",
    missing: "Not found",
    photos: "Product photos",
    otherThings: (name: string) => `${name} on other things`,
    somethingElse: "Or put it on something else",
    original: "The original",
    originalAlt: (depicts: string) => `The original engraving of ${depicts}`,
    more: (plural: string) => `More ${inner(plural)}`,
    choosePhone: "Choose your phone",
    add: "Add to bag",
    added: "Added to your bag",
  },
  bag: {
    name: "Bag",
    // Starts with the word on screen, so voice control users can say "click Bag".
    open: (n: number) => (n === 0 ? "Bag, empty" : `Bag, ${items(n)}`),
    title: "Your bag",
    close: "Close bag",
    empty: "Nothing in here yet.",
    emptyHint: (n: number) => `There are ${n} things to choose from. One of them has a beak.`,
    subtotal: "Subtotal",
    checkout: "Go to checkout",
    remove: "Remove",
    removed: (title: string) => `Removed ${title}`,
    undo: "Undo",
    fewer: (title: string) => `One fewer ${title}`,
    more: (title: string) => `One more ${title}`,
    quantity: (n: number) => `Quantity ${n}`,
    status: (n: number) => `${n} in your bag`,
  },
  checkout: {
    title: "Checkout",
    empty: "Your bag is empty, so there is nothing to pay for.",
    line: (object: string, option: string, n: number) => `${object}, ${option}, quantity ${n}`,
    closedTitle: "We are not taking payments yet",
    closedText:
      "The shop is not open for orders. Your bag is saved on this device and will still be here when it is.",
    edit: "Edit your bag",
  },
  notFound: {
    title: "Page not found",
    heading: "This page did not survive the test.",
    text: "The address is wrong, or the thing it pointed to is gone.",
    alt: "A skeleton resting its chin on its hand, printed on a black sweatshirt",
  },
  consent: {
    title: "Cookies",
    text: "The site only needs to save your bag and your language in your browser. Measuring visits is optional and stays off unless you accept.",
    current: { accepted: "Your current answer: accepted.", refused: "Your current answer: refused." },
    details: "Read the details",
    refuse: "Refuse",
    accept: "Accept",
  },
  legal: { updated: "Last updated", missing: "To be completed" },
};

export type Messages = typeof en;
