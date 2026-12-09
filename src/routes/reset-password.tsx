import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Logo } from "@/components/lc/atoms";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [{ title: "Set a new password — LabConnect R-VaaS" }, { name: "robots", content: "noindex" }] }),
  component: ResetPassword,
});

function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  return (
    <div className="lc-auth lc-root">
      <form
        className="lc-panel lc-auth__card lc-form"
        onSubmit={async (e) => {
          e.preventDefault();
          const { error } = await supabase.auth.updateUser({ password });
          if (error) setError("This reset link has expired. Request a new one from the sign-in page.");
          else navigate({ to: "/dashboard" });
        }}
      >
        <Logo />
        <h1 className="lc-app__title">Set a new password</h1>
        <label className="lc-field"><span className="lc-field__label">New password</span>
          <input className="lc-input" type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error && <p className="lc-msg lc-msg--error">{error}</p>}
        <button type="submit" className="lc-btn lc-btn--primary lc-btn--block">Save password</button>
      </form>
    </div>
  );
}
