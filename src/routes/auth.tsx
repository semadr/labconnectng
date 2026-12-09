import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { Logo } from "@/components/lc/atoms";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — LabConnect R-VaaS" },
      { name: "description", content: "Sign in or create your researcher account to upload papers and track your R-VaaS orders." },
      { property: "og:title", content: "Sign in — LabConnect R-VaaS" },
      { property: "og:description", content: "Your researcher account for R-VaaS orders." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

const GoogleG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
);

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up" | "forgot">("in");
  const [f, setF] = useState({ email: "", password: "", full_name: "", institution: "", orcid: "" });
  const [msg, setMsg] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => { if (data.user) navigate({ to: "/dashboard" }); });
    const { data } = supabase.auth.onAuthStateChange((e) => { if (e === "SIGNED_IN") navigate({ to: "/dashboard" }); });
    return () => data.subscription.unsubscribe();
  }, [navigate]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email: f.email, password: f.password });
      if (error) setMsg({ kind: "error", text: "Email or password is incorrect." });
    } else if (mode === "up") {
      const { data, error } = await supabase.auth.signUp({
        email: f.email,
        password: f.password,
        options: { emailRedirectTo: window.location.origin + "/dashboard", data: { full_name: f.full_name, institution: f.institution, orcid: f.orcid } },
      });
      if (error) setMsg({ kind: "error", text: error.message });
      else if (!data.session) setMsg({ kind: "ok", text: "Check your email to confirm your account, then sign in." });
    } else {
      const { error } = await supabase.auth.resetPasswordForEmail(f.email, { redirectTo: window.location.origin + "/reset-password" });
      setMsg(error ? { kind: "error", text: error.message } : { kind: "ok", text: "If that email has an account, a reset link is on its way." });
    }
    setBusy(false);
  }

  async function social(provider: "google" | "lovable") {
    const r = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin + "/auth" });
    if (r.error) setMsg({ kind: "error", text: "Sign-in didn't complete. Try again." });
  }

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  return (
    <div className="lc-auth lc-root">
      <div className="lc-panel lc-auth__card">
        <Logo />
        <div>
          <h1 className="lc-app__title">{mode === "up" ? "Create your researcher account" : mode === "forgot" ? "Reset your password" : "Welcome back"}</h1>
          <p className="lc-app__sub">Upload papers, pick a plan and track your R-VaaS designs.</p>
        </div>
        {mode !== "forgot" && (
          <div className="lc-tabs" role="tablist">
            <button type="button" role="tab" className="lc-tabs__btn" aria-selected={mode === "in"} onClick={() => setMode("in")}>Sign in</button>
            <button type="button" role="tab" className="lc-tabs__btn" aria-selected={mode === "up"} onClick={() => setMode("up")}>Create account</button>
          </div>
        )}
        <form className="lc-form" onSubmit={submit}>
          {mode === "up" && (
            <>
              <label className="lc-field"><span className="lc-field__label">Full name</span><input className="lc-input" required maxLength={120} value={f.full_name} onChange={set("full_name")} /></label>
              <label className="lc-field"><span className="lc-field__label">Institution</span><input className="lc-input" required maxLength={160} value={f.institution} onChange={set("institution")} /></label>
              <label className="lc-field"><span className="lc-field__label">ORCID (optional)</span><input className="lc-input" placeholder="0000-0000-0000-0000" pattern="\d{4}-\d{4}-\d{4}-\d{3}[\dX]" value={f.orcid} onChange={set("orcid")} /></label>
            </>
          )}
          <label className="lc-field"><span className="lc-field__label">Email</span><input className="lc-input" type="email" required value={f.email} onChange={set("email")} /></label>
          {mode !== "forgot" && (
            <label className="lc-field"><span className="lc-field__label">Password</span><input className="lc-input" type="password" required minLength={8} value={f.password} onChange={set("password")} /></label>
          )}
          {msg && <p className={`lc-msg lc-msg--${msg.kind}`}>{msg.text}</p>}
          <button type="submit" className="lc-btn lc-btn--primary lc-btn--block" disabled={busy}>
            {busy ? "Please wait…" : mode === "up" ? "Create account" : mode === "forgot" ? "Send reset link" : "Sign in"}
          </button>
          {mode === "in" && <button type="button" className="lc-app__link" onClick={() => setMode("forgot")}>Forgot password?</button>}
          {mode === "forgot" && <button type="button" className="lc-app__link" onClick={() => setMode("in")}>Back to sign in</button>}
        </form>
        {mode !== "forgot" && (
          <>
            <div className="lc-divider">or</div>
            <button type="button" className="lc-provider" onClick={() => social("google")}><GoogleG />Continue with Google</button>
            <button type="button" className="lc-provider" onClick={() => social("lovable")}><LovableMark />Continue with Lovable</button>
          </>
        )}
      </div>
    </div>
  );
}
