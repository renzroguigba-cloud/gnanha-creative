export const LOVABLE_MEDIA_ORIGIN = "https://gnanha-cadorelle.lovable.app";

/** Serve authentic media directly from Lovable on every deployment, including Vercel. */
export function directMediaUrl(url: string) {
  return url.startsWith("/__l5e/") ? `${LOVABLE_MEDIA_ORIGIN}${url}` : url;
}
