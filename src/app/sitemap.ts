import type { MetadataRoute } from "next";

import { artGroups, projects } from "../constants/constants";
import { SITE_URL } from "../lib/site";

// The pictures are listed too, so the artwork can turn up in Google Images.
export default function sitemap(): MetadataRoute.Sitemap {
  const pictures = [...artGroups.flatMap((g) => g.pieces), ...projects.map((p) => p.cover)];
  return [{ url: SITE_URL, images: pictures.map((p) => SITE_URL + p.src) }];
}
