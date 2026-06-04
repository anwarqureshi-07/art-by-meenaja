import { createClient } from "@/utils/supabase/server";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { Plus, Edit2, Eye, Image as ImageIcon } from "lucide-react";

export default async function AdminPaintingsPage() {
  const supabase = await createClient();

  const { data: paintings } = await supabase
    .from("paintings")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="w-full flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/5 pb-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-serif text-white tracking-wide">Gallery Works</h1>
          <p className="text-gray-400 text-sm">Manage your artworks, stories, and visibility.</p>
        </div>
        <Link href="/admin/paintings/new">
          <button className="flex items-center gap-2 px-6 py-3 bg-accent-gold text-bg-primary font-medium text-sm rounded-lg hover:bg-white transition-colors">
            <Plus className="w-4 h-4" /> Add Artwork
          </button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {paintings?.map((painting) => (
          <div key={painting.id} className="group flex flex-col bg-white/[0.02] border border-white/5 rounded-xl overflow-hidden hover:bg-white/[0.04] transition-colors">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/50">
              {painting.image_url ? (
                <Image
                  src={painting.image_url}
                  alt={painting.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-600">
                  <ImageIcon className="w-8 h-8 mb-2 opacity-50" />
                  <span className="text-xs">No Image</span>
                </div>
              )}
              
              <div className="absolute top-4 right-4">
                <Badge variant={painting.status === "published" ? "default" : "outline"} className="shadow-lg backdrop-blur-md bg-black/50 border-white/10">
                  {painting.status}
                </Badge>
              </div>

              {/* Hover Actions */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <Link href={`/admin/paintings/${painting.id}`}>
                  <button className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-md text-white text-sm backdrop-blur-md transition-colors">
                    <Edit2 className="w-4 h-4" /> Edit
                  </button>
                </Link>
                {painting.status !== "draft" && (
                  <Link href={`/paintings/${painting.slug}`} target="_blank">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-md text-white text-sm backdrop-blur-md transition-colors">
                      <Eye className="w-4 h-4" /> View
                    </button>
                  </Link>
                )}
              </div>
            </div>

            <div className="p-6 flex flex-col gap-2">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-serif text-xl text-white truncate">{painting.title}</h3>
                <span className="text-xs text-gray-500 shrink-0">{painting.year}</span>
              </div>
              <p className="text-xs text-gray-500 truncate">{painting.medium}</p>
            </div>
          </div>
        ))}

        {paintings?.length === 0 && (
          <div className="col-span-full py-24 flex flex-col items-center justify-center text-center border border-dashed border-white/10 rounded-xl bg-white/[0.01]">
            <p className="font-serif text-xl text-gray-400 mb-4">Your gallery is empty.</p>
            <Link href="/admin/paintings/new">
              <button className="flex items-center gap-2 px-6 py-3 bg-white/10 text-white font-medium text-sm rounded-lg hover:bg-white/20 transition-colors">
                <Plus className="w-4 h-4" /> Add your first piece
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
