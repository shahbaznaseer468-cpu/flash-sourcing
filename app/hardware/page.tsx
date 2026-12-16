import CategoryPage from "@/components/category-page";
import { getCategoryBySlug } from "@/lib/catalog";

const category = getCategoryBySlug("hardware");

export const metadata = {
  title: "Hardware Sourcing | Flash Sourcing",
  description:
    "Explore tools, fittings, fasteners and general hardware product options. Send dimensions, materials, standards and intended use.",
};

export default function Page() {
  return <CategoryPage category={category} />;
}
