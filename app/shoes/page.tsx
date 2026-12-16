import CategoryPage from "@/components/category-page";
import { getCategoryBySlug } from "@/lib/catalog";

const category = getCategoryBySlug("shoes");

export const metadata = {
  title: "Shoes Sourcing | Flash Sourcing",
  description:
    "Explore footwear options for retail, workwear, sport and everyday use. Share your size range, materials, style references and quantity requirements.",
};

export default function Page() {
  return <CategoryPage category={category} />;
}
