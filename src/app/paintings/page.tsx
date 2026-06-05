import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/utils/supabase/server";

export const revalidate = 60; // Revalidate every minute

export default async function PaintingsGalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter = "all" } = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from("paintings")
    .select("*")
    .order("created_at", { ascending: false });

  if (filter === "available") {
    query = query.in("status", ["published", "reserved"]);
  } else if (filter === "collected") {
    query = query.eq("status", "collected");
  } else {
    // "all"
    query = query.in("status", ["published", "reserved", "collected"]);
  }

  const { data: paintings } = await query;

  return (
    <>
      <Header />
      <main className="flex-1 bg-bg-primary pt-24 pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between border-b border-border-subtle pb-6 md:flex-row">
            <div>
              <h1 className="font-serif text-3xl tracking-wider text-text-primary md:text-4xl animate-in fade-in slide-in-from-left-4 duration-700">
                The Gallery
              </h1>
              <p className="mt-2 text-xs tracking-wider text-text-secondary animate-in fade-in duration-1000 delay-200 fill-mode-both">
                Thoughts painted in oil and acrylic.
              </p>
            </div>
            
            <div className="mt-6 flex space-x-6 text-xs tracking-widest uppercase md:mt-0 animate-in fade-in slide-in-from-right-4 duration-700">
              <Link 
                href="/paintings?filter=all" 
                className={`${filter === "all" ? "text-accent-gold" : "text-text-secondary hover:text-text-primary"} transition-colors`}
              >
                All Works
              </Link>
              <Link 
                href="/paintings?filter=available" 
                className={`${filter === "available" ? "text-accent-gold" : "text-text-secondary hover:text-text-primary"} transition-colors`}
              >
                Available
              </Link>
              <Link 
                href="/paintings?filter=collected" 
                className={`${filter === "collected" ? "text-accent-gold" : "text-text-secondary hover:text-text-primary"} transition-colors`}
              >
                Collected
              </Link>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-y-24 gap-x-12 sm:grid-cols-2 lg:grid-cols-2">
            {paintings?.map((painting, i) => (
              <div 
                key={painting.id}
                className="group flex flex-col space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <Link href={`/paintings/${painting.slug}`} className="block">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-bg-secondary border border-border-subtle image-zoom-container cursor-none">
                    <Image
                      src={painting.image_url}
                      alt={`Painting titled ${painting.title}`}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105"
                    />
                  </div>
                </Link>
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="font-serif text-xl tracking-wide text-text-primary group-hover:text-accent-gold transition-colors duration-500">
                      <Link href={`/paintings/${painting.slug}`}>{painting.title}</Link>
                    </h2>
                    <p className="mt-2 text-xs tracking-wider text-text-secondary">
                      {painting.year} &middot; {painting.medium} &middot; {painting.dimensions}
                    </p>
                  </div>
                  <Badge status={painting.status} />
                </div>
              </div>
            ))}

            {paintings?.length === 0 && (
              <div className="col-span-full py-24 text-center">
                <p className="text-text-secondary font-serif text-xl italic">
                  The walls are bare. No paintings found for this collection.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
