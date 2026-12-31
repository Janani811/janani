"use client";

import { useEffect } from "react";
import Script from "next/script";

import { profile } from "../constants/constants";
import { GOOGLE_TAG_MANAGER_ID, SITE_URL } from "../lib/site";
import { track } from "../lib/track";

// The EU, EEA, UK and Switzerland require consent before analytics cookies, so there it counts without them.
const NO_COOKIES = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" ");

const socials: Record<string, string> = {
  [profile.socials.linkedin]: "linkedin",
  [profile.socials.github]: "github",
  [profile.socials.twitter]: "x",
};

// One listener for the whole page, so a click is never counted twice.
const onClick = (e: MouseEvent) => {
  const link = (e.target as Element).closest?.("a[href]");
  if (!link) return;
  const href = link.getAttribute("href")!;
  const button_location = link.closest("header") ? "header" : link.closest("footer") ? "footer" : (link.closest("section[id]")?.id ?? "intro");
  const project = link.closest<HTMLElement>("[data-project]")?.dataset.project;
  if (href.startsWith("mailto:")) track("click_email", { button_location, link_type: "email" });
  else if (project) track("click_project", { button_location, project_name: project, link_type: link.textContent!.toLowerCase().replace(/ /g, "_") });
  else if (socials[href]) track("click_social", { button_location, link_type: socials[href] });
  else if (profile.resume && href === profile.resume) track("click_resume", { button_location, link_type: "resume" });
};

// Google Tag Manager, on the live site only: local work and preview deploys are not counted.
export const Analytics = () => {
  useEffect(() => {
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!/^GTM-[A-Z0-9]+$/.test(GOOGLE_TAG_MANAGER_ID)) return null;
  return (
    <Script id="google-tag-manager">
      {`(function (w, d) {
  if (w.location.origin !== ${JSON.stringify(SITE_URL)}) return;
  w.dataLayer = w.dataLayer || [];
  function gtag() { w.dataLayer.push(arguments); }
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
  gtag("consent", "default", { analytics_storage: "denied", region: ${JSON.stringify(NO_COOKIES)} });
  w.dataLayer.push({ page_type: w.location.pathname === "/" ? "home" : w.location.pathname.split("/")[1] });
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  var s = d.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_MANAGER_ID}";
  d.head.appendChild(s);
})(window, document);`}
    </Script>
  );
};
