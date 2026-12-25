import { ButtonLink } from "@/components/Button";
import HeroSearch from "@/components/HeroSearch";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="notfound"><div className="container">
      <h1 className="h1">We couldn&rsquo;t find that page</h1>
      <p className="lead">It may have moved. Search for the equipment, or start from the catalogue.</p>
      <HeroSearch />
      <div className="actions"><ButtonLink href="/products" variant="secondary">See all equipment</ButtonLink></div>
    </div></section>
  );
}
