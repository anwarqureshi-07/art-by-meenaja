import { createClient } from "@/utils/supabase/server";
import { savePainting, deletePainting } from "../actions";
import { notFound } from "next/navigation";
import PaintingForm from "./PaintingForm";

export default async function EditPaintingPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const isNew = id === "new";

  const supabase = await createClient();
  let painting = null;

  if (!isNew) {
    const { data } = await supabase.from("paintings").select("*").eq("id", id).single();
    if (!data) {
      notFound();
    }
    painting = data;
  }

  return (
    <div className="w-full">
      {error && (
        <div className="mb-8 p-4 bg-red-950/50 border border-red-900/50 text-red-400 rounded-md text-sm">
          {error}
        </div>
      )}

      <PaintingForm 
        painting={painting} 
        id={id} 
        saveAction={savePainting}
        deleteAction={!isNew ? deletePainting : undefined}
      />
    </div>
  );
}
