import { langPath, langs, locales, type Lang, type Text } from "./lang";

/**
 * Everything the shop sells lives in this file, in every language.
 *
 * SAMPLE DATA: the brand name, product names, prices, sizes and phone models
 * are starting points. Change them here and the whole site follows.
 */

export const brand = { name: "Blue Vitriol", currency: "EUR" } as const;

const tagline: Text = {
  en: "Dark fantasy and crazy science, printed on things.",
  fr: "De la dark fantasy et de la science folle, imprimées sur des objets.",
};

export type World = "fantasy" | "science";
export type ObjectId = "t-shirt" | "sweatshirt" | "phone-case" | "desk-mat";
export type DesignId =
  | "house-call"
  | "overthinker"
  | "jump-start"
  | "bad-company"
  | "long-commute"
  | "pool-party";

export const worldIds: World[] = ["fantasy", "science"];

const worldTexts: Record<World, { name: Text; line: Text }> = {
  fantasy: {
    name: { en: "Dark fantasy", fr: "Dark fantasy" },
    line: {
      en: "Demons, sea monsters and a knight with very poor company.",
      fr: "Des démons, des monstres marins et un chevalier très mal accompagné.",
    },
  },
  science: {
    name: { en: "Crazy science", fr: "Science folle" },
    line: {
      en: "Beaked doctors, wired corpses and one skeleton who thinks too much.",
      fr: "Des médecins à bec, des cadavres sous tension et un squelette qui réfléchit trop.",
    },
  },
};

type OptionGroup = { label: string; values: string[] };

type ObjectData = {
  id: ObjectId;
  name: Text;
  /** Short enough for the menu. */
  plural: Text;
  price: number;
  /**
   * What the shopper has to choose. One single value means nothing to choose.
   * The values are saved in the bag, so they stay the same in every language.
   */
  option: { label: Text; prompt: Text; groups: OptionGroup[] };
};

const clothing: ObjectData["option"] = {
  label: { en: "Size", fr: "Taille" },
  prompt: { en: "Choose a size first.", fr: "Choisissez d’abord une taille." },
  groups: [{ label: "Size", values: ["S", "M", "L", "XL", "XXL"] }],
};

