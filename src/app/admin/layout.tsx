import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/actions/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Login page renders its own chrome; middleware already redirects
  // unauthenticated users away from every other /admin route.
  if (!user) {
    return <>{children}</>;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  const isAdmin = profile?.role === "admin";

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="flex items-center justify-between border-b border-neutral-800 px-6 py-4">
        <div className="flex items-center gap-6">
          <span className="font-medium">Jane the Stranger — Admin</span>
          <nav className="flex gap-4 text-sm text-neutral-400">
            <Link href="/admin" className="hover:text-neutral-100">
              Dashboard
            </Link>
            {isAdmin && (
              <Link href="/admin/settings" className="hover:text-neutral-100">
                Settings
              </Link>
            )}
          </nav>
        </div>
        <div className="flex items-center gap-4 text-sm text-neutral-400">
          <span>
            {profile?.full_name ?? user.email} · {profile?.role ?? "unknown role"}
          </span>
          <form action={signOut}>
            <button type="submit" className="hover:text-neutral-100">
              Sign out
            </button>
          </form>
        </div>
      </header>
      <main className="px-6 py-8">{children}</main>
    </div>
  );
}
