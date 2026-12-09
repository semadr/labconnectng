import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button, Logo } from "../atoms";
import { nav as defaults } from "../content";
import { NavMenu } from "../molecules";
import { useSessionUser } from "@/lib/use-session";

/** Section widget: "LC Header" = Logo + Nav Menu + Button (+ mobile drawer). */
export function SiteHeader({ data = defaults }: { data?: typeof defaults | undefined }) {
  const [open, setOpen] = useState(false);
  const user = useSessionUser();
  const account = user ? { label: "My orders", href: "/dashboard" } : { label: "Sign in", href: "/auth" };
  return (
    <header className="lc-header">
      <div className="lc-container lc-header__inner">
        <Logo />
        <div className="lc-header__nav">
          <NavMenu links={data.links} />
        </div>
        <Button label={account.label} href={account.href} variant="ghost" size="sm" className="lc-header__cta" />
        <Button {...data.cta} className="lc-header__cta" />
        <button
          type="button"
          className="lc-header__toggle"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      {open && (
        <div className="lc-header__drawer">
          <NavMenu links={data.links} orientation="vertical" onNavigate={() => setOpen(false)} />
          <Button label={account.label} href={account.href} variant="outline" block />
          <Button {...data.cta} size="md" block onClick={() => setOpen(false)} />
        </div>
      )}
    </header>
  );
}
