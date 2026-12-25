import Icon from "./Icon";

/** A plain form, so search works before (or without) JavaScript. */
export default function HeroSearch() {
  return (
    <form action="/products" className="herosearch" role="search">
      <Icon name="search" />
      <input type="search" name="q" placeholder="What do you need?" aria-label="Search equipment" autoComplete="off" />
      <button type="submit" className="btn btn--primary">Search</button>
    </form>
  );
}
