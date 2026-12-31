import { profile } from "../constants/constants";

// Plain links on purpose: loading the page is what lets the browser paint one over the other.
export const Header = () => (
  <header className="top wrap">
    <a className="name" href="/">{profile.name}</a>
    <nav aria-label="Main">
      <a href="/#work">Work</a>
      <a href="/#art">Art</a>
      <a href="/#experience">Experience</a>
      <a href="/blog">Blog</a>
      <a href="/#contact">Contact</a>
    </nav>
  </header>
);
