import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { AppShell } from "@/components/lc/app/AppShell";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/auth" });
    const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", data.user.id);
    return { user: data.user, isAdmin: (roles ?? []).some((r) => r.role === "admin") };
  },
  component: Layout,
});

function Layout() {
  const { isAdmin } = Route.useRouteContext();
  return (
    <AppShell isAdmin={isAdmin}>
      <Outlet />
    </AppShell>
  );
}
