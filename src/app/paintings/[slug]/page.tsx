import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import PaintingLightbox from "@/components/PaintingLightbox";
import OfferForm from "@/components/OfferForm";
import ReflectionForm from "@/components/ReflectionForm";
import StaggeredText from "@/components/StaggeredText";
import { createClient } from "@/utils/supabase/server";

export const revalidate = 60; // Revalidate every minute

export default async function PaintingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  // Fetch the painting by slug
  const { data: painting } = await supabase
    .from("paintings")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!painting) {
    notFound();
  }

  // Fetch the highest approved offer for this painting
  const { data: highestOffer } = await supabase
    .from("offers")
    .select("amount")
    .eq("painting_id", painting.id)
    .eq("status", "approved")
    .order("amount", { ascending: false })
    .limit(1)
    .single();

  const highestOfferAmount = highestOffer ? Number(highestOffer.amount) : null;

  return (
    <>
      <Header />
      <main className="flex-1 bg-bg-primary pt-24 pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          {/* Section 1: Hero Artwork (Lightbox) */}
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <PaintingLightbox imageUrl={painting.image_url} title={painting.title} />
          </div>

          {/* Details Container */}
          <div className="mx-auto mt-16 max-w-3xl">
            {/* Section 2: Metadata */}
            <div className="text-center animate-in fade-in duration-1000 delay-300 fill-mode-both">
              <h1 className="font-serif text-3xl tracking-wide text-text-primary md:text-5xl">
                {painting.title}
              </h1>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs tracking-widest uppercase text-text-secondary">
                <span>{painting.year}</span>
                <span>&middot;</span>
                <span>{painting.medium}</span>
                <span>&middot;</span>
                <span>{painting.dimensions}</span>
              </div>
              <div className="mt-6 flex justify-center">
                <Badge status={painting.status} />
              </div>
            </div>

            {/* Section 3: The Thought */}
            {painting.thought && (
              <div className="mt-20 border-l border-accent-gold/30 pl-6 animate-in fade-in slide-in-from-left-8 duration-1000 delay-500 fill-mode-both">
                <StaggeredText 
                  text={`"${painting.thought}"`} 
                  className="font-serif text-xl italic text-text-secondary md:text-2xl leading-relaxed" 
                  delay={0.6}
                />
              </div>
            )}

            {/* Section 4: Story */}
            {painting.story && (
              <div className="mt-16 text-text-primary/90 font-sans leading-loose text-sm md:text-base whitespace-pre-wrap">
                <StaggeredText 
                  text={painting.story} 
                  delay={0.8}
                />
              </div>
            )}

            <hr className="my-24 border-border-subtle" />

            {/* Layout for Forms & Offers */}
            <div className="grid grid-cols-1 gap-20 md:grid-cols-2 lg:gap-32">
              
              {/* Left Column: What Do You See? */}
              <div className="animate-in fade-in slide-in-from-left-4 duration-1000 delay-1000 fill-mode-both">
                <h3 className="font-serif text-xl tracking-wide text-text-primary">
                  What does this painting say to you?
                </h3>
                <p className="mt-4 text-xs tracking-wide text-text-secondary leading-relaxed">
                  Every eye sees a different story. I would love to hear yours. Your reflection remains private between us.
                </p>
                <div className="mt-8">
                  <ReflectionForm paintingId={painting.id} />
                </div>
              </div>

              {/* Right Column: Collector Interest & Pitch */}
              <div className="animate-in fade-in slide-in-from-right-4 duration-1000 delay-1000 fill-mode-both">
                {painting.status === "collected" ? (
                  <div className="flex flex-col h-full justify-center text-center p-8 bg-bg-secondary border border-border-subtle">
                    <p className="font-serif text-lg italic text-text-primary">
                      This work has found its home.
                    </p>
                    <p className="mt-4 text-xs tracking-widest uppercase text-text-secondary">
                      Thank you for being part of its journey.
                    </p>
                  </div>
                ) : (
                  <>
                    <h3 className="font-serif text-xl tracking-wide text-text-primary">
                      Collector Interest
                    </h3>
                    
                    {highestOfferAmount ? (
                      <div className="mt-6 flex items-center justify-between border-b border-border-subtle pb-4">
                        <span className="text-xs tracking-widest uppercase text-text-secondary">Highest Offer</span>
                        <span className="font-serif text-2xl text-accent-gold">₹{highestOfferAmount.toLocaleString()}</span>
                      </div>
                    ) : (
                      <div className="mt-6 border-b border-border-subtle pb-4">
                        <span className="text-xs tracking-widest uppercase text-text-secondary">No offers yet</span>
                      </div>
                    )}

                    <div className="mt-8">
                      <p className="text-xs tracking-wide text-text-secondary leading-relaxed mb-6">
                        Pitch a quiet offer. Only the highest accepted offer is shown publicly. Your identity is always hidden.
                      </p>
                      <OfferForm paintingId={painting.id} />
                    </div>
                  </>
                )}
              </div>

            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
