import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { logout } from "./login/actions";
import { LayoutDashboard, Image as ImageIcon, Inbox, MessageSquare, Users, LogOut } from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex bg-[#0A0C10] text-gray-200">
      {/* Sidebar Navigation */}
      <aside className="w-64 fixed inset-y-0 left-0 bg-[#11141A] border-r border-white/5 flex flex-col z-50">
        <div className="h-20 flex items-center px-8 border-b border-white/5">
          <Link href="/" className="font-serif text-xl tracking-widest text-white hover:text-accent-gold transition-colors">
            MEENAJA
          </Link>
          <span className="ml-2 text-xs text-accent-gold uppercase tracking-widest">Admin</span>
        </div>

        <nav className="flex-1 px-4 py-8 flex flex-col gap-2">
          <Link
            href="/admin"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all group"
          >
            <LayoutDashboard className="w-4 h-4 group-hover:text-accent-gold transition-colors" />
            Dashboard
          </Link>
          <Link
            href="/admin/paintings"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all group"
          >
            <ImageIcon className="w-4 h-4 group-hover:text-accent-gold transition-colors" />
            Gallery Works
          </Link>
          <Link
            href="/admin/offers"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all group"
          >
            <Inbox className="w-4 h-4 group-hover:text-accent-gold transition-colors" />
            Collector Offers
          </Link>
          <Link
            href="/admin/reflections"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all group"
          >
            <MessageSquare className="w-4 h-4 group-hover:text-accent-gold transition-colors" />
            Reflections
          </Link>
          <Link
            href="/admin/subscribers"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all group"
          >
            <Users className="w-4 h-4 group-hover:text-accent-gold transition-colors" />
            Subscribers
          </Link>
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="px-4 py-3 text-xs text-gray-500 truncate mb-2">
            {user.email}
          </div>
          <form action={logout}>
            <button
              type="submit"
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-400 hover:text-error-red hover:bg-red-950/20 transition-all"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 min-h-screen">
        <div className="max-w-6xl mx-auto p-8 md:p-12">
          {children}
        </div>
      </main>
    </div>
  );
}
