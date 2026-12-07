import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { StatusPill } from "@/components/lc/app/AppShell";
import { whatsappLink } from "@/components/lc/content";
import { ORDER_STEPS, formatDate, statusLabel, stepIndex } from "@/lib/orders";

export const Route = createFileRoute("/_authenticated/orders/$orderId")({
  head: () => ({ meta: [{ title: "Order — LabConnect R-VaaS" }, { name: "robots", content: "noindex" }] }),
  component: OrderPage,
});

async function download(bucket: string, path: string) {
  const { data, error } = await supabase.storage.from(bucket).createSignedUrl(path, 120, { download: true });
  if (!error) window.location.href = data.signedUrl;
}

function OrderPage() {
  const { orderId } = Route.useParams();
  const q = useQuery({
    queryKey: ["order", orderId],
    queryFn: async () => {
      const [o, d] = await Promise.all([
        supabase.from("orders").select("*").eq("id", orderId).maybeSingle(),
        supabase.from("deliverables").select("*").eq("order_id", orderId).order("created_at"),
      ]);
      if (o.error) throw o.error;
      return { order: o.data, files: d.data ?? [] };
    },
  });

  if (q.isLoading) return <p className="lc-app__sub">Loading order…</p>;
  const order = q.data?.order;
  if (!order) return <div className="lc-panel lc-empty"><p>This order wasn't found.</p><Link to="/dashboard" className="lc-btn lc-btn--outline">Back to my orders</Link></div>;
  const current = stepIndex(order.status);
  const payMsg = `Hello LabConnect, I'd like to pay for my R-VaaS order "${order.paper_title}" — ${order.package_name} (${order.amount} ${order.period}). Order ref: ${order.id.slice(0, 8)}`;

  return (
    <>
      <div className="lc-app__head">
        <div>
          <Link to="/dashboard" className="lc-app__link">← My orders</Link>
          <h1 className="lc-app__title">{order.paper_title}</h1>
          <p className="lc-app__sub">{order.package_name} · {order.amount} {order.period} · placed {formatDate(order.created_at)}</p>
        </div>
        <StatusPill value={order.status} label={statusLabel(order.status)} />
      </div>
      <div className="lc-app__grid">
        <section className="lc-panel">
          <h2 className="lc-panel__title">Your designs</h2>
          {q.data.files.length === 0 ? (
            <p className="lc-app__sub">Your finished designs will appear here to download.</p>
          ) : (
            <div className="lc-file-list">
              {q.data.files.map((f) => (
                <div key={f.id} className="lc-file">
                  <span className="lc-file__name">{f.label}</span>
                  <button type="button" className="lc-btn lc-btn--accent lc-btn--sm" onClick={() => download("deliverables", f.file_path)}>Download</button>
                </div>
              ))}
            </div>
          )}
          <h2 className="lc-panel__title">Your submission</h2>
          {order.brief && <p style={{ whiteSpace: "pre-wrap", margin: 0 }}>{order.brief}</p>}
          {order.paper_path && (
            <div className="lc-file">
              <span className="lc-file__name">{order.paper_path.split("/").pop()?.replace(/^[0-9a-f-]{36}-/, "")}</span>
              <button type="button" className="lc-btn lc-btn--outline lc-btn--sm" onClick={() => download("papers", order.paper_path ?? "")}>View paper</button>
            </div>
          )}
        </section>
        <aside className="lc-panel">
          <h2 className="lc-panel__title">Progress</h2>
          <ol className="lc-timeline">
            {ORDER_STEPS.map((s, i) => (
              <li key={s.id} className={`lc-timeline__item${i <= current ? " is-done" : ""}`}>
                <span className="lc-timeline__dot">{i <= current ? "✓" : i + 1}</span>
                <span>{s.label}</span>
              </li>
            ))}
          </ol>
          <h2 className="lc-panel__title">Payment</h2>
          {order.payment_status === "paid" ? (
            <StatusPill value="paid" label="Paid" />
          ) : (
            <>
              <StatusPill value="unpaid" label="Awaiting payment" />
              <p className="lc-app__sub">Online card payment is coming soon. For now, message us to pay and we'll start right away.</p>
              <a href={whatsappLink(payMsg)} target="_blank" rel="noopener noreferrer" className="lc-btn lc-btn--accent lc-btn--block">Pay via WhatsApp</a>
            </>
          )}
        </aside>
      </div>
    </>
  );
}
