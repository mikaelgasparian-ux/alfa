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

- Company facts, nav, contacts, licence fields and service directions live in `src/content/site.ts`; pages read from it. Why: the client replaces placeholders in one place.
- A content field with an empty `value` renders a visible dashed placeholder (`FieldValue`); never hard-code unverified contacts, licence data or services. Why: unconfirmed facts must stay obviously editable.
- Shared layout and section components live in `src/components/site/`; header and footer are mounted once in `src/routes/__root.tsx`.
- The lead form validates with `src/lib/lead-form.ts` and only shows a client-side success state; no backend. Why: the client asked for no data transfer.
- Fonts are self-hosted (`@fontsource-variable/manrope`); no remote font or CDN links. Why: no external services.
- Site copy is Russian; UI colours come from the brand tokens in `src/styles.css` (ink, paper, snow, brand, brand-deep).
