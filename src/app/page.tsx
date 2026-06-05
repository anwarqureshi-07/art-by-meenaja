import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import NewsletterForm from "@/components/NewsletterForm";
import MagneticButton from "@/components/MagneticButton";
import { createClient } from "@/utils/supabase/server";

export const revalidate = 60; // Revalidate every minute

export default async function Home() {
  const supabase = await createClient();

  // Fetch featured paintings (4 most recent published/reserved/collected)
  const { data: featuredPaintings } = await supabase
    .from("paintings")
    .select("*")
    .in("status", ["published", "reserved", "collected"])
    .order("created_at", { ascending: false })
    .limit(4);

  // Fetch the latest approved offer for the quiet collector activity
  const { data: latestOffer } = await supabase
    .from("offers")
    .select("*, paintings(title)")
    .eq("status", "approved")
    .order("approved_at", { ascending: false })
    .limit(1)
    .single();

  return (
    <>
      <Header />

      <main className="flex-1 bg-bg-primary">
        {/* Section 1: Hero */}
        <section className="relative flex h-[60vh] lg:h-[calc(100vh-5rem)] w-full items-center justify-center overflow-hidden group">
          {/* Parallax Background image with overlay */}
          <div className="absolute inset-0 z-0 transition-transform duration-[10000ms] ease-out scale-105 group-hover:scale-110">
            <Image
              src="/images/hero-beach.jpg"
              alt="Artist Meenaja Morri looking out at the twilight ocean"
              fill
              priority
              className="object-cover object-center filter brightness-95"
            />
            <div className="absolute inset-0 bg-bg-primary/50" />
          </div>

          {/* Hero text */}
          <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
            <h1 className="font-serif text-3xl font-light leading-snug tracking-wide text-text-primary sm:text-4xl md:text-5xl lg:text-6xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
              A collection of thoughts, stories and paintings.
            </h1>
            <p className="mt-6 font-sans text-xs tracking-[0.25em] uppercase text-text-secondary animate-in fade-in duration-1000 delay-300 fill-mode-both">
              Meenaja Morri
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500 fill-mode-both">
              <Link href="/paintings">
                <MagneticButton>
                  <Button variant="primary" size="lg" className="w-48 pointer-events-none">
                    Explore Paintings
                  </Button>
                </MagneticButton>
              </Link>
              <Link href="/about">
                <MagneticButton>
                  <Button variant="ghost" size="lg" className="w-48 hover:text-text-primary pointer-events-none">
                    About Me
                  </Button>
                </MagneticButton>
              </Link>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
            <ChevronDown className="h-6 w-6 text-text-secondary/70" />
          </div>
        </section>

        {/* Section 2: Artist Introduction */}
        <section className="bg-bg-secondary py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
              {/* Portrait */}
              <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden bg-bg-primary border border-border-subtle group">
                <Image
                  src="/images/artist-portrait.jpg"
                  alt="Portrait of artist Meenaja Morri"
                  fill
                  className="object-cover filter grayscale-0 lg:grayscale contrast-105 transition-all duration-[2000ms] group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>

              {/* Bio & Signature */}
              <div className="flex flex-col justify-center space-y-8 animate-in fade-in duration-1000">
                <h2 className="font-serif text-2xl tracking-wider text-text-primary md:text-3xl">
                  The Artist
                </h2>
                <blockquote className="border-l border-accent-gold/40 pl-6 text-base md:text-lg italic text-text-secondary leading-relaxed font-serif">
                  &ldquo;Words and thoughts shape us into the form we live as. If such simplicity is what life requires to be beautiful, then why do otherwise.&rdquo;
                </blockquote>
                <div className="pt-4">
                  <p className="font-handwriting text-3xl tracking-wider text-accent-gold select-none">
                    Meenaja Morri
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: The Thought */}
        <section className="py-24 border-y border-border-subtle bg-bg-primary">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <p className="font-serif text-lg md:text-xl lg:text-2xl italic text-text-secondary leading-relaxed">
              &ldquo;A random thought. A brush stroke. A story. That&apos;s usually how it starts.&rdquo;
            </p>
          </div>
        </section>

        {/* Section 4: Featured Paintings */}
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between border-b border-border-subtle pb-6 md:flex-row">
              <h2 className="font-serif text-2xl tracking-wider text-text-primary md:text-3xl">
                Featured Paintings
              </h2>
              <Link
                href="/paintings"
                className="mt-4 flex items-center text-xs tracking-widest uppercase text-accent-gold hover:text-text-primary transition-colors duration-300 md:mt-0"
              >
                View Gallery <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            {/* Grid */}
            <div className="mt-12 grid grid-cols-1 gap-y-16 gap-x-8 sm:grid-cols-2 lg:grid-cols-2">
              {featuredPaintings?.map((painting) => (
                <div
                  key={painting.id}
                  className="group flex flex-col space-y-4 animate-in fade-in zoom-in-95 duration-1000"
                >
                  <Link href={`/paintings/${painting.slug}`} className="block">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-bg-secondary border border-border-subtle image-zoom-container cursor-none">
                      <Image
                        src={painting.image_url}
                        alt={`Abstract painting titled ${painting.title}`}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-[1500ms] group-hover:scale-105"
                      />
                    </div>
                  </Link>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-serif text-lg tracking-wide text-text-primary group-hover:text-accent-gold transition-colors duration-300">
                        <Link href={`/paintings/${painting.slug}`}>{painting.title}</Link>
                      </h3>
                      <p className="mt-1 text-xs tracking-wider text-text-secondary">
                        {painting.year} &middot; {painting.medium} &middot; {painting.dimensions}
                      </p>
                    </div>
                    <Badge status={painting.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Quiet Collector Activity */}
        <section className="bg-bg-secondary py-12 border-y border-border-subtle">
          <div className="mx-auto max-w-4xl px-6 text-center">
            {latestOffer ? (
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-text-secondary leading-loose animate-in fade-in duration-1000">
                Someone recently offered <span className="text-accent-gold font-medium">₹{Number(latestOffer.amount).toLocaleString()}</span> for <span className="text-text-primary italic font-serif lowercase font-semibold">{latestOffer.paintings?.title}</span>.
              </p>
            ) : (
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-text-secondary leading-loose">
                The gallery is currently open for private viewing.
              </p>
            )}
          </div>
        </section>

        {/* Section 6: Newsletter */}
        <section className="py-24 md:py-32">
          <NewsletterForm />
        </section>
      </main>

      <Footer />
    </>
  );
}
