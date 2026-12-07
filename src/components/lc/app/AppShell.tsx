import { Link, useNavigate } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Logo } from "../atoms";

/** Frame for the signed-in researcher pages. */
export function AppShell({ children, isAdmin }: { children: ReactNode; isAdmin: boolean }) {
  const navigate = useNavigate();
  return (
    <div className="lc-app">
      <header className="lc-app__bar">
        <div className="lc-container lc-app__bar-inner">
          <Logo />
          <nav className="lc-app__nav" aria-label="Account">
            <Link to="/dashboard" className="lc-app__link">My orders</Link>
            <Link to="/new-order" className="lc-app__link">New order</Link>
            {isAdmin && <Link to="/admin" className="lc-app__link">Admin</Link>}
            <button
              type="button"
              className="lc-app__link"
              onClick={async () => {
                await supabase.auth.signOut();
                navigate({ to: "/auth" });
              }}
            >
              Sign out
            </button>
          </nav>
        </div>
      </header>
      <main className="lc-container lc-app__main">{children}</main>
    </div>
  );
}

export function StatusPill({ value, label }: { value: string; label: string }) {
  return <span className={`lc-status lc-status--${value}`}>{label}</span>;
}
