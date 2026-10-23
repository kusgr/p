import Link from "next/link";
import { Container } from "./Container";

export function Header() {
  return (
    <header className="site-header">
      <Container className="header-inner">
        <Link className="brand" href="/" aria-label="India Metro Guide home">
          India Metro Guide
        </Link>
        <form className="search-field" role="search">
          <label className="sr-only" htmlFor="station-search">Search a station or route</label>
          <input id="station-search" type="search" placeholder="Search station or route" disabled />
        </form>
      </Container>
    </header>
  );
}
