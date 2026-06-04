import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import { ArrowRight, Image as ImageIcon, Inbox, MessageSquare, Users } from "lucide-react";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const { count: paintingsCount } = await supabase
    .from("paintings")
    .select("*", { count: "exact", head: true });

  const { count: pendingOffersCount } = await supabase
    .from("offers")
    .select("*", { count: "exact", head: true })
    .eq("status", "pending");

  const { count: reflectionsCount } = await supabase
    .from("reflections")
    .select("*", { count: "exact", head: true });

  const { count: subscribersCount } = await supabase
    .from("subscribers")
    .select("*", { count: "exact", head: true });

  return (
    <div className="w-full flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      {/* Header */}
      <div className="flex flex-col gap-2 border-b border-white/5 pb-8">
        <h1 className="text-4xl font-serif text-white tracking-wide">
          Curator&apos;s Overview
        </h1>
        <p className="text-gray-400 text-sm">
          A summary of your gallery&apos;s digital interactions and artwork statuses.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Metric 1: Paintings */}
        <Link href="/admin/paintings" className="group">
          <div className="p-6 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all flex flex-col gap-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <ImageIcon className="w-16 h-16 text-accent-gold" />
            </div>
            <span className="text-xs tracking-widest uppercase text-gray-500 relative z-10">Total Paintings</span>
            <span className="text-5xl font-serif text-white relative z-10">{paintingsCount || 0}</span>
            <div className="mt-4 flex items-center text-xs text-accent-gold opacity-0 group-hover:opacity-100 transition-opacity relative z-10">
              Manage Collection <ArrowRight className="w-3 h-3 ml-1" />
            </div>
          </div>
        </Link>

        {/* Metric 2: Offers */}
        <Link href="/admin/offers" className="group">
          <div className="p-6 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all flex flex-col gap-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Inbox className="w-16 h-16 text-accent-gold" />
            </div>
            <div className="flex items-center justify-between relative z-10">
              <span className="text-xs tracking-widest uppercase text-gray-500">Pending Offers</span>
              {(pendingOffersCount || 0) > 0 && (
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-gold opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-gold"></span>
                </span>
              )}
            </div>
            <span className="text-5xl font-serif text-white relative z-10">
              {pendingOffersCount || 0}
            </span>
            <div className="mt-4 flex items-center text-xs text-accent-gold opacity-0 group-hover:opacity-100 transition-opacity relative z-10">
              Review Pitches <ArrowRight className="w-3 h-3 ml-1" />
            </div>
          </div>
        </Link>

        {/* Metric 3: Reflections */}
        <Link href="/admin/reflections" className="group">
          <div className="p-6 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all flex flex-col gap-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <MessageSquare className="w-16 h-16 text-accent-gold" />
            </div>
            <span className="text-xs tracking-widest uppercase text-gray-500 relative z-10">Reflections</span>
            <span className="text-5xl font-serif text-white relative z-10">
              {reflectionsCount || 0}
            </span>
            <div className="mt-4 flex items-center text-xs text-accent-gold opacity-0 group-hover:opacity-100 transition-opacity relative z-10">
              Read Thoughts <ArrowRight className="w-3 h-3 ml-1" />
            </div>
          </div>
        </Link>

        {/* Metric 4: Subscribers */}
        <div className="p-6 rounded-xl border border-white/5 bg-white/[0.02] flex flex-col gap-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <Users className="w-16 h-16 text-gray-400" />
          </div>
          <span className="text-xs tracking-widest uppercase text-gray-500 relative z-10">Subscribers</span>
          <span className="text-5xl font-serif text-white relative z-10">{subscribersCount || 0}</span>
          <div className="mt-4 flex items-center text-xs text-gray-600 relative z-10">
            Private Circle Members
          </div>
        </div>

      </div>
    </div>
  );
}
