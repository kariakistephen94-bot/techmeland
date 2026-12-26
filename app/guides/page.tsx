import { GuideCard } from "@/components/Cards";
import JsonLd from "@/components/JsonLd";
import { CtaBand, PageHero } from "@/components/Sections";
import { guides } from "@/lib/guides";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({ title: "Medical Equipment Buying Guides", description: `Practical guides to choosing hospital beds, patient monitors and clinic equipment in ${site.country}: what to compare, what to measure and what to ask.`, path: "/guides" });

export default function GuidesPage() {
  const crumbs = [{ label: "Buying guides" }];
  return (
    <>
      <PageHero title="Buying guides" lead="Plain advice on choosing equipment that suits your patients, your rooms and your power supply." crumbs={crumbs} />
      <section className="section section--tight"><div className="container pgrid guides">{guides.map((g) => <GuideCard key={g.slug} guide={g} heading="h2" />)}</div></section>
      <CtaBand />
      <JsonLd graph={[breadcrumbLd(crumbs, "/guides")]} />
    </>
  );
}
