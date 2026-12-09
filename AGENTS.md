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
- LabConnect UI lives in `src/components/lc/` as atoms → molecules → sections, styled only with plain `lc-` BEM classes from `src/styles/lc/*.css` (no Tailwind utilities in these components) — why: the markup and CSS must port 1:1 into the Elementor widget plugin.
- Page copy and prices live in `src/components/lc/content.ts`; components take props with those defaults — why: props mirror Elementor widget controls and content can be swapped per market (NG / Global).
- Every new building block gets a showcase entry on `/widgets` and a row in `src/components/lc/WIDGETS.md` — why: that page is the reference for building each Elementor widget.
- Researcher platform pages (`/auth`, `src/routes/_authenticated/*`) use `lc-` classes from `src/styles/lc/app.css`; data is read/written from the browser via the Cloud client and protected by row-level security — why: keeps the brand look and lets the database enforce who sees which order.
- Order prices are copied from `rvaasPackages` in content.ts at order time — why: a later price change must not alter existing orders.
- Online payment is pending (Paystack chosen, not connected); orders stay `unpaid` until staff mark them paid in `/admin` — why: owner declined connecting Paystack for now.
