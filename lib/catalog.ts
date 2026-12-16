export type ProductItem = {
  name: string;
  description: string;
  image: string;
};

export type CategoryConfig = {
  slug: "clothes" | "shoes" | "electronics" | "hardware" | "kitchen";
  name: string;
  shortName: string;
  serviceName: string;
  eyebrow: string;
  shortTagline: string;
  description: string;
  image: string;
  alt: string;
  products: ProductItem[];
  sourcingNote: string;
};

/**
 * CENTRAL PRODUCT CATALOG
 * -----------------------
 * To add or edit products later:
 * 1. Find the category below (clothes, shoes, electronics, hardware, kitchen).
 * 2. Add, edit, or remove an entry in its `products` array.
 * 3. Both the Home page showcase and the category page update automatically.
 */
export const CATEGORIES: CategoryConfig[] = [
  {
    slug: "clothes",
    name: "Clothes",
    shortName: "Clothes",
    serviceName: "Clothes",
    eyebrow: "Apparel sourcing",
    shortTagline: "Apparel, fabrics & custom clothing",
    description:
      "Explore apparel, fabrics and clothing options for your business. Share your preferred materials, sizing, target quantities and customization requirements so sourcing options can be discussed.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85",
    alt: "Apparel shopping and clothing selection",
    products: [
      {
        name: "Everyday Casual T-Shirts",
        description:
          "100% cotton and blended tees available for wholesale, private label, and custom printing.",
        image:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Hoodies & Fleece Wear",
        description:
          "Heavyweight and midweight hoodies with custom embroidery, labels, and color options.",
        image:
          "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Custom Denim & Trousers",
        description:
          "Tailored denim, chinos, and workwear trousers sourced to your size chart and fabric specs.",
        image:
          "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Textiles & Bulk Fabrics",
        description:
          "Cotton, polyester, linen, and specialty rolls sourced directly from verified textile mills.",
        image:
          "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=900&q=85",
      },
    ],
    sourcingNote:
      "We can start with the type of clothing, material, sizes, quantity and any customization requirements. Production capability, supplier availability and pricing are confirmed for each request.",
  },
  {
    slug: "shoes",
    name: "Shoes",
    shortName: "Shoes",
    serviceName: "Shoes",
    eyebrow: "Footwear sourcing",
    shortTagline: "Footwear for every market",
    description:
      "Explore footwear options for retail, workwear, sport and everyday use. Share your size range, materials, style references and quantity requirements for a tailored inquiry.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85",
    alt: "Athletic and casual footwear",
    products: [
      {
        name: "Running & Sport Sneakers",
        description:
          "Lightweight breathable mesh sneakers and athletic footwear for retail and activewear brands.",
        image:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Classic Casual Trainers",
        description:
          "Everyday low-top and canvas sneakers with customizable soles, colors, and branding.",
        image:
          "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Formal Leather Shoes",
        description:
          "Dress shoes and loafers in genuine or PU leather across standard international size runs.",
        image:
          "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Work & Outdoor Boots",
        description:
          "Durable boots and utility footwear designed for outdoor, industrial, and all-weather use.",
        image:
          "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=900&q=85",
      },
    ],
    sourcingNote:
      "Include your target market, size chart, material preferences, color choices and order quantity. Product availability and compliance requirements are checked before any order.",
  },
  {
    slug: "electronics",
    name: "Electronics",
    shortName: "Electronics",
    serviceName: "Electronics",
    eyebrow: "Electronics sourcing",
    shortTagline: "Gadgets, accessories & devices",
    description:
      "Explore consumer electronics and accessories for business inquiries. Share required specifications, intended use, quantities and destination so suitable options can be discussed.",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=85",
    alt: "Consumer electronics and devices",
    products: [
      {
        name: "Wireless Headphones & Earbuds",
        description:
          "Bluetooth audio headsets, TWS earbuds, and noise-canceling models with OEM packaging.",
        image:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Smartwatches & Wearables",
        description:
          "Fitness bands and smartwatches with customizable straps, dials, and retail box options.",
        image:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Chargers, Cables & Power Banks",
        description:
          "Fast-charging USB-C adapters, braided cables, and portable power banks for retail.",
        image:
          "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Bluetooth Speakers & Desk Tech",
        description:
          "Portable speakers, webcams, laptop stands, and everyday office electronics.",
        image:
          "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85",
      },
    ],
    sourcingNote:
      "For electronics, specify the model or function, technical requirements, plug or voltage needs where relevant, certifications required for your market, quantity and destination.",
  },
  {
    slug: "hardware",
    name: "Hardware",
    shortName: "Hardware",
    serviceName: "Hardware",
    eyebrow: "Tools & hardware sourcing",
    shortTagline: "Tools, components & equipment",
    description:
      "Explore tools, fittings, fasteners and general hardware product options. Send dimensions, materials, standards and intended use to help clarify your requirements.",
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=85",
    alt: "Tools and hardware equipment",
    products: [
      {
        name: "Hand Tool Sets & Wrenches",
        description:
          "Chrome-vanadium spanners, screwdrivers, pliers, and complete mechanic toolkits.",
        image:
          "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Power Drills & Workshop Tools",
        description:
          "Cordless drills, grinders, and workshop power tools tailored to your voltage standard.",
        image:
          "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Fasteners, Bolts & Fittings",
        description:
          "Stainless steel and carbon steel screws, nuts, anchors, and industrial fittings.",
        image:
          "https://images.unsplash.com/photo-1581147036324-c1c89c2c8b5c?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Safety Gear & Measuring Tools",
        description:
          "Industrial gloves, measuring tapes, laser levels, and maintenance supplies.",
        image:
          "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85",
      },
    ],
    sourcingNote:
      "Tell us the product type, measurements, material, finish, applicable standards and quantity. Technical suitability and supplier details are reviewed before purchasing.",
  },
  {
    slug: "kitchen",
    name: "Kitchen Products",
    shortName: "Kitchen",
    serviceName: "Kitchen Products",
    eyebrow: "Kitchenware sourcing",
    shortTagline: "Kitchenware & home essentials",
    description:
      "Explore kitchenware, cookware, utensils and practical home essentials for business needs. Share material preferences, dimensions, packaging and order quantities.",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=85",
    alt: "Kitchen workspace and kitchen products",
    products: [
      {
        name: "Non-Stick & Stainless Cookware",
        description:
          "Pots, frying pans, and multi-piece cookware sets with custom box packaging.",
        image:
          "https://images.unsplash.com/photo-1584990347449-a4b8c2c4b3f5?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Silicone & Steel Kitchen Utensils",
        description:
          "Spatulas, ladles, whisks, and food-grade preparation tools for home and hospitality.",
        image:
          "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Airtight Storage Containers",
        description:
          "BPA-free pantry organizers, glass jars, and stackable meal-prep containers.",
        image:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Chef Knives & Cutting Boards",
        description:
          "Stainless steel knife blocks, bamboo cutting boards, and kitchen prep accessories.",
        image:
          "https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=900&q=85",
      },
    ],
    sourcingNote:
      "Please include material, dimensions, intended use, food-contact requirements if applicable, packaging needs and quantity. Compliance and product availability are verified for the destination market.",
  },
];

export function getCategoryBySlug(slug: CategoryConfig["slug"]): CategoryConfig {
  const found = CATEGORIES.find((c) => c.slug === slug);
  if (!found) {
    throw new Error(`Unknown category slug: ${slug}`);
  }
  return found;
}
