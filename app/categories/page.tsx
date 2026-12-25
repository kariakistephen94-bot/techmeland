import { CategoryCard } from "@/components/Cards";
import JsonLd from "@/components/JsonLd";
import { CtaBand, PageHero } from "@/components/Sections";
import { getProducts } from "@/lib/catalogue";
import { categories, productsIn } from "@/lib/data";
import { breadcrumbLd, itemListLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Medical Equipment Categories: Shop by Department",
  description: "Find medical equipment by department: diagnostics, patient monitoring, theatre, hospital furniture, laboratory, imaging, respiratory care and consumables.",
  path: "/categories",
});

export const revalidate = 300;

export default async function CategoriesPage() {
  const products = await getProducts();
  const crumbs = [{ label: "Categories" }];
  return (
    <>
      <PageHero title="Equipment by department" lead="Choose a department to see its equipment and what to check before you buy." crumbs={crumbs} />
      <section className="section section--tight"><div className="container"><h2 className="sr-only">All categories</h2><div className="catgrid">{categories.map((c) => <CategoryCard key={c.slug} category={c} items={productsIn(c.slug, products)} />)}</div></div></section>
      <CtaBand />
      <JsonLd graph={[breadcrumbLd(crumbs, "/categories"), itemListLd("Medical equipment categories", categories.map((c) => ({ name: c.name, path: `/categories/${c.slug}` })))]} />
    </>
  );
}
