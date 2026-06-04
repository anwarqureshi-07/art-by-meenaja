"use client";

import { useState, useCallback } from "react";
import { createClient } from "@/utils/supabase/client";
import { UploadCloud, Loader2, X } from "lucide-react";
import Image from "next/image";

interface ImageUploaderProps {
  onUploadSuccess: (url: string) => void;
  defaultImage?: string;
  label?: string;
}

export default function ImageUploader({ onUploadSuccess, defaultImage, label = "Upload Image" }: ImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(defaultImage || null);
  const [error, setError] = useState<string | null>(null);

  const supabase = createClient();

  const handleUpload = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setError(null);
      const file = event.target.files?.[0];
      if (!file) return;

      // Basic validation
      if (!file.type.startsWith("image/")) {
        throw new Error("Please upload an image file.");
      }
      if (file.size > 5 * 1024 * 1024) {
        throw new Error("Image must be less than 5MB.");
      }

      setIsUploading(true);

      // Create a unique file name
      const fileExt = file.name.split(".").pop();
      const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      // Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from("paintings")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) {
        throw uploadError;
      }

      // Get public URL
      const { data: publicUrlData } = supabase.storage
        .from("paintings")
        .getPublicUrl(filePath);

      const publicUrl = publicUrlData.publicUrl;
      
      setPreviewUrl(publicUrl);
      onUploadSuccess(publicUrl);

    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred during upload.");
      }
    } finally {
      setIsUploading(false);
    }
  }, [supabase, onUploadSuccess]);

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-400">{label}</label>
      
      <div className="relative group w-full">
        {previewUrl ? (
          <div className="relative w-full aspect-video md:aspect-square max-w-sm rounded-lg overflow-hidden border border-white/10 bg-bg-secondary group-hover:border-accent-gold/50 transition-colors">
            <Image 
              src={previewUrl} 
              alt="Preview" 
              fill 
              unoptimized
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <label className="cursor-pointer px-4 py-2 bg-white/10 hover:bg-white/20 rounded-md text-white text-sm backdrop-blur-md transition-colors flex items-center gap-2">
                <UploadCloud className="w-4 h-4" />
                Change Image
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleUpload}
                  disabled={isUploading}
                />
              </label>
            </div>
            {isUploading && (
              <div className="absolute inset-0 bg-bg-secondary/80 flex items-center justify-center backdrop-blur-sm z-10">
                <Loader2 className="w-8 h-8 text-accent-gold animate-spin" />
              </div>
            )}
          </div>
        ) : (
          <label className="relative flex flex-col items-center justify-center w-full max-w-sm aspect-video md:aspect-square border-2 border-dashed border-white/10 rounded-lg cursor-pointer hover:border-accent-gold/50 hover:bg-white/5 transition-all bg-bg-secondary">
            <div className="flex flex-col items-center justify-center pt-5 pb-6 px-4 text-center">
              {isUploading ? (
                <>
                  <Loader2 className="w-10 h-10 text-accent-gold animate-spin mb-4" />
                  <p className="text-sm text-gray-400">Uploading to cloud...</p>
                </>
              ) : (
                <>
                  <div className="p-4 rounded-full bg-white/5 mb-4 group-hover:scale-110 transition-transform">
                    <UploadCloud className="w-8 h-8 text-gray-400 group-hover:text-accent-gold" />
                  </div>
                  <p className="mb-2 text-sm text-gray-300">
                    <span className="font-semibold text-accent-gold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-gray-500">SVG, PNG, JPG or WEBP (MAX. 5MB)</p>
                </>
              )}
            </div>
            <input
              type="file"
              className="hidden"
              accept="image/*"
              onChange={handleUpload}
              disabled={isUploading}
            />
          </label>
        )}
      </div>
      
      {error && (
        <p className="text-xs text-error-red mt-1 flex items-center gap-1">
          <X className="w-3 h-3" /> {error}
        </p>
      )}
    </div>
  );
}
