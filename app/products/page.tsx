import type { Metadata } from "next";
import { Suspense } from "react";
import ProductExplorer from "@/components/ProductExplorer";
import { CtaBand, PageHero } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse Techmeland's medical equipment catalogue: diagnostic, patient monitoring, surgical, laboratory, imaging, respiratory equipment, hospital furniture and consumables.",
};

function ExplorerSkeleton() {
  return (
    <div className="pgrid" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="pcard pcard--skeleton">
          <div className="pcard__media" />
          <div className="pcard__body">
            <span />
            <span />
            <span />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Catalogue"
        title="Medical equipment, organised for fast discovery."
        lead="Search the range or filter by category. When you find what you need, request a quote and we will confirm models, specifications and availability."
        crumbs={[{ label: "Products" }]}
      />
      <section className="section section--tight">
        <div className="container">
          <Suspense fallback={<ExplorerSkeleton />}>
            <ProductExplorer />
          </Suspense>
          <p className="disclaimer">
            Listings are representative of the equipment types Techmeland supplies. Product imagery is illustrative;
            exact models and specifications are confirmed at quotation.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
