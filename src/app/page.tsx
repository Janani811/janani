import type { Metadata } from "next";
import Image from "next/image";

import { ArtBook } from "../components/ArtBook";
import { Career } from "../components/Career";
import { Header } from "../components/Header";
import { NightSky } from "../components/NightSky";
import { PaintOn } from "../components/PaintOn";
import { Work } from "../components/Work";
import { employers, profile, skillGroups } from "../constants/constants";
import { SITE_URL } from "../lib/site";
import portrait from "../../public/profile-photo.jpg";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const external = { target: "_blank", rel: "noopener noreferrer" };

const socials = [
  { label: "LinkedIn", href: profile.socials.linkedin },
  { label: "GitHub", href: profile.socials.github },
  { label: "X", href: profile.socials.twitter },
];

// Tells search engines whose site this is
const about = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: profile.name, inLanguage: "en" },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#page`,
      url: SITE_URL,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: profile.name,
        jobTitle: profile.role,
        description: profile.tagline,
        url: SITE_URL,
        image: SITE_URL + portrait.src,
        sameAs: socials.map((s) => s.href),
        worksFor: { "@type": "Organization", name: employers[0].company },
        knowsAbout: skillGroups.flatMap((g) => g.skills),
      },
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(about).replace(/</g, "\\u003c") }} />
      <a className="skip" href="#work">Skip to content</a>

      <PaintOn />
      <NightSky swing>
        <Header />
        <div className="intro wrap">
          <h1>{profile.headline}</h1>
          <p>{profile.tagline}</p>
          <div className="actions">
            <a className="button" href="#work">See my work</a>
            {profile.resume && <a className="button ghost" href={profile.resume} {...external}>Resume</a>}
          </div>
        </div>
      </NightSky>

      <main>
        <Work />
        <ArtBook />

        <Career />

        <section id="about">
          <div className="wrap">
            <h2 data-paint="">About me</h2>
            <div className="day-night" data-paint="">
              <div className="day">
                <h3>{profile.day.title}</h3>
                <p>{profile.day.text}</p>
                <dl>
                  {skillGroups.map((group) => (
                    <div key={group.category}>
                      <dt>{group.category}</dt>
                      <dd>{group.skills.join(", ")}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <Image src={portrait} alt={`Portrait of ${profile.name}`} sizes="320px" />
              <div className="night">
                <h3>{profile.night.title}</h3>
                <p>{profile.night.text}</p>
                <ul>
                  {profile.night.facts.map((fact) => <li key={fact}>{fact}</li>)}
                </ul>
                <a href="#art">Open my art album</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <h2 data-paint="">Have something to build?</h2>
          <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
          <ul>
            {socials.map(({ label, href }) => (
              <li key={label}><a href={href} {...external}>{label}</a></li>
            ))}
          </ul>
          <p>© {new Date().getFullYear()} {profile.name}</p>
        </div>
      </footer>
    </>
  );
}
