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

## Project rules

- All visible copy lives in `src/lib/i18n.ts` as a FR dictionary with an EN dictionary typed against it; components read text via `useLang()` so both languages stay in sync.
- The landing page is one long scrolling page at `/` with in-page anchor sections, as the brief explicitly requested.
- Landing sections live in `src/components/landing/`; colors come from CSS tokens, never hardcoded.
- Every section uses `COLUMN` and `Section`/`TraceMark` from `src/components/landing/Trace.tsx`, so section nodes stay aligned on the page-wide trace line.
- The only automatic animation is the hero sphere (CSS transitions keyed on `data-state`); other motion must be triggered by the user.
- Scientific and governance sections live in `GovernanceSections.tsx`, with a static SVG research loop and a semantic method table that stacks on mobile, to keep long-form scientific content accessible and separate from interactive Labs.