const objectData: ObjectData[] = [
  {
    id: "t-shirt",
    name: { en: "T-shirt", fr: "T-shirt" },
    plural: { en: "T-shirts", fr: "T-shirts" },
    price: 32,
    option: clothing,
  },
  {
    id: "sweatshirt",
    name: { en: "Sweatshirt", fr: "Sweat" },
    plural: { en: "Sweatshirts", fr: "Sweats" },
    price: 58,
    option: clothing,
  },
  {
    id: "phone-case",
    name: { en: "Phone case", fr: "Coque de téléphone" },
    plural: { en: "Phone cases", fr: "Coques" },
    price: 24,
    option: {
      label: { en: "Phone model", fr: "Modèle de téléphone" },
      prompt: { en: "Choose your phone model first.", fr: "Choisissez d’abord votre modèle de téléphone." },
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
    name: { en: "Desk mat", fr: "Tapis de bureau" },
    plural: { en: "Desk mats", fr: "Tapis de bureau" },
    price: 38,
    option: {
      label: { en: "Size", fr: "Dimensions" },
      prompt: { en: "Choose a size first.", fr: "Choisissez d’abord des dimensions." },
      groups: [{ label: "Size", values: ["90 × 40 cm"] }],
    },
  },
];

type DesignData = {
  id: DesignId;
  /** A product name: the same in every language. */
  name: string;
  world: World;
  line: Text;
  /** Used in alt text, after "printed with" or "avec". */
  depicts: Text;
  ground: "black" | "bone";
  source: {
    title: Text;
    maker: Text;
    date: Text;
    held: Text;
    note: Text;
    width: number;
    height: number;
  };
};

const same = (text: string): Text => ({ en: text, fr: text });

const WELLCOME: Text = {
  en: "Held by the Wellcome Collection.",
  fr: "Conservée à la Wellcome Collection.",
};
const CLEVELAND: Text = {
  en: "Held by the Cleveland Museum of Art.",
  fr: "Conservée au Cleveland Museum of Art.",
};

const designData: DesignData[] = [
  {
    id: "long-commute",
    name: "Long Commute",
    world: "fantasy",
    line: {
      en: "A knight rides through a ravine with Death beside him and the Devil behind. He does not look up.",
      fr: "Un chevalier traverse un ravin, la Mort à ses côtés et le Diable derrière lui. Il ne lève pas les yeux.",
    },
    depicts: {
      en: "an armoured knight on horseback, with Death and the Devil close by",
      fr: "un chevalier en armure à cheval, la Mort et le Diable tout près de lui",
    },
    ground: "black",
    source: {
      title: { en: "Knight, Death, and the Devil", fr: "Le Chevalier, la Mort et le Diable" },
      maker: same("Albrecht Dürer"),
      date: same("1513"),
      held: CLEVELAND,
      note: {
        en: "Death is the one holding the hourglass. The Devil has the snout and the single curved horn.",
        fr: "La Mort est celle qui tient le sablier. Le Diable a un groin et une seule corne recourbée.",
      },
      width: 854,
      height: 1100,
    },
  },
  {
    id: "bad-company",
    name: "Bad Company",
    world: "fantasy",
    line: {
      en: "A crowd of demons drags a hermit into the sky and beats him with sticks. He looks mildly inconvenienced.",
      fr: "Une foule de démons emporte un ermite dans les airs et le roue de coups de bâton. Il a l’air vaguement contrarié.",
    },
    depicts: {
      en: "a bearded hermit carried through the air by clawed, winged demons",
      fr: "un ermite barbu emporté dans les airs par des démons ailés et griffus",
    },
    ground: "bone",
    source: {
      title: { en: "The Temptation of St. Anthony", fr: "La Tentation de saint Antoine" },
      maker: same("Martin Schongauer"),
      date: { en: "1470s", fr: "années 1470" },
      held: CLEVELAND,
      note: {
        en: "Look closely and the demons are assembled from real animals: scales, beaks, spines and bat wings.",
        fr: "De près, les démons sont assemblés à partir de vrais animaux\u00a0: écailles, becs, épines et ailes de chauve-souris.",
      },
      width: 831,
      height: 1100,
    },
  },
  {
    id: "pool-party",
    name: "Pool Party",
    world: "fantasy",
    line: {
      en: "Sea monsters settle an argument with their fists and one very large bone.",
      fr: "Des monstres marins règlent un désaccord à coups de poing, et avec un très gros os.",
    },
    depicts: {
      en: "muscular sea monsters brawling in the waves",
      fr: "des monstres marins musclés qui se battent dans les vagues",
    },
    ground: "bone",
    source: {
      title: { en: "Sea monsters fighting", fr: "Combat de monstres marins" },
      maker: same("Salvator Rosa"),
      date: { en: "17th century", fr: "XVIIe siècle" },
      held: WELLCOME,
      note: {
        en: "An etching, drawn fast with a needle. His signature is in the bottom right corner.",
        fr: "Une eau-forte, tracée vite à la pointe. La signature de l’artiste est en bas à droite.",
      },
      width: 1669,
      height: 1100,
    },
  },
  {
    id: "house-call",
    name: "House Call",
    world: "science",
    line: {
      en: "A plague doctor in full uniform: leather robe, crystal eyes, a long beak stuffed with perfume. He is here to help.",
      fr: "Un médecin de la peste en grande tenue\u00a0: robe de cuir, yeux de cristal, long bec bourré de parfum. Il est là pour vous aider.",
    },
    depicts: {
      en: "a plague doctor in a long robe, brimmed hat and beaked mask",
      fr: "un médecin de la peste en longue robe, chapeau à bord et masque à bec",
    },
    ground: "black",
    source: {
      title: {
        en: "A physician in protective plague costume",
        fr: "Médecin en costume de protection contre la peste",
      },
      maker: { en: "After J. J. Manget", fr: "D’après J. J. Manget" },
      date: { en: "18th century", fr: "XVIIIe siècle" },
      held: WELLCOME,
      note: {
        en: "The beak held strong smells, because doctors believed bad air carried the plague.",
        fr: "Le bec contenait des produits très odorants, car les médecins pensaient que la peste se transmettait par le mauvais air.",
      },
      width: 634,
      height: 1100,
    },
  },
  {
    id: "overthinker",
    name: "Overthinker",
    world: "science",
    line: {
      en: "One skeleton, chin in hand, resting the other hand on somebody else’s skull. It was drawn to teach anatomy.",
      fr: "Un squelette, le menton dans une main, l’autre posée sur le crâne de quelqu’un d’autre. Il a été dessiné pour enseigner l’anatomie.",
    },
    depicts: {
      en: "a skeleton leaning on one elbow with its hand on a second skull",
      fr: "un squelette accoudé, la main posée sur un second crâne",
    },
    ground: "black",
    source: {
      title: {
        en: "A skeleton resting his right hand on a skull",
        fr: "Squelette, la main droite posée sur un crâne",
      },
      maker: { en: "John Tinney, after Vesalius", fr: "John Tinney, d’après Vésale" },
      date: same("1743"),
      held: WELLCOME,
      note: {
        en: "Copied from the anatomy book Andreas Vesalius published two hundred years earlier, in 1543.",
        fr: "Copiée du livre d’anatomie qu’André Vésale avait publié deux cents ans plus tôt, en 1543.",
      },
      width: 647,
      height: 1100,
    },
  },
  {
    id: "jump-start",
    name: "Jump Start",
    world: "science",
    line: {
      en: "Giovanni Aldini connects the recently dead to a battery to see what happens. They move.",
      fr: "Giovanni Aldini branche des morts récents sur une pile pour voir ce qui se passe. Ils bougent.",
    },
    depicts: {
      en: "gentlemen scientists applying electric current to bodies on tables",
      fr: "des savants en costume qui font passer un courant électrique dans des corps allongés sur des tables",
    },
    ground: "bone",
    source: {
      title: same("Essai théorique et expérimental sur le galvanisme"),
      maker: same("Giovanni Aldini"),
      date: same("1804"),
      held: WELLCOME,
      note: {
        en: "A plate from his own book on the subject. Frankenstein was published fourteen years later.",
        fr: "Une planche de son propre livre sur le sujet. Frankenstein est paru quatorze ans plus tard.",
      },
      width: 1446,
      height: 1100,
    },
  },
];

/** What the photos show, for people who cannot see them. */
const altTexts: Record<Lang, (d: DesignData, o: ObjectData) => { title: string; alt: string; closeUpAlt: string }> = {
  en: (d, o) => {
    const noun = o.name.en.toLowerCase();
    return {
      title: `${d.name} ${noun}`,
      alt: `${d.ground === "black" ? "Black" : "Bone-white"} ${noun} printed with ${d.depicts.en}`,
      closeUpAlt: `Close view of the ${noun}, showing ${d.depicts.en}`,
    };
  },
  fr: (d, o) => {
    const black = o.id === "phone-case" ? "noire" : "noir";
    return {
      title: `${o.name.fr} ${d.name}`,
      alt: `${o.name.fr} ${d.ground === "black" ? black : "blanc os"} avec ${d.depicts.fr}`,
      closeUpAlt: `Gros plan sur l’impression, montrant ${d.depicts.fr}`,
    };
  },
};

const WIDE: ObjectId = "desk-mat";
export const isWide = (id: ObjectId) => id === WIDE;

export type ShopFilter = { object?: ObjectId; design?: DesignId; world?: World };

/** The whole catalogue in one language. */
function makeCatalog(lang: Lang) {
  const money = new Intl.NumberFormat(locales[lang], {
    style: "currency",
    currency: brand.currency,
    trailingZeroDisplay: "stripIfInteger",
  });
  const formatPrice = (n: number) => money.format(n);

  const inWorld = (w: World) => ({ name: worldTexts[w].name[lang], line: worldTexts[w].line[lang] });
  const worlds = { fantasy: inWorld("fantasy"), science: inWorld("science") };

  const objects = objectData.map((o) => ({
    id: o.id,
    name: o.name[lang],
    plural: o.plural[lang],
    price: o.price,
    option: { label: o.option.label[lang], prompt: o.option.prompt[lang], groups: o.option.groups },
  }));

  const designs = designData.map((d) => ({
    id: d.id,
    name: d.name,
    world: d.world,
    line: d.line[lang],
    depicts: d.depicts[lang],
    source: {
      title: d.source.title[lang],
      maker: d.source.maker[lang],
      date: d.source.date[lang],
      held: d.source.held[lang],
      note: d.source.note[lang],
      width: d.source.width,
      height: d.source.height,
    },
  }));

  const products = designs.flatMap((design, d) =>
    objects.map((object, o) => {
      const slug = `${design.id}-${object.id}`;
      return {
        slug,
        href: langPath(lang, `/products/${slug}`),
        design,
        object,
        price: formatPrice(object.price),
        image: `/products/${slug}.webp`,
        closeUp: `/products/${slug}-close.webp`,
        ...altTexts[lang](designData[d], objectData[o]),
      };
    }),
  );
  const bySlug = new Map(products.map((p) => [p.slug, p]));

  return {
    tagline: tagline[lang],
    worlds,
    objects,
    designs,
    products,
    formatPrice,
    getProduct: (slug: string) => bySlug.get(slug),
    productFor: (design: DesignId, object: ObjectId) => bySlug.get(`${design}-${object}`)!,
    getDesign: (id: string | null | undefined) => designs.find((d) => d.id === id),
    getObject: (id: string | null | undefined) => objects.find((o) => o.id === id),
    shopHref({ object, design, world }: ShopFilter = {}) {
      const q = new URLSearchParams();
      if (object) q.set("object", object);
      if (design) q.set("design", design);
      else if (world) q.set("world", world);
      const s = q.toString();
      return langPath(lang, s ? `/shop?${s}` : "/shop");
    },
  };
}

export type Catalog = ReturnType<typeof makeCatalog>;
export type Product = Catalog["products"][number];
export type ShopObject = Catalog["objects"][number];
export type Design = Catalog["designs"][number];

export const catalogs = Object.fromEntries(langs.map((l) => [l, makeCatalog(l)])) as Record<Lang, Catalog>;

/* Below: the same in every language. */

const prices = new Map(catalogs.en.products.map((p) => [p.slug, p.object.price]));
/** Undefined when the product is no longer in the catalogue. */
export const priceOf = (slug: string) => prices.get(slug);
export const productSlugs = [...prices.keys()];

export const getWorld = (id: string | null | undefined): World | undefined => worldIds.find((w) => w === id);

export const onlyOption = (o: ShopObject) => {
  const all = o.option.groups.flatMap((g) => g.values);
  return all.length === 1 ? all[0] : undefined;
};
