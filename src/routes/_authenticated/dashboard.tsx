import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { StatusPill } from "@/components/lc/app/AppShell";
import { formatDate, statusLabel } from "@/lib/orders";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "My orders — LabConnect R-VaaS" }, { name: "robots", content: "noindex" }] }),
  component: Dashboard,
});

function Dashboard() {
  const { user } = Route.useRouteContext();
  const orders = useQuery({
    queryKey: ["orders", "mine"],
    queryFn: async () => {
      const { data, error } = await supabase.from("orders").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  return (
    <>
      <div className="lc-app__head">
        <div>
          <h1 className="lc-app__title">My orders</h1>
          <p className="lc-app__sub">Follow each paper from upload to finished designs.</p>
        </div>
        <Link to="/new-order" className="lc-btn lc-btn--primary">Start a new order</Link>
      </div>
      <div className="lc-app__grid">
        <section className="lc-panel" aria-label="Orders">
          {orders.isLoading && <p className="lc-app__sub">Loading your orders…</p>}
          {orders.error && <p className="lc-msg lc-msg--error">Your orders couldn't load. Refresh to try again.</p>}
          {orders.data && orders.data.length === 0 && (
            <div className="lc-empty">
              <p>No orders yet. Upload your first paper to get started.</p>
              <Link to="/new-order" className="lc-btn lc-btn--accent">Upload a paper</Link>
            </div>
          )}
          <div className="lc-order-list">
            {orders.data?.map((o) => (
              <Link key={o.id} to="/orders/$orderId" params={{ orderId: o.id }} className="lc-order-row">
                <div style={{ minWidth: 0 }}>
                  <div className="lc-order-row__title">{o.paper_title}</div>
                  <div className="lc-order-row__meta">{o.package_name} · {formatDate(o.created_at)}</div>
                </div>
                <StatusPill value={o.status} label={statusLabel(o.status)} />
              </Link>
            ))}
          </div>
        </section>
        <ProfilePanel userId={user.id} email={user.email ?? ""} />
      </div>
    </>
  );
}

function ProfilePanel({ userId, email }: { userId: string; email: string }) {
  const qc = useQueryClient();
  const profile = useQuery({
    queryKey: ["profile", userId],
    queryFn: async () => {
      const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  const [form, setForm] = useState({ full_name: "", institution: "", orcid: "" });
  useEffect(() => {
    if (profile.data) setForm({ full_name: profile.data.full_name, institution: profile.data.institution, orcid: profile.data.orcid });
  }, [profile.data]);
  const save = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("profiles").upsert({ id: userId, ...form });
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["profile", userId] }),
  });

  return (
    <section className="lc-panel" aria-label="Profile">
      <h2 className="lc-panel__title">Your profile</h2>
      <p className="lc-app__sub">{email}</p>
      <form className="lc-form" onSubmit={(e) => { e.preventDefault(); save.mutate(); }}>
        <label className="lc-field"><span className="lc-field__label">Full name</span>
          <input className="lc-input" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} maxLength={120} />
        </label>
        <label className="lc-field"><span className="lc-field__label">Institution</span>
          <input className="lc-input" value={form.institution} onChange={(e) => setForm({ ...form, institution: e.target.value })} maxLength={160} />
        </label>
        <label className="lc-field"><span className="lc-field__label">ORCID</span>
          <input className="lc-input" value={form.orcid} placeholder="0000-0000-0000-0000" pattern="\d{4}-\d{4}-\d{4}-\d{3}[\dX]" onChange={(e) => setForm({ ...form, orcid: e.target.value })} />
        </label>
        {save.isSuccess && <p className="lc-msg lc-msg--ok">Profile saved.</p>}
        {save.isError && <p className="lc-msg lc-msg--error">Couldn't save. Try again.</p>}
        <button type="submit" className="lc-btn lc-btn--outline" disabled={save.isPending}>{save.isPending ? "Saving…" : "Save profile"}</button>
      </form>
    </section>
  );
}
