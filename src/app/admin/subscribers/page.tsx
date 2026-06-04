import { createClient } from "@/utils/supabase/server";
import SubscribersTable from "./SubscribersTable";

export default async function AdminSubscribersPage() {
  const supabase = await createClient();

  const { data: subscribers } = await supabase
    .from("subscribers")
    .select("*")
    .order("created_at", { ascending: false });

  return <SubscribersTable initialSubscribers={subscribers || []} />;
}
