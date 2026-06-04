import { createClient } from "@/utils/supabase/server";

export default async function AdminReflectionsPage() {
  const supabase = await createClient();

  const { data: reflections } = await supabase
    .from("reflections")
    .select("*, paintings(title)")
    .order("created_at", { ascending: false });

  return (
    <div className="w-full flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-serif">Reflections</h1>
        <p className="text-gray-400 mt-2">Interpretations and thoughts from visitors.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reflections?.map((reflection) => (
          <div key={reflection.id} className="p-6 bg-white/5 border border-white/10 rounded-lg flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-serif text-lg">{reflection.paintings?.title}</h3>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(reflection.created_at).toLocaleDateString()}
                </p>
              </div>
              {reflection.name && (
                <div className="text-right">
                  <div className="text-sm font-medium">{reflection.name}</div>
                  <div className="text-xs text-gray-500">{reflection.email}</div>
                </div>
              )}
            </div>
            
            <div className="text-sm text-gray-300 italic pl-4 border-l-2 border-white/20">
              &quot;{reflection.reflection}&quot;
            </div>
          </div>
        ))}

        {reflections?.length === 0 && (
          <div className="col-span-full p-8 text-center text-gray-500 border border-white/10 rounded-lg">
            No reflections have been shared yet.
          </div>
        )}
      </div>
    </div>
  );
}
