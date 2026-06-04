"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function savePainting(formData: FormData) {
  const supabase = await createClient();
  const id = formData.get("id") as string;
  
  const title = formData.get("title") as string;
  const slug = formData.get("slug") as string;
  const year = parseInt(formData.get("year") as string) || new Date().getFullYear();
  const medium = formData.get("medium") as string;
  const dimensions = formData.get("dimensions") as string;
  const thought = formData.get("thought") as string;
  const story = formData.get("story") as string;
  const status = formData.get("status") as string;
  const image_url = formData.get("image_url") as string;
  const detail_image_url = formData.get("detail_image_url") as string;

  const data = {
    title,
    slug,
    year,
    medium,
    dimensions,
    thought,
    story,
    status,
    image_url,
    detail_image_url,
  };

  let error: any;
  let finalSlug = slug;

  if (id === "new") {
    // Check if the slug already exists to prevent unique constraint violation
    const { data: existing } = await supabase.from("paintings").select("id").eq("slug", finalSlug).maybeSingle();
    if (existing) {
      finalSlug = `${finalSlug}-${Math.floor(Math.random() * 10000)}`;
    }
    
    data.slug = finalSlug;
    const { error: insertError } = await supabase.from("paintings").insert(data);
    error = insertError;
  } else {
    data.slug = finalSlug;
    const { error: updateError } = await supabase
      .from("paintings")
      .update(data)
      .eq("id", id);
    error = updateError;
  }

  if (error) {
    console.error("Save painting error:", error);
    // Include specific error message if it's a constraint violation
    const errorMessage = error.message?.includes("violates") 
      ? encodeURIComponent(`Database Error: ${error.message}`) 
      : "Could not save painting";
    redirect(`/admin/paintings/${id}?error=${errorMessage}`);
  }

  revalidatePath("/", "layout");
  redirect("/admin/paintings");
}

export async function deletePainting(formData: FormData) {
  const supabase = await createClient();
  const id = formData.get("id") as string;

  if (id && id !== "new") {
    const { error } = await supabase.from("paintings").delete().eq("id", id);
    if (error) {
      console.error("Delete painting error:", error);
    }
  }

  revalidatePath("/", "layout");
  redirect("/admin/paintings");
}
