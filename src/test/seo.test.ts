import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { pageHead, PUBLIC_SITE_URL, SITE } from "@/lib/site";
import { LOVABLE_MEDIA_ORIGIN, TESTIMONIAL_VIDEOS } from "@/lib/testimonials";

describe("Crawler discovery", () => {
  it("references the Vercel sitemap while preserving all crawler permissions", () => {
    const robots = readFileSync("public/robots.txt", "utf8");
    expect(robots.match(/^Sitemap: .+$/gm)).toEqual([
      "Sitemap: https://gnanha-cadorelle.vercel.app/sitemap.xml",
    ]);
    expect(robots.match(/^Disallow:\s*\/$/gm)).toBeNull();
    for (const crawler of ["Googlebot", "Bingbot", "Twitterbot", "facebookexternalhit", "*"]) {
      expect(robots).toContain(`User-agent: ${crawler}\nAllow: /`);
    }
  });
});

describe("Official identity and search metadata", () => {
  it("uses the official full name", () => {
    expect(SITE.fullName).toBe("Gnanha Cadorelle Waldelle");
    expect(SITE.brand).toBe("Gnanha Cadorelle Waldelle");
    expect(SITE.shortBrand).toBe("Gnanha Cadorelle");
  });

  it.each([
    ["/", "https://gnanha-cadorelle.vercel.app"],
    ["/a-propos", "https://gnanha-cadorelle.vercel.app/a-propos"],
    ["/services", "https://gnanha-cadorelle.vercel.app/services"],
    ["/realisations", "https://gnanha-cadorelle.vercel.app/realisations"],
    ["/faq", "https://gnanha-cadorelle.vercel.app/faq"],
    ["/contact", "https://gnanha-cadorelle.vercel.app/contact"],
    ["/mentions-legales", "https://gnanha-cadorelle.vercel.app/mentions-legales"],
  ])("uses the full Vercel URL for canonical and og:url on %s", (path, expected) => {
    const head = pageHead("Titre", "Description", path);
    expect(PUBLIC_SITE_URL).toBe("https://gnanha-cadorelle.vercel.app");
    expect(head.links).toEqual([{ rel: "canonical", href: expected }]);
    expect(head.meta).toContainEqual({ property: "og:url", content: expected });
    expect(head.meta).not.toContainEqual({ name: "robots", content: "noindex" });
  });
});

describe("Authentic testimonial video delivery", () => {
  it("keeps the two real videos on their direct Lovable origin", () => {
    expect(TESTIMONIAL_VIDEOS).toHaveLength(2);
    expect(TESTIMONIAL_VIDEOS.map((item) => item.video)).toEqual([
      `${LOVABLE_MEDIA_ORIGIN}/__l5e/assets-v1/ccdd952b-03e4-426b-b340-b94c1f6911e9/temoignage-client-1.mp4`,
      `${LOVABLE_MEDIA_ORIGIN}/__l5e/assets-v1/1d9b1848-b40f-4e6e-8e9c-1ca4b821786c/temoignage-client-2.mp4`,
    ]);
    expect(TESTIMONIAL_VIDEOS.every((item) => item.compatible.startsWith(`${LOVABLE_MEDIA_ORIGIN}/__l5e/`))).toBe(true);
    expect(TESTIMONIAL_VIDEOS.every((item) => item.poster.startsWith(`${LOVABLE_MEDIA_ORIGIN}/__l5e/`))).toBe(true);
  });
});
