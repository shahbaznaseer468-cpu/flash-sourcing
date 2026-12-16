import CategoryPage from "@/components/category-page";
import { getCategoryBySlug } from "@/lib/catalog";

const category = getCategoryBySlug("electronics");

export const metadata = {
  title: "Electronics Sourcing | Flash Sourcing",
  description:
    "Explore consumer electronics and accessories for business inquiries. Share required specifications, intended use, quantities and destination.",
};

export default function Page() {
  return <CategoryPage category={category} />;
}
