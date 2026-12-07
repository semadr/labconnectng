import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { rvaasPackages } from "@/components/lc/content";
import { findPackage } from "@/lib/orders";

export const Route = createFileRoute("/_authenticated/new-order")({
  validateSearch: (s: Record<string, unknown>): { pkg?: string } => (typeof s["pkg"] === "string" ? { pkg: s["pkg"] } : {}),
  head: () => ({ meta: [{ title: "New order — LabConnect R-VaaS" }, { name: "robots", content: "noindex" }] }),
  component: NewOrder,
});

function NewOrder() {
  const { user } = Route.useRouteContext();
  const { pkg } = Route.useSearch();
  const navigate = useNavigate();
  const [packageId, setPackageId] = useState(findPackage(pkg)?.id ?? "two-papers");
  const [title, setTitle] = useState("");
  const [brief, setBrief] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const submit = useMutation({
    mutationFn: async () => {
      const p = findPackage(packageId);
      if (!p) throw new Error("Pick a package");
      if (!file) throw new Error("Attach your paper");
      const path = `${user.id}/${crypto.randomUUID()}-${file.name.replace(/[^\w.-]+/g, "_")}`;
      const up = await supabase.storage.from("papers").upload(path, file);
      if (up.error) throw new Error("Your paper couldn't upload. Check it is under 20 MB and try again.");
      const { data, error } = await supabase
        .from("orders")
        .insert({ user_id: user.id, package_id: p.id, package_name: p.name, amount: p.amount, period: p.period, paper_title: title.trim(), brief: brief.trim(), paper_path: path })
        .select("id")
        .single();
      if (error) throw new Error("Your order couldn't be saved. Try again.");
      return data.id;
    },
    onSuccess: (orderId) => navigate({ to: "/orders/$orderId", params: { orderId } }),
  });

  return (
    <>
      <div className="lc-app__head">
        <div>
          <h1 className="lc-app__title">Start a new order</h1>
          <p className="lc-app__sub">Upload your paper and tell us what matters most. No design work needed from you.</p>
        </div>
      </div>
      <form className="lc-app__grid" onSubmit={(e) => { e.preventDefault(); submit.mutate(); }}>
        <section className="lc-panel">
          <h2 className="lc-panel__title">Your paper</h2>
          <label className="lc-field"><span className="lc-field__label">Paper title</span>
            <input className="lc-input" required maxLength={300} value={title} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <label className="lc-field"><span className="lc-field__label">Paper file</span>
            <input className="lc-input" type="file" required accept=".pdf,.doc,.docx" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
            <span className="lc-field__hint">PDF or Word, up to 20 MB.</span>
          </label>
          <label className="lc-field"><span className="lc-field__label">Brief</span>
            <textarea className="lc-input" maxLength={4000} value={brief} onChange={(e) => setBrief(e.target.value)} placeholder="Key findings, who you want to reach, brand colours, deadlines…" />
          </label>
        </section>
        <section className="lc-panel">
          <h2 className="lc-panel__title">Package</h2>
          <div className="lc-plan-pick" role="radiogroup">
            {rvaasPackages.items.map((p) => (
              <label key={p.id} className="lc-plan-opt">
                <input type="radio" name="pkg" value={p.id} checked={packageId === p.id} onChange={() => setPackageId(p.id)} />
                <span>{p.name}</span>
                <span className="lc-plan-opt__price">{p.amount} <small>{p.period}</small></span>
              </label>
            ))}
          </div>
          {submit.error && <p className="lc-msg lc-msg--error">{submit.error.message}</p>}
          <button type="submit" className="lc-btn lc-btn--primary lc-btn--block" disabled={submit.isPending}>
            {submit.isPending ? "Uploading…" : "Submit order"}
          </button>
        </section>
      </form>
    </>
  );
}
