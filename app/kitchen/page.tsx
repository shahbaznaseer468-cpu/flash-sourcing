import CategoryPage from "@/components/category-page";
import { getCategoryBySlug } from "@/lib/catalog";

const category = getCategoryBySlug("kitchen");

export const metadata = {
  title: "Kitchen Products Sourcing | Flash Sourcing",
  description:
    "Explore kitchenware, cookware, utensils and practical home essentials for business needs.",
};

export default function Page() {
  return <CategoryPage category={category} />;
}
