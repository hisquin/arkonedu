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
- Site enquiries (interest, contact, partnership) insert into the `enquiries` table from the browser; RLS allows insert only, so never call `.select()` after insert. Why: no public read access to applicant data.
- The "redline" (hand-drawn critique marks in `src/components/site/Redline.tsx`) is the brand's signature device; use the single accent token `redline` only for marks, notes and hovers. Why: restrained one-accent identity.

## Student journey architecture
- Keep the browser-safe course catalogue and search/filter logic in `src/lib/courses.ts`, reused by listings and intake views; unknown programme values remain null rather than fabricated. Why: discovery stays consistent without a second data system.
- Preserve existing discipline, approach and studio URLs while adding discovery and about routes. Why: published links continue working.
- Validate all enquiry kinds through `src/lib/enquiry.ts`; insert directly without selecting, lock concurrent submits, and reuse a per-form UUID on retries. Why: preserve insert-only privacy and prevent uncertain retries from creating duplicate rows.
