import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ExternalLink, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import screenshot from "@/assets/temoignage-warren.jpg.asset.json";
import { TESTIMONIAL_VIDEOS, WRITTEN_TESTIMONIALS } from "@/lib/testimonials";
import { directMediaUrl } from "@/lib/media";
import { SectionHeading } from "./Reveal";

const warrenScreenshotUrl = directMediaUrl(screenshot.url);

export function TestimonialsSection() {
  const [mediaViewport, mediaCarousel] = useEmblaCarousel({ align: "start", loop: false });
  const [commentViewport, commentCarousel] = useEmblaCarousel({ align: "start", loop: true });

  return (
    <section className="section-space" aria-label="Témoignages">
      <div className="site-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="La parole à mes clients" title="Témoignages" />
          <div className="flex gap-2">
            <Button size="icon" aria-label="Témoignage précédent" title="Témoignage précédent" onClick={() => mediaCarousel?.scrollPrev()}><ArrowLeft /></Button>
            <Button size="icon" aria-label="Témoignage suivant" title="Témoignage suivant" onClick={() => mediaCarousel?.scrollNext()}><ArrowRight /></Button>
          </div>
        </div>
        <div ref={mediaViewport} className="mt-12 overflow-hidden" aria-label="Témoignages clients authentiques" aria-roledescription="carrousel">
          <div className="-ml-6 flex touch-pan-y">
            <div className="testimonial-media-slide">
              <figure>
                <a href={warrenScreenshotUrl} target="_blank" rel="noopener noreferrer" aria-label="Voir le témoignage WhatsApp de Warren Adjovi en grand">
                  <img src={warrenScreenshotUrl} alt="Message WhatsApp de Warren Adjovi remerciant Gnanha Cadorelle Waldelle pour son portfolio professionnel, fluide et fidèle à son image." width={720} height={1179} loading="lazy" decoding="async" className="aspect-[9/16] w-full object-contain" />
                </a>
                <figcaption className="border-t border-border py-5">
                  <p className="font-medium">Warren Adjovi</p>
                  <p className="mt-1">Monteur vidéo professionnel · WhatsApp</p>
                </figcaption>
              </figure>
            </div>
            {TESTIMONIAL_VIDEOS.map((item) => (
              <div key={item.video} className="testimonial-media-slide">
                <figure>
                  <video controls playsInline preload="metadata" poster={item.poster} aria-label={item.title} className="aspect-[9/16] w-full object-contain">
                    <source src={item.video} type="video/mp4" />
                    <source src={item.compatible} type="video/webm" />
                    <a href={item.video}>Voir la vidéo</a>
                  </video>
                  <figcaption className="border-t border-border py-5">
                    <p>{item.title}</p>
                    <a href={item.video} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 font-medium text-primary">
                      Ouvrir la vidéo dans un nouvel onglet <ExternalLink className="h-4 w-4" aria-hidden />
                    </a>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>
        {WRITTEN_TESTIMONIALS.length > 0 && (
          <>
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
              <h3 className="text-2xl">Avis clients</h3>
              <div className="flex gap-2">
                <Button size="icon" aria-label="Commentaire précédent" title="Commentaire précédent" onClick={() => commentCarousel?.scrollPrev()}><ArrowLeft /></Button>
                <Button size="icon" aria-label="Commentaire suivant" title="Commentaire suivant" onClick={() => commentCarousel?.scrollNext()}><ArrowRight /></Button>
              </div>
            </div>
            <div ref={commentViewport} className="mt-6 overflow-hidden" aria-label="Avis clients" aria-roledescription="carrousel">
              <div className="-ml-6 flex touch-pan-y">
                {WRITTEN_TESTIMONIALS.map((item) => (
                  <div key={item.id} className="testimonial-slide">
                    <figure className="sample-comment">
                      <div className="flex items-center gap-1" aria-label={`Note ${item.rating} sur 5`}>
                        {[1, 2, 3, 4, 5].map((n) => <Star key={n} aria-hidden className="h-4 w-4" fill={n <= Math.floor(item.rating) ? "currentColor" : "none"} strokeWidth={1.5} />)}
                      </div>
                      <blockquote className="mt-4">« {item.text} »</blockquote>
                      <figcaption className="mt-5">
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm">{item.role} · {item.company} · {item.location}</p>
                      </figcaption>
                    </figure>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
