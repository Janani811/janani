import { execSync } from "node:child_process";
import type { MetadataRoute } from "next";

import { artGroups, projects } from "../constants/constants";
import { SITE_URL } from "../lib/site";

// When the site last changed: the date of its last commit. Left out if git isn't available.
const lastModified = () => {
  try {
    return execSync("git log -1 --format=%cs -- src public", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim() || undefined;
  } catch {
    return undefined;
  }
};

// The pictures are listed too, so the artwork can turn up in Google Images.
export default function sitemap(): MetadataRoute.Sitemap {
  const pictures = [...artGroups.flatMap((g) => g.pieces), ...projects.map((p) => p.cover)];
  return [{ url: SITE_URL, lastModified: lastModified(), images: pictures.map((p) => SITE_URL + p.src) }];
}
