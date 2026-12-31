import type { Metadata } from "next";

import { Header } from "../../components/Header";
import { NightSky } from "../../components/NightSky";

// Holding page. When the first post is ready, replace it and remove `robots`.
export const metadata: Metadata = {
  title: "Blog, coming soon",
  description: "Janani Gopal's blog is on its way.",
  alternates: { canonical: "/blog" },
  robots: { index: false },
};

export default function BlogPage() {
  return (
    <main>
      <NightSky>
        <Header />
        <div className="intro wrap">
          <h1>Blog coming soon.</h1>
          <p>I&apos;m writing the first posts now. Until they&apos;re ready, the sky is yours to paint.</p>
          <div className="actions">
            <a className="button" href="/#work">See my work</a>
            <a className="plain" href="/#art">See my art</a>
          </div>
        </div>
      </NightSky>
    </main>
  );
}
