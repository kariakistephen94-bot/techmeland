import { ButtonLink } from "@/components/Button";
import JsonLd from "@/components/JsonLd";
import { CtaBand, PageHero, SectionHead } from "@/components/Sections";
import SmartImage from "@/components/SmartImage";
import { environments, images } from "@/lib/data";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({ title: `About Techmeland: Medical Equipment Supply in ${site.country}`, description: `Techmeland helps hospitals, clinics, laboratories and diagnostic centres in ${site.country} choose and buy medical equipment. See how we work.`, path: "/about" });

const principles = [
  { title: "Start with the use", text: "We ask what the equipment is for, who will use it and where it will stand before we suggest a model." },
  { title: "Put it in writing", text: "Model, specification, price, lead time and warranty are stated in the quotation, so you can compare offers fairly." },
  { title: "Keep you informed", text: "Once you approve an order, we tell you where it is and what happens next." },
];

export default function AboutPage() {
  const crumbs = [{ label: "About" }];
  return (
    <>
      <PageHero title="We help healthcare teams buy the right equipment" lead={`Techmeland supplies medical equipment to hospitals, clinics, laboratories and diagnostic centres in ${site.country}.`} crumbs={crumbs} />
      <section className="section section--tight">
        <div className="container about">
          <div className="about__image"><SmartImage id={images.story} alt={images.storyAlt} sizes="(max-width: 900px) 92vw, 600px" priority /></div>
          <div className="prose">
            <h2>What we do</h2>
            <p>Good care depends on equipment that works when it is needed. Buying it is harder than it should be: models look alike, prices leave things out, and the wrong fitting can stop an installation.</p>
            <p>We supply equipment for diagnostics, patient monitoring, surgery, laboratories, imaging and respiratory care, along with hospital furniture and consumables. Our job is to match it to your rooms, your staff and your budget.</p>
            <ButtonLink href="/products">See the equipment</ButtonLink>
          </div>
        </div>
      </section>
      <section className="section section--tint"><div className="container"><SectionHead title="How we work" /><ul className="principles">{principles.map((p) => <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>)}</ul></div></section>
      <section className="section"><div className="container"><SectionHead title="Who we supply" /><dl className="serve">{environments.map((e) => <div key={e.key}><dt>{e.name}</dt><dd>{e.description}</dd></div>)}</dl></div></section>
      <CtaBand />
      <JsonLd graph={[breadcrumbLd(crumbs, "/about")]} />
    </>
  );
}
