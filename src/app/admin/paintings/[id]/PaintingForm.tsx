"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import ImageUploader from "@/components/ImageUploader";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

interface Painting {
  title?: string;
  slug?: string;
  year?: number;
  medium?: string;
  dimensions?: string;
  thought?: string;
  story?: string;
  status?: string;
  image_url?: string;
  detail_image_url?: string | null;
}

export default function PaintingForm({ 
  painting, 
  id, 
  saveAction, 
  deleteAction 
}: { 
  painting: Painting | null; 
  id: string; 
  saveAction: (formData: FormData) => void;
  deleteAction?: (formData: FormData) => void;
}) {
  const isNew = id === "new";
  const [imageUrl, setImageUrl] = useState(painting?.image_url || "");
  const [detailImageUrl, setDetailImageUrl] = useState(painting?.detail_image_url || "");
  const [slugValue, setSlugValue] = useState(painting?.slug || "");
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isNew && !isSlugManuallyEdited) {
      const generatedSlug = e.target.value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      setSlugValue(generatedSlug);
    }
  };

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsSlugManuallyEdited(true);
    setSlugValue(e.target.value);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full flex flex-col gap-8 max-w-4xl"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div className="flex flex-col gap-1">
          <Link href="/admin/paintings" className="text-gray-500 hover:text-accent-gold transition-colors flex items-center gap-2 text-sm mb-2 w-fit">
            <ArrowLeft className="w-4 h-4" /> Back to Gallery
          </Link>
          <h1 className="text-3xl font-serif text-white tracking-wide">
            {isNew ? "New Artwork" : "Edit Artwork"}
          </h1>
          <p className="text-gray-400 text-sm">
            {isNew ? "Upload a new piece to your gallery collection." : `Editing details for "${painting?.title}"`}
          </p>
        </div>
        
        {!isNew && deleteAction && (
          <form action={deleteAction}>
            <input type="hidden" name="id" value={id} />
            <Button variant="destructive" type="submit" className="bg-red-950/50 text-red-400 hover:bg-red-900/80 hover:text-white border border-red-900/50 transition-all">
              Delete Artwork
            </Button>
          </form>
        )}
      </div>

      <form action={saveAction} className="flex flex-col gap-10">
        <input type="hidden" name="id" value={id} />
        {/* Hidden inputs to store the URLs returned by the Uploader component */}
        <input type="hidden" name="image_url" value={imageUrl} />
        <input type="hidden" name="detail_image_url" value={detailImageUrl} />

        {/* Uploaders Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 bg-white/[0.02] border border-white/5 rounded-xl">
          <div className="flex flex-col gap-2">
            <h3 className="text-white font-serif text-lg">Primary Image</h3>
            <p className="text-xs text-gray-500 mb-2">This is the main image displayed in the gallery and on the detail page.</p>
            <ImageUploader 
              onUploadSuccess={(url) => setImageUrl(url)} 
              defaultImage={imageUrl} 
              label=""
            />
            {/* Fallback hidden requirement handling since input is hidden */}
            {!imageUrl && <p className="text-xs text-error-red mt-2">Primary image is required.</p>}
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-white font-serif text-lg">Detail Image (Optional)</h3>
            <p className="text-xs text-gray-500 mb-2">A close-up shot of the brushstrokes for collectors.</p>
            <ImageUploader 
              onUploadSuccess={(url) => setDetailImageUrl(url)} 
              defaultImage={detailImageUrl} 
              label=""
            />
          </div>
        </div>

        {/* Details Section */}
        <div className="flex flex-col gap-6">
          <h3 className="text-white font-serif text-xl border-b border-white/5 pb-2">Artwork Details</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-xs tracking-widest uppercase text-gray-500">Title <span className="text-accent-gold">*</span></label>
              <input
                name="title"
                defaultValue={painting?.title}
                required
                placeholder="e.g. Unspoken Dreams"
                onChange={handleTitleChange}
                className="bg-bg-secondary border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:border-accent-gold/50 focus:outline-none transition-colors placeholder:text-gray-700"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs tracking-widest uppercase text-gray-500">URL Slug <span className="text-accent-gold">*</span></label>
              <input
                name="slug"
                value={slugValue}
                required
                placeholder="e.g. unspoken-dreams"
                onChange={handleSlugChange}
                className="bg-bg-secondary border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:border-accent-gold/50 focus:outline-none transition-colors placeholder:text-gray-700"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs tracking-widest uppercase text-gray-500">Status <span className="text-accent-gold">*</span></label>
              <select
                name="status"
                defaultValue={painting?.status || "draft"}
                required
                className="bg-bg-secondary border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:border-accent-gold/50 focus:outline-none transition-colors appearance-none"
              >
                <option value="draft">Draft (Hidden)</option>
                <option value="published">Published (Available)</option>
                <option value="reserved">Reserved</option>
                <option value="collected">Collected</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs tracking-widest uppercase text-gray-500">Year</label>
              <input
                name="year"
                type="number"
                defaultValue={painting?.year || new Date().getFullYear()}
                className="bg-bg-secondary border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:border-accent-gold/50 focus:outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs tracking-widest uppercase text-gray-500">Medium</label>
              <input
                name="medium"
                defaultValue={painting?.medium || "Oil on Canvas"}
                className="bg-bg-secondary border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:border-accent-gold/50 focus:outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs tracking-widest uppercase text-gray-500">Dimensions</label>
              <input
                name="dimensions"
                defaultValue={painting?.dimensions || "40 x 40 inches"}
                className="bg-bg-secondary border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:border-accent-gold/50 focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Narrative Section */}
        <div className="flex flex-col gap-6">
          <h3 className="text-white font-serif text-xl border-b border-white/5 pb-2">The Narrative</h3>
          
          <div className="flex flex-col gap-2">
            <label className="text-xs tracking-widest uppercase text-gray-500">The Thought (Short Quote)</label>
            <p className="text-xs text-gray-600 mb-1">A poetic, short reflection displayed prominently.</p>
            <textarea
              name="thought"
              defaultValue={painting?.thought || ""}
              rows={2}
              className="bg-bg-secondary border border-white/10 rounded-lg px-4 py-3 text-sm text-white font-serif italic focus:border-accent-gold/50 focus:outline-none transition-colors resize-none placeholder:text-gray-700"
              placeholder="e.g. A random thought. A brush stroke. A story..."
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs tracking-widest uppercase text-gray-500">The Story (Long Form)</label>
            <p className="text-xs text-gray-600 mb-1">The deep narrative behind the piece.</p>
            <textarea
              name="story"
              defaultValue={painting?.story || ""}
              rows={8}
              className="bg-bg-secondary border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:border-accent-gold/50 focus:outline-none transition-colors resize-none placeholder:text-gray-700 leading-relaxed"
              placeholder="Write the full story here..."
            />
          </div>
        </div>

        {/* Submit */}
        <div className="pt-6 border-t border-white/5 flex justify-end gap-4">
          <Link href="/admin/paintings">
            <Button variant="ghost" type="button">Cancel</Button>
          </Link>
          <Button type="submit" variant="primary" className="px-8" disabled={!imageUrl}>
            {isNew ? "Publish Artwork" : "Save Changes"}
          </Button>
        </div>
      </form>
    </motion.div>
  );
}
