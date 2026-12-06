import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedHeading } from "./AnimatedHeading";
import { recommendProject } from "@/lib/recommendation.functions";
import { projectBriefSchema, recommendedService, type Recommendation } from "@/lib/recommendation";
import { CATALOGUE_SERVICE, PRICING_NOTICE } from "@/lib/site";

export function ProjectRecommendation() {
  const [brief, setBrief] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Recommendation | null>(null);
  const recommend = useServerFn(recommendProject);
  const service = result ? recommendedService(result.serviceIndex) : null;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    const parsed = projectBriefSchema.safeParse({ brief });
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Vérifiez votre description."); return; }
    setLoading(true); setError(""); setResult(null);
    try {
      const response = await recommend({ data: parsed.data });
      if (response.ok) setResult(response.recommendation);
      else setError(response.error);
    } catch {
      setError("La recommandation est momentanément indisponible. Réessayez plus tard ou contactez-moi directement.");
    } finally { setLoading(false); }
  }

  return <section className="section-space border-y border-border bg-surface" aria-labelledby="recommendation-title">
    <div className="site-container grid gap-8 lg:grid-cols-2 lg:gap-16">
      <div>
        <p className="eyebrow">Votre projet</p>
        <AnimatedHeading as="h2" className="mt-4" id="recommendation-title">Quel site pour votre activité ?</AnimatedHeading>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label htmlFor="project-brief" className="block font-medium">Décrivez votre projet</label>
          <textarea id="project-brief" value={brief} onChange={(e) => setBrief(e.target.value)} maxLength={2000} rows={6} disabled={loading} aria-describedby="brief-note recommendation-error" aria-invalid={Boolean(error)} className="w-full rounded-md border border-input bg-background p-4 text-foreground placeholder:text-muted-foreground disabled:opacity-70" placeholder="Je suis photographe et je souhaite présenter mes reportages, mes tarifs et recevoir des demandes de clients…" />
          <p id="brief-note" className="text-sm text-muted-foreground">Votre description sera transmise à l’IA pour cette recommandation. N’y indiquez pas de données sensibles.</p>
          <Button type="submit" className="btn-gold w-full sm:w-auto" disabled={loading}>
            {loading ? <><Loader2 className="animate-spin" aria-hidden /> Analyse en cours…</> : <><Sparkles aria-hidden /> Obtenir ma recommandation</>}
          </Button>
          {error && <p id="recommendation-error" role="alert" className="text-destructive">{error}</p>}
        </form>
      </div>
      <div className="min-w-0 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8" aria-live="polite" aria-busy={loading}>
        {loading && <p role="status" className="text-muted-foreground">J’examine vos objectifs et les services adaptés à votre activité…</p>}
        {result ? <div className="space-y-5 break-words">
          <p className="eyebrow">Recommandation IA</p>
          <h3 className="font-display text-2xl">{service?.title ?? "Précisons votre besoin ensemble"}</h3>
          {service && <p className="font-display text-2xl">{service.price}</p>}
          <p>{result.reason}</p>
          {service && <ul className="list-disc space-y-2 pl-5">{service.highlights.map((item) => <li key={item}>{item}</li>)}</ul>}
          {result.serviceIndex === 2 && <>
            <p>Non inclus : {CATALOGUE_SERVICE.exclusions.map((item) => item.label).join(", ")}.</p>
            <p>Livraison estimée : {CATALOGUE_SERVICE.delivery.min} à {CATALOGUE_SERVICE.delivery.max} jours ouvrés après réception des informations et photos nécessaires.</p>
          </>}
          {result.questions.length > 0 && <div><h4 className="mb-2 text-lg">À préciser ensemble</h4><ul className="list-disc space-y-2 pl-5">{result.questions.map((q) => <li key={q}>{q}</li>)}</ul></div>}
          <p className="text-sm text-muted-foreground">Suggestion indicative, à confirmer après échange. {PRICING_NOTICE}</p>
          <Button asChild className="btn-gold"><Link to="/contact">Discuter de mon projet <ArrowRight aria-hidden /></Link></Button>
        </div> : !loading && <div className="space-y-5"><p className="eyebrow">Un projet à votre image</p><p className="font-display text-2xl">Site vitrine, portfolio ou catalogue WhatsApp</p><p className="text-muted-foreground">Votre activité, vos objectifs et le contenu à présenter sont le point de départ.</p><Button asChild variant="outline" className="btn-outline-gold"><Link to="/contact">Parlons-en directement <ArrowRight aria-hidden /></Link></Button></div>}
      </div>
    </div>
  </section>;
}