/**
 * Everything the shop sells lives in this file.
 *
 * SAMPLE DATA: the brand name, product names, prices, sizes and phone models
 * are starting points. Change them here and the whole site follows.
 */

export const brand = {
  name: "Blue Vitriol",
  tagline: "Dark fantasy and crazy science, printed on things.",
  currency: "EUR",
  locale: "en-IE",
} as const;

export type World = "fantasy" | "science";
export type ObjectId = "t-shirt" | "sweatshirt" | "phone-case" | "desk-mat";
export type DesignId =
  | "house-call"
  | "overthinker"
  | "jump-start"
  | "bad-company"
  | "long-commute"
  | "pool-party";

export const worlds: Record<World, { name: string; line: string }> = {
  fantasy: {
    name: "Dark fantasy",
    line: "Demons, sea monsters and a knight with very poor company.",
  },
  science: {
    name: "Crazy science",
    line: "Beaked doctors, wired corpses and one skeleton who thinks too much.",
  },
};

export type OptionGroup = { label: string; values: string[] };

export type ShopObject = {
  id: ObjectId;
  name: string;
  plural: string;
  price: number;
  /** What the shopper has to choose. One single value means nothing to choose. */
  option: { label: string; prompt: string; groups: OptionGroup[] };
};

const clothing: ShopObject["option"] = {
  label: "Size",
  prompt: "Choose a size first.",
  groups: [{ label: "Size", values: ["S", "M", "L", "XL", "XXL"] }],
};

export const objects: ShopObject[] = [
  { id: "t-shirt", name: "T-shirt", plural: "T-shirts", price: 32, option: clothing },
  { id: "sweatshirt", name: "Sweatshirt", plural: "Sweatshirts", price: 58, option: clothing },
  {
    id: "phone-case",
    name: "Phone case",
    plural: "Phone cases",
    price: 24,
    option: {
      label: "Phone model",
      prompt: "Choose your phone model first.",
      groups: [
        {
          label: "iPhone",
          values: [
            "iPhone 17 Pro Max",
            "iPhone 17 Pro",
            "iPhone 17",
            "iPhone 16 Pro Max",
            "iPhone 16 Pro",
            "iPhone 16",
            "iPhone 15 Pro",
            "iPhone 15",
          ],
        },
        {
          label: "Samsung Galaxy",
          values: ["Galaxy S25 Ultra", "Galaxy S25", "Galaxy S24 Ultra", "Galaxy S24"],
        },
      ],
    },
  },
  {
    id: "desk-mat",
    name: "Desk mat",
    plural: "Desk mats",
    price: 38,
    option: {
      label: "Size",
      prompt: "Choose a size first.",
      groups: [{ label: "Size", values: ["90 × 40 cm"] }],
    },
  },
];

export type Design = {
  id: DesignId;
  name: string;
  world: World;
  line: string;
  /** Used in alt text. */
  depicts: string;
  ground: "black" | "bone";
  source: {
    title: string;
    maker: string;
    date: string;
    held: string;
    note: string;
    width: number;
    height: number;
  };
};

const WELLCOME = "Wellcome Collection";
const CLEVELAND = "Cleveland Museum of Art";

