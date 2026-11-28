import type { Metadata } from "next";
import { QuoteForm } from "@/components/Forms";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { PageHero } from "@/components/Sections";
import SmartImage from "@/components/SmartImage";
import { getCategory, getProduct } from "@/lib/data";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Request a tailored quotation for medical equipment from Techmeland.",
};

const steps = [
  { title: "Submit your request", text: "Tell us the product, quantity and anything specific to your facility." },
  { title: "We review and advise", text: "Our team matches your requirements to suitable options." },
  { title: "Receive your quotation", text: "You get pricing, availability and delivery details to review." },
];

type Props = { searchParams: Promise<{ product?: string | string[] }> };

export default async function QuotePage({ searchParams }: Props) {
  const { product: raw } = await searchParams;
  const slug = Array.isArray(raw) ? raw[0] : raw || "";
  const product = getProduct(slug);
  const preset = product ? product.slug : slug === "other" || slug === "multiple" ? slug : "";

  return (
    <>
      <PageHero
        eyebrow="Request a quote"
        title="Tell us what you need."
        lead="Complete the form and our team will respond with suitable options, availability and a tailored quotation."
        crumbs={[{ label: "Request a Quote" }]}
      />
      <section className="section section--tight">
        <div className="container enquiry">
          <Reveal className="enquiry__intro">
            {product && (
              <div className="selected">
                <div className="selected__img">
                  <SmartImage id={product.image} alt="" sizes="96px" />
                </div>
                <div>
                  <span className="details__label">You are enquiring about</span>
                  <strong>{product.name}</strong>
                  <small>{getCategory(product.category)?.name}</small>
                </div>
              </div>
            )}
            <h2 className="h3">How it works</h2>
            <ol className="minis">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <ul className="ticks ticks--muted">
              <li>
                <Icon name="check" size={16} />
                No obligation to purchase
              </li>
              <li>
                <Icon name="check" size={16} />
                Request one item or equipment for a whole facility
              </li>
            </ul>
          </Reveal>
          <Reveal className="panel" delay={100}>
            <h2 className="h3">Quote request</h2>
            <QuoteForm defaultProduct={preset} key={preset} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
