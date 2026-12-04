# Vérification SEO — 4 décembre 2026

**2 constats signalés comme failing par l’analyse Lovable**, sur 9 contrôles ; cette analyse prend l’adresse Lovable comme référence, alors que votre adresse principale demandée est Vercel.

| Finding | Level | State |
| --- | --- | --- |
| Crawler rules need attention | low | failing |
| Sitemap needs attention | mid | failing |
| Home page is reachable | low | passing |
| AI assistants can see your site as markdown | low | passing |
| Search engines see your fully-rendered pages | low | passing |
| Page basics are set | low | passing |
| Site icon is set up for search | low | passing |
| Home page search metadata is set | low | passing |
| Social preview basics are set | low | passing |

## Vérification directe de votre site Vercel publié

Les sept pages publiques ont été vérifiées à leur adresse réelle : Accueil, À propos, Services et tarifs, Réalisations, FAQ, Contact et Mentions légales.

- Les sept pages répondent **HTTP 200**, sans connexion requise.
- Chacune présente un titre et une description propres, contenant votre nom officiel, ainsi que les métadonnées Open Graph et Twitter.
- Chacune possède une seule adresse canonical, complète et pointant vers elle-même sur **https://gnanha-cadorelle.vercel.app** ; les valeurs `og:url` correspondent.
- Le contenu et le titre principal sont présents dans le HTML reçu sans exécuter JavaScript.
- Aucune instruction `noindex` n’est présente dans les balises robots ou les en-têtes HTTP inspectés.
- Les données structurées **Person** et **ProfessionalService** utilisent votre nom, votre activité et votre adresse Vercel.
- Toutes les images présentes dans le HTML inspecté possèdent un attribut ALT.
- Le site déclare le français et un affichage adapté aux mobiles.
- La balise de vérification Google Search Console est présente sur le site publié ; cela ne prouve pas que Google a validé la propriété.
- **https://gnanha-cadorelle.vercel.app/sitemap.xml** répond HTTP 200 avec un XML contenant les sept pages publiques, sans anciennes pages redirigées ni dates artificielles.
- **https://gnanha-cadorelle.vercel.app/robots.txt** répond HTTP 200 et autorise Googlebot ainsi que les autres robots.
- Les anciennes adresses `/tarifs` et `/temoignages` redirigent respectivement vers `/services` et l’accueil.
- Les **57 tests automatiques passent**.

## Interprétation des deux alertes

1. **Référence du sitemap absente dans robots.txt** : ce n’est pas un blocage d’indexation. Ajouter `Sitemap: https://gnanha-cadorelle.vercel.app/sitemap.xml` faciliterait sa découverte. Le fichier n’a pas été modifié, conformément à votre demande précédente de le préserver.
2. **Adresse du sitemap différente de l’adresse Lovable** : les liens Vercel sont intentionnels et corrects pour votre priorité. Il ne faut pas les remplacer par des liens Lovable. Aucune correction de domaine n’est recommandée.

## Ce qui reste à confirmer dans Google Search Console

Aucun compte Google Search Console accessible n’est connecté pour cette vérification. L’indexation réelle, l’adresse principale choisie par Google, les erreurs d’exploration historiques et le classement restent donc **inconnus**.

Dans la propriété **https://gnanha-cadorelle.vercel.app/** :

1. Vérifier que la propriété est validée avec votre compte Google.
2. Soumettre `https://gnanha-cadorelle.vercel.app/sitemap.xml` s’il ne l’est pas déjà.
3. Inspecter les sept adresses pour connaître leur état réel et demander l’indexation des pages absentes.

Le site est techniquement explorable et préparé pour l’indexation ; Google reste libre d’indexer ou non chaque page et aucun premier rang ne peut être garanti. Aucun changement au design, au contenu, au domaine principal ou aux fichiers d’exploration n’a été effectué pendant cette vérification.