export const designs: Design[] = [
  {
    id: "long-commute",
    name: "Long Commute",
    world: "fantasy",
    line: "A knight rides through a ravine with Death beside him and the Devil behind. He does not look up.",
    depicts: "an armoured knight on horseback, with Death and the Devil close by",
    ground: "black",
    source: {
      title: "Knight, Death, and the Devil",
      maker: "Albrecht Dürer",
      date: "1513",
      held: CLEVELAND,
      note: "Death is the one holding the hourglass. The Devil has the snout and the single curved horn.",
      width: 854,
      height: 1100,
    },
  },
  {
    id: "bad-company",
    name: "Bad Company",
    world: "fantasy",
    line: "A crowd of demons drags a hermit into the sky and beats him with sticks. He looks mildly inconvenienced.",
    depicts: "a bearded hermit carried through the air by clawed, winged demons",
    ground: "bone",
    source: {
      title: "The Temptation of St. Anthony",
      maker: "Martin Schongauer",
      date: "1470s",
      held: CLEVELAND,
      note: "Look closely and the demons are assembled from real animals: scales, beaks, spines and bat wings.",
      width: 831,
      height: 1100,
    },
  },
  {
    id: "pool-party",
    name: "Pool Party",
    world: "fantasy",
    line: "Sea monsters settle an argument with their fists and one very large bone.",
    depicts: "muscular sea monsters brawling in the waves",
    ground: "bone",
    source: {
      title: "Sea monsters fighting",
      maker: "Salvator Rosa",
      date: "17th century",
      held: WELLCOME,
      note: "An etching, drawn fast with a needle. His signature is in the bottom right corner.",
      width: 1669,
      height: 1100,
    },
  },
  {
    id: "house-call",
    name: "House Call",
    world: "science",
    line: "A plague doctor in full uniform: leather robe, crystal eyes, a long beak stuffed with perfume. He is here to help.",
    depicts: "a plague doctor in a long robe, brimmed hat and beaked mask",
    ground: "black",
    source: {
      title: "A physician in protective plague costume",
      maker: "After J. J. Manget",
      date: "18th century",
      held: WELLCOME,
      note: "The beak held strong smells, because doctors believed bad air carried the plague.",
      width: 634,
      height: 1100,
    },
  },
  {
    id: "overthinker",
    name: "Overthinker",
    world: "science",
    line: "One skeleton, chin in hand, resting the other hand on somebody else’s skull. It was drawn to teach anatomy.",
    depicts: "a skeleton leaning on one elbow with its hand on a second skull",
    ground: "black",
    source: {
      title: "A skeleton resting his right hand on a skull",
      maker: "John Tinney, after Vesalius",
      date: "1743",
      held: WELLCOME,
      note: "Copied from the anatomy book Andreas Vesalius published two hundred years earlier, in 1543.",
      width: 647,
      height: 1100,
    },
  },
  {
    id: "jump-start",
    name: "Jump Start",
    world: "science",
    line: "Giovanni Aldini connects the recently dead to a battery to see what happens. They move.",
    depicts: "gentlemen scientists applying electric current to bodies on tables",
    ground: "bone",
    source: {
      title: "Essai théorique et expérimental sur le galvanisme",
      maker: "Giovanni Aldini",
      date: "1804",
      held: WELLCOME,
      note: "A plate from his own book on the subject. Frankenstein was published fourteen years later.",
      width: 1446,
      height: 1100,
    },
  },
];

export type Product = {
  slug: string;
  design: Design;
  object: ShopObject;
  title: string;
  image: string;
  closeUp: string;
  alt: string;
  closeUpAlt: string;
};

const WIDE: ObjectId = "desk-mat";
export const isWide = (id: ObjectId) => id === WIDE;

function makeProduct(design: Design, object: ShopObject): Product {
  const slug = `${design.id}-${object.id}`;
  const ground = design.ground === "black" ? "Black" : "Bone-white";
  const noun = object.name.toLowerCase();
  return {
    slug,
    design,
    object,
    title: `${design.name} ${noun}`,
    image: `/products/${slug}.webp`,
    closeUp: `/products/${slug}-close.webp`,
    alt: `${ground} ${noun} printed with ${design.depicts}`,
    closeUpAlt: `Close view of the ${noun}, showing ${design.depicts}`,
  };
}

export const products: Product[] = designs.flatMap((d) => objects.map((o) => makeProduct(d, o)));

const bySlug = new Map(products.map((p) => [p.slug, p]));
export const getProduct = (slug: string) => bySlug.get(slug);
export const productFor = (design: DesignId, object: ObjectId) => bySlug.get(`${design}-${object}`)!;

export const getDesign = (id: string | null | undefined) => designs.find((d) => d.id === id);
export const getObject = (id: string | null | undefined) => objects.find((o) => o.id === id);
export const getWorld = (id: string | null | undefined): World | undefined =>
  id === "fantasy" || id === "science" ? id : undefined;

export const onlyOption = (o: ShopObject) => {
  const all = o.option.groups.flatMap((g) => g.values);
  return all.length === 1 ? all[0] : undefined;
};

export type ShopFilter = { object?: ObjectId; design?: DesignId; world?: World };

export function shopHref({ object, design, world }: ShopFilter) {
  const q = new URLSearchParams();
  if (object) q.set("object", object);
  if (design) q.set("design", design);
  else if (world) q.set("world", world);
  const s = q.toString();
  return s ? `/shop?${s}` : "/shop";
}

const money = new Intl.NumberFormat(brand.locale, {
  style: "currency",
  currency: brand.currency,
  trailingZeroDisplay: "stripIfInteger",
});
export const formatPrice = (n: number) => money.format(n);
