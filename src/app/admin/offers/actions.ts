"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateOfferStatus(formData: FormData) {
  const supabase = await createClient();
  const id = formData.get("id") as string;
  const status = formData.get("status") as string;

  if (id && status) {
    const { error } = await supabase
      .from("offers")
      .update({ status, approved_at: status === "approved" ? new Date().toISOString() : null })
      .eq("id", id);
      
    if (error) {
      console.error("Update offer error:", error);
    }
  }

  revalidatePath("/");
  revalidatePath("/admin/offers");
  revalidatePath("/paintings/[slug]", "page");
}
