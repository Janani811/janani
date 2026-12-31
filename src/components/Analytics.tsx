import Script from "next/script";

import { GOOGLE_ANALYTICS_ID, SITE_URL } from "../lib/site";

// The EU, EEA, UK and Switzerland require consent before analytics cookies, so there it counts without them.
const NO_COOKIES = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" ");

// Google Analytics, on the live site only: local work and preview deploys are not counted.
export const Analytics = () =>
  GOOGLE_ANALYTICS_ID && (
    <Script id="google-analytics">
      {`if (location.origin === ${JSON.stringify(SITE_URL)}) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
  gtag("consent", "default", { analytics_storage: "denied", region: ${JSON.stringify(NO_COOKIES)} });
  gtag("js", new Date());
  gtag("config", ${JSON.stringify(GOOGLE_ANALYTICS_ID)});
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + ${JSON.stringify(GOOGLE_ANALYTICS_ID)};
  document.head.appendChild(s);
}`}
    </Script>
  );
