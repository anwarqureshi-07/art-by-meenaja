import { createClient } from "@/utils/supabase/server";
import { Badge } from "@/components/ui/badge";
import { updateOfferStatus } from "./actions";
import { Button } from "@/components/ui/button";

export default async function AdminOffersPage() {
  const supabase = await createClient();

  // Fetch offers with their associated painting title
  const { data: offers } = await supabase
    .from("offers")
    .select("*, paintings(title)")
    .order("created_at", { ascending: false });

  return (
    <div className="w-full flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-serif">Offers</h1>
        <p className="text-gray-400 mt-2">Manage private offers made by collectors.</p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-lg overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/5 border-b border-white/10">
            <tr>
              <th className="px-6 py-4 font-medium">Date</th>
              <th className="px-6 py-4 font-medium">Collector</th>
              <th className="px-6 py-4 font-medium">Artwork</th>
              <th className="px-6 py-4 font-medium">Amount (₹)</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {offers?.map((offer) => (
              <tr key={offer.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 text-gray-400">
                  {new Date(offer.created_at).toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  <div className="font-medium text-white">{offer.name}</div>
                  <div className="text-xs text-gray-500">{offer.email}</div>
                  {offer.message && (
                    <div className="mt-2 text-xs italic text-gray-400">&quot;{offer.message}&quot;</div>
                  )}
                </td>
                <td className="px-6 py-4 text-gray-300">
                  {offer.paintings?.title}
                </td>
                <td className="px-6 py-4 font-medium text-white">
                  ₹{Number(offer.amount).toLocaleString("en-IN")}
                </td>
                <td className="px-6 py-4">
                  <Badge
                    variant={
                      offer.status === "approved"
                        ? "default"
                        : offer.status === "rejected"
                        ? "destructive"
                        : "outline"
                    }
                  >
                    {offer.status}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-right">
                  {offer.status === "pending" && (
                    <div className="flex justify-end gap-2">
                      <form action={updateOfferStatus}>
                        <input type="hidden" name="id" value={offer.id} />
                        <input type="hidden" name="status" value="approved" />
                        <Button size="sm" type="submit">Approve</Button>
                      </form>
                      <form action={updateOfferStatus}>
                        <input type="hidden" name="id" value={offer.id} />
                        <input type="hidden" name="status" value="rejected" />
                        <Button variant="destructive" size="sm" type="submit">Reject</Button>
                      </form>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {offers?.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                  No offers received yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
