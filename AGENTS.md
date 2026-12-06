<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep real portfolio links and preview asset pointers in `src/lib/site.ts` so every portfolio view uses the same verified projects.
- Render client photo/video testimonials through the shared SocialTestimonials component so home and content pages stay consistent; use native video controls without autoplay.
- Store supplied media and actual website screenshots as Lovable Assets pointers; never copy uploaded binaries into the repository.
- Keep merged page content at its canonical route and permanently redirect former public URLs to that route to preserve existing links.
- Define catalogue pricing, exclusions and delivery conditions in the shared service data so display and rule tests use one source of truth.
- Derive contact project choices and validation from shared service titles so unsupported services cannot be submitted.
- Read notification credentials inside the contact server handler and pass them to server-only helpers to preserve runtime secret boundaries.
- Keep internal page-search ranking in a browser-safe shared module derived from canonical navigation and service/project content so search destinations stay testable.
- Derive featured portfolio items from the shared project list; use manual Embla controls and touch swiping without decorative autoplay.
- Centralize the visual theme in global CSS and use shared animated headings and one-shot counters with reduced-motion support for consistency across pages.
- Compose the home portrait as edge-to-edge media behind a CSS curved editorial panel, with a stacked curved layout on small screens; keep imagery authentic and theme values in global tokens.
- Keep example comments explicitly marked in shared data and displayed separately from authentic testimonial media; use manual Embla controls for both rails to prevent invented endorsements and autoplay.
- Keep project recommendations in a server function using the AI Gateway SDK; validate structured service indices and render prices/conditions from shared service data to prevent invented offers.
