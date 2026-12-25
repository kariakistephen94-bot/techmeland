import { Suspense } from "react";
import { ProductGrid } from "@/components/Cards";
import JsonLd from "@/components/JsonLd";
import ProductExplorer, { CategoryNav } from "@/components/ProductExplorer";
import { CtaBand, PageHero } from "@/components/Sections";
import { getProducts } from "@/lib/catalogue";
import { breadcrumbLd, itemListLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: `Hospital & Medical Equipment for Sale in ${site.country}`,
  description: "Browse hospital beds, patient monitors, ultrasound machines, laboratory equipment, theatre equipment and consumables. Request a price for any item.",
  path: "/products",
});

export const revalidate = 300;

export default async function ProductsPage() {
  const products = await getProducts();
  const crumbs = [{ label: "Products" }];
  return (
    <>
      <PageHero title="Hospital and medical equipment" lead="Search the catalogue or choose a department. Models, specifications and prices are confirmed in your quotation." crumbs={crumbs}>
        <CategoryNav />
      </PageHero>
      <section className="section section--tight">
        <div className="container">
          {/* The fallback is the full catalogue, so the page's HTML always contains every product. */}
          <Suspense fallback={<ProductGrid products={products} heading="h2" />}><ProductExplorer products={products} /></Suspense>
        </div>
      </section>
      <CtaBand />
      <JsonLd graph={[breadcrumbLd(crumbs, "/products"), itemListLd("Medical equipment", products.map((p) => ({ name: p.name, path: `/products/${p.slug}` })))]} />
    </>
  );
}
