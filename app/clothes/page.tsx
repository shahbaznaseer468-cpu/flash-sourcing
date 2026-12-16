import CategoryPage from "@/components/category-page";
import { getCategoryBySlug } from "@/lib/catalog";

const category = getCategoryBySlug("clothes");

export const metadata = {
  title: "Clothes Sourcing | Flash Sourcing",
  description:
    "Explore apparel, fabrics and clothing options for your business. Share your preferred materials, sizing, target quantities and customization requirements.",
};

export default function Page() {
  return <CategoryPage category={category} />;
}
