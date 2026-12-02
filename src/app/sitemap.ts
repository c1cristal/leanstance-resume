import { execFileSync } from "node:child_process";

import type { MetadataRoute } from "next";

import { en } from "@/content/en";
import { BASE_PATH } from "@/content/locales";

export const dynamic = "force-static";

// When the site last changed: the date of the latest commit, or the build date where git is not available.
function lastModified() {
  try {
    const date = new Date(execFileSync("git", ["log", "-1", "--format=%cI"], { encoding: "utf8" }).trim());
    if (!Number.isNaN(date.getTime())) return date;
  } catch {
    // No git here (for example a build from a plain download), so the build date is used.
  }
  return new Date();
}

// The two language versions of the one page, each pointing at the other, with English as the default.
// Search engines ignore changeFrequency and priority, so only the pages, their languages and the date are listed.
export default function sitemap(): MetadataRoute.Sitemap {
  const root = `${en.site.url}${BASE_PATH}`;
  const languages = { en: `${root}/`, no: `${root}/no/`, "x-default": `${root}/` };
  const modified = lastModified();
  return [
    { url: languages.en, lastModified: modified, alternates: { languages } },
    { url: languages.no, lastModified: modified, alternates: { languages } },
  ];
}
