import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ORDER_STEPS, formatDate } from "@/lib/orders";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "Admin — LabConnect R-VaaS" }, { name: "robots", content: "noindex" }] }),
  component: Admin,
});

function Admin() {
  const { isAdmin } = Route.useRouteContext();
  const qc = useQueryClient();
  const orders = useQuery({
    queryKey: ["orders", "all"],
    enabled: isAdmin,
    queryFn: async () => {
      const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
  const update = useMutation({
    mutationFn: async (v: { id: string; status?: string; payment_status?: string }) => {
      const { id, ...patch } = v;
      const { error } = await supabase.from("orders").update(patch).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["orders"] }),
  });

  if (!isAdmin) return <div className="lc-panel lc-empty"><p>This page is for LabConnect staff.</p><Link to="/dashboard" className="lc-btn lc-btn--outline">Back to my orders</Link></div>;

  return (
    <>
      <div className="lc-app__head"><div><h1 className="lc-app__title">All orders</h1><p className="lc-app__sub">Update progress, mark payments and upload finished designs.</p></div></div>
      <section className="lc-panel">
        {orders.data?.length === 0 && <p className="lc-app__sub">No orders yet.</p>}
        {orders.data?.map((o) => (
          <div key={o.id} className="lc-admin-row">
            <div>
              <Link to="/orders/$orderId" params={{ orderId: o.id }} className="lc-order-row__title" style={{ color: "var(--lc-purple)" }}>{o.paper_title}</Link>
              <div className="lc-order-row__meta">{o.package_name} · {o.amount} · {formatDate(o.created_at)}</div>
            </div>
            <div className="lc-admin-row__controls">
              <select className="lc-input" aria-label="Progress" value={o.status} onChange={(e) => update.mutate({ id: o.id, status: e.target.value })}>
                {ORDER_STEPS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
              <select className="lc-input" aria-label="Payment" value={o.payment_status} onChange={(e) => update.mutate({ id: o.id, payment_status: e.target.value })}>
                <option value="unpaid">Unpaid</option>
                <option value="paid">Paid</option>
              </select>
              <DeliverableUpload orderId={o.id} />
            </div>
          </div>
        ))}
      </section>
    </>
  );
}

function DeliverableUpload({ orderId }: { orderId: string }) {
  const [msg, setMsg] = useState("");
  return (
    <label className="lc-btn lc-btn--outline lc-btn--sm" style={{ cursor: "pointer" }}>
      {msg || "Upload design"}
      <input
        type="file"
        hidden
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          setMsg("Uploading…");
          const path = `${orderId}/${crypto.randomUUID()}-${file.name.replace(/[^\w.-]+/g, "_")}`;
          const up = await supabase.storage.from("deliverables").upload(path, file);
          if (up.error) return setMsg("Upload failed");
          const { error } = await supabase.from("deliverables").insert({ order_id: orderId, label: file.name, file_path: path });
          setMsg(error ? "Upload failed" : "Uploaded ✓");
        }}
      />
    </label>
  );
}
