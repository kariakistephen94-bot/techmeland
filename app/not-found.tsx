import { ButtonLink } from "@/components/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container">
        <p className="eyebrow">Error 404</p>
        <h1 className="h1">We couldn’t find that page.</h1>
        <p className="lead">The page may have moved, or the link may be out of date. The catalogue is a good place to start again.</p>
        <div className="notfound__actions">
          <ButtonLink href="/products">Explore Products</ButtonLink>
          <ButtonLink href="/" variant="secondary" arrow={false}>
            Back to Home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
