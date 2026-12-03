import video1 from "@/assets/temoignage-client-1.mp4.asset.json";
import video2 from "@/assets/temoignage-client-2.mp4.asset.json";
import compatible1 from "@/assets/temoignage-client-1.webm.asset.json";
import compatible2 from "@/assets/temoignage-client-2.webm.asset.json";
import poster1 from "@/assets/VID-20260412-WA0032.mp4-poster.jpg.asset.json";
import poster2 from "@/assets/VID-20260311-WA0073.mp4-poster.jpg.asset.json";

export type WrittenTestimonial = {
  id: number;
  name: string;
  role: string;
  company: string;
  location: string;
  rating: 4.5 | 5;
  text: string;
};

// Add only genuine written client reviews here. The section stays hidden while empty.
export const WRITTEN_TESTIMONIALS: WrittenTestimonial[] = [];

export const LOVABLE_MEDIA_ORIGIN = "https://gnanha-cadorelle.lovable.app";

function directMediaUrl(url: string) {
  return url.startsWith("/__l5e/") ? `${LOVABLE_MEDIA_ORIGIN}${url}` : url;
}

export const TESTIMONIAL_VIDEOS = [
  {
    video: directMediaUrl(video1.url),
    compatible: directMediaUrl(compatible1.url),
    poster: poster1.url,
    title: "Témoignage client · 01",
  },
  {
    video: directMediaUrl(video2.url),
    compatible: directMediaUrl(compatible2.url),
    poster: poster2.url,
    title: "Témoignage client · 02",
  },
] as const;
