<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules (GDG RVCE design-challenge entry)

- All content is static mock data in `src/lib/site-data.ts`; no backend, because the challenge forbids one and bans tracking/RSVP counters.
- Mascot images live as real files in `public/mascot/`, not CDN asset pointers, so the public GitHub repo deploys standalone on Vercel or any host.
- The official GDG logo is the supplied file `public/brand/gdg-logo.png` (background removed only), shown everywhere via `GdgLogo.tsx`; never redraw, recolour or re-generate it, because the brief forbids altering the logo.
- Each page sets `data-page` on its wrapper to pick its Google accent colour (`--page*` tokens); keep page colours in `src/lib/brand.ts` + `styles.css`.
- Never use third-party company logos (e.g. GitHub/LinkedIn icons); use neutral icons, per challenge rules.
- Dates are rendered from `YYYY-MM-DD` strings via `dateParts()` and countdowns render client-only, to avoid SSR/browser timezone hydration mismatches.
- The page backdrop (four-colour aurora, stars, floating code glyphs) lives only in `SkyBackdrop.tsx` (fixed, z -1, aria-hidden) with styles/tokens in `styles.css` and bounce physics in `src/lib/glyph-physics.ts`; glyphs mount client-only (random positions), keep text AA against the brightest aurora patch, and freeze all motion under reduced motion.